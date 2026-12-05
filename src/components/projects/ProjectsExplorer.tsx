"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Column,
  Heading,
  Icon,
  Row,
  SmartLink,
  Text,
} from "@once-ui-system/core";
import type { UIStrings } from "@/resources";
import { resolveProjectInternalLinks } from "@/utils/projectLinks";
import { SkeletonImage, SkeletonMedia, preloadImage } from "@/components/SkeletonMedia";

export interface ProjectItem {
  slug: string;
  content: string;
  metadata: {
    title: string;
    subtitle?: string;
    project_type?: string;
    case_study_type?: string;
    publishedAt: string;
    summary: string;
    thumbnail?: string;
    cover?: string;
    image?: string;
    images?: string[];
    tag?: string;
    featured?: boolean;
    parent?: string;
    order?: number;
    platforms?: string[];
    roles?: string[];
    tools?: string[];
    internal_links?: { label: string; url: string }[];
    external_links?: { label: string; url: string }[];
    links?: { label: string; url: string }[];
  };
}

interface ProjectsExplorerProps {
  allProjects: ProjectItem[];
  ui?: UIStrings;
}

function ProjectSectionHeader({ title }: { title: string }) {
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

export function ExplorerProjectCard({
  post,
  allProjects,
  priority,
  caseStudyTypes,
}: {
  post: ProjectItem;
  allProjects: ProjectItem[];
  priority?: boolean;
  caseStudyTypes?: Record<string, string>;
}) {
  const imageSrc =
    post.metadata.cover ||
    post.metadata.thumbnail ||
    post.metadata.images?.[0] ||
    post.metadata.image ||
    "";

  const internalLinks = useMemo(
    () => resolveProjectInternalLinks(post, allProjects, caseStudyTypes),
    [post, allProjects, caseStudyTypes],
  );

  return (
    <Column
      fillWidth
      gap="0"
      radius="l"
      border="neutral-alpha-medium"
      background="surface"
      className="project-card projects-explorer-card"
      style={{ height: "100%", position: "relative", overflow: "hidden" }}
    >
      <Link
        href={`/projects/${post.slug}`}
        className="project-card-link"
        aria-label={post.metadata.title}
        onMouseEnter={() => preloadImage(imageSrc)}
        onFocus={() => preloadImage(imageSrc)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
          display: "block",
        }}
      />

      {imageSrc && (
        <div
          style={{
            width: "100%",
            pointerEvents: "none",
            borderBottom: "1px solid var(--neutral-alpha-medium)",
          }}
        >
          <SkeletonMedia
            priority={priority}
            src={imageSrc}
            alt={post.metadata.title}
            aspectRatio="16 / 9"
            radius="none"
            sizes="(max-width: 768px) 100vw, 380px"
          />
        </div>
      )}

      <Column fillWidth gap="12" padding="16" flex={1}>
        <Column gap="8" fillWidth style={{ pointerEvents: "none" }}>
          {(post.metadata.project_type || post.metadata.subtitle) && (
            <Text variant="label-default-xs" onBackground="brand-weak">
              {post.metadata.project_type || post.metadata.subtitle}
            </Text>
          )}
          <Row gap="8" vertical="center">
            <Text
              variant="heading-strong-m"
              onBackground="neutral-strong"
              className="project-card-title"
            >
              {post.metadata.title}
            </Text>
            <span className="project-card-arrow">
              <Icon name="arrowRight" size="s" />
            </span>
          </Row>
          {post.metadata.summary && (
            <Text
              variant="body-default-s"
              onBackground="neutral-weak"
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                lineHeight: "1.65",
              }}
            >
              {post.metadata.summary}
            </Text>
          )}
        </Column>

        {internalLinks.length > 0 && (
          <Row
            gap="8"
            wrap
            paddingTop="4"
            style={{
              marginTop: "auto",
              position: "relative",
              zIndex: 2,
              pointerEvents: "none",
            }}
          >
            {internalLinks.map((item, idx) => (
              <SmartLink
                key={`${post.slug}-int-${idx}`}
                href={item.url}
                unstyled
                className="card-link-btn"
              >
                <Text variant="label-strong-s">{item.label}</Text>
                <Icon name="arrowRight" size="xs" />
              </SmartLink>
            ))}
          </Row>
        )}
      </Column>
    </Column>
  );
}

