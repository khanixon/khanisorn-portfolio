"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Column,
  Grid,
  Heading,
  Icon,
  Media,
  Row,
  SmartLink,
  Text,
} from "@once-ui-system/core";
import type { UIStrings } from "@/resources";

export interface ProjectItem {
  slug: string;
  content: string;
  metadata: {
    title: string;
    subtitle?: string;
    project_type?: string;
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
}: {
  post: ProjectItem;
  allProjects: ProjectItem[];
  priority?: boolean;
}) {
  const imageSrc =
    post.metadata.cover ||
    post.metadata.thumbnail ||
    post.metadata.images?.[0] ||
    post.metadata.image ||
    "";

  const internalLinks = useMemo(() => {
    if (post.metadata.internal_links && post.metadata.internal_links.length > 0) {
      return post.metadata.internal_links;
    }
    const children = allProjects
      .filter((p) => p.metadata.parent === post.slug)
      .sort((a, b) => (a.metadata.order || 0) - (b.metadata.order || 0));
    return children.map((p) => ({
      label: p.metadata.title,
      url: `/projects/${p.slug}`,
    }));
  }, [post, allProjects]);

  const externalLinks =
    post.metadata.external_links && post.metadata.external_links.length > 0
      ? post.metadata.external_links
      : post.metadata.links || [];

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
          <Media
            priority={priority}
            src={imageSrc}
            alt={post.metadata.title}
            aspectRatio="16 / 9"
            radius="none"
            sizes="(max-width: 768px) 100vw, 380px"
          />
        </div>
      )}

      <Column fillWidth gap="16" padding="16" flex={1}>
        <Column gap="8" fillWidth style={{ pointerEvents: "none" }}>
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

        {(internalLinks.length > 0 || externalLinks.length > 0) && (
          <Column
            gap="8"
            paddingTop="4"
            style={{
              marginTop: "auto",
              position: "relative",
              zIndex: 2,
              pointerEvents: "none",
            }}
          >
            {internalLinks.length > 0 && (
              <Row gap="8" wrap>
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
            {externalLinks.length > 0 && (
              <Row gap="8" wrap>
                {externalLinks.map((item, idx) => (
                  <SmartLink
                    key={`${post.slug}-ext-${idx}`}
                    href={item.url}
                    unstyled
                    className="card-link-btn"
                  >
                    <Text variant="label-strong-s">{item.label}</Text>
                    <Icon name="arrowUpRightFromSquare" size="xs" />
                  </SmartLink>
                ))}
              </Row>
            )}
          </Column>
        )}
      </Column>
    </Column>
  );
}

