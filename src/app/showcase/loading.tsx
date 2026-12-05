import { Column, Row } from "@once-ui-system/core";
import {
  SkeletonBox,
  SkeletonPageHeader,
  SkeletonShowcaseCard,
} from "@/components/SkeletonBlocks";

export default function ShowcaseLoading() {
  return (
    <Column maxWidth="m" paddingX="m" fillWidth gap="l">
      <SkeletonPageHeader />
      <Row gap="12" wrap>
        <SkeletonBox width="84px" height="34px" radius="999px" />
        <SkeletonBox width="110px" height="34px" radius="999px" />
        <SkeletonBox width="120px" height="34px" radius="999px" />
      </Row>
      <Column fillWidth gap="m">
        <SkeletonBox width="180px" height="28px" />
        <div className="og-preview-grid">
          <SkeletonShowcaseCard />
          <SkeletonShowcaseCard />
          <SkeletonShowcaseCard />
          <SkeletonShowcaseCard />
        </div>
      </Column>
    </Column>
  );
}
