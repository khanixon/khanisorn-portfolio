"use client";

import React, { useEffect, useState } from "react";
import { Column, Flex, Text, Icon } from "@once-ui-system/core";
import styles from "./home.module.scss";

interface TableOfContentsProps {
  structure: {
    title: string;
    display: boolean;
    items: string[];
    icon?: string;
  }[];
  about: {
    tableOfContent: {
      display: boolean;
      subItems: boolean;
    };
  };
  label?: string;
  collapsedIntroLabel?: string;
}

const TableOfContents: React.FC<TableOfContentsProps> = ({
  structure,
  about,
  label = "On this page",
  collapsedIntroLabel,
}) => {
  const visibleSections = structure.filter((section) => section.display);
  const [activeId, setActiveId] = useState<string>(visibleSections[0]?.title || "");
  const [isContactCollapsed, setIsContactCollapsed] = useState(false);

  useEffect(() => {
    const syncInitial = () => {
      const el = document.querySelector("[data-contact-collapsed]");
      if (el) {
        setIsContactCollapsed(el.getAttribute("data-contact-collapsed") === "true");
      }
    };
    const handleToggle = (e: Event) => {
      const detail = (e as CustomEvent<{ collapsed?: boolean }>).detail;
      if (typeof detail?.collapsed === "boolean") {
        setIsContactCollapsed(detail.collapsed);
      }
    };
    syncInitial();
    window.addEventListener("profile-contact-toggle", handleToggle);
    return () => window.removeEventListener("profile-contact-toggle", handleToggle);
  }, []);

  useEffect(() => {
    const ids = structure.filter((s) => s.display).map((s) => s.title);
    if (ids.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = ids[0];

      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollY) {
            current = id;
          }
        }
      }
      const isAtBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 24;
      if (isAtBottom) {
        current = ids[ids.length - 1];
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [structure]);

  const scrollTo = (id: string, offset: number, scrollToTop = false) => {
    if (scrollToTop) {
      setActiveId(id);
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      setActiveId(id);
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  if (!about.tableOfContent.display) return null;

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
      {visibleSections.map((section, sectionIndex) => {
        const isActive = activeId === section.title;
        const displayTitle =
          sectionIndex === 0 && isContactCollapsed && collapsedIntroLabel
            ? collapsedIntroLabel
            : section.title;
        return (
          <Column key={sectionIndex} gap="12">
            <Flex
              className={`${styles.hover} ${isActive ? styles.active : ""}`}
              gap="12"
              vertical="center"
              style={{ cursor: "pointer" }}
              onClick={() => scrollTo(section.title, 80, sectionIndex === 0)}
            >
              <Icon
                name={(section.icon as any) || "document"}
                size="s"
                onBackground={isActive ? "brand-weak" : "neutral-weak"}
              />
              <Text
                variant="label-strong-m"
                onBackground={isActive ? "brand-weak" : "neutral-weak"}
              >
                {displayTitle}
              </Text>
            </Flex>
            {about.tableOfContent.subItems && (
              <Column gap="8" paddingLeft="32">
                {section.items.map((item, itemIndex) => (
                  <Flex
                    l={{ hide: true }}
                    key={itemIndex}
                    style={{ cursor: "pointer" }}
                    className={styles.hover}
                    gap="12"
                    vertical="center"
                    onClick={() => scrollTo(item, 80)}
                  >
                    <Text variant="body-default-s" onBackground="neutral-weak">
                      {item}
                    </Text>
                  </Flex>
                ))}
              </Column>
            )}
          </Column>
        );
      })}
    </Column>
  );
};

export default TableOfContents;
