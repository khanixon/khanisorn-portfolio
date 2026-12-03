import { Column, Heading, Text } from "@once-ui-system/core";

export default function NotFound() {
  return (
    <Column as="section" fill center paddingBottom="160" gap="m">
      <img
        src="/images/illustrations/404-status.png"
        alt="404 Page Not Found"
        className="illustration-rich"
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
