import { Column, Row } from "@once-ui-system/core";
import { SkeletonBox } from "@/components/SkeletonBlocks";

export default function ProjectDetailLoading() {
  return (
    <Column as="section" fillWidth horizontal="center" gap="l">
      <Row fillWidth horizontal="center" style={{ maxWidth: "1280px" }}>
        {/* Left Project Sidebar Skeleton */}
        <Column
          l={{ hide: true }}
          paddingX="m"
          gap="12"
          style={{ width: "260px", flexShrink: 0, marginTop: "44px" }}
        >
          <SkeletonBox width="120px" height="14px" />
          <SkeletonBox width="100%" height="36px" radius="var(--radius-s)" />
          <SkeletonBox width="90%" height="36px" radius="var(--radius-s)" />
          <SkeletonBox width="85%" height="36px" radius="var(--radius-s)" />
        </Column>

        {/* Center Main Content Skeleton */}
        <Column maxWidth="m" paddingX="m" fillWidth horizontal="center" gap="m" style={{ flex: 1, minWidth: 0 }}>
          {/* Centered Breadcrumb, Title, Accent Bar & Summary */}
          <Column fillWidth gap="16" horizontal="center" align="center">
            <SkeletonBox width="180px" height="14px" />
            <SkeletonBox width="min(380px, 85%)" height="38px" radius="var(--radius-m)" />
            <SkeletonBox width="32px" height="3px" radius="2px" />
            <Column fillWidth gap="8" horizontal="center" align="center">
              <SkeletonBox width="min(540px, 95%)" height="16px" />
              <SkeletonBox width="min(380px, 75%)" height="16px" />
            </Column>
          </Column>

          {/* Hero Cover */}
          <SkeletonBox
            width="100%"
            height="auto"
            radius="var(--radius-m)"
            style={{ aspectRatio: "16 / 9" }}
          />

          {/* Metadata Block */}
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
            <Row fillWidth gap="16" vertical="center">
              <SkeletonBox width="120px" height="14px" />
              <SkeletonBox width="140px" height="14px" />
            </Row>
            <Row fillWidth gap="16" vertical="center">
              <SkeletonBox width="120px" height="14px" />
              <SkeletonBox width="180px" height="22px" radius="999px" />
            </Row>
            <Row fillWidth gap="16" vertical="center">
              <SkeletonBox width="120px" height="14px" />
              <SkeletonBox width="220px" height="22px" radius="999px" />
            </Row>
          </Column>

          {/* Article Body */}
          <Column maxWidth="s" fillWidth marginTop="l" gap="12">
            <SkeletonBox width="220px" height="26px" />
            <SkeletonBox width="100%" height="16px" />
            <SkeletonBox width="95%" height="16px" />
            <SkeletonBox width="88%" height="16px" />
            <SkeletonBox width="92%" height="16px" />
          </Column>
        </Column>

        {/* Right TOC Skeleton */}
        <Column
          m={{ hide: true }}
          paddingX="m"
          gap="12"
          style={{ width: "300px", flexShrink: 0, marginTop: "44px" }}
        >
          <SkeletonBox width="100px" height="12px" />
          <SkeletonBox width="80%" height="16px" />
          <SkeletonBox width="70%" height="16px" />
          <SkeletonBox width="75%" height="16px" />
          <SkeletonBox width="65%" height="16px" />
        </Column>
      </Row>
    </Column>
  );
}
