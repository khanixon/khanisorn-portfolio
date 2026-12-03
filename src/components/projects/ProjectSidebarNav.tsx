"use client";

import Link from "next/link";
import { Column, Icon, Row, SmartLink, Text } from "@once-ui-system/core";
import { usePathname } from "next/navigation";
import { resolveLinkIcon, resolveLinkLogo } from "@/utils/iconResolver";
import { BrandMark } from "@/components/BrandMark";

interface Subpage {
  title: string;
  slug: string;
  order: number;
  caseStudyType?: string;
}

function getCaseStudyIcon(caseStudyType?: string, title?: string): string {
  const value = `${caseStudyType || ""} ${title || ""}`.toLowerCase();
  if (value.includes("overview") || value.includes("ภาพรวม")) return "squares";
  if (value.includes("design") || value.includes("ux") || value.includes("ui")) return "design";
  if (value.includes("backend") || value.includes("server") || value.includes("api")) return "server";
  if (value.includes("frontend") || value.includes("development") || value.includes("app")) {
    return "codeBracket";
  }
  return "document";
}

interface ExternalLinkItem {
  label: string;
  url: string;
}

interface ProjectSidebarNavProps {
  subpages: Subpage[];
  label?: string;
  externalLinks?: ExternalLinkItem[];
  externalLinksLabel?: string;
}

export function ProjectSidebarNav({
  subpages,
  label = "Case Studies",
  externalLinks = [],
  externalLinksLabel = "Links",
}: ProjectSidebarNavProps) {
  const pathname = usePathname();

  if ((!subpages || subpages.length === 0) && externalLinks.length === 0) {
    return null;
  }

  return (
    <Column as="nav" aria-label="Project navigation" gap="20" fillWidth>
      {subpages.length > 0 && (
        <Column gap="8" fillWidth>
          <Text
            variant="label-default-xs"
            onBackground="neutral-weak"
            style={{
              paddingLeft: "10px",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              opacity: 0.6,
            }}
          >
            {label}
          </Text>

          <Column gap="2" fillWidth>
            {subpages.map((subpage) => {
              const href = `/projects/${subpage.slug}`;
              const isActive = pathname === href || pathname.endsWith(`/${subpage.slug}`);
              const iconName = getCaseStudyIcon(subpage.caseStudyType, subpage.title);
              return (
                <Link
                  key={subpage.slug}
                  href={href}
                  className={`project-sidebar-link${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: "var(--radius-s)",
                    background: "transparent",
                    textDecoration: "none",
                  }}
                >
                  <Row vertical="center" gap="8" className="project-sidebar-link-content">
                    <Icon
                      name={iconName}
                      size="xs"
                      onBackground={isActive ? "brand-weak" : "neutral-weak"}
                      className="project-sidebar-link-icon"
                    />
                    <Text
                      variant="label-strong-m"
                      onBackground={isActive ? "brand-weak" : "neutral-weak"}
                      className="project-sidebar-link-text"
                      style={{ lineHeight: "1.45" }}
                    >
                      {subpage.title}
                    </Text>
                  </Row>
                </Link>
              );
            })}
          </Column>
        </Column>
      )}

      {externalLinks.length > 0 && (
        <Column
          gap="8"
          fillWidth
          paddingTop={subpages.length > 0 ? "16" : "0"}
          style={
            subpages.length > 0
              ? { borderTop: "1px solid var(--neutral-alpha-weak)" }
              : undefined
          }
        >
          <Text
            variant="label-default-xs"
            onBackground="neutral-weak"
            style={{
              paddingLeft: "10px",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              opacity: 0.6,
            }}
          >
            {externalLinksLabel}
          </Text>

          <Column gap="2" fillWidth>
            {externalLinks.map((item, idx) => (
              <SmartLink
                key={`sidebar-ext-${idx}`}
                href={item.url}
                unstyled
                fillWidth
                className="project-sidebar-link"
                style={{
                  display: "block",
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: "var(--radius-s)",
                  background: "transparent",
                  textDecoration: "none",
                }}
              >
                <Row vertical="center" gap="8" className="project-sidebar-link-content">
                  <BrandMark
                    logoSrc={resolveLinkLogo(item.url, item.label)}
                    fallbackIcon={resolveLinkIcon(item.url, item.label)}
                    size={16}
                    className="project-sidebar-link-icon"
                  />
                  <Text
                    variant="label-strong-m"
                    onBackground="neutral-weak"
                    className="project-sidebar-link-text"
                    style={{ lineHeight: "1.45" }}
                  >
                    {item.label}
                  </Text>
                </Row>
              </SmartLink>
            ))}
          </Column>
        </Column>
      )}
    </Column>
  );
}
