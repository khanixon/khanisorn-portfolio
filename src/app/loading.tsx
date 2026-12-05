import { Column, Grid, Row } from "@once-ui-system/core";
import { SkeletonBox, SkeletonProjectCard } from "@/components/SkeletonBlocks";

export default function HomeLoading() {
  return (
    <Column maxWidth="m" fillWidth>
      <Row fillWidth className="profile-main-row" s={{ direction: "column" }} horizontal="center">
        {/* Left Profile Card Skeleton */}
        <Column
          className="profile-sidebar-col"
          paddingX="m"
          paddingBottom="xl"
          style={{ width: "360px", flexShrink: 0 }}
          s={{ style: { width: "100%" } }}
        >
          <Column
            fillWidth
            radius="l"
            background="surface"
            border="neutral-alpha-medium"
            style={{ overflow: "hidden" }}
          >
            <Row
              fillWidth
              paddingX="16"
              paddingY="12"
              horizontal="between"
              vertical="center"
              style={{ borderBottom: "1px solid var(--neutral-alpha-medium)" }}
            >
              <SkeletonBox width="46px" height="10px" />
              <SkeletonBox width="100px" height="12px" />
            </Row>
            <Column fillWidth gap="m" padding="20" horizontal="center">
              <SkeletonBox width="160px" height="160px" radius="999px" />
              <Row fillWidth paddingY="8" gap="16" horizontal="center">
                <SkeletonBox width="70px" height="36px" />
                <SkeletonBox width="70px" height="36px" />
              </Row>
              <Column fillWidth gap="12">
                <SkeletonBox width="75%" height="16px" />
                <SkeletonBox width="85%" height="16px" />
                <SkeletonBox width="65%" height="16px" />
                <SkeletonBox width="80%" height="16px" />
              </Column>
            </Column>
          </Column>
        </Column>

        {/* Right Main Content Skeleton */}
        <Column flex={9} maxWidth={42} paddingX="m" gap="l" style={{ minWidth: 0 }}>
          <Column fillWidth gap="12" marginBottom="m">
            <SkeletonBox width="260px" height="40px" radius="var(--radius-m)" />
            <SkeletonBox width="180px" height="22px" />
            <Row gap="8" wrap paddingTop="8">
              <SkeletonBox width="110px" height="34px" radius="999px" />
              <SkeletonBox width="130px" height="34px" radius="999px" />
              <SkeletonBox width="120px" height="34px" radius="999px" />
            </Row>
          </Column>

          <Column fillWidth gap="12" marginBottom="m">
            <SkeletonBox width="100%" height="16px" />
            <SkeletonBox width="95%" height="16px" />
            <SkeletonBox width="80%" height="16px" />
          </Column>

          <Column fillWidth gap="16">
            <SkeletonBox width="180px" height="28px" />
            <Grid columns={2} s={{ columns: 1 }} gap="16" fillWidth>
              <SkeletonProjectCard />
              <SkeletonProjectCard />
            </Grid>
          </Column>
        </Column>
      </Row>
    </Column>
  );
}
