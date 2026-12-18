'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';

export function ArticleCopyButton({ text, children }: { text: string; children: ReactNode }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return <button type="button" onClick={copy} aria-label={copied ? 'Code copied' : 'Copy code to clipboard'}>{copied ? 'Copied' : children}</button>;
}
