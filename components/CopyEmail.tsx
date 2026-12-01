"use client";

import { useEffect, useRef, useState } from "react";

export function CopyEmail({ email, copy, copied: copiedLabel }: { email: string; copy: string; copied: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // cliques repetidos reiniciam a contagem em vez de empilhar timers
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      className="copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setCopied(false), 2000);
        } catch {}
      }}
    >
      <span aria-live="polite">{copied ? copiedLabel : copy}</span>
    </button>
  );
}
