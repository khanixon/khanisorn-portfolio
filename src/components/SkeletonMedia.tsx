"use client";

import React, { useCallback, useState } from "react";
import { Media, type MediaProps } from "@once-ui-system/core";

/**
 * Wraps Once UI <Media> with a shimmer skeleton overlay that clears
 * as soon as the underlying image finishes loading (works with lazy loading & cached images).
 */
export function SkeletonMedia({
  style,
  radius,
  aspectRatio,
  ...props
}: MediaProps) {
  const [loaded, setLoaded] = useState(false);

  const attachLoadListeners = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    const img = node.querySelector("img");
    if (!img) {
      setLoaded(true);
      return;
    }
    if (img.complete && img.naturalWidth > 0) {
      setLoaded(true);
      return;
    }
    const handleDone = () => setLoaded(true);
    img.addEventListener("load", handleDone, { once: true });
    img.addEventListener("error", handleDone, { once: true });
  }, []);

  return (
    <div
      ref={attachLoadListeners}
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        borderRadius: radius ? `var(--radius-${radius})` : undefined,
        aspectRatio: aspectRatio || undefined,
      }}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="skeleton-shimmer"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
      )}
      <Media
        {...props}
        radius={radius}
        aspectRatio={aspectRatio}
        style={{
          ...style,
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.25s ease",
        }}
      />
    </div>
  );
}

/**
 * Lazy-loaded <img> with a shimmer skeleton placeholder while loading.
 */
export function SkeletonImage({
  style,
  className,
  loading = "lazy",
  onLoad,
  onError,
  ...props
}: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [loaded, setLoaded] = useState(false);

  const handleRef = useCallback((img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  return (
    <div
      style={{
        position: "relative",
        width: style?.width || "100%",
        maxWidth: style?.maxWidth,
        borderRadius: style?.borderRadius,
        overflow: "hidden",
        alignSelf: style?.alignSelf,
      }}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="skeleton-shimmer"
          style={{
            position: "absolute",
            inset: 0,
            minHeight: "140px",
            borderRadius: style?.borderRadius,
            pointerEvents: "none",
          }}
        />
      )}
      <img
        {...props}
        ref={handleRef}
        loading={loading}
        className={className}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          setLoaded(true);
          onError?.(e);
        }}
        style={{
          ...style,
          opacity: loaded ? (style?.opacity ?? 1) : 0,
          transition: "opacity 0.25s ease",
        }}
      />
    </div>
  );
}
