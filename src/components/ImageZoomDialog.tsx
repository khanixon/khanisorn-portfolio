"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface ImageZoomDialogProps {
  open: boolean;
  src: string;
  alt?: string;
  onClose: () => void;
}

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const ZOOM_STEP = 0.5;

export function ImageZoomDialog({
  open,
  src,
  alt,
  onClose,
}: ImageZoomDialogProps) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{
    pointerX: number;
    pointerY: number;
    originX: number;
    originY: number;
  } | null>(null);
  const didDragRef = useRef(false);

  const resetZoom = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  const updateScale = useCallback((next: number) => {
    const clamped = Math.min(MAX_SCALE, Math.max(MIN_SCALE, Number(next.toFixed(2))));
    setScale(clamped);
    if (clamped === 1) {
      setOffset({ x: 0, y: 0 });
    }
  }, []);

  useEffect(() => {
    if (!open) {
      resetZoom();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        setScale((prev) => Math.min(MAX_SCALE, Number((prev + ZOOM_STEP).toFixed(2))));
      } else if (e.key === "-") {
        e.preventDefault();
        setScale((prev) => {
          const next = Math.max(MIN_SCALE, Number((prev - ZOOM_STEP).toFixed(2)));
          if (next === 1) setOffset({ x: 0, y: 0 });
          return next;
        });
      } else if (e.key === "0") {
        e.preventDefault();
        resetZoom();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose, resetZoom]);

  if (!open || typeof document === "undefined") {
    return null;
  }

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    updateScale(scale + delta);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLImageElement>) => {
    if (scale <= 1) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    didDragRef.current = false;
    dragStartRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      originX: offset.x,
      originY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLImageElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.pointerX;
    const dy = e.clientY - dragStartRef.current.pointerY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      didDragRef.current = true;
    }
    setOffset({
      x: dragStartRef.current.originX + dx,
      y: dragStartRef.current.originY + dy,
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (scale > 1) {
      resetZoom();
    } else {
      updateScale(2);
    }
  };

  const iconBtnStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "30px",
    height: "30px",
    borderRadius: "999px",
    border: "none",
    background: "transparent",
    color: "#f6f5f8",
    fontSize: "15px",
    lineHeight: 1,
    cursor: "pointer",
    transition: "background 0.15s ease, opacity 0.15s ease",
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt || "Image preview"}
      onWheel={handleWheel}
      onClick={() => {
        if (!didDragRef.current) onClose();
        didDragRef.current = false;
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(8, 9, 13, 0.88)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        userSelect: "none",
      }}
    >
      {/* Minimal floating close button */}
      <button
        type="button"
        aria-label="Close preview"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        style={{
          position: "fixed",
          top: "16px",
          right: "16px",
          zIndex: 2,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "36px",
          height: "36px",
          borderRadius: "999px",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          background: "rgba(20, 22, 30, 0.72)",
          color: "#f6f5f8",
          fontSize: "15px",
          cursor: "pointer",
        }}
      >
        ✕
      </button>

      {/* Main image */}
      <img
        src={src}
        alt={alt || ""}
        draggable={false}
        onClick={(e) => e.stopPropagation()}
        onDoubleClick={handleDoubleClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          maxWidth: "92vw",
          maxHeight: "88vh",
          objectFit: "contain",
          borderRadius: "8px",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.55)",
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
          transition: isDragging ? "none" : "transform 0.16s ease-out",
          cursor: scale > 1 ? (isDragging ? "grabbing" : "grab") : "zoom-in",
          touchAction: scale > 1 ? "none" : "manipulation",
        }}
      />

      {/* Minimal floating zoom pill at bottom */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "fixed",
          bottom: "16px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
          display: "inline-flex",
          alignItems: "center",
          gap: "2px",
          padding: "4px 6px",
          borderRadius: "999px",
          background: "rgba(20, 22, 30, 0.72)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
        }}
      >
        <button
          type="button"
          aria-label="Zoom out"
          disabled={scale <= MIN_SCALE}
          onClick={() => updateScale(scale - ZOOM_STEP)}
          style={{
            ...iconBtnStyle,
            opacity: scale <= MIN_SCALE ? 0.35 : 1,
            cursor: scale <= MIN_SCALE ? "not-allowed" : "pointer",
          }}
        >
          −
        </button>
        <button
          type="button"
          aria-label="Reset zoom"
          onClick={resetZoom}
          title={scale > 1 ? "Reset to 100%" : undefined}
          style={{
            border: "none",
            background: "transparent",
            color: "#dcdbe3",
            fontSize: "12px",
            fontVariantNumeric: "tabular-nums",
            minWidth: "44px",
            padding: "0 4px",
            cursor: scale > 1 ? "pointer" : "default",
          }}
        >
          {Math.round(scale * 100)}%
        </button>
        <button
          type="button"
          aria-label="Zoom in"
          disabled={scale >= MAX_SCALE}
          onClick={() => updateScale(scale + ZOOM_STEP)}
          style={{
            ...iconBtnStyle,
            opacity: scale >= MAX_SCALE ? 0.35 : 1,
            cursor: scale >= MAX_SCALE ? "not-allowed" : "pointer",
          }}
        >
          +
        </button>
      </div>
    </div>,
    document.body,
  );
}
