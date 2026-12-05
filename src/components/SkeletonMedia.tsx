"use client";

import React, { useCallback, useState } from "react";
import { Media, type MediaProps } from "@once-ui-system/core";
import { ImageZoomDialog } from "@/components/ImageZoomDialog";

/** Session-level cache of already loaded/decoded image URLs to avoid shimmer flashes on navigation. */
const loadedSrcCache = new Set<string>();
const inFlightPreloads = new Set<string>();

/** Preloads and decodes an image in the background so subsequent renders appear immediately. */
export function preloadImage(src?: string) {
  if (typeof window === "undefined" || !src) return;
  if (loadedSrcCache.has(src) || inFlightPreloads.has(src)) return;
  if (/\.(mp4|webm|mov)(\?.*)?$/i.test(src)) return;

  inFlightPreloads.add(src);
  const img = new window.Image();
  img.decoding = "async";
  img.src = src;

  const markDone = () => {
    inFlightPreloads.delete(src);
    loadedSrcCache.add(src);
  };

  if (img.complete && img.naturalWidth > 0) {
    img.decode?.().catch(() => {}).finally(markDone);
    return;
  }

  img.onload = () => {
    img.decode?.().catch(() => {}).finally(markDone);
  };
  img.onerror = () => {
    inFlightPreloads.delete(src);
  };
}

/**
 * Wraps Once UI <Media> with a shimmer skeleton overlay that clears
 * as soon as the underlying image finishes loading (works with lazy loading & cached images).
 * When `enlarge` is enabled on images, opens an interactive zoomable dialog instead of
 * Once UI's in-place enlarge.
 */
export function SkeletonMedia({
  style,
  radius,
  aspectRatio,
  enlarge,
  src,
  alt,
  ...props
}: MediaProps) {
  const imageSrc = typeof src === "string" ? src : undefined;
  const isVideo = Boolean(imageSrc && /\.(mp4|webm|mov)(\?.*)?$/i.test(imageSrc));
  const canZoom = Boolean(enlarge && imageSrc && !isVideo);

  const [loaded, setLoaded] = useState(() => Boolean(imageSrc && loadedSrcCache.has(imageSrc)));
  const [zoomOpen, setZoomOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  const attachLoadListeners = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) return;
      const img = node.querySelector("img");
      if (!img) {
        setLoaded(true);
        return;
      }
      if (img.complete && img.naturalWidth > 0) {
        if (imageSrc) loadedSrcCache.add(imageSrc);
        setLoaded(true);
        return;
      }
      const handleDone = () => {
        if (imageSrc) loadedSrcCache.add(imageSrc);
        setLoaded(true);
      };
      img.addEventListener("load", handleDone, { once: true });
      img.addEventListener("error", handleDone, { once: true });
    },
    [imageSrc],
  );

  return (
    <>
      <div
        ref={attachLoadListeners}
        role={canZoom ? "button" : undefined}
        tabIndex={canZoom ? 0 : undefined}
        aria-label={canZoom ? `Zoom image${alt ? `: ${alt}` : ""}` : undefined}
        onClick={canZoom ? () => setZoomOpen(true) : undefined}
        onKeyDown={
          canZoom
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setZoomOpen(true);
                }
              }
            : undefined
        }
        onMouseEnter={canZoom ? () => setHovered(true) : undefined}
        onMouseLeave={canZoom ? () => setHovered(false) : undefined}
        style={{
          position: "relative",
          width: "100%",
          overflow: "hidden",
          borderRadius: radius ? `var(--radius-${radius})` : undefined,
          aspectRatio: aspectRatio || undefined,
          cursor: canZoom ? "pointer" : undefined,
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
          src={src}
          alt={alt}
          enlarge={isVideo ? enlarge : false}
          radius={radius}
          aspectRatio={aspectRatio}
          style={{
            ...style,
            cursor: canZoom ? "pointer" : style?.cursor,
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.25s ease",
          }}
        />
        {canZoom && loaded && (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              right: "10px",
              bottom: "10px",
              zIndex: 2,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "28px",
              height: "28px",
              borderRadius: "999px",
              background: "rgba(14, 16, 23, 0.72)",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              color: "#f6f5f8",
              pointerEvents: "none",
              opacity: hovered ? 1 : 0,
              transform: hovered ? "scale(1)" : "scale(0.92)",
              transition: "opacity 0.18s ease, transform 0.18s ease",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
              <line x1="11" y1="8" x2="11" y2="14" />
              <line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </div>
        )}
      </div>

      {canZoom && imageSrc && (
        <ImageZoomDialog
          open={zoomOpen}
          src={imageSrc}
          alt={alt}
          onClose={() => setZoomOpen(false)}
        />
      )}
    </>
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
  src,
  ...props
}: React.ImgHTMLAttributes<HTMLImageElement>) {
  const imageSrc = typeof src === "string" ? src : undefined;
  const [loaded, setLoaded] = useState(() => Boolean(imageSrc && loadedSrcCache.has(imageSrc)));

  const handleRef = useCallback(
    (img: HTMLImageElement | null) => {
      if (img && img.complete && img.naturalWidth > 0) {
        if (imageSrc) loadedSrcCache.add(imageSrc);
        setLoaded(true);
      }
    },
    [imageSrc],
  );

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
        src={src}
        ref={handleRef}
        loading={loading}
        className={className}
        onLoad={(e) => {
          if (imageSrc) loadedSrcCache.add(imageSrc);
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
