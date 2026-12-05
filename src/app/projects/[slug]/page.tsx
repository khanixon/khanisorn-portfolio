import {
  Avatar,
  AvatarGroup,
  Button,
  Card,
  Column,
  Flex,
  Heading,
  Icon,
  Line,
  Meta,
  Row,
  Schema,
  SmartLink,
  Tag,
  Text,
} from "@once-ui-system/core";
import { Metadata } from "next";
import Link from "next/link";
import { SkeletonMedia } from "@/components/SkeletonMedia";
import { notFound } from "next/navigation";
import { ProjectTableOfContents } from "@/components/projects/ProjectTableOfContents";
import { CustomMDX, ProjectSidebarNav, ScrollToHash } from "@/components";
import { ProjectList } from "@/components/projects/ProjectList";
import { baseURL, getLocalizedContent, home, person, projects } from "@/resources";
import { formatDate } from "@/utils/formatDate";
import { getLocalizedProjects } from "@/utils/utils";
import { getLocale } from "@/utils/i18n";
import {
  resolveLinkIcon,
  resolveLinkLogo,
  resolveTechIcon,
  resolveTechLogo,
} from "@/utils/iconResolver";
import { BrandMark } from "@/components/BrandMark";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getLocalizedProjects("th");
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}): Promise<Metadata> {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const posts = getLocalizedProjects("th");
  const post = posts.find((post) => post.slug === slugPath);

  if (!post) return {};

  return Meta.generate({
    title: post.metadata.title,
    description: post.metadata.summary,
    baseURL: baseURL,
    image: post.metadata.image || `/api/og/generate?title=${post.metadata.title}`,
    path: `${projects.path}/${post.slug}`,
  });
}

