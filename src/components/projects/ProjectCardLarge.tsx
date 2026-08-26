"use client";

import { Card, Column, Media, Row, Text } from "@once-ui-system/core";

interface ProjectCardLargeProps {
  post: any;
}

export function ProjectCardLarge({ post }: ProjectCardLargeProps) {
  const coverImage = post.metadata.images?.[0] || post.metadata.image;

  return (
    <Card
      fillWidth
      href={`/projects/${post.slug}`}
      transition="micro-medium"
      direction="column"
      border="neutral-alpha-weak"
      radius="l-4"
    >
      {coverImage && (
        <Media
          priority
          sizes="(max-width: 960px) 100vw, 960px"
          src={coverImage}
          alt={post.metadata.title}
          aspectRatio="16 / 9"
        />
      )}
      <Column padding="24" gap="12">
        <Row vertical="center" gap="12" wrap>
          <Text variant="heading-strong-xl">{post.metadata.title}</Text>
          {post.metadata.tag && (
            <Text variant="label-default-s" onBackground="neutral-medium" style={{ border: "1px solid var(--neutral-alpha-weak)", padding: "4px 8px", borderRadius: "8px" }}>
              {post.metadata.tag}
            </Text>
          )}
        </Row>
        <Text variant="body-default-l" onBackground="neutral-weak">
          {post.metadata.summary}
        </Text>
      </Column>
    </Card>
  );
}
