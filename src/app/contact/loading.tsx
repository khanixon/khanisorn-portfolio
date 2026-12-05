import { Column, Row } from "@once-ui-system/core";
import { SkeletonBox, SkeletonPageHeader } from "@/components/SkeletonBlocks";

export default function ContactLoading() {
  return (
    <Column maxWidth="m" paddingX="m" fillWidth gap="l">
      <SkeletonPageHeader />
      <Row fillWidth gap="m" wrap vertical="center">
        <Column fillWidth gap="12" style={{ flex: "1 1 340px", maxWidth: "540px" }}>
          <SkeletonBox width="100%" height="64px" radius="var(--radius-m)" />
          <SkeletonBox width="100%" height="64px" radius="var(--radius-m)" />
          <SkeletonBox width="100%" height="64px" radius="var(--radius-m)" />
          <SkeletonBox width="100%" height="64px" radius="var(--radius-m)" />
        </Column>
        <Column horizontal="center" style={{ width: "300px", maxWidth: "100%", flexShrink: 0 }}>
          <SkeletonBox width="300px" height="240px" radius="var(--radius-m)" />
        </Column>
      </Row>
    </Column>
  );
}
