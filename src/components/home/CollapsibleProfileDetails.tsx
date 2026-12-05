"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

interface CollapsibleProfileDetailsProps {
  collapseTriggerId?: string;
  children: ReactNode;
}

export function CollapsibleProfileDetails({
  collapseTriggerId,
  children,
}: CollapsibleProfileDetailsProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [scrollExpanded, setScrollExpanded] = useState(true);
  const [needsCollapse, setNeedsCollapse] = useState(false);

  useEffect(() => {
    const checkViewportFit = () => {
      const container = containerRef.current;
      const inner = innerRef.current;
      const sidebar = container?.closest(".sidebar-window") as HTMLElement | null;
      if (!sidebar || !inner) return;

      // Estimate full expanded height of the sticky profile card + 100px (top 84px + bottom gap)
      const currentInnerHeight = inner.getBoundingClientRect().height;
      const fullInnerHeight = inner.scrollHeight;
      const expandedSidebarHeight =
        sidebar.scrollHeight + Math.max(0, fullInnerHeight - currentInnerHeight);
      setNeedsCollapse(expandedSidebarHeight + 100 > window.innerHeight);
    };

    const handleScroll = () => {
      if (collapseTriggerId) {
        const triggerEl = document.getElementById(collapseTriggerId);
        if (triggerEl) {
          const triggerTop = triggerEl.getBoundingClientRect().top + window.scrollY;
          setScrollExpanded(window.scrollY + 140 < triggerTop);
          return;
        }
      }
      setScrollExpanded(window.scrollY <= 100);
    };

    checkViewportFit();
    handleScroll();
    window.addEventListener("resize", checkViewportFit);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", checkViewportFit);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [collapseTriggerId]);

  const isOpen = !needsCollapse || scrollExpanded;

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("profile-contact-toggle", {
        detail: { collapsed: !isOpen },
      }),
    );
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className={`accordion-collapse profile-details-collapse${isOpen ? " is-open" : ""}`}
      data-contact-collapsed={isOpen ? "false" : "true"}
      aria-hidden={!isOpen}
      style={{ width: "100%" }}
    >
      <div
        ref={innerRef}
        className="accordion-collapse-inner"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
        }}
      >
        {children}
        <div
          style={{
            width: "100%",
            height: "1px",
            background: "var(--neutral-alpha-medium)",
          }}
        />
      </div>
    </div>
  );
}