export default async function Project({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}) {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const locale = await getLocale();
  const { ui } = getLocalizedContent(locale);
  const allPosts = getLocalizedProjects(locale);
  const post = allPosts.find((post) => post.slug === slugPath);

  if (!post) {
    notFound();
  }

  // Determine parent slug (if this is a subpage, use its parent, otherwise use its own slug)
  const parentSlug = post.metadata.parent || post.slug;
  const parentPost = allPosts.find((p) => p.slug === parentSlug);
  const projectType = post.metadata.project_type || post.metadata.subtitle || "Mobile App";
  const projectTitle = parentPost?.metadata.title || post.metadata.title;
  const translateCaseStudyType = (raw?: string) => {
    if (!raw) return "";
    return ui.caseStudyTypes?.[raw] || raw;
  };
  const isOverview = post.slug === parentSlug;
  const caseStudyType = translateCaseStudyType(post.metadata.case_study_type || post.metadata.title);

  const externalLinks =
    post.metadata.links !== undefined
      ? post.metadata.links
      : post.metadata.external_links || [];
  const platforms =
    post.metadata.platforms && post.metadata.platforms.length > 0
      ? post.metadata.platforms
      : parentPost?.metadata.platforms || [];
  const roles =
    post.metadata.roles && post.metadata.roles.length > 0
      ? post.metadata.roles
      : parentPost?.metadata.roles || [];
  const tools =
    post.metadata.tools && post.metadata.tools.length > 0
      ? post.metadata.tools
      : parentPost?.metadata.tools || [];
  const team =
    post.metadata.team && post.metadata.team.length > 0
      ? post.metadata.team
      : parentPost?.metadata.team || [];
  const publishedAt = post.metadata.publishedAt || "";
  const updatedAt = post.metadata.updatedAt || "";
  const timeframe = post.metadata.timeframe || "";
  const hasMetadata =
    Boolean(publishedAt || updatedAt || timeframe) ||
    platforms.length > 0 ||
    roles.length > 0 ||
    tools.length > 0 ||
    team.length > 0;

  const formatLinkHost = (url: string) => {
    if (url.startsWith("mailto:")) return url.replace("mailto:", "");
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return url;
    }
  };

  // Find all pages belonging to this project
  const projectPages = allPosts
    .filter((p) => p.slug === parentSlug || p.metadata.parent === parentSlug)
    .sort((a, b) => (a.metadata.order || 0) - (b.metadata.order || 0));

  const subpages = projectPages.map((p) => {
    const rawType = p.metadata.case_study_type || (p.slug === parentSlug ? "Overview" : "");
    return {
      title: rawType
        ? translateCaseStudyType(rawType)
        : p.slug === parentSlug
          ? ui.overview
          : p.metadata.title,
      description: p.metadata.summary,
      slug: p.slug,
      order: p.metadata.order || 0,
      caseStudyType: rawType,
    };
  });

  const sidebarExternalLinks = (() => {
    const seen = new Set<string>();
    const result: { label: string; url: string }[] = [];
    for (const p of projectPages) {
      const pageLinks =
        p.metadata.links !== undefined
          ? p.metadata.links
          : p.metadata.external_links || [];
      for (const item of pageLinks) {
        const dedupeKey = item.url.startsWith("mailto:")
          ? item.url.split("?")[0].toLowerCase()
          : item.url.replace(/\/+$/, "");
        if (seen.has(dedupeKey)) continue;
        seen.add(dedupeKey);
        result.push(item);
      }
    }
    return result;
  })();

  const currentSubpageIndex = subpages.findIndex((s) => s.slug === post.slug);
  const prevSubpage = currentSubpageIndex > 0 ? subpages[currentSubpageIndex - 1] : null;
  const nextSubpage =
    currentSubpageIndex >= 0 && currentSubpageIndex < subpages.length - 1
      ? subpages[currentSubpageIndex + 1]
      : null;

  const heroCover =
    post.metadata.coverFullscreen ||
    post.metadata.cover ||
    post.metadata.images?.[0] ||
    "";

  return (
    <Column fillWidth gap="l" horizontal="center">
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        path={`${projects.path}/${post.slug}`}
        title={post.metadata.title}
        description={post.metadata.summary}
        datePublished={post.metadata.publishedAt}
        dateModified={post.metadata.publishedAt}
        image={
          post.metadata.image ||
          `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`
        }
        author={{
          name: person.name,
          url: `${baseURL}${home.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <Row fillWidth>
        <Column
          paddingX="m"
          gap="20"
          m={{ hide: true }}
          className="project-sidebar-col"
          style={{ width: "300px", flexShrink: 0, zIndex: 2 }}
        >
          <Link
            href="/projects"
            className="project-sidebar-back-link"
            style={{
              display: "inline-flex",
              width: "fit-content",
              padding: "4px 10px",
              textDecoration: "none",
              opacity: 0.75,
            }}
          >
            <Row vertical="center" gap="8">
              <span
                className="project-sidebar-back-arrow"
                style={{ display: "inline-flex", transform: "rotate(180deg)" }}
              >
                <Icon
                  name="arrowRight"
                  size="s"
                  onBackground="neutral-weak"
                  className="project-sidebar-back-icon"
                />
              </span>
              <Text
                variant="label-default-m"
                onBackground="neutral-weak"
                className="project-sidebar-back-text"
                style={{ lineHeight: "1.4" }}
              >
                {ui.projectsCountLabel}
              </Text>
            </Row>
          </Link>

          <Column
            fitHeight
            position="sticky"
            style={{ top: "84px", alignSelf: "flex-start", width: "100%" }}
          >
            <ProjectSidebarNav
              subpages={subpages.length > 1 ? subpages : []}
              label={ui.caseStudiesLabel}
              externalLinks={sidebarExternalLinks}
              externalLinksLabel={ui.externalLinksLabel}
            />
          </Column>
        </Column>

        <Row fillWidth horizontal="center" style={{ minWidth: 0 }}>
          <Column as="section" maxWidth="m" paddingX="m" fillWidth horizontal="center" gap="m">
            <Column fillWidth gap="16" horizontal="center" align="center">
              <Row gap="8" vertical="center" horizontal="center" wrap>
                <SmartLink
                  href={`/projects?type=${encodeURIComponent(projectType)}`}
                  unstyled
                  className="breadcrumb-link"
                >
                  <Text variant="label-default-m" onBackground="neutral-weak">
                    {projectType}
                  </Text>
                </SmartLink>
                <Text variant="label-default-m" onBackground="neutral-weak">/</Text>
                {isOverview ? (
                  <Text variant="label-strong-m" onBackground="brand-weak">
                    {projectTitle}
                  </Text>
                ) : (
                  <>
                    <SmartLink href={`/projects/${parentSlug}`} unstyled className="breadcrumb-link">
                      <Text variant="label-default-m" onBackground="neutral-weak">
                        {projectTitle}
                      </Text>
                    </SmartLink>
                    <Text variant="label-default-m" onBackground="neutral-weak">/</Text>
                    <Text variant="label-strong-m" onBackground="brand-weak">
                      {caseStudyType}
                    </Text>
                  </>
                )}
              </Row>

              <Heading as="h1" variant="display-strong-m" align="center" onBackground="neutral-strong">
                {post.metadata.title}
              </Heading>

              <div
                style={{
                  width: "32px",
                  height: "3px",
                  background: "var(--brand-on-background-weak)",
                  borderRadius: "2px",
                }}
              />

              <Text
                variant="body-default-m"
                onBackground="neutral-medium"
                align="center"
                style={{ lineHeight: "1.65" }}
              >
                {post.metadata.summary}
              </Text>
            </Column>

            {heroCover && (
              <SkeletonMedia priority aspectRatio="16 / 9" radius="m" enlarge alt={post.metadata.title} src={heroCover} />
            )}

            {hasMetadata && (
              <Column
                maxWidth="s"
                fillWidth
                paddingY="16"
                gap="12"
                style={{
                  borderTop: "1px solid var(--neutral-alpha-weak)",
                  borderBottom: "1px solid var(--neutral-alpha-weak)",
                }}
              >
                {publishedAt && (
                  <Row fillWidth gap="16" vertical="center" wrap>
                    <Row gap="8" vertical="center" style={{ width: "136px", flexShrink: 0 }}>
                      <Icon name="calendar" size="xs" onBackground="neutral-weak" />
                      <Text variant="label-default-s" onBackground="neutral-weak">
                        {ui.publishedAtLabel}
                      </Text>
                    </Row>
                    <Text variant="body-default-s" onBackground="neutral-strong">
                      {formatDate(publishedAt, false, locale)}
                    </Text>
                  </Row>
                )}

                {updatedAt && (
                  <Row fillWidth gap="16" vertical="center" wrap>
                    <Row gap="8" vertical="center" style={{ width: "136px", flexShrink: 0 }}>
                      <Icon name="calendar" size="xs" onBackground="neutral-weak" />
                      <Text variant="label-default-s" onBackground="neutral-weak">
                        {ui.updatedAtLabel}
                      </Text>
                    </Row>
                    <Text variant="body-default-s" onBackground="neutral-strong">
                      {formatDate(updatedAt, false, locale)}
                    </Text>
                  </Row>
                )}

                {timeframe && (
                  <Row fillWidth gap="16" vertical="center" wrap>
                    <Row gap="8" vertical="center" style={{ width: "136px", flexShrink: 0 }}>
                      <Icon name="calendar" size="xs" onBackground="neutral-weak" />
                      <Text variant="label-default-s" onBackground="neutral-weak">
                        {ui.timeframeLabel}
                      </Text>
                    </Row>
                    <Text variant="body-default-s" onBackground="neutral-strong">
                      {timeframe}
                    </Text>
                  </Row>
                )}

                {roles.length > 0 && (
                  <Row fillWidth gap="16" vertical="start" wrap>
                    <Row gap="8" vertical="center" style={{ width: "136px", flexShrink: 0, paddingTop: "2px" }}>
                      <Icon name="briefcase" size="xs" onBackground="neutral-weak" />
                      <Text variant="label-default-s" onBackground="neutral-weak">
                        {ui.filterRoleLabel}
                      </Text>
                    </Row>
                    <Text variant="body-default-s" onBackground="neutral-strong" style={{ flex: "1 1 200px" }}>
                      {roles.join(", ")}
                    </Text>
                  </Row>
                )}

                {platforms.length > 0 && (
                  <Row fillWidth gap="16" vertical="start" wrap>
                    <Row gap="8" vertical="center" style={{ width: "136px", flexShrink: 0, paddingTop: "2px" }}>
                      <Icon name="squares" size="xs" onBackground="neutral-weak" />
                      <Text variant="label-default-s" onBackground="neutral-weak">
                        {ui.filterPlatformLabel}
                      </Text>
                    </Row>
                    <Text variant="body-default-s" onBackground="neutral-strong" style={{ flex: "1 1 200px" }}>
                      {platforms.join(", ")}
                    </Text>
                  </Row>
                )}

                {team.length > 0 && (
                  <Row fillWidth gap="16" vertical="center" wrap>
                    <Row gap="8" vertical="center" style={{ width: "136px", flexShrink: 0 }}>
                      <Icon name="user" size="xs" onBackground="neutral-weak" />
                      <Text variant="label-default-s" onBackground="neutral-weak">
                        {ui.teamLabel}
                      </Text>
                    </Row>
                    {team.every((member) => typeof member === "string") ? (
                      <Text variant="body-default-s" onBackground="neutral-strong" style={{ flex: "1 1 200px" }}>
                        {team.join(", ")}
                      </Text>
                    ) : (
                      <AvatarGroup
                        avatars={team
                          .filter(
                            (member): member is { name: string; role: string; avatar: string; linkedIn: string } =>
                              typeof member === "object" && Boolean(member?.avatar),
                          )
                          .map((member) => ({ src: member.avatar }))}
                        size="s"
                      />
                    )}
                  </Row>
                )}

                {tools.length > 0 && (
                  <Row fillWidth gap="16" vertical="start" wrap>
                    <Row gap="8" vertical="center" style={{ width: "136px", flexShrink: 0, paddingTop: "3px" }}>
                      <Icon name="codeBracket" size="xs" onBackground="neutral-weak" />
                      <Text variant="label-default-s" onBackground="neutral-weak">
                        {ui.toolsLabel}
                      </Text>
                    </Row>
                    <Row gap="8" wrap style={{ flex: "1 1 200px" }}>
                      {tools.map((tool) => {
                        const toolLogo = resolveTechLogo(tool);
                        const toolIcon = resolveTechIcon(tool);
                        return (
                          <span
                            key={tool}
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "6px",
                              padding: "2px 8px",
                              borderRadius: "4px",
                              background: "var(--neutral-alpha-weak)",
                              color: "var(--neutral-on-background-strong)",
                              fontSize: "0.8125rem",
                              lineHeight: "1.5",
                            }}
                          >
                            <BrandMark logoSrc={toolLogo} fallbackIcon={toolIcon} size={14} />
                            {tool}
                          </span>
                        );
                      })}
                    </Row>
                  </Row>
                )}
              </Column>
            )}

            {externalLinks.length > 0 && (
              <Row maxWidth="s" fillWidth gap="12" wrap>
                {externalLinks.map((item, idx) => (
                  <SmartLink
                    key={`meta-ext-${idx}`}
                    href={item.url}
                    unstyled
                    style={{
                      textDecoration: "none",
                      flex: "1 1 180px",
                      maxWidth: "220px",
                    }}
                  >
                    <Row
                      fillWidth
                      padding="20"
                      radius="l"
                      border="neutral-alpha-medium"
                      background="surface"
                      horizontal="between"
                      vertical="center"
                      gap="12"
                      className="project-card external-link-card"
                      style={{ height: "100%" }}
                    >
                      <Row gap="12" vertical="center" style={{ minWidth: 0 }}>
                        <BrandMark
                          logoSrc={resolveLinkLogo(item.url, item.label)}
                          fallbackIcon={resolveLinkIcon(item.url, item.label)}
                          size={22}
                        />
                        <Column gap="4" style={{ minWidth: 0 }}>
                          <Text
                            variant="heading-strong-s"
                            onBackground="neutral-strong"
                            className="external-link-title"
                          >
                            {item.label}
                          </Text>
                          <Text variant="label-default-xs" onBackground="neutral-weak">
                            {formatLinkHost(item.url)}
                          </Text>
                        </Column>
                      </Row>
                      <span
                        className="external-link-arrow"
                        style={{ display: "inline-flex", alignItems: "center" }}
                      >
                        <Icon name="arrowUpRightFromSquare" size="s" onBackground="neutral-weak" />
                      </span>
                    </Row>
                  </SmartLink>
                ))}
              </Row>
            )}

            {/* Content */}
            <Column as="article" maxWidth="s" fillWidth marginTop="l" className="project-article">
              <CustomMDX source={post.content} />
            </Column>

            {/* Previous / Next Subpage Navigation */}
            {(prevSubpage || nextSubpage) && (
              <Row maxWidth="s" fillWidth gap="12" horizontal="between" paddingTop="16">
                {prevSubpage && (
                  <SmartLink
                    href={`/projects/${prevSubpage.slug}`}
                    unstyled
                    style={{
                      textDecoration: "none",
                      flex: "1 1 0",
                      minWidth: 0,
                      maxWidth: "220px",
                    }}
                  >
                    <Row
                      fillWidth
                      padding="20"
                      radius="l"
                      border="neutral-alpha-medium"
                      background="surface"
                      vertical="center"
                      gap="12"
                      className="project-card external-link-card subpage-nav-card"
                      style={{ height: "100%" }}
                    >
                      <span
                        className="external-link-arrow"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          flexShrink: 0,
                          transform: "rotate(180deg)",
                        }}
                      >
                        <Icon name="arrowRight" size="s" onBackground="neutral-weak" />
                      </span>
                      <Column gap="4" style={{ minWidth: 0, flex: 1 }}>
                        <Text variant="label-default-xs" onBackground="neutral-weak">
                          {ui.previousLabel}
                        </Text>
                        <Text
                          variant="heading-strong-s"
                          onBackground="neutral-strong"
                          className="external-link-title"
                        >
                          {prevSubpage.title}
                        </Text>
                      </Column>
                    </Row>
                  </SmartLink>
                )}

                {nextSubpage && (
                  <SmartLink
                    href={`/projects/${nextSubpage.slug}`}
                    unstyled
                    style={{
                      textDecoration: "none",
                      flex: "1 1 0",
                      minWidth: 0,
                      maxWidth: "220px",
                      marginLeft: "auto",
                    }}
                  >
                    <Row
                      fillWidth
                      padding="20"
                      radius="l"
                      border="neutral-alpha-medium"
                      background="surface"
                      horizontal="end"
                      vertical="center"
                      gap="12"
                      className="project-card external-link-card subpage-nav-card"
                      style={{ height: "100%" }}
                    >
                      <Column gap="4" align="end" style={{ minWidth: 0, flex: 1 }}>
                        <Text variant="label-default-xs" onBackground="neutral-weak">
                          {ui.nextLabel}
                        </Text>
                        <Text
                          variant="heading-strong-s"
                          onBackground="neutral-strong"
                          className="external-link-title"
                          align="right"
                        >
                          {nextSubpage.title}
                        </Text>
                      </Column>
                      <span
                        className="external-link-arrow"
                        style={{ display: "inline-flex", alignItems: "center", flexShrink: 0 }}
                      >
                        <Icon name="arrowRight" size="s" onBackground="neutral-weak" />
                      </span>
                    </Row>
                  </SmartLink>
                )}
              </Row>
            )}

            {/* Related Links */}
            <Column fillWidth gap="24" horizontal="center" marginTop="40">
              <Column fillWidth gap="12">
                <Heading as="h2" variant="display-strong-xs" onBackground="neutral-strong">
                  {ui.relatedProjects}
                </Heading>
                <div
                  style={{
                    width: "100%",
                    height: "1px",
                    background: "var(--neutral-alpha-medium)",
                  }}
                />
              </Column>

              <ProjectList exclude={[parentSlug, post.slug]} range={[1, 3]} locale={locale} />
            </Column>
            <ScrollToHash />
          </Column>
        </Row>

        {/* Table of Content */}
        <Column
          paddingX="m"
          fitHeight
          position="sticky"
          gap="16"
          m={{ hide: true }}
          style={{ width: "300px", flexShrink: 0, top: "84px", marginTop: "44px", alignSelf: "flex-start" }}
        >
          <ProjectTableOfContents key={`${post.slug}-${locale}`} label={ui.onThisPage} />
        </Column>
      </Row>
    </Column>
  );
}
