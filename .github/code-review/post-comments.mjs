#!/usr/bin/env node
// Posts inline pull request comments from a Cursor CLI review.

import { readFileSync } from "node:fs";

const MARKER = "<!-- code-review -->";
const MAX_COMMENTS = 40;
const MAX_BODY = 4000;
const API_VERSION = "2022-11-28";
const GIT_ESCAPES = { a: "\x07", b: "\b", f: "\f", n: "\n", r: "\r", t: "\t", v: "\v" };

function unquoteGitPath(name) {
  if (!name.startsWith('"') || !name.endsWith('"')) return name;
  const bytes = [];
  const body = name.slice(1, -1);
  for (let index = 0; index < body.length; index += 1) {
    if (body[index] !== "\\") {
      bytes.push(...Buffer.from(body[index], "utf8"));
      continue;
    }
    const octal = body.slice(index + 1, index + 4);
    if (/^[0-7]{3}$/.test(octal)) {
      bytes.push(parseInt(octal, 8));
      index += 3;
      continue;
    }
    const next = body[index + 1] ?? "";
    bytes.push(...Buffer.from(GIT_ESCAPES[next] ?? next, "utf8"));
    index += 1;
  }
  return Buffer.from(bytes).toString("utf8");
}

// Git appends a tab to names containing spaces and quotes names with unusual characters.
function newFilePath(header) {
  let name = unquoteGitPath(header.slice(4).split("\t")[0]);
  if (name.startsWith("b/")) name = name.slice(2);
  return name === "/dev/null" ? null : name;
}

export function changedLines(diff) {
  const lines = new Set();
  let path = null;
  let newLine = null;

  for (const raw of diff.split(/\r?\n/)) {
    if (raw.startsWith("diff --git ")) {
      path = null;
      newLine = null;
      continue;
    }
    if (raw.startsWith("+++ ")) {
      path = newFilePath(raw);
      continue;
    }
    if (raw.startsWith("@@")) {
      const header = raw.split(" ");
      if (header.length < 3 || !header[2].startsWith("+")) {
        newLine = null;
        continue;
      }
      newLine = Number(header[2].slice(1).split(",")[0]);
      continue;
    }
    if (!path || newLine == null) continue;
    if (raw.startsWith("\\")) continue;
    if (raw.startsWith("+")) {
      lines.add(`${path}:${newLine}`);
      newLine += 1;
      continue;
    }
    if (raw.startsWith("-")) continue;
    lines.add(`${path}:${newLine}`);
    newLine += 1;
  }

  return lines;
}

export function changedFiles(diff) {
  const files = new Set();
  for (const raw of diff.split(/\r?\n/)) {
    if (!raw.startsWith("+++ ")) continue;
    const path = newFilePath(raw);
    if (path) files.add(path);
  }
  return files;
}

