"use client";

import React, { useMemo, useEffect, useState } from "react";
import { Column, Flex, Text, Icon } from "@once-ui-system/core";
import { slugify as transliterate } from "transliteration";

function slugify(str: string): string {
  const strWithAnd = str.replace(/&/g, " and ");
  return transliterate(strWithAnd, {
    lowercase: true,
    separator: "-",
  }).replace(/\-\-+/g, "-");
}

interface ProjectTableOfContentsProps {
  content: string;
}

interface Heading {
  title: string;
  slug: string;
  level: number;
}

export function ProjectTableOfContents({ content }: ProjectTableOfContentsProps) {
  const [activeSlug, setActiveSlug] = useState<string>("");

  const headings = useMemo(() => {
    const lines = content.split("\n");
    const foundHeadings: Heading[] = [];
    
    // Simple regex to match ## and ### headings, ignoring inside code blocks
    let inCodeBlock = false;
    for (const line of lines) {
      if (line.trim().startsWith("```")) {
        inCodeBlock = !inCodeBlock;
      }
      if (!inCodeBlock) {
        const match = line.match(/^#\s+(.+)$/);
        if (match) {
          let title = match[1].trim();
          if (title === "School Transport" || title === "eZView Lite") {
             title = "Overview";
          }
          const slug = slugify(match[1].trim());
          foundHeadings.push({ title, slug, level: 1 });
        }
      }
    }
    return foundHeadings;
  }, [content]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSlug(entry.target.id);
          }
        });
      },
      { rootMargin: "0px 0px -80% 0px" }
    );

    headings.forEach((heading) => {
      const element = document.getElementById(heading.slug);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [headings]);

  const scrollTo = (id: string, offset: number) => {
    const element = document.getElementById(id);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSlug(id);
    }
  };

  if (headings.length === 0) return null;

  return (
    <Column gap="8" paddingTop="m">
      <Text variant="heading-strong-xs" onBackground="neutral-weak" marginBottom="16">
        Sections
      </Text>
      {headings.map((heading, index) => (
        <Flex
          key={index}
          cursor="interactive"
          gap="12"
          vertical="center"
          paddingY="8"
          onClick={() => scrollTo(heading.slug, 80)}
          style={{
            opacity: activeSlug === heading.slug ? 1 : 0.7,
            transition: "opacity 0.2s ease",
            borderLeft: activeSlug === heading.slug ? "2px solid var(--brand-solid-strong)" : "2px solid transparent",
            paddingLeft: "16px"
          }}
        >
          <Text
            variant="label-strong-m"
            onBackground={activeSlug === heading.slug ? "brand-strong" : "neutral-medium"}
          >
            {heading.title}
          </Text>
        </Flex>
      ))}
    </Column>
  );
}
