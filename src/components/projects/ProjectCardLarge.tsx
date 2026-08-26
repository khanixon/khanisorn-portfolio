"use client";

import { Card, Column, Media, Row, Text, Tag } from "@once-ui-system/core";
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
      style={{ overflow: "hidden" }}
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
            <Tag variant="neutral" size="s" label={post.metadata.tag} />
          )}
        </Row>
        <Text variant="body-default-l" onBackground="neutral-weak">
        </Text>
      </Column>
    </Card>
  );
}
