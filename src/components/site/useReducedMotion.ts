"use client";

import { useSyncExternalStore } from "react";

const Q = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(Q);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** true/false in the browser; null while rendering on the server (before we know). */
export function useReducedMotion(): boolean | null {
  return useSyncExternalStore(subscribe, () => window.matchMedia(Q).matches, () => null);
}
