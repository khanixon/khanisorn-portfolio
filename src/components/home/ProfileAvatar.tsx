"use client";

import { useState } from "react";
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

  const secondarySrc = showReal ? cartoonSrc : realSrc;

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
      {/* 3D Flip Coin Avatar (both images stay mounted for zero-flicker swap) */}
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          transformStyle: "preserve-3d",
          transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
          transform: showReal ? "rotateY(0deg)" : "rotateY(180deg)",
        }}
      >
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

      {/* Mini preview thumbnail at bottom-right */}
      <span
        aria-hidden="true"
        className="skeleton-shimmer"
        style={{
          position: "absolute",
          bottom: "0px",
          right: "-2px",
          width: "48px",
          height: "48px",
          borderRadius: "999px",
          overflow: "hidden",
          border: "3px solid var(--static-white)",
          transform: isHovered ? "translate(-3px, -3px)" : "translate(0, 0)",
          transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
          display: "block",
          zIndex: 2,
        }}
      >
        <img
          src={secondarySrc}
          alt=""
          loading="lazy"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </span>
    </button>
  );
}
