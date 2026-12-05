import { Column, Row } from "@once-ui-system/core";
import { SkeletonBox } from "@/components/SkeletonBlocks";

export default function ProjectDetailLoading() {
  return (
    <Column maxWidth="m" paddingX="m" fillWidth gap="l">
      <SkeletonBox width="110px" height="18px" />
      <Column fillWidth gap="12">
        <SkeletonBox width="120px" height="14px" />
        <SkeletonBox width="min(460px, 90%)" height="38px" radius="var(--radius-m)" />
        <SkeletonBox width="min(580px, 100%)" height="18px" />
      </Column>
      <SkeletonBox
        width="100%"
        height="auto"
        radius="var(--radius-m)"
        style={{ aspectRatio: "16 / 9" }}
      />
      <Row fillWidth gap="xl" wrap>
        <Column gap="12" style={{ flex: "1 1 420px" }}>
          <SkeletonBox width="200px" height="24px" />
          <SkeletonBox width="100%" height="16px" />
          <SkeletonBox width="95%" height="16px" />
          <SkeletonBox width="88%" height="16px" />
          <SkeletonBox width="92%" height="16px" />
        </Column>
        <Column gap="12" style={{ width: "260px", flexShrink: 0 }}>
          <SkeletonBox width="140px" height="20px" />
          <SkeletonBox width="100%" height="44px" radius="var(--radius-m)" />
          <SkeletonBox width="100%" height="44px" radius="var(--radius-m)" />
        </Column>
      </Row>
    </Column>
  );
}
