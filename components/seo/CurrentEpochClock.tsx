"use client";

import React, { useState, useEffect } from "react";
import { Clock, Copy, Check } from "lucide-react";

export const CurrentEpochClock: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [timestamp, setTimestamp] = useState<number>(0);
  const [copiedField, setCopiedField] = useState<"seconds" | "ms" | null>(null);

  useEffect(() => {
    setMounted(true);
    setTimestamp(Date.now());
    const interval = setInterval(() => {
      setTimestamp(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const copyToClipboard = async (text: string, field: "seconds" | "ms") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback
    }
  };

  const seconds = timestamp ? Math.floor(timestamp / 1000) : 0;
  const isoUtc = timestamp ? new Date(timestamp).toUTCString() : "";
  const isoLocal = timestamp ? new Date(timestamp).toLocaleString() : "";

  return (
    <section aria-labelledby="live-epoch-clock-heading" className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
            <Clock size={16} />
          </div>
          <div>
            <h2
              id="live-epoch-clock-heading"
              className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight"
            >
              Current Unix Epoch Time (Live Clock)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Real-time POSIX counter updating every second in your browser
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Live Ticking</span>
        </div>
      </div>

      {/* Reserved space container to prevent layout shift and hydration mismatches */}
      <div className="min-h-[140px] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-slate-900/50 shadow-subtle flex flex-col justify-between">
        {!mounted ? (
          <div className="space-y-4 animate-pulse">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="h-16 rounded-xl bg-slate-100 dark:bg-slate-800/60" />
              <div className="h-16 rounded-xl bg-slate-100 dark:bg-slate-800/60" />
            </div>
            <div className="h-4 w-2/3 rounded bg-slate-100 dark:bg-slate-800/60" />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Epoch Seconds */}
              <div className="p-3.5 rounded-xl border border-slate-200/70 dark:border-slate-800/70 bg-slate-50/80 dark:bg-slate-950/40 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                    Epoch Seconds (10 digits)
                  </span>
                  <span className="font-mono text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400 tracking-tight">
                    {seconds}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(seconds.toString(), "seconds")}
                  aria-label="Copy current epoch seconds"
                  className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors shadow-2xs"
                >
                  {copiedField === "seconds" ? (
                    <Check size={16} className="text-emerald-500" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>

              {/* Epoch Milliseconds */}
              <div className="p-3.5 rounded-xl border border-slate-200/70 dark:border-slate-800/70 bg-slate-50/80 dark:bg-slate-950/40 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                    Epoch Milliseconds (13 digits)
                  </span>
                  <span className="font-mono text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {timestamp}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(timestamp.toString(), "ms")}
                  aria-label="Copy current epoch milliseconds"
                  className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors shadow-2xs"
                >
                  {copiedField === "ms" ? (
                    <Check size={16} className="text-emerald-500" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400">
              <div className="truncate">
                <span className="font-medium text-slate-700 dark:text-slate-300">UTC: </span>
                <span className="font-mono">{isoUtc}</span>
              </div>
              <div className="truncate">
                <span className="font-medium text-slate-700 dark:text-slate-300">Your Local Time: </span>
                <span className="font-mono">{isoLocal}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
