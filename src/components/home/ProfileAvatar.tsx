"use client";

import { useEffect, useState } from "react";
import { Avatar } from "@once-ui-system/core";

export function ProfileAvatar({
  cartoonSrc,
  realSrc,
  alt,
}: {
  cartoonSrc: string;
  realSrc: string;
  alt: string;
}) {
  const [showReal, setShowReal] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [imagesReady, setImagesReady] = useState(false);

  // Preload and decode both avatars upfront so flipping is instant with zero flicker
  useEffect(() => {
    let cancelled = false;
    const preload = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new window.Image();
        img.decoding = "sync";
        img.src = src;
        if (img.complete) {
          img.decode?.().catch(() => {}).finally(() => resolve());
          return;
        }
        img.onload = () => {
          img.decode?.().catch(() => {}).finally(() => resolve());
        };
        img.onerror = () => resolve();
      });

    Promise.all([preload(realSrc), preload(cartoonSrc)]).then(() => {
      if (!cancelled) setImagesReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, [realSrc, cartoonSrc]);

  return (
    <button
      type="button"
      onClick={() => setShowReal((prev) => !prev)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={alt}
      aria-pressed={showReal}
      title={showReal ? "Click to show cartoon avatar" : "Click to show real photo"}
      style={{
        position: "relative",
        display: "inline-flex",
        padding: 0,
        border: "none",
        background: "transparent",
        cursor: "pointer",
        perspective: "900px",
      }}
    >
      {/* 3D Flip Coin Avatar (both images stay mounted & pre-decoded for instant swap) */}
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          transformStyle: "preserve-3d",
          transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
          transform: showReal ? "rotateY(0deg)" : "rotateY(180deg)",
        }}
      >
        {!imagesReady && (
          <div
            aria-hidden="true"
            className="skeleton-shimmer"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "999px",
              pointerEvents: "none",
            }}
          />
        )}
        <div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            display: "inline-flex",
          }}
        >
          <Avatar src={realSrc} size="xl" />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            display: "inline-flex",
          }}
        >
          <Avatar src={cartoonSrc} size="xl" />
        </div>
      </div>

      {/* Mini preview thumbnail at bottom-right (both images kept mounted) */}
      <span
        aria-hidden="true"
        className={!imagesReady ? "skeleton-shimmer" : undefined}
        style={{
          position: "absolute",
          bottom: "0px",
          right: "-2px",
          width: "48px",
          height: "48px",
          borderRadius: "999px",
          overflow: "hidden",
          border: "3px solid var(--static-white)",
          background: "var(--surface-background)",
          transform: isHovered ? "translate(-3px, -3px)" : "translate(0, 0)",
          transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
          display: "block",
          zIndex: 2,
        }}
      >
        <img
          src={cartoonSrc}
          alt=""
          loading="eager"
          decoding="sync"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: showReal ? 1 : 0,
            transition: "opacity 0.2s ease",
          }}
        />
        <img
          src={realSrc}
          alt=""
          loading="eager"
          decoding="sync"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: showReal ? 0 : 1,
            transition: "opacity 0.2s ease",
          }}
        />
      </span>
    </button>
  );
}