function FilterChipRow({
  icon,
  label,
  allLabel,
  options,
  selected,
  onSelect,
  hasDivider = false,
}: {
  icon: string;
  label: string;
  allLabel: string;
  options: string[];
  selected: string | null;
  onSelect: (next: string | null) => void;
  hasDivider?: boolean;
}) {
  if (options.length === 0) return null;

  return (
    <Column
      fillWidth
      gap="12"
      paddingBottom={hasDivider ? "16" : "0"}
      style={
        hasDivider
          ? { borderBottom: "1px solid var(--neutral-alpha-weak)" }
          : undefined
      }
    >
      <Row gap="8" vertical="center">
        <Icon name={icon} size="xs" onBackground="neutral-weak" />
        <Text variant="label-strong-s" onBackground="neutral-medium">
          {label}
        </Text>
      </Row>
      <Row gap="12" wrap>
        <button
          type="button"
          onClick={() => onSelect(null)}
          className={`filter-chip${!selected ? " filter-chip-active" : ""}`}
        >
          <Text variant="label-strong-s">{allLabel}</Text>
        </button>
        {options.map((option) => {
          const isActive = selected === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onSelect(isActive ? null : option)}
              className={`filter-chip${isActive ? " filter-chip-active" : ""}`}
            >
              <Text variant="label-strong-s">{option}</Text>
            </button>
          );
        })}
      </Row>
    </Column>
  );
}

