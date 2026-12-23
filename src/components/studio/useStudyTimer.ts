"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";

export type TimerMode = "up" | "down";

/** Stopwatch / countdown that re-renders once a second instead of on every tick. */
export function useStudyTimer({ initialTarget, onExpire }: { initialTarget?: number; onExpire: () => void }) {
  const [mode, setMode] = useState<TimerMode>(initialTarget ? "down" : "up");
  const [target, setTarget] = useState(initialTarget ?? 900);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  /** Exact seconds banked before the current run, and when that run began. */
  const clock = useRef({ banked: 0, startedAt: 0 });

  const tick = useEffectEvent(() => {
    const now = clock.current.banked + (performance.now() - clock.current.startedAt) / 1000;
    if (mode === "down" && now >= target) {
      clock.current.banked = target;
      setElapsed(target);
      setRunning(false);
      onExpire();
      return;
    }
    setElapsed(Math.floor(now));
  });

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => tick(), 200);
    return () => window.clearInterval(id);
  }, [running]);

  function reset() {
    clock.current = { banked: 0, startedAt: 0 };
    setRunning(false);
    setElapsed(0);
  }

  function toggle() {
    if (running) {
      clock.current.banked += (performance.now() - clock.current.startedAt) / 1000;
      setElapsed(Math.floor(clock.current.banked));
      setRunning(false);
      return;
    }
    // A finished countdown starts over rather than expiring again at once.
    if (mode === "down" && clock.current.banked >= target) {
      clock.current.banked = 0;
      setElapsed(0);
    }
    clock.current.startedAt = performance.now();
    setRunning(true);
  }

  return {
    mode,
    target,
    elapsed,
    running,
    shown: mode === "down" ? Math.max(0, target - elapsed) : elapsed,
    toggle,
    reset,
    changeMode: (m: TimerMode) => {
      setMode(m);
      reset();
    },
    changeTarget: (seconds: number) => {
      setTarget(seconds);
      reset();
    },
  };
}
