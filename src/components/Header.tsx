"use client";

import { Column, Icon, Line, Row, Text, ToggleButton } from "@once-ui-system/core";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { display, contact, home, projects, routes } from "@/resources";

import styles from "./Header.module.scss";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import type { Locale } from "@/utils/i18n";

type TimeDisplayProps = {
  timeZone: string;
  locale?: string; // Optionally allow locale, defaulting to 'en-GB'
};

const TimeDisplay: React.FC<TimeDisplayProps> = ({ timeZone, locale = "en-GB" }) => {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const timeString = new Intl.DateTimeFormat(locale, options).format(now);
      setCurrentTime(timeString);
    };

    updateTime();
    const intervalId = setInterval(updateTime, 1000);

    return () => clearInterval(intervalId);
  }, [timeZone, locale]);

  return <>{currentTime}</>;
};

export default TimeDisplay;

export const Header = () => {
  const pathname = usePathname() ?? "";
  const [locale, setLocale] = useState<Locale>("th");

  useEffect(() => {
    const read = () => {
      const match = document.cookie.match(/(?:^|;\s*)locale=(th|en)/);
      setLocale(match?.[1] === "en" ? "en" : "th");
    };
    read();
    const id = setInterval(read, 400);
    return () => clearInterval(id);
  }, []);

  const navLabels =
    locale === "en"
      ? { home: "About Me", projects: "Projects", showcase: "Showcase", contact: "Contact" }
      : { home: home.label, projects: projects.label, showcase: "ตัวอย่างงาน", contact: contact.label };

  return (
    <>
      <Row
        fitHeight
        className={styles.position}
        position="sticky"
        top="8"
        as="header"
        zIndex={9}
        fillWidth
        padding="8"
        horizontal="center"
        data-border="rounded"
        s={{
          padding: "4",
        }}
      >
        <Row fillWidth horizontal="center">
          <Row
            background="surface"
            border="neutral-alpha-medium"
            radius="m-4"
            padding="4"
            horizontal="center"
            zIndex={1}
            className="nav-pill"
          >
            <Row gap="4" s={{ gap: "2" }} vertical="center" textVariant="body-default-s" suppressHydrationWarning>
              {routes["/"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      size="l"
                      href="/"
                      selected={pathname === "/"}
                      className={`nav-item ${pathname === "/" ? "nav-item-selected" : ""}`}
                    >
                      <Row gap="8" vertical="center">
                        <Icon name="person" size="s" onBackground="neutral-weak" />
                        <Text variant="label-strong-s" style={{ lineHeight: 1 }}>
                          {navLabels.home}
                        </Text>
                      </Row>
                    </ToggleButton>
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton
                      size="l"
                      href="/"
                      selected={pathname === "/"}
                      className={`nav-item mobile-nav-btn ${pathname === "/" ? "nav-item-selected" : ""}`}
                    >
                      <Column gap="2" horizontal="center" vertical="center">
                        <Icon name="person" size="s" onBackground="neutral-weak" />
                        <Text
                          variant="label-strong-xs"
                          className="mobile-nav-label-text"
                          style={{ lineHeight: 1.1, fontSize: "10px", whiteSpace: "nowrap" }}
                        >
                          {navLabels.home}
                        </Text>
                      </Column>
                    </ToggleButton>
                  </Row>
                </>
              )}

              {routes["/projects"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      size="l"
                      href="/projects"
                      selected={pathname.startsWith("/projects")}
                      className={`nav-item ${pathname.startsWith("/projects") ? "nav-item-selected" : ""}`}
                    >
                      <Row gap="8" vertical="center">
                        <Icon name="folder" size="s" onBackground="neutral-weak" />
                        <Text variant="label-strong-s" style={{ lineHeight: 1 }}>
                          {navLabels.projects}
                        </Text>
                      </Row>
                    </ToggleButton>
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton
                      size="l"
                      href="/projects"
                      selected={pathname.startsWith("/projects")}
                      className={`nav-item mobile-nav-btn ${pathname.startsWith("/projects") ? "nav-item-selected" : ""}`}
                    >
                      <Column gap="2" horizontal="center" vertical="center">
                        <Icon name="folder" size="s" onBackground="neutral-weak" />
                        <Text
                          variant="label-strong-xs"
                          className="mobile-nav-label-text"
                          style={{ lineHeight: 1.1, fontSize: "10px", whiteSpace: "nowrap" }}
                        >
                          {navLabels.projects}
                        </Text>
                      </Column>
                    </ToggleButton>
                  </Row>
                </>
              )}
              {routes["/showcase"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      size="l"
                      href="/showcase"
                      selected={pathname.startsWith("/showcase") || pathname.startsWith("/blog")}
                      className={`nav-item ${pathname.startsWith("/showcase") || pathname.startsWith("/blog") ? "nav-item-selected" : ""}`}
                    >
                      <Row gap="8" vertical="center">
                        <Icon name="showcase" size="s" onBackground="neutral-weak" />
                        <Text variant="label-strong-s" style={{ lineHeight: 1 }}>
                          {navLabels.showcase}
                        </Text>
                      </Row>
                    </ToggleButton>
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton
                      size="l"
                      href="/showcase"
                      selected={pathname.startsWith("/showcase") || pathname.startsWith("/blog")}
                      className={`nav-item mobile-nav-btn ${pathname.startsWith("/showcase") || pathname.startsWith("/blog") ? "nav-item-selected" : ""}`}
                    >
                      <Column gap="2" horizontal="center" vertical="center">
                        <Icon name="showcase" size="s" onBackground="neutral-weak" />
                        <Text
                          variant="label-strong-xs"
                          className="mobile-nav-label-text"
                          style={{ lineHeight: 1.1, fontSize: "10px", whiteSpace: "nowrap" }}
                        >
                          {navLabels.showcase}
                        </Text>
                      </Column>
                    </ToggleButton>
                  </Row>
                </>
              )}
              {routes["/contact"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      size="l"
                      href="/contact"
                      selected={pathname.startsWith("/contact")}
                      className={`nav-item ${pathname.startsWith("/contact") ? "nav-item-selected" : ""}`}
                    >
                      <Row gap="8" vertical="center">
                        <Icon name="contact" size="s" onBackground="neutral-weak" />
                        <Text variant="label-strong-s" style={{ lineHeight: 1 }}>
                          {navLabels.contact}
                        </Text>
                      </Row>
                    </ToggleButton>
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton
                      size="l"
                      href="/contact"
                      selected={pathname.startsWith("/contact")}
                      className={`nav-item mobile-nav-btn ${pathname.startsWith("/contact") ? "nav-item-selected" : ""}`}
                    >
                      <Column gap="2" horizontal="center" vertical="center">
                        <Icon name="contact" size="s" onBackground="neutral-weak" />
                        <Text
                          variant="label-strong-xs"
                          className="mobile-nav-label-text"
                          style={{ lineHeight: 1.1, fontSize: "10px", whiteSpace: "nowrap" }}
                        >
                          {navLabels.contact}
                        </Text>
                      </Column>
                    </ToggleButton>
                  </Row>
                </>
              )}
              <Line background="neutral-alpha-medium" vert maxHeight="24" />
              <LanguageToggle />
              {display.themeSwitcher && <ThemeToggle />}
            </Row>
          </Row>
        </Row>
      </Row>
    </>
  );
};
