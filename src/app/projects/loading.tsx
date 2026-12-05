import { Column, Grid, Row } from "@once-ui-system/core";
import {
  SkeletonBox,
  SkeletonPageHeader,
  SkeletonProjectCard,
} from "@/components/SkeletonBlocks";

export default function ProjectsLoading() {
  return (
    <Column maxWidth="m" paddingX="m" fillWidth gap="l">
      <SkeletonPageHeader />
      <Row gap="12" wrap>
        <SkeletonBox width="84px" height="34px" radius="999px" />
        <SkeletonBox width="108px" height="34px" radius="999px" />
        <SkeletonBox width="118px" height="34px" radius="999px" />
      </Row>
      <Grid columns={2} s={{ columns: 1 }} gap="20" fillWidth>
        <SkeletonProjectCard />
        <SkeletonProjectCard />
        <SkeletonProjectCard />
        <SkeletonProjectCard />
      </Grid>
    </Column>
  );
}
