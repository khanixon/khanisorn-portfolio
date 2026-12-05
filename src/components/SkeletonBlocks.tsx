import { Column, Row } from "@once-ui-system/core";
import type { CSSProperties } from "react";

export function SkeletonBox({
  width = "100%",
  height = "16px",
  radius = "var(--radius-s)",
  style,
}: {
  width?: string;
  height?: string;
  radius?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      className="skeleton-shimmer"
      style={{
        width,
        height,
        borderRadius: radius,
        flexShrink: 0,
        ...style,
      }}
    />
  );
}

export function SkeletonPageHeader() {
  return (
    <Column fillWidth gap="12">
      <SkeletonBox width="240px" height="36px" radius="var(--radius-m)" />
      <SkeletonBox width="48px" height="3px" radius="2px" />
      <SkeletonBox width="min(520px, 100%)" height="18px" />
      <SkeletonBox width="min(380px, 85%)" height="18px" />
    </Column>
  );
}

export function SkeletonProjectCard() {
  return (
    <Column
      fillWidth
      gap="0"
      radius="l"
      border="neutral-alpha-medium"
      background="surface"
      style={{ overflow: "hidden", height: "100%" }}
    >
      <SkeletonBox
        width="100%"
        height="auto"
        radius="0"
        style={{ aspectRatio: "16 / 9" }}
      />
      <Column fillWidth gap="12" padding="16">
        <SkeletonBox width="90px" height="14px" />
        <SkeletonBox width="70%" height="22px" />
        <SkeletonBox width="100%" height="14px" />
        <SkeletonBox width="82%" height="14px" />
        <Row gap="8" paddingTop="8">
          <SkeletonBox width="110px" height="32px" radius="999px" />
          <SkeletonBox width="110px" height="32px" radius="999px" />
        </Row>
      </Column>
    </Column>
  );
}

export function SkeletonShowcaseCard() {
  return (
    <Row
      fillWidth
      gap="16"
      padding="16"
      radius="l"
      border="neutral-alpha-medium"
      background="surface"
      vertical="start"
      style={{ minHeight: "124px" }}
    >
      <SkeletonBox width="44px" height="44px" radius="var(--radius-m)" />
      <Column gap="8" flex={1}>
        <SkeletonBox width="90px" height="12px" />
        <SkeletonBox width="75%" height="20px" />
        <SkeletonBox width="95%" height="14px" />
        <SkeletonBox width="120px" height="12px" style={{ marginTop: "4px" }} />
      </Column>
    </Row>
  );
}