export function missingFiles(changed, reviewed) {
  const seen = new Set(reviewed.flatMap((file) => [file, file.replace(/^b\//, "")]));
  return [...changed].filter((file) => !seen.has(file));
}

function stripFence(text) {
  const trimmed = text.trim();
  if (!trimmed.startsWith("```")) return trimmed;
  return trimmed.replace(/^```[a-zA-Z]*\n?/, "").replace(/\n?```$/, "").trim();
}

function balancedObjects(text) {
  const found = [];
  let start = -1;
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === '"') inString = false;
      continue;
    }
    if (character === '"') {
      inString = true;
      continue;
    }
    if (character === "{") {
      if (depth === 0) start = index;
      depth += 1;
      continue;
    }
    if (character === "}" && depth > 0) {
      depth -= 1;
      if (depth === 0 && start >= 0) {
        found.push(text.slice(start, index + 1));
        start = -1;
      }
    }
  }
  return found;
}

function commentsObjectFromText(text) {
  const fenced = stripFence(text);
  for (const candidate of [text.trim(), fenced]) {
    try {
      const parsed = JSON.parse(candidate);
      if (parsed && Array.isArray(parsed.comments)) return parsed;
    } catch {
      // The answer may surround the JSON with other text.
    }
  }
  const objects = balancedObjects(fenced);
  for (let index = objects.length - 1; index >= 0; index -= 1) {
    try {
      const parsed = JSON.parse(objects[index]);
      if (parsed && Array.isArray(parsed.comments)) return parsed;
    } catch {
      // Skip braces that are not a comments object.
    }
  }
  throw new Error("review output did not contain a comments list");
}

export function extractReview(payload) {
  let text = payload;
  try {
    const outer = JSON.parse(payload.trim());
    if (outer && typeof outer.result === "string") text = outer.result;
    else if (outer && Array.isArray(outer.comments)) return cleanReview(outer);
  } catch {
    // The file may already be the assistant text.
  }
  return cleanReview(commentsObjectFromText(text));
}

function cleanReview(review) {
  const reviewed = review.filesReviewed ?? [];
  if (!Array.isArray(reviewed)) throw new Error("filesReviewed must be a list");
  return {
    comments: cleanComments(review.comments),
    filesReviewed: reviewed.map(cleanPath).filter(Boolean),
  };
}

function cleanPath(value) {
  const path = String(value ?? "")
    .trim()
    .replaceAll("\\", "/")
    .replace(/^\.\//, "");
  if (!path || path.startsWith("/") || path.split("/").includes("..")) return null;
  return path;
}

function cleanComments(comments) {
  if (!Array.isArray(comments)) throw new Error("comments must be a list");

  const cleaned = [];
  for (const item of comments) {
    if (!item || typeof item !== "object") continue;
    const path = cleanPath(item.path);
    if (!path) continue;
    const line = Number(item.line);
    const body = String(item.body ?? "").trim();
    if (!Number.isInteger(line) || line < 1 || !body) continue;
    cleaned.push({ path, line, body: body.slice(0, MAX_BODY) });
  }
  return cleaned;
}

export function selectComments(comments, valid, existing) {
  const selected = [];
  const seen = new Set();
  for (const comment of comments) {
    const key = `${comment.path}:${comment.line}`;
    if (!valid.has(key) || existing.has(key) || seen.has(key)) continue;
    seen.add(key);
    selected.push(comment);
  }
  return selected;
}

export function limitComments(comments) {
  return { posted: comments.slice(0, MAX_COMMENTS), dropped: Math.max(0, comments.length - MAX_COMMENTS) };
}

export function annotationProperty(value) {
  return value
    .replaceAll("%", "%25")
    .replaceAll("\r", "%0D")
    .replaceAll("\n", "%0A")
    .replaceAll(":", "%3A")
    .replaceAll(",", "%2C");
}

async function request(method, url, token, body) {
  const response = await fetch(url, {
    method,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": API_VERSION,
      "User-Agent": "traveltogether-code-review",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: response.status, raw: await response.text() };
}

async function existingCommentLines(repo, pr, token) {
  const found = new Set();
  for (let page = 1; ; page += 1) {
    const { status, raw } = await request(
      "GET",
      `https://api.github.com/repos/${repo}/pulls/${pr}/comments?per_page=100&page=${page}`,
      token,
    );
    if (status !== 200) {
      throw new Error(`listing review comments failed (${status}): ${raw}`);
    }
    const batch = JSON.parse(raw);
    if (batch.length === 0) return found;
    for (const comment of batch) {
      if (!String(comment.body ?? "").includes(MARKER)) continue;
      const line = comment.line ?? comment.original_line;
      if (comment.path && Number.isInteger(line)) found.add(`${comment.path}:${line}`);
    }
  }
}

export function commentPayload(commit, comment) {
  const body = comment.body.includes(MARKER) ? comment.body : `${comment.body}\n\n${MARKER}`;
  return {
    body,
    commit_id: commit,
    path: comment.path,
    line: comment.line,
    side: "RIGHT",
  };
}

async function postComment(repo, pr, token, commit, comment) {
  const { status, raw } = await request(
    "POST",
    `https://api.github.com/repos/${repo}/pulls/${pr}/comments`,
    token,
    commentPayload(commit, comment),
  );
  if (status !== 200 && status !== 201) {
    console.error(`comment failed (${status}) ${comment.path}:${comment.line}: ${raw}`);
  }
  return status;
}

async function run(reviewPath, diffPath) {
  const { comments, filesReviewed } = extractReview(readFileSync(reviewPath, "utf8"));
  const diff = readFileSync(diffPath, "utf8");
  const valid = changedLines(diff);
  for (const file of missingFiles(changedFiles(diff), filesReviewed)) {
    console.log(`::warning file=${annotationProperty(file)}::code review did not report reviewing this file`);
  }
  const repo = process.env.GITHUB_REPOSITORY;
  const pr = process.env.PR_NUMBER;
  const commit = process.env.COMMIT_SHA;
  const token = process.env.GITHUB_TOKEN;
  const existing = await existingCommentLines(repo, pr, token);
  const { posted: chosen, dropped } = limitComments(selectComments(comments, valid, existing));
  if (dropped > 0) {
    console.log(`::warning::code review returned ${dropped} more new comments than the limit of ${MAX_COMMENTS}; they were not posted`);
  }
  console.log(`comments from review: ${comments.length}; posting: ${chosen.length}`);
  if (chosen.length === 0) return 0;

  let failures = 0;
  for (const comment of chosen) {
    const status = await postComment(repo, pr, token, commit, comment);
    if (status === 200 || status === 201) continue;
    failures += 1;
  }
  return failures ? 1 : 0;
}

function selfTest() {
  const diff = [
    "diff --git a/backend/src/constants/trip.constants.ts b/backend/src/constants/trip.constants.ts",
    "--- a/backend/src/constants/trip.constants.ts",
    "+++ b/backend/src/constants/trip.constants.ts",
    "@@ -1,4 +1,5 @@",
    " export const TRIP_STATUS = {",
    "-  CREATED: 'created',",
    '+  CREATED: "created",',
    "+  EXTRA: true,",
    "   STARTED: 'started',",
    " }",
    "diff --git a/frontend/src/Old.tsx b/frontend/src/Old.tsx",
    "--- a/frontend/src/Old.tsx",
    "+++ /dev/null",
    "@@ -1 +0,0 @@",
    "-export const Old = null;",
    "diff --git a/frontend/src/New.tsx b/frontend/src/New.tsx",
    "--- /dev/null",
    "+++ b/frontend/src/New.tsx",
    "@@ -0,0 +1 @@",
    "+export const New = null;",
    "",
  ].join("\n");
  const valid = changedLines(diff);
  const file = "backend/src/constants/trip.constants.ts";
  if (!valid.has(`${file}:2`) || !valid.has(`${file}:3`) || !valid.has(`${file}:1`) || !valid.has(`${file}:4`)) {
    throw new Error(`unexpected diff lines: ${[...valid].join(", ")}`);
  }
  const files = changedFiles(diff);
  if (files.size !== 2 || !files.has(file) || !files.has("frontend/src/New.tsx")) {
    throw new Error(`unexpected changed files: ${[...files].join(", ")}`);
  }
  const unusualDiff = [
    "diff --git a/my file.ts b/my file.ts",
    "--- /dev/null",
    "+++ b/my file.ts\t",
    "@@ -0,0 +1 @@",
    "+a",
    'diff --git "a/caf\\303\\251.ts" "b/caf\\303\\251.ts"',
    "--- /dev/null",
    '+++ "b/caf\\303\\251.ts"',
    "@@ -0,0 +1 @@",
    "+a",
    "diff --git a/stamped.ts b/stamped.ts",
    "--- /dev/null",
    "+++ b/stamped.ts\t2026-01-01 00:00:00",
    "@@ -0,0 +1 @@",
    "+a",
    'diff --git "a/quoted file.ts" "b/quoted file.ts"',
    "--- /dev/null",
    '+++ "b/quoted file.ts"',
    "@@ -0,0 +1 @@",
    "+a",
    "",
  ].join("\n");
  const unusualFiles = changedFiles(unusualDiff);
  const unusualLines = changedLines(unusualDiff);
  if (
    !unusualFiles.has("my file.ts") ||
    !unusualFiles.has("café.ts") ||
    !unusualFiles.has("stamped.ts") ||
    !unusualFiles.has("quoted file.ts") ||
    !unusualLines.has("my file.ts:1") ||
    !unusualLines.has("café.ts:1") ||
    !unusualLines.has("stamped.ts:1") ||
    !unusualLines.has("quoted file.ts:1")
  ) {
    throw new Error(`unusual git paths parsed wrong: ${[...unusualFiles, ...unusualLines].join(", ")}`);
  }
  if (annotationProperty("a%b\r\nc:d,e") !== "a%25b%0D%0Ac%3Ad%2Ce") {
    throw new Error(`annotation property not escaped: ${annotationProperty("a%b\r\nc:d,e")}`);
  }
  const many = Array.from({ length: MAX_COMMENTS + 2 }, (_, index) => ({ path: file, line: index + 1, body: "x" }));
  const limited = limitComments(many);
  if (limited.posted.length !== MAX_COMMENTS || limited.dropped !== 2 || limitComments([]).dropped !== 0) {
    throw new Error(`comment limit wrong: posted ${limited.posted.length}, dropped ${limited.dropped}`);
  }
  let rejected = false;
  try {
    extractReview(JSON.stringify({ filesReviewed: file, comments: [] }));
  } catch {
    rejected = true;
  }
  if (!rejected) throw new Error("a filesReviewed that is not a list was accepted");

  const payload = JSON.stringify({
    type: "result",
    result: [
      "```json",
      JSON.stringify({
        filesReviewed: [`./${file}`],
        comments: [
          { path: file, line: 3, body: "EXTRA is a new flag with no reader." },
          { path: "missing.ts", line: 1, body: "not in the diff" },
          { path: "../secrets.env", line: 1, body: "no" },
        ],
      }),
      "```",
    ].join("\n"),
  });
  const { comments, filesReviewed } = extractReview(payload);
  const missing = missingFiles(files, filesReviewed);
  if (missing.length !== 1 || missing[0] !== "frontend/src/New.tsx") {
    throw new Error(`expected New.tsx to be reported missing, got ${JSON.stringify(missing)}`);
  }
  if (missingFiles(files, [`b/${file}`, "frontend/src/New.tsx"]).length !== 0) {
    throw new Error("a filesReviewed entry with the b/ prefix was not matched");
  }
  const padded = extractReview(JSON.stringify({ filesReviewed: [` ${file}\t`], comments: [] }));
  if (padded.filesReviewed[0] !== file) {
    throw new Error(`filesReviewed entry was not trimmed: ${JSON.stringify(padded.filesReviewed)}`);
  }
  const noisy = JSON.stringify({
    type: "result",
    result: `Earlier note { "path": "not-the-review" }.\n${JSON.stringify({
      comments: [{ path: file, line: 3, body: "EXTRA is a new flag with no reader." }],
    })}`,
  });
  const fromNoisy = extractReview(noisy);
  if (fromNoisy.comments.length !== 1 || fromNoisy.comments[0].path !== file) {
    throw new Error(`noisy agent output parsed wrong: ${JSON.stringify(fromNoisy)}`);
  }
  if (fromNoisy.filesReviewed.length !== 0 || missingFiles(files, fromNoisy.filesReviewed).length !== 2) {
    throw new Error(`output without filesReviewed should report every file missing: ${JSON.stringify(fromNoisy)}`);
  }
  if (selectComments(comments, valid, new Set([`${file}:3`])).length !== 0) {
    throw new Error("duplicate comment was not skipped");
  }
  const chosen = selectComments(comments, valid, new Set());
  if (chosen.length !== 1 || chosen[0].line !== 3) {
    throw new Error(`expected one comment on line 3, got ${JSON.stringify(chosen)}`);
  }
  const posted = commentPayload("abc", chosen[0]);
  if (posted.subject_type || posted.line !== 3 || posted.side !== "RIGHT" || !posted.body.includes(MARKER)) {
    throw new Error(`unexpected comment payload: ${JSON.stringify(posted)}`);
  }
  console.log("self-test ok");
}

const selfTestFlag = process.argv.includes("--self-test");
if (selfTestFlag) {
  selfTest();
} else {
  const reviewIndex = process.argv.indexOf("--review");
  const diffIndex = process.argv.indexOf("--diff");
  if (reviewIndex < 0 || diffIndex < 0) {
    console.error("usage: post-comments.mjs --review <file> --diff <file>");
    process.exit(1);
  }
  run(process.argv[reviewIndex + 1], process.argv[diffIndex + 1])
    .then((code) => process.exit(code))
    .catch((error) => {
      console.error(`code review comments failed: ${error.message}`);
      process.exit(1);
    });
}
