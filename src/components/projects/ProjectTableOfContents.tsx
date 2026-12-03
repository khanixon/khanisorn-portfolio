"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Column, Flex, Row, Text } from "@once-ui-system/core";
import styles from "@/components/home/home.module.scss";

interface SubHeadingItem {
  id: string;
  text: string;
}

interface SectionItem {
  id: string;
  text: string;
  children: SubHeadingItem[];
}

function formatTocLabel(raw: string): string {
  const shortened = raw.replace(/\s*\([^)]*\)\s*$/, "").trim();
  return shortened || raw;
}

function SubHeadingList({
  children,
  activeId,
  onSelect,
}: {
  children: SubHeadingItem[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const [indicator, setIndicator] = useState<{
    top: number;
    height: number;
    visible: boolean;
    animate: boolean;
  }>({ top: 0, height: 0, visible: false, animate: false });

  useLayoutEffect(() => {
    const activeEl = activeId ? itemRefs.current[activeId] : null;
    if (!activeEl) {
      setIndicator((prev) => (prev.visible ? { ...prev, visible: false, animate: false } : prev));
      return;
    }

    setIndicator((prev) => ({
      top: activeEl.offsetTop + 2,
      height: Math.max(14, activeEl.offsetHeight - 4),
      visible: true,
      animate: prev.visible,
    }));
  }, [activeId, children]);

  return (
    <div
      ref={listRef}
      style={{
        position: "relative",
        marginLeft: "18px",
        paddingLeft: "12px",
        borderLeft: "1px solid var(--neutral-alpha-medium)",
      }}
    >
      {indicator.visible && (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "-1px",
            top: 0,
            transform: `translate3d(0, ${indicator.top}px, 0)`,
            height: `${indicator.height}px`,
            width: "2px",
            background: "var(--brand-on-background-weak)",
            opacity: 0.75,
            borderRadius: "2px",
            pointerEvents: "none",
            willChange: "transform, height",
            transition: indicator.animate
              ? "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), height 0.25s cubic-bezier(0.22, 1, 0.36, 1)"
              : "none",
          }}
        />
      )}
      <Column gap="8" fillWidth>
        {children.map((sub) => {
          const isSubActive = activeId === sub.id;
          return (
            <Flex
              key={sub.id}
              ref={(el) => {
                itemRefs.current[sub.id] = el;
              }}
              className={`${styles.hover} ${isSubActive ? styles.active : ""}`}
              vertical="center"
              style={{ cursor: "pointer" }}
              onClick={() => onSelect(sub.id)}
            >
              <Text
                variant="label-default-s"
                onBackground={isSubActive ? "brand-weak" : "neutral-weak"}
                style={{
                  fontFamily: "var(--font-heading)",
                  lineHeight: "1.45",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {sub.text}
              </Text>
            </Flex>
          );
        })}
      </Column>
    </div>
  );
}

export function ProjectTableOfContents({
  label = "On this page",
}: {
  label?: string;
}) {
  const [sections, setSections] = useState<SectionItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});
  const isProgrammaticScrollRef = useRef<boolean>(false);
  const scrollUnlockTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll("article h2[id], article h3[id]"),
    ) as HTMLElement[];

    const grouped: SectionItem[] = [];
    const flatIds: string[] = [];

    for (const el of elements) {
      const id = el.id;
      const rawText = el.textContent?.trim() || "";
      if (!id || !rawText) continue;

      const text = rawText;
      const level = el.tagName.toLowerCase();

      if (level === "h2") {
        grouped.push({ id, text, children: [] });
        flatIds.push(id);
      } else if (level === "h3" && grouped.length > 0) {
        grouped[grouped.length - 1].children.push({ id, text });
        flatIds.push(id);
      }
    }

    setSections(grouped);
    if (flatIds.length > 0) {
      setActiveId(flatIds[0]);
    }

    if (flatIds.length === 0) return;

    const handleScroll = () => {
      if (isProgrammaticScrollRef.current) return;

      const scrollY = window.scrollY + 140;
      let current = flatIds[0];
      for (const id of flatIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollY) {
            current = id;
          }
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    const handleScrollEnd = () => {
      isProgrammaticScrollRef.current = false;
      if (scrollUnlockTimerRef.current !== null) {
        window.clearTimeout(scrollUnlockTimerRef.current);
        scrollUnlockTimerRef.current = null;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("scrollend", handleScrollEnd, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollend", handleScrollEnd);
      if (scrollUnlockTimerRef.current !== null) {
        window.clearTimeout(scrollUnlockTimerRef.current);
      }
    };
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      isProgrammaticScrollRef.current = true;
      if (scrollUnlockTimerRef.current !== null) {
        window.clearTimeout(scrollUnlockTimerRef.current);
      }
      scrollUnlockTimerRef.current = window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
        scrollUnlockTimerRef.current = null;
      }, 1500);

      const offsetPosition = element.getBoundingClientRect().top + window.scrollY - 96;
      setActiveId(id);
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const toggleSection = (id: string) => {
    setCollapsedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  if (sections.length === 0) return null;

  return (
    <Column gap="12" fillWidth paddingTop="4">
      <Text
        variant="label-default-xs"
        onBackground="neutral-weak"
        style={{
          fontSize: "0.75rem",
          fontWeight: 600,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          opacity: 0.6,
        }}
      >
        {label}
      </Text>

      <Column gap="12" fillWidth>
        {sections.map((section) => {
          const isSectionActive =
            activeId === section.id ||
            section.children.some((c) => c.id === activeId);
          const hasChildren = section.children.length > 0;
          const isOpen = !collapsedIds[section.id];

          return (
            <Column key={section.id} gap="8" fillWidth>
              <Row fillWidth vertical="center" gap="4">
                {hasChildren ? (
                  <button
                    type="button"
                    aria-label={isOpen ? "Collapse section" : "Expand section"}
                    aria-expanded={isOpen}
                    onClick={() => toggleSection(section.id)}
                    style={{
                      background: "transparent",
                      border: "none",
                      padding: 0,
                      width: "14px",
                      height: "14px",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: isSectionActive
                        ? "var(--brand-on-background-weak)"
                        : "var(--neutral-on-background-weak)",
                      flexShrink: 0,
                      transition: "transform 0.15s ease, color 0.15s ease",
                      transform: isOpen ? "rotate(0deg)" : "rotate(-90deg)",
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                ) : (
                  <span aria-hidden="true" style={{ width: "14px", flexShrink: 0 }} />
                )}

                <Flex
                  className={`${styles.hover} ${isSectionActive ? styles.active : ""}`}
                  vertical="center"
                  flex={1}
                  style={{ cursor: "pointer", minWidth: 0 }}
                  onClick={() => {
                    scrollTo(section.id);
                    if (hasChildren && !isOpen) {
                      toggleSection(section.id);
                    }
                  }}
                >
                  <Text
                    variant="label-strong-m"
                    onBackground={isSectionActive ? "brand-weak" : "neutral-weak"}
                    style={{
                      lineHeight: "1.45",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {section.text}
                  </Text>
                </Flex>
              </Row>

              {hasChildren && (
                <div
                  className={`accordion-collapse${isOpen ? " is-open" : ""}`}
                  aria-hidden={!isOpen}
                >
                  <div className="accordion-collapse-inner">
                    <SubHeadingList
                      children={section.children}
                      activeId={activeId}
                      onSelect={scrollTo}
                    />
                  </div>
                </div>
              )}
            </Column>
          );
        })}
      </Column>
    </Column>
  );
}
