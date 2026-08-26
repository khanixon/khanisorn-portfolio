"use client";

import { Card, Column, Media, Row, Text, Tag } from "@once-ui-system/core";

interface ProjectCardSmallProps {
  post: any;
}

export function ProjectCardSmall({ post }: ProjectCardSmallProps) {
  const thumbnail = post.metadata.images?.[0] || post.metadata.image;

  return (
    <Card
      fillWidth
      href={`/projects/${post.slug}`}
      transition="micro-medium"
      direction="row"
      s={{ direction: "column" }}
      border="neutral-alpha-weak"
      radius="l-4"
      padding="16"
      gap="24"
      style={{ overflow: "hidden" }}
    >
      {thumbnail && (
        <Column style={{ minWidth: "280px", maxWidth: "280px" }} s={{ style: { minWidth: "100%", maxWidth: "100%" } }}>
          <Media
            sizes="(max-width: 768px) 100vw, 280px"
            src={thumbnail}
            alt={post.metadata.title}
            aspectRatio="16 / 9"
            radius="m"
          />
        </Column>
      )}
      <Column gap="12" vertical="center" fillWidth>
        <Row vertical="center" gap="12" wrap>
          <Text variant="heading-strong-l">{post.metadata.title}</Text>
          {post.metadata.tag && (
            <Tag variant="neutral" size="s" label={post.metadata.tag} />
          )}
        </Row>
        <Text variant="body-default-m" onBackground="neutral-weak">
          {post.metadata.summary}
        </Text>
      </Column>
    </Card>
  );
}
