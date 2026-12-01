"use client";

import { Fade, Line, Row, ToggleButton } from "@once-ui-system/core";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { blog, display, contact, home, projects, routes } from "@/resources";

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
      ? { home: "About Me", projects: "Projects", blog: "Blog", contact: "Contact" }
      : { home: home.label, projects: projects.label, blog: blog.label, contact: contact.label };

  return (
    <>
      <Fade s={{ hide: true }} fillWidth position="fixed" height="80" zIndex={9} />
      <Fade
        hide
        s={{ hide: false }}
        fillWidth
        position="fixed"
        bottom="0"
        to="top"
        height="80"
        zIndex={9}
      />
      <Row
        fitHeight
        className={styles.position}
        position="sticky"
        as="header"
        zIndex={9}
        fillWidth
        padding="8"
        horizontal="center"
        data-border="rounded"
        s={{
          position: "fixed",
        }}
      >
        <Row fillWidth horizontal="center">
          <Row
            background="page"
            border="neutral-alpha-weak"
            radius="m-4"
            shadow="l"
            padding="4"
            horizontal="center"
            zIndex={1}
          >
            <Row gap="4" vertical="center" textVariant="body-default-s" suppressHydrationWarning>
              {routes["/"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      fillWidth
                      size="l"
                      prefixIcon="home"
                      href="/"
                      label={navLabels.home}
                      selected={pathname === "/"}
                    />
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton prefixIcon="home" href="/" size="l" selected={pathname === "/"} />
                  </Row>
                </>
              )}

              {routes["/projects"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      fillWidth
                      size="l"
                      prefixIcon="grid"
                      href="/projects"
                      label={navLabels.projects}
                      selected={pathname.startsWith("/projects")}
                    />
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton
                      size="l"
                      prefixIcon="grid"
                      href="/projects"
                      selected={pathname.startsWith("/projects")}
                    />
                  </Row>
                </>
              )}
              {routes["/blog"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      fillWidth
                      size="l"
                      prefixIcon="book"
                      href="/blog"
                      label={navLabels.blog}
                      selected={pathname.startsWith("/blog")}
                    />
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton
                      size="l"
                      prefixIcon="book"
                      href="/blog"
                      selected={pathname.startsWith("/blog")}
                    />
                  </Row>
                </>
              )}
              {routes["/contact"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      fillWidth
                      size="l"
                      prefixIcon="person"
                      href="/contact"
                      label={navLabels.contact}
                      selected={pathname.startsWith("/contact")}
                    />
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton
                      size="l"
                      prefixIcon="person"
                      href="/contact"
                      selected={pathname.startsWith("/contact")}
                    />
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