function FilterDropdown({
  label,
  allLabel,
  options,
  value,
  onChange,
}: {
  label: string;
  allLabel: string;
  options: string[];
  value: string | null;
  onChange: (next: string | null) => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (e: Event) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const handleWindowBlur = () => setOpen(false);

    document.addEventListener("pointerdown", handleOutside, true);
    document.addEventListener("focusin", handleOutside, true);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("blur", handleWindowBlur);
    return () => {
      document.removeEventListener("pointerdown", handleOutside, true);
      document.removeEventListener("focusin", handleOutside, true);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="project-filter-wrap">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        className={`project-filter-pill ${value ? "project-filter-pill-active" : ""}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="project-filter-prefix">{label}:</span>
        <span className="project-filter-value">{value ?? allLabel}</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`project-filter-chevron ${open ? "project-filter-chevron-open" : ""}`}
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div role="listbox" aria-label={label} className="project-filter-menu">
          <button
            type="button"
            role="option"
            aria-selected={value === null}
            className={`project-filter-option ${value === null ? "project-filter-option-active" : ""}`}
            onClick={() => {
              onChange(null);
              setOpen(false);
            }}
          >
            {allLabel}
          </button>
          {options.map((option) => (
            <button
              key={option}
              type="button"
              role="option"
              aria-selected={value === option}
              className={`project-filter-option ${value === option ? "project-filter-option-active" : ""}`}
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProjectsExplorer({ allProjects, ui }: ProjectsExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [selectedProjectType, setSelectedProjectType] = useState<string | null>(
    null,
  );
  const [visibleCount, setVisibleCount] = useState(6);

  const mainProjects = useMemo(
    () => allProjects.filter((p) => !p.metadata.parent),
    [allProjects],
  );

  const getProjectType = (project: ProjectItem) =>
    project.metadata.project_type || project.metadata.subtitle || "";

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

  const projectTypes = useMemo(
    () =>
      Array.from(
        new Set(
          mainProjects
            .map((p) => p.metadata.project_type || p.metadata.subtitle || "")
            .filter(Boolean),
        ),
      ),
    [mainProjects],
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return mainProjects.filter((project) => {
      const projectType = getProjectType(project);
      const haystack = [
        project.metadata.title,
        project.metadata.summary,
        project.metadata.subtitle || "",
        projectType,
        ...(project.metadata.platforms || []),
        ...(project.metadata.roles || []),
        ...(project.metadata.tools || []),
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = !q || haystack.includes(q);
      const matchesPlatform =
        !selectedPlatform ||
        (project.metadata.platforms || []).includes(selectedPlatform);
      const matchesRole =
        !selectedRole || (project.metadata.roles || []).includes(selectedRole);
      const matchesProjectType =
        !selectedProjectType || projectType === selectedProjectType;

      return (
        matchesSearch && matchesPlatform && matchesRole && matchesProjectType
      );
    });
  }, [
    mainProjects,
    searchQuery,
    selectedPlatform,
    selectedRole,
    selectedProjectType,
  ]);

  const hasActiveFilter = Boolean(
    searchQuery.trim() ||
      selectedPlatform ||
      selectedRole ||
      selectedProjectType,
  );

  const activeFilterTitle = [
    selectedProjectType,
    selectedPlatform,
    selectedRole,
    searchQuery.trim() ? `"${searchQuery.trim()}"` : null,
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
    setSearchQuery("");
    setSelectedPlatform(null);
    setSelectedRole(null);
    setSelectedProjectType(null);
    setVisibleCount(6);
  };

  return (
    <Column fillWidth gap="32" marginBottom="40">
      {/* Search & Filters (Single Compact Row) */}
      <Row fillWidth gap="8" wrap vertical="center">
        <div className="project-search-pill">
          <Icon name="search" size="xs" onBackground="neutral-weak" />
          <input
            id="search"
            type="search"
            className="project-search-input"
            placeholder={ui?.searchProjects || "Search projects"}
            aria-label={ui?.searchProjects || "Search projects"}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="project-filters-group">
          {projectTypes.length > 0 && (
            <FilterDropdown
              label={ui?.filterProjectTypeLabel || "Type"}
              allLabel={ui?.all || "All"}
              options={projectTypes}
              value={selectedProjectType}
              onChange={(next) => {
                setSelectedProjectType(next);
                setVisibleCount(6);
              }}
            />
          )}

          {platforms.length > 0 && (
            <FilterDropdown
              label={ui?.filterPlatformLabel || "Platform"}
              allLabel={ui?.all || "All"}
              options={platforms}
              value={selectedPlatform}
              onChange={(next) => {
                setSelectedPlatform(next);
                setVisibleCount(6);
              }}
            />
          )}

          {roles.length > 0 && (
            <FilterDropdown
              label={ui?.filterRoleLabel || "Discipline"}
              allLabel={ui?.all || "All"}
              options={roles}
              value={selectedRole}
              onChange={(next) => {
                setSelectedRole(next);
                setVisibleCount(6);
              }}
            />
          )}
        </div>
      </Row>

      {/* Featured Projects Section */}
      {!hasActiveFilter && featuredProjects.length > 0 && (
        <Column fillWidth gap="20">
          <ProjectSectionHeader
            title={ui?.featuredProjects || "Featured Projects"}
          />
          <Grid columns={3} m={{ columns: 2 }} s={{ columns: 1 }} fillWidth gap="20">
            {featuredProjects.map((post, index) => (
              <ExplorerProjectCard
                key={post.slug}
                post={post}
                allProjects={allProjects}
                priority={index < 2}
              />
            ))}
          </Grid>
        </Column>
      )}

      {/* Filtered or Other Projects Section */}
      <Column fillWidth gap="20">
        <ProjectSectionHeader
          title={
            hasActiveFilter
              ? activeFilterTitle
              : ui?.otherProjects || "Other Projects"
          }
        />
        {displayedList.length > 0 || !hasActiveFilter ? (
          <>
            <Grid columns={3} m={{ columns: 2 }} s={{ columns: 1 }} fillWidth gap="20">
              {displayedList.map((post) => (
                <ExplorerProjectCard
                  key={post.slug}
                  post={post}
                  allProjects={allProjects}
                />
              ))}
              {!hasActiveFilter && (
                <Column
                  fillWidth
                  gap="12"
                  padding="16"
                  className="projects-explorer-card"
                  style={{ height: "100%", position: "relative" }}
                >
                  <img
                    src="/images/illustrations/processing-status.jpeg"
                    alt={ui?.moreProjectsTitle || "Additional Projects in Progress"}
                    style={{
                      width: "100%",
                      maxWidth: "240px",
                      height: "auto",
                      display: "block",
                      alignSelf: "center",
                      borderRadius: "var(--radius-m)",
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
            </Grid>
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
              <img
                src="/images/illustrations/processing-status.jpeg"
                alt={ui?.noProjectsFound || "No projects found"}
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  borderRadius: "var(--radius-m)",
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
                  "Try adjusting your search keywords or filters, or reset to view all available projects."}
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
