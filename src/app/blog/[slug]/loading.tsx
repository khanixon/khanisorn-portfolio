import { Column } from "@once-ui-system/core";
import { SkeletonBox } from "@/components/SkeletonBlocks";

export default function BlogPostLoading() {
  return (
    <Column maxWidth="s" paddingX="m" fillWidth gap="l">
      <SkeletonBox width="100px" height="18px" />
      <Column fillWidth gap="12">
        <SkeletonBox width="min(420px, 95%)" height="38px" radius="var(--radius-m)" />
        <SkeletonBox width="180px" height="16px" />
      </Column>
      <SkeletonBox
        width="100%"
        height="auto"
        radius="var(--radius-m)"
        style={{ aspectRatio: "16 / 9" }}
      />
      <Column fillWidth gap="12">
        <SkeletonBox width="100%" height="16px" />
        <SkeletonBox width="96%" height="16px" />
        <SkeletonBox width="90%" height="16px" />
        <SkeletonBox width="94%" height="16px" />
      </Column>
    </Column>
  );
}
