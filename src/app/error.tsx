"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, Home, AlertTriangle } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Radiant Error Boundary]", error);
  }, [error]);

  return (
    <section className="min-h-[70dvh] flex items-center justify-center bg-[#FBFBFA] px-5 py-16">
      <div className="w-full max-w-lg rounded-lg border border-[#E4E4E0] bg-white p-8 shadow-xs space-y-5">
        <div className="inline-flex items-center gap-2 rounded bg-red-50 border border-red-200 px-3 py-1 text-xs font-mono font-semibold text-red-700">
          <AlertTriangle className="w-3.5 h-3.5" />
          TEMPORARY ERROR
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold tracking-tight text-[#141A21]">
            Something interrupted this page
          </h1>
          <p className="text-sm text-stone-600 leading-relaxed">
            Please retry loading the page. Your Quote List and saved data remain intact.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-md bg-[#141A21] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#C24D00] active:scale-[0.98] transition-[background-color,transform] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#141A21] hover:border-[#141A21] active:scale-[0.98] transition-[border-color,transform]"
          >
            <Home className="w-4 h-4" />
            Go to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
