"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Column, Heading, Row, SmartLink, Text } from "@once-ui-system/core";
import type { Locale } from "@/utils/i18n";
import { resolveLinkIcon, resolveLinkLogo } from "@/utils/iconResolver";
import { BrandMark } from "@/components/BrandMark";

export interface ShowcaseExternalPreview {
  projectName: string;
  projectType: string;
  category: string;
  label: string;
  url: string;
  host: string;
  caseStudyUrl: string;
  title: string;
  description: string;
}

function ShowcaseSectionHeader({ title }: { title: string }) {
  return (
    <Column fillWidth gap="12">
      <Heading as="h2" variant="display-strong-xs">
        {title}
      </Heading>
      <div
        style={{
          width: "100%",
          height: "1px",
          background: "var(--neutral-alpha-medium)",
        }}
      />
    </Column>
  );
}

export function ShowcaseGallery({
  locale,
  livePreviews = [],
}: {
  locale: Locale;
  caseStudyLabel: string;
  livePreviews?: ShowcaseExternalPreview[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [selectedType, setSelectedType] = useState<string | null>(
    () => searchParams.get("type"),
  );

  useEffect(() => {
    setSelectedType(searchParams.get("type"));
  }, [searchParams]);

  const updateTypeQuery = (nextType: string | null) => {
    setSelectedType(nextType);
    const params = new URLSearchParams();
    if (nextType) params.set("type", nextType);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const projectTypes = useMemo(
    () => Array.from(new Set(livePreviews.map((p) => p.projectType).filter(Boolean))),
    [livePreviews],
  );

  const groupedSections = useMemo(() => {
    const groups = new Map<string, ShowcaseExternalPreview[]>();
    const items = selectedType
      ? livePreviews.filter((p) => p.projectType === selectedType)
      : livePreviews;

    for (const item of items) {
      const key = item.category || (locale === "th" ? "อื่นๆ" : "Other");
      const list = groups.get(key) || [];
      list.push(item);
      groups.set(key, list);
    }

    return Array.from(groups.entries()).map(([title, items]) => ({
      title,
      items,
    }));
  }, [livePreviews, selectedType, locale]);

  if (livePreviews.length === 0) return null;

  return (
    <Column fillWidth gap="24">
      <Column fillWidth gap="0">
        {projectTypes.length > 0 && (
          <Row gap="12" wrap>
            <button
              type="button"
              onClick={() => updateTypeQuery(null)}
              className={`filter-chip${!selectedType ? " filter-chip-active" : ""}`}
            >
              <Text variant="label-strong-s">
                {locale === "th" ? "ทั้งหมด" : "All"}
              </Text>
            </button>
            {projectTypes.map((type) => {
              const isActive = selectedType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => updateTypeQuery(isActive ? null : type)}
                  className={`filter-chip${isActive ? " filter-chip-active" : ""}`}
                >
                  <Text variant="label-strong-s">{type}</Text>
                </button>
              );
            })}
          </Row>
        )}

        <div
          style={{
            width: "100%",
            height: "1px",
            background: "var(--neutral-alpha-medium)",
            marginTop: "20px",
          }}
        />
      </Column>

      {groupedSections.map((section) => (
        <Column key={section.title} fillWidth gap="20">
          <ShowcaseSectionHeader title={section.title} />
          <div className="og-preview-grid">
            {section.items.map((preview) => (
              <SmartLink
                key={preview.url}
                href={preview.url}
                unstyled
                fillWidth
                aria-label={preview.title}
                style={{
                  display: "flex",
                  height: "100%",
                  textDecoration: "none",
                  cursor: "pointer",
                }}
              >
                <Column
                  fillWidth
                  gap="0"
                  radius="l"
                  border="neutral-alpha-medium"
                  background="surface"
                  className="project-card og-preview-card"
                  style={{ position: "relative", overflow: "hidden" }}
                >
                  <Row
                    gap="16"
                    padding="16"
                    flex={1}
                    vertical="start"
                    style={{ minWidth: 0 }}
                  >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "var(--radius-m)",
                      background: "var(--neutral-alpha-weak)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <BrandMark
                      logoSrc={resolveLinkLogo(preview.url, preview.label)}
                      fallbackIcon={resolveLinkIcon(preview.url, preview.label)}
                      size={22}
                      onBackground="neutral-weak"
                    />
                  </div>

                  <Column
                    gap="8"
                    flex={1}
                    style={{ minWidth: 0, height: "100%", justifyContent: "space-between" }}
                  >
                    <Column gap="8">
                      <Text variant="label-default-xs" onBackground="brand-weak">
                        {preview.projectName}
                      </Text>

                      <Text
                        variant="heading-strong-s"
                        onBackground="neutral-strong"
                        className="og-preview-title"
                        style={{
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {preview.title}
                      </Text>

                      {preview.description && (
                        <Text
                          variant="body-default-xs"
                          onBackground="neutral-weak"
                          style={{
                            display: "-webkit-box",
                            WebkitLineClamp: 1,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            lineHeight: "1.5",
                          }}
                        >
                          {preview.description}
                        </Text>
                      )}
                    </Column>

                    <Text
                      variant="label-default-xs"
                      onBackground="neutral-weak"
                      style={{
                        paddingTop: "4px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {preview.host}
                    </Text>
                  </Column>
                </Row>
              </Column>
              </SmartLink>
            ))}
          </div>
        </Column>
      ))}
    </Column>
  );
}
