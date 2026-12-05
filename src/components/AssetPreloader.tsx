"use client";

import { useEffect } from "react";
import { preloadImage } from "@/components/SkeletonMedia";

const CORE_ASSETS = [
  "/images/backgrounds/bg-dark.jpeg",
  "/images/avatars/real-profile.webp",
  "/images/avatars/cartoon-profile.webp",
];

/**
 * Quietly preloads & decodes shared site assets during browser idle time
 * so route transitions and card renders feel instantaneous.
 */
export function AssetPreloader({ extraAssets = [] }: { extraAssets?: string[] }) {
  useEffect(() => {
    const assets = [...CORE_ASSETS, ...extraAssets];
    const run = () => {
      for (const src of assets) {
        preloadImage(src);
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(run, { timeout: 1500 });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(run, 300);
    return () => window.clearTimeout(timer);
  }, [extraAssets]);

  return null;
}
