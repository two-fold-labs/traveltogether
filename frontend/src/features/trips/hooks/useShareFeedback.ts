import { useEffect, useRef, useState } from 'react';

const FEEDBACK_RESET_MS = 2000;

type CodeFeedback = 'copied' | 'failed';
type LinkFeedback = 'shared' | 'copied' | 'failed';

type Feedback =
  | { target: 'code'; status: CodeFeedback }
  | { target: 'link'; status: LinkFeedback };

const CODE_LABELS: Record<CodeFeedback, string> = {
  copied: 'Copied',
  failed: "Couldn't copy",
};

const LINK_LABELS: Record<LinkFeedback, string> = {
  shared: 'Shared',
  copied: 'Link copied',
  failed: "Couldn't share",
};

const isAbort = (error: unknown) =>
  error instanceof DOMException && error.name === 'AbortError';

/**
 * Copy-a-code and share-a-link actions with short-lived button feedback.
 * Returns labels rather than a query/mutation result: this is UI state only.
 * Sharing falls back to copying the link when `navigator.share` is missing
 * or fails, and reports that as "Link copied", not "Shared".
 */
const useShareFeedback = () => {
  const [feedback, setFeedback] = useState<Feedback | undefined>();
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(
    () => () => {
      clearTimeout(timerRef.current);
    },
    [],
  );

  const flash = (next: Feedback) => {
    clearTimeout(timerRef.current);
    setFeedback(next);
    timerRef.current = setTimeout(
      () => setFeedback(undefined),
      FEEDBACK_RESET_MS,
    );
  };

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      flash({ target: 'code', status: 'copied' });
    } catch {
      flash({ target: 'code', status: 'failed' });
    }
  };

  const shareLink = async (data: { title: string; url: string }) => {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(data);
        flash({ target: 'link', status: 'shared' });

        return;
      } catch (error) {
        if (isAbort(error)) {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(data.url);
      flash({ target: 'link', status: 'copied' });
    } catch {
      flash({ target: 'link', status: 'failed' });
    }
  };

  const codeStatus = feedback?.target === 'code' ? feedback.status : undefined;
  const linkStatus = feedback?.target === 'link' ? feedback.status : undefined;

  return {
    copyCode,
    shareLink,
    codeLabel: codeStatus && CODE_LABELS[codeStatus],
    linkLabel: linkStatus && LINK_LABELS[linkStatus],
    codeSucceeded: codeStatus === 'copied',
    linkSucceeded: linkStatus === 'shared' || linkStatus === 'copied',
  };
};

export { useShareFeedback };
