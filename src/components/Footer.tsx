import { Icon, Row, SmartLink, Text } from "@once-ui-system/core";
import { person, social } from "@/resources";
import styles from "./Footer.module.scss";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Row
      as="footer"
      data-theme="dark"
      fillWidth
      paddingY="8"
      paddingX="16"
      horizontal="center"
      s={{ direction: "column" }}
      style={{
        background: "#121318",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
      }}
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
            .filter((item) => item.essential && item.link)
            .map((item) => (
              <SmartLink
                key={item.name}
                href={item.link}
                unstyled
                className="card-icon-btn has-tooltip"
                aria-label={item.name}
              >
                <Icon name={item.icon} size="s" />
                <span className="tooltip-bubble">{item.name}</span>
              </SmartLink>
            ))}
        </Row>
      </Row>
      <Row height="64" hide s={{ hide: false }} />
    </Row>
  );
};
