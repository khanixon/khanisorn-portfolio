"use client";

import { Card, Column, Media, Row, Text } from "@once-ui-system/core";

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
    >
      {thumbnail && (
        <Column style={{ width: "240px", flexShrink: 0 }} s={{ style: { width: "100%" } }}>
          <Media
            sizes="(max-width: 768px) 100vw, 240px"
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
            <Text variant="label-default-s" onBackground="neutral-medium" style={{ border: "1px solid var(--neutral-alpha-weak)", padding: "4px 8px", borderRadius: "8px" }}>
              {post.metadata.tag}
            </Text>
          )}
        </Row>
        <Text variant="body-default-m" onBackground="neutral-weak">
          {post.metadata.summary}
        </Text>
      </Column>
    </Card>
  );
}
