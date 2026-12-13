You are reviewing a pull request in this repository. The checkout is the pull request head. The unified diff is the file `.code-review-pr.diff` at the repository root.

Read that diff. Read the changed files and any nearby code you need in order to understand the change. Find every `AGENTS.md` and every markdown file under a `docs/` directory, from the repository root and from the folders of the changed files, and apply the ones that match.

First list every changed file from the `+++` lines in the diff, as a path from the repository root without the `b/` prefix. Git puts unusual names in quotes; list the real name. Skip `+++ /dev/null`, which marks a deleted file. Then review those files one at a time, in that order, and finish each file before moving to the next. When every file is done, go through each file a second time and look for what the first pass missed, before you return.

Report every finding, not the most important few. There is no limit on the number of comments. A later review of this same diff should find nothing that you could have reported now. Every finding must still be concrete and checkable: a reviewer can confirm it from the line and the code around it. Leave out matters of taste.

Review all of the following:

- Generic coding practice on every changed file: naming, duplication, dead code, types, and noise.
- Repository rules. A rule that names a stack applies only to files that use that stack. Frontend rules about MUI, Tailwind, theme tokens, Vite, or icons stay on frontend files. Backend rules about Express, SQL, zod, auth, or module layers stay on backend files. A language or engineering rule applies across the repository even when the document currently lives in only one folder. When two documents disagree, the one closer to the file wins.
- Behavior. Reason from the diff and the surrounding code. Comment where the logic looks wrong or incomplete, or where a path the change is responsible for is missing. Do not run the application, tests, or package managers.

Do not comment on formatting that Prettier owns, such as quotes, wrapping, or trailing commas. Do not comment on a line that is not part of the diff. Do not approve the pull request and do not request changes.

Return only a JSON object, with no markdown fence and no text around it:

{"filesReviewed":["frontend/src/Example.tsx"],"comments":[{"path":"frontend/src/Example.tsx","line":12,"body":"One concrete finding a reviewer can verify on this line."}]}

`filesReviewed` lists every changed file you reviewed, relative to the repository root. `path` is relative to the repository root. `line` is the line number in the new version of the file, counted from the `+` start in the diff's `@@` hunk headers, not a line number inside `.code-review-pr.diff` itself. `body` states the rule or the broken behavior in a few sentences. If there is nothing to report, still list the files: {"filesReviewed":["frontend/src/Example.tsx"],"comments":[]}.
