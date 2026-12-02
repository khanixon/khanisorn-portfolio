"use client";

import Link from "next/link";
import { Column, Icon, Row, Text } from "@once-ui-system/core";
import { usePathname } from "next/navigation";

interface Subpage {
  title: string;
  slug: string;
  order: number;
}

interface ProjectSidebarNavProps {
  subpages: Subpage[];
}

export function ProjectSidebarNav({ subpages }: ProjectSidebarNavProps) {
  const pathname = usePathname();

  if (!subpages || subpages.length === 0) return null;

  return (
    <Column as="nav" aria-label="Project navigation" gap="4" fillWidth>
      {subpages.map((subpage) => {
        const href = `/projects/${subpage.slug}`;
        const isActive = pathname === href || pathname.endsWith(`/${subpage.slug}`);
        return (
          <Link
            key={subpage.slug}
            href={href}
            className={`project-sidebar-link${isActive ? " is-active" : ""}`}
            aria-current={isActive ? "page" : undefined}
            style={{
              display: "block",
              padding: "10px 14px",
              borderRadius: "var(--radius-s)",
              background: isActive ? "var(--brand-alpha-weak)" : "transparent",
              textDecoration: "none",
            }}
          >
            <Row horizontal="between" vertical="center" gap="8">
              <Text
                variant={isActive ? "label-strong-m" : "label-default-m"}
                onBackground={isActive ? "brand-weak" : "neutral-medium"}
                className="project-sidebar-link-text"
                style={{ lineHeight: "1.45" }}
              >
                {subpage.title}
              </Text>
              <span className="project-sidebar-link-arrow">
                <Icon
                  name="chevronRight"
                  size="xs"
                  onBackground={isActive ? "brand-weak" : "neutral-weak"}
                />
              </span>
            </Row>
          </Link>
        );
      })}
    </Column>
  );
}
