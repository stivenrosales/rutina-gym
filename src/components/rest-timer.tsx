"use client";

import { useState, useEffect, useCallback, useRef } from "react";

function parseRestSeconds(rest: string): number {
  const rangeMatch = rest.match(/(\d+)-(\d+)\s*min/);
  if (rangeMatch) return parseInt(rangeMatch[1]) * 60;
  const minMatch = rest.match(/(\d+)\s*min/);
  if (minMatch) return parseInt(minMatch[1]) * 60;
  const segMatch = rest.match(/(\d+)\s*seg/);
  if (segMatch) return parseInt(segMatch[1]);
  return 90;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function RestTimer({ rest }: { rest: string }) {
  const totalSeconds = parseRestSeconds(rest);
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const active = running || secondsLeft !== totalSeconds;

  const stop = useCallback(() => {
    setRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);

  const reset = useCallback(() => {
    stop();
    setSecondsLeft(totalSeconds);
  }, [stop, totalSeconds]);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          stop();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, stop]);

  const toggle = () => {
    if (secondsLeft === 0) {
      reset();
    } else if (running) {
      stop();
    } else {
      setRunning(true);
    }
  };

  const done = secondsLeft === 0;

  return (
    <span className="inline-flex items-center gap-1">
      <button
        onClick={toggle}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono transition-all select-none ${
          done
            ? "bg-primary text-primary-foreground animate-pulse"
            : running
            ? "bg-primary/15 text-primary"
            : "bg-muted text-muted-foreground hover:bg-muted/80"
        }`}
      >
        {running && (
          <span className="relative h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-40" />
            <span className="relative block h-2 w-2 rounded-full bg-primary" />
          </span>
        )}
        {done ? "Listo!" : formatTime(secondsLeft)}
      </button>
      {active && (
        <button
          onClick={reset}
          className="h-5 w-5 rounded-full bg-muted text-muted-foreground hover:bg-destructive/15 hover:text-destructive flex items-center justify-center text-xs transition-colors"
          title="Reiniciar"
        >
          ✕
        </button>
      )}
    </span>
  );
}
