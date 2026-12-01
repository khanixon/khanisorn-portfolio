"use client";

import React from "react";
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
}

const TableOfContents: React.FC<TableOfContentsProps> = ({
  structure,
  about,
  label = "On this page",
}) => {
  const scrollTo = (id: string, offset: number) => {
    const element = document.getElementById(id);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  if (!about.tableOfContent.display) return null;

  return (
    <Column gap="16" fillWidth paddingTop="4">
      <Text
        variant="label-default-xs"
        onBackground="neutral-weak"
        style={{ letterSpacing: "0.06em", textTransform: "uppercase" }}
      >
        {label}
      </Text>
      {structure
        .filter((section) => section.display)
        .map((section, sectionIndex) => (
          <Column key={sectionIndex} gap="12">
            <Flex
              className={styles.hover}
              gap="12"
              vertical="center"
              style={{ cursor: "pointer" }}
              onClick={() => scrollTo(section.title, 80)}
            >
              <Icon name={(section.icon as any) || "document"} size="s" onBackground="neutral-weak" />
              <Text variant="body-strong-s" style={{ color: "var(--link-color)" }}>
                {section.title}
              </Text>
            </Flex>
            {about.tableOfContent.subItems && (
              <Column gap="8" paddingLeft="32">
                {section.items.map((item, itemIndex) => (
                  <Flex
                    l={{ hide: true }}
                    key={itemIndex}
                    style={{ cursor: "pointer", opacity: 0.7 }}
                    className={styles.hover}
                    gap="12"
                    vertical="center"
                    onClick={() => scrollTo(item, 80)}
                  >
                    <Text variant="body-default-s">{item}</Text>
                  </Flex>
                ))}
              </Column>
            )}
          </Column>
        ))}
    </Column>
  );
};

export default TableOfContents;