export function ProjectsExplorer({ allProjects, ui }: ProjectsExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [selectedProjectType, setSelectedProjectType] = useState<string | null>(
    () => searchParams.get("type"),
  );
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(
    () => searchParams.get("platform"),
  );
  const [selectedRole, setSelectedRole] = useState<string | null>(
    () => searchParams.get("role"),
  );
  const [showMoreFilters, setShowMoreFilters] = useState<boolean>(
    () => Boolean(searchParams.get("platform") || searchParams.get("role")),
  );
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    const nextPlatform = searchParams.get("platform");
    const nextRole = searchParams.get("role");
    setSelectedProjectType(searchParams.get("type"));
    setSelectedPlatform(nextPlatform);
    setSelectedRole(nextRole);
    if (nextPlatform || nextRole) {
      setShowMoreFilters(true);
    }
    setVisibleCount(6);
  }, [searchParams]);

  const updateUrlQuery = (overrides: {
    type?: string | null;
    platform?: string | null;
    role?: string | null;
  }) => {
    const nextType = overrides.type !== undefined ? overrides.type : selectedProjectType;
    const nextPlatform =
      overrides.platform !== undefined ? overrides.platform : selectedPlatform;
    const nextRole = overrides.role !== undefined ? overrides.role : selectedRole;

    setSelectedProjectType(nextType);
    setSelectedPlatform(nextPlatform);
    setSelectedRole(nextRole);
    setVisibleCount(6);

    const params = new URLSearchParams();
    if (nextType) params.set("type", nextType);
    if (nextPlatform) params.set("platform", nextPlatform);
    if (nextRole) params.set("role", nextRole);

    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const mainProjects = useMemo(
    () => allProjects.filter((p) => !p.metadata.parent),
    [allProjects],
  );

  const getProjectType = (project: ProjectItem) =>
    project.metadata.project_type || project.metadata.subtitle || "";

  const projectTypes = useMemo(
    () => Array.from(new Set(mainProjects.map(getProjectType).filter(Boolean))),
    [mainProjects],
  );

  const platforms = useMemo(
    () =>
      Array.from(
        new Set(mainProjects.flatMap((p) => p.metadata.platforms || [])),
      ),
    [mainProjects],
  );

  const roles = useMemo(
    () =>
      Array.from(new Set(mainProjects.flatMap((p) => p.metadata.roles || []))),
    [mainProjects],
  );

  const filteredProjects = useMemo(() => {
    return mainProjects.filter((project) => {
      const projectType = getProjectType(project);
      const matchesType =
        !selectedProjectType || projectType === selectedProjectType;
      const matchesPlatform =
        !selectedPlatform ||
        (project.metadata.platforms || []).includes(selectedPlatform);
      const matchesRole =
        !selectedRole || (project.metadata.roles || []).includes(selectedRole);
      return matchesType && matchesPlatform && matchesRole;
    });
  }, [mainProjects, selectedProjectType, selectedPlatform, selectedRole]);

  const hasActiveFilter = Boolean(
    selectedProjectType || selectedPlatform || selectedRole,
  );
  const activeFilterTitle = [
    selectedProjectType,
    selectedPlatform,
    selectedRole,
  ]
    .filter(Boolean)
    .join(" · ");

  const featuredProjects = filteredProjects.filter((p) => p.metadata.featured);
  const otherProjects = filteredProjects.filter((p) => !p.metadata.featured);
  const displayedList = hasActiveFilter
    ? filteredProjects.slice(0, visibleCount)
    : otherProjects.slice(0, visibleCount);
  const hasMore =
    (hasActiveFilter ? filteredProjects.length : otherProjects.length) >
    visibleCount;

  const clearAll = () => {
    updateUrlQuery({ type: null, platform: null, role: null });
  };

  return (
    <Column fillWidth gap="24">
      {/* Filter Chips: Type by default + expandable Platform & Discipline */}
      {(projectTypes.length > 0 || platforms.length > 0 || roles.length > 0) && (
        <Column fillWidth gap="0">
          <Row fillWidth gap="12" horizontal="between" vertical="center" wrap>
            <Row gap="12" wrap>
              <button
                type="button"
                onClick={clearAll}
                className={`filter-chip${!hasActiveFilter ? " filter-chip-active" : ""}`}
              >
                <Text variant="label-strong-s">{ui?.all || "All"}</Text>
              </button>
              {projectTypes.map((type) => {
                const isActive = selectedProjectType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => updateUrlQuery({ type: isActive ? null : type })}
                    className={`filter-chip${isActive ? " filter-chip-active" : ""}`}
                  >
                    <Text variant="label-strong-s">{type}</Text>
                  </button>
                );
              })}
            </Row>

            {(platforms.length > 0 || roles.length > 0) && (
              <button
                type="button"
                onClick={() => setShowMoreFilters((prev) => !prev)}
                aria-expanded={showMoreFilters}
                className={`filter-chip${showMoreFilters || selectedPlatform || selectedRole ? " filter-chip-active" : ""}`}
              >
                <Text variant="label-strong-s">
                  {showMoreFilters
                    ? ui?.hideFiltersLabel || "Hide filters"
                    : ui?.moreFiltersLabel || "More filters"}
                </Text>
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
                  style={{
                    transition: "transform 0.15s ease",
                    transform: showMoreFilters ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            )}
          </Row>

          {(platforms.length > 0 || roles.length > 0) && (
            <div
              className={`accordion-collapse${showMoreFilters ? " is-open" : ""}`}
              aria-hidden={!showMoreFilters}
            >
              <div className="accordion-collapse-inner">
                <Column
                  fillWidth
                  gap="16"
                  paddingTop="16"
                  marginTop="16"
                  style={{ borderTop: "1px solid var(--neutral-alpha-weak)" }}
                >
                  <FilterChipRow
                    icon="squares"
                    label={ui?.filterPlatformLabel || "Platform"}
                    allLabel={ui?.allPlatformsLabel || "All Platforms"}
                    options={platforms}
                    selected={selectedPlatform}
                    onSelect={(next) => updateUrlQuery({ platform: next })}
                    hasDivider={roles.length > 0}
                  />
                  <FilterChipRow
                    icon="briefcase"
                    label={ui?.filterRoleLabel || "Discipline"}
                    allLabel={ui?.allRolesLabel || "All Disciplines"}
                    options={roles}
                    selected={selectedRole}
                    onSelect={(next) => updateUrlQuery({ role: next })}
                  />
                </Column>
              </div>
            </div>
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
      )}

      {/* Featured Projects Section */}
      {!hasActiveFilter && featuredProjects.length > 0 && (
        <Column fillWidth gap="m">
          <ProjectSectionHeader
            title={ui?.featuredProjects || "Featured Projects"}
          />
          <div className="projects-cards-grid">
            {featuredProjects.map((post, index) => (
              <ExplorerProjectCard
                key={post.slug}
                post={post}
                allProjects={allProjects}
                priority={index < 2}
                caseStudyTypes={ui?.caseStudyTypes}
              />
            ))}
          </div>
        </Column>
      )}

      {/* Filtered or Other Projects Section */}
      <Column fillWidth gap="m">
        <ProjectSectionHeader
          title={
            hasActiveFilter
              ? activeFilterTitle
              : ui?.otherProjects || "Other Projects"
          }
          />
        {displayedList.length > 0 || !hasActiveFilter ? (
          <>
            <div className="projects-cards-grid">
              {displayedList.map((post) => (
                <ExplorerProjectCard
                  key={post.slug}
                  post={post}
                  allProjects={allProjects}
                  caseStudyTypes={ui?.caseStudyTypes}
                />
              ))}
              {!hasActiveFilter && (
                <Column
                  fillWidth
                  gap="12"
                  padding="16"
                  style={{ height: "100%", position: "relative" }}
                >
                  <SkeletonImage
                    src="/images/illustrations/processing.png"
                    alt={ui?.moreProjectsTitle || "Additional Projects in Progress"}
                    style={{
                      width: "100%",
                      maxWidth: "240px",
                      height: "auto",
                      display: "block",
                      alignSelf: "center",
                      borderRadius: "var(--radius-m)",
                      opacity: 0.85,
                    }}
                  />
                  <Column gap="8" fillWidth>
                    <Text variant="heading-strong-m" onBackground="neutral-strong">
                      {ui?.moreProjectsTitle || "Additional Engineering Work"}
                    </Text>
                    <Text
                      variant="body-default-s"
                      onBackground="neutral-weak"
                      style={{ lineHeight: "1.6" }}
                    >
                      {ui?.moreProjectsDescription ||
                        "In addition to the published case studies above, I have delivered several other production systems whose documentation is currently being compiled. Please reach out directly to discuss relevant technical experience or past architectures."}
                    </Text>
                  </Column>
                  <Row fillWidth horizontal="end" style={{ marginTop: "auto" }}>
                    <SmartLink href="/contact" unstyled className="card-link-btn">
                      <Text variant="label-strong-s">
                        {ui?.contactForMoreCta || "Get in touch"}
                      </Text>
                      <Icon name="arrowRight" size="xs" />
                    </SmartLink>
                  </Row>
                </Column>
              )}
            </div>
            {hasMore && (
              <Row horizontal="center" fillWidth paddingTop="m">
                <button
                  type="button"
                  className="card-link-btn"
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                >
                  <Text variant="label-strong-s">
                    {ui?.loadMoreProjects || "Load more projects"}
                  </Text>
                </button>
              </Row>
            )}
          </>
        ) : (
          <Column
            fillWidth
            paddingBottom="16"
            horizontal="center"
            align="center"
            gap="20"
          >
            <div style={{ width: "220px", maxWidth: "100%" }}>
              <SkeletonImage
                src="/images/illustrations/processing.png"
                alt={ui?.noProjectsFound || "No projects found"}
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  borderRadius: "var(--radius-m)",
                  opacity: 0.85,
                }}
              />
            </div>

            <Column gap="8" horizontal="center" align="center" style={{ maxWidth: "34rem" }}>
              <Heading variant="display-strong-xs" onBackground="neutral-strong" align="center">
                {ui?.noProjectsFound || "No projects found matching your criteria."}
              </Heading>
              <Text
                variant="body-default-m"
                onBackground="neutral-medium"
                align="center"
                style={{ lineHeight: "1.65" }}
              >
                {ui?.noProjectsFoundDescription ||
                  "Try adjusting your filters or reset to view all available projects."}
              </Text>
            </Column>

            {hasActiveFilter && (
              <Row gap="12" wrap horizontal="center" paddingTop="4">
                <button
                  type="button"
                  className="card-link-btn"
                  onClick={clearAll}
                >
                  <Text variant="label-strong-s">
                    {ui?.clearFilters || "Clear filters"}
                  </Text>
                </button>
              </Row>
            )}
          </Column>
        )}
      </Column>
    </Column>
  );
}
