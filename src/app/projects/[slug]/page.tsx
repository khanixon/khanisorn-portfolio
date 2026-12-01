import {
  Avatar,
  AvatarGroup,
  Button,
  Card,
  Column,
  Flex,
  Heading,
  HeadingNav,
  Icon,
  Line,
  Media,
  Meta,
  Row,
  Schema,
  SmartLink,
  Text,
} from "@once-ui-system/core";
import { Metadata } from "next";
import { notFound } from "next/navigation";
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
  const { ui } = getLocalizedContent(locale);
  const allPosts = getLocalizedProjects(locale);
  const post = allPosts.find((post) => post.slug === slugPath);

  if (!post) {
    notFound();
  }

  // Determine parent slug (if this is a subpage, use its parent, otherwise use its own slug)
  const parentSlug = post.metadata.parent || post.slug;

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

  const heroCover =
    post.metadata.coverFullscreen ||
    post.metadata.cover ||
    post.metadata.images?.[0] ||
    "";

  return (
    <Row fillWidth>
      <Column
        maxWidth={20}
        paddingRight="40"
        fitHeight
        position="sticky"
        top="80"
        gap="16"
        m={{ hide: true }}
      >
        {subpages.length > 1 && <ProjectSidebarNav subpages={subpages} />}
      </Column>

      <Row fillWidth horizontal="center">
        <Column as="section" maxWidth="m" horizontal="center" gap="l" paddingTop="24">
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
          <Column maxWidth="s" gap="16" horizontal="center" align="center">
            <Row gap={0.25}>
              <SmartLink href="/projects">
                <Text variant="label-strong-m">{routeParams.slug}</Text>
              </SmartLink>
              <Text>/</Text>
              <SmartLink href="/projects">
                <Text variant="label-strong-m">
                  {post.metadata.project_type || post.metadata.subtitle || "Mobile App"}
                </Text>
              </SmartLink>
              <Text>/</Text>
              <Text variant="label-strong-m">Overview</Text>
            </Row>

            <Text variant="body-default-xs" onBackground="neutral-weak" marginBottom="12">
              {post.metadata.publishedAt && formatDate(post.metadata.publishedAt)}
            </Text>

            <Heading variant="display-strong-m">{post.metadata.title}</Heading>

            <Text onBackground="neutral-weak" align="center">
              {post.metadata.summary}
            </Text>
          </Column>

          {heroCover && (
            <Media priority aspectRatio="16 / 9" radius="m" enlarge alt={post.metadata.title} src={heroCover} />
          )}

          {/* Content */}
          <Column as="article" maxWidth="s">
            <CustomMDX source={post.content} />
          </Column>

          {/* Page Navigation (Mobile) */}
          <Row gap="12" fillWidth paddingX="l">
            {/* <ProjectSidebarNav subpages={subpages} /> */}
            {subpages
              .filter((subpage) => subpage.slug !== post.slug)
              .map((subpage) => (
                <Card
                  key={subpage.slug}
                  radius="s-8"
                  direction="column"
                  border="neutral-alpha-medium"
                  padding="20"
                  gap={0.5}
                  href={`/projects/${subpage.slug}`}
                >
                  <Row gap={0.25} vertical="center">
                    <Heading variant="heading-strong-m">{subpage.title}</Heading>
                    <Icon name="chevronRight" size="xs" />
                  </Row>

                  <Text onBackground="neutral-weak" variant="body-default-s">
                    {subpage.description}
                  </Text>
                </Card>
              ))}
          </Row>

          {/* Related Links */}
          <Column fillWidth gap="40" horizontal="center" marginTop="40">
            <Line maxWidth="40" />
            <Heading as="h2" variant="heading-strong-xl" marginBottom="24">
              {ui.relatedProjects}
            </Heading>

            <ProjectList exclude={[parentSlug, post.slug]} range={[1, 2]} locale={locale} />
          </Column>
          <ScrollToHash />
        </Column>
      </Row>

      {/* Table of Content */}
      <Column paddingLeft="40" fitHeight position="sticky" top="80" gap="16" m={{ hide: true }}>
        <HeadingNav fitHeight />
      </Column>
    </Row>
  );
}
