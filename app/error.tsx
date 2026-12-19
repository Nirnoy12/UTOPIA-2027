"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("UTOPIA 2K27 route recovery:", error);
  }, [error]);

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-bg px-4 py-28 text-ink">
      <div className="w-full max-w-lg rounded-[2rem] border-2 border-[#18110f] bg-[#fffaf1] p-8 text-center shadow-[6px_6px_0_#d9381e] sm:p-10">
        <span className="inline-block rounded-full bg-[#1b1514] px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#f5b841]">
          UTOPIA 2K27 · MCKVIE
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-[#18110f] sm:text-4xl">
          Stage Display Interrupted
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#18110f]/75">
          A browser graphics or client glitch interrupted this view. You can reload the section cleanly or return to the main festival page.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#fcf6ea] shadow-[0_10px_24px_rgba(217,56,30,0.28)] transition-transform hover:-translate-y-0.5"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border-2 border-[#18110f] bg-[#1b1514] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#fcf6ea] transition-colors hover:border-[#d9381e] hover:bg-[#d9381e]"
          >
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
