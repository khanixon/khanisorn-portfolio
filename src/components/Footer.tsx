import { IconButton, Row, Text } from "@once-ui-system/core";
import { person, social } from "@/resources";
import { FooterCityGame } from "./FooterCityGame";
import styles from "./Footer.module.scss";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerMeta = (
    <Row
      className={styles.mobile}
      gap="12"
      horizontal="end"
      vertical="center"
      wrap
      s={{
        direction: "column",
        horizontal: "end",
        align: "end",
      }}
    >
      <Text variant="body-default-s" onBackground="neutral-strong">
        <Text onBackground="neutral-weak">© {currentYear} </Text>
        <Text>{person.name}</Text>
        <Text onBackground="neutral-weak"> · Portfolio</Text>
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
  );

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
      <FooterCityGame headerRight={footerMeta} />
    </Row>
  );
};
