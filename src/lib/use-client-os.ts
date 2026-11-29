"use client";

import { useSyncExternalStore } from "react";
import { detectClientOS, type PrimaryOS } from "@/config/knight";

const emptySubscribe = () => () => {};
const getClientSnapshot = (): PrimaryOS => detectClientOS(window.navigator.userAgent);
const getServerSnapshot = (): PrimaryOS => "windows";

/**
 * Hydration-safe OS detection hook using useSyncExternalStore (eslint-plugin-react-hooks compliant).
 */
export function useClientOS(): PrimaryOS {
  return useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);
}
