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
  Media,
  Meta,
  Row,
  Schema,
  SmartLink,
  Tag,
  Text,
} from "@once-ui-system/core";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectTableOfContents } from "@/components/projects/ProjectTableOfContents";
import { CustomMDX, ProjectSidebarNav, ScrollToHash } from "@/components";
import { ProjectList } from "@/components/projects/ProjectList";
import { baseURL, getLocalizedContent, home, person, projects } from "@/resources";
import { formatDate } from "@/utils/formatDate";
import { getLocalizedProjects } from "@/utils/utils";
import { getLocale } from "@/utils/i18n";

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
  const { ui, projects: localizedProjects } = getLocalizedContent(locale);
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
  const isOverview = post.slug === parentSlug;
  const caseStudyType = post.metadata.case_study_type || post.metadata.title;

  const externalLinks =
    post.metadata.external_links && post.metadata.external_links.length > 0
      ? post.metadata.external_links
      : post.metadata.links && post.metadata.links.length > 0
        ? post.metadata.links
        : parentPost?.metadata.external_links || parentPost?.metadata.links || [];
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
  const subpages = allPosts
    .filter((p) => p.slug === parentSlug || p.metadata.parent === parentSlug)
    .sort((a, b) => (a.metadata.order || 0) - (b.metadata.order || 0))
    .map((p) => ({
      title: p.slug === parentSlug ? ui.overview : p.metadata.title,
      description: p.metadata.summary,
      slug: p.slug,
      order: p.metadata.order || 0,
    }));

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

      <Column maxWidth="m" gap="16" horizontal="center" align="center" paddingX="m">
        <Row gap="8" vertical="center" horizontal="center" wrap>
          <SmartLink href="/projects" unstyled className="breadcrumb-link">
            <Text variant="label-strong-m" onBackground="neutral-weak">
              {localizedProjects.label}
            </Text>
          </SmartLink>
          <Text variant="label-default-m" onBackground="neutral-weak">/</Text>
          <SmartLink href="/projects" unstyled className="breadcrumb-link">
            <Text variant="label-strong-m" onBackground="neutral-weak">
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
                <Text variant="label-strong-m" onBackground="neutral-weak">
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

        <Text variant="body-default-m" onBackground="neutral-medium" align="center" style={{ lineHeight: "1.65" }}>
          {post.metadata.summary}
        </Text>
      </Column>

      <Row fillWidth>
        <Column
          paddingRight="24"
          fitHeight
          position="sticky"
          gap="16"
          m={{ hide: true }}
          style={{ width: "280px", flexShrink: 0, top: "96px", alignSelf: "flex-start", zIndex: 2 }}
        >
          {subpages.length > 1 && <ProjectSidebarNav subpages={subpages} />}
        </Column>

        <Row fillWidth horizontal="center" style={{ minWidth: 0 }}>
          <Column as="section" maxWidth="m" paddingX="m" fillWidth horizontal="center" gap="l">
            {heroCover && (
              <Media priority aspectRatio="16 / 9" radius="m" enlarge alt={post.metadata.title} src={heroCover} />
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
                      {tools.map((tool) => (
                        <span
                          key={tool}
                          style={{
                            padding: "2px 8px",
                            borderRadius: "4px",
                            background: "var(--neutral-alpha-weak)",
                            color: "var(--neutral-on-background-strong)",
                            fontSize: "0.8125rem",
                            lineHeight: "1.5",
                          }}
                        >
                          {tool}
                        </span>
                      ))}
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
                      flex: "1 1 200px",
                      maxWidth: "260px",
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
                      <span className="external-link-arrow">
                        <Icon name="arrowUpRight" size="s" onBackground="neutral-weak" />
                      </span>
                    </Row>
                  </SmartLink>
                ))}
              </Row>
            )}

            {/* Content */}
            <Column as="article" maxWidth="s" fillWidth>
              <CustomMDX source={post.content} />
            </Column>

            {/* Previous / Next Subpage Navigation */}
            {(prevSubpage || nextSubpage) && (
              <Row maxWidth="s" fillWidth gap="12" horizontal="between" wrap paddingTop="16">
                {prevSubpage && (
                  <SmartLink
                    href={`/projects/${prevSubpage.slug}`}
                    unstyled
                    style={{ textDecoration: "none", width: "260px", maxWidth: "100%" }}
                  >
                    <Row
                      fillWidth
                      padding="20"
                      radius="l"
                      border="neutral-alpha-medium"
                      background="surface"
                      vertical="center"
                      gap="12"
                      className="project-card external-link-card"
                      style={{ height: "100%" }}
                    >
                      <span
                        className="external-link-arrow"
                        style={{ display: "inline-flex", transform: "rotate(180deg)" }}
                      >
                        <Icon name="arrowRight" size="s" onBackground="neutral-weak" />
                      </span>
                      <Column gap="4" style={{ minWidth: 0 }}>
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
                      width: "260px",
                      maxWidth: "100%",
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
                      className="project-card external-link-card"
                      style={{ height: "100%" }}
                    >
                      <Column gap="4" align="end" style={{ minWidth: 0 }}>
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
                      <span className="external-link-arrow">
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
          paddingLeft="24"
          fitHeight
          position="sticky"
          gap="16"
          m={{ hide: true }}
          style={{ width: "280px", flexShrink: 0, top: "96px", alignSelf: "flex-start" }}
        >
          <ProjectTableOfContents key={`${post.slug}-${locale}`} label={ui.onThisPage} />
        </Column>
      </Row>
    </Column>
  );
}
