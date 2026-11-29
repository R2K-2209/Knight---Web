"use client";

import { useSyncExternalStore } from "react";

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

let booted = false;
let scheduled = false;
const listeners = new Set<() => void>();

function notifyBooted() {
  booted = true;
  for (const listener of listeners) {
    listener();
  }
}

function scheduleBoot(timeoutMs: number) {
  if (booted || scheduled || typeof window === "undefined") {
    return;
  }
  scheduled = true;
  const win = window as IdleWindow;

  if (typeof win.requestIdleCallback === "function") {
    win.requestIdleCallback(notifyBooted, { timeout: timeoutMs });
  } else {
    window.setTimeout(notifyBooted, 90);
  }
}

/**
 * Defers heavy WebGL initialization until after First Contentful Paint via requestIdleCallback
 * without synchronous setState inside useEffect.
 */
export function usePostPaintBoot(timeoutMs = 350): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      listeners.add(onStoreChange);
      scheduleBoot(timeoutMs);
      return () => {
        listeners.delete(onStoreChange);
      };
    },
    () => booted,
    () => false,
  );
}
