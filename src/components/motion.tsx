import { useEffect, useState } from "react";

export function Terminal({ text }: { text: string }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCount(text.length);
      setDone(true);
      return;
    }
    setCount(0);
    setDone(false);
    let i = 0;
    const id = window.setInterval(() => {
      i += 2;
      if (i >= text.length) {
        setCount(text.length);
        setDone(true);
        window.clearInterval(id);
        return;
      }
      setCount(i);
    }, 18);
    return () => window.clearInterval(id);
  }, [text]);

  return (
    <pre className="min-h-28 overflow-x-auto border-t border-border px-4 py-4 font-mono text-xs leading-relaxed text-muted">
      {text.slice(0, count)}
      <span className={done ? "caret" : "caret"} aria-hidden="true" />
    </pre>
  );
}
