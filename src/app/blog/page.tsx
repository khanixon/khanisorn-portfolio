import { Column, Heading, Icon, Meta, Row, Schema, SmartLink, Text } from "@once-ui-system/core";
import { baseURL, blog, getLocalizedContent, person } from "@/resources";
import { getLocale } from "@/utils/i18n";

export async function generateMetadata() {
  return Meta.generate({
    title: blog.title,
    description: blog.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(blog.title)}`,
    path: blog.path,
  });
}

export default async function Blog() {
  const locale = await getLocale();
  const { blog: localizedBlog, ui } = getLocalizedContent(locale);

  return (
    <Column maxWidth="m" paddingX="m" fillWidth gap="32">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={localizedBlog.title}
        description={localizedBlog.description}
        path={localizedBlog.path}
        image={`/api/og/generate?title=${encodeURIComponent(localizedBlog.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}/blog`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column fillWidth gap="12">
        <Heading variant="display-strong-m" onBackground="neutral-strong">
          {ui.blogPageTitle}
        </Heading>
        <Text variant="body-default-m" onBackground="neutral-medium" style={{ maxWidth: "42rem" }}>
          {ui.blogPageSubtitle}
        </Text>
        <div
          style={{
            width: "100%",
            height: "1px",
            background: "var(--neutral-alpha-medium)",
            marginTop: "8px",
          }}
        />
      </Column>

      <Column
        fillWidth
        paddingBottom="16"
        horizontal="center"
        align="center"
        gap="20"
      >
        <div style={{ width: "240px", maxWidth: "100%" }}>
          <img
            src="/images/illustrations/maintenance-status.jpeg"
            alt={ui.blogComingSoonTitle}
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
            {ui.blogComingSoonTitle}
          </Heading>
          <Text
            variant="body-default-m"
            onBackground="neutral-medium"
            align="center"
            style={{ lineHeight: "1.65" }}
          >
            {ui.blogComingSoonDescription}
          </Text>
        </Column>

        <Row gap="12" wrap horizontal="center" paddingTop="4">
          <SmartLink href="/" unstyled className="card-link-btn">
            <Text variant="label-strong-s">{ui.backToHomeCta}</Text>
          </SmartLink>
          <SmartLink href="/projects" unstyled className="card-link-btn">
            <Text variant="label-strong-s">{ui.viewAllProjects}</Text>
            <Icon name="arrowRight" size="xs" />
          </SmartLink>
        </Row>
      </Column>
    </Column>
  );
}
