import { Column, Heading, Text } from "@once-ui-system/core";
import { SkeletonImage } from "@/components/SkeletonMedia";

export default function NotFound() {
  return (
    <Column as="section" fill center paddingBottom="160" gap="m">
      <SkeletonImage
        src="/images/illustrations/status-404.png"
        alt="404 Page Not Found"
        style={{
          width: "100%",
          maxWidth: "240px",
          height: "auto",
          borderRadius: "var(--radius-l)",
          objectFit: "contain",
        }}
      />
      <Text marginBottom="xs" variant="display-strong-xl">
        404
      </Text>
      <Heading marginBottom="s" variant="display-default-xs">
        Page Not Found
      </Heading>
      <Text onBackground="neutral-weak">The page you are looking for does not exist.</Text>
    </Column>
  );
}
