import { IconButton, Row, Text } from "@once-ui-system/core";
import { person, social } from "@/resources";
import styles from "./Footer.module.scss";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Row
      as="footer"
      className="site-footer"
      fillWidth
      paddingY="8"
      paddingX="16"
      horizontal="center"
      s={{ direction: "column" }}
    >
      <Row
        className={styles.mobile}
        maxWidth="m"
        paddingY="4"
        paddingX="16"
        gap="12"
        horizontal="between"
        vertical="center"
        s={{
          direction: "column",
          horizontal: "center",
          align: "center",
        }}
      >
        <Text variant="body-default-s" onBackground="neutral-strong">
          <Text onBackground="neutral-weak">© {currentYear}</Text>
          <Text paddingX="8">{person.name}</Text>
          <Text onBackground="neutral-weak">· Portfolio</Text>
        </Text>
        <Row gap="8" vertical="center">
          {social
            .filter((item) => item.link && item.name !== "Email")
            .map((item) => (
              <span
                key={item.name}
                className="has-tooltip"
                style={{ display: "inline-flex" }}
              >
                <IconButton
                  href={item.link}
                  icon={item.icon}
                  aria-label={item.name}
                  size="s"
                  variant="ghost"
                />
                <span className="tooltip-bubble">{item.name}</span>
              </span>
            ))}
        </Row>
      </Row>
      <Row style={{ height: "68px" }} hide s={{ hide: false }} />
    </Row>
  );
};
