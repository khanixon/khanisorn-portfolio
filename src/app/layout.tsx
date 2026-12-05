import "@once-ui-system/core/css/styles.css";
import "@once-ui-system/core/css/tokens.css";
import "@/resources/custom.css";

import classNames from "classnames";

import {
  Background,
  Column,
  Flex,
  Meta,
  Opacity,
  RevealFx,
  SpacingToken,
} from "@once-ui-system/core";
import { Footer, Header, RouteGuard, Providers } from "@/components";
import { AssetPreloader } from "@/components/AssetPreloader";
import { baseURL, effects, fonts, style, dataStyle, home, person } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Flex
      suppressHydrationWarning
      as="html"
      lang={person.locale ?? "en"}
      fillWidth
      className={classNames(
        fonts.heading.variable,
        fonts.body.variable,
        fonts.label.variable,
        fonts.code.variable,
      )}
    >
      <head>
        <link rel="preload" as="image" href="/images/backgrounds/bg-dark.jpeg" />
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const root = document.documentElement;
                  const defaultTheme = 'system';
                  
                  // Set defaults from config
                  const config = ${JSON.stringify({
                    brand: style.brand,
                    accent: style.accent,
                    neutral: style.neutral,
                    solid: style.solid,
                    "solid-style": style.solidStyle,
                    border: style.border,
                    surface: style.surface,
                    transition: style.transition,
                    scaling: style.scaling,
                    "viz-style": dataStyle.variant,
                  })};
                  
                  // Clear stale style overrides in localStorage so config.ts stays authoritative
                  Object.keys(config).forEach(function(key) {
                    localStorage.removeItem('data-' + key);
                  });

                  // Apply default values from config (only theme dark/light is persisted in localStorage)
                  Object.entries(config).forEach(([key, value]) => {
                    root.setAttribute('data-' + key, value);
                  });
                  
                  // Resolve theme
                  const resolveTheme = (themeValue) => {
                    if (!themeValue || themeValue === 'system') {
                      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                    }
                    return themeValue;
                  };
                  
                  // Apply saved theme
                  const savedTheme = localStorage.getItem('data-theme');
                  const resolvedTheme = resolveTheme(savedTheme);
                  root.setAttribute('data-theme', resolvedTheme);
                } catch (e) {
                  console.error('Failed to initialize theme:', e);
                  document.documentElement.setAttribute('data-theme', 'dark');
                }
              })();
            `,
          }}
        />
      </head>
      <Providers>
        <AssetPreloader />
        <Column
          as="body"
          background="page"
          fillWidth
          style={{ minHeight: "100vh", position: "relative" }}
          margin="0"
          padding="0"
          horizontal="center"
        >
          <div
            aria-hidden="true"
            className="hero-bg-overlay"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "410px",
              overflow: "hidden",
              maskImage:
                "linear-gradient(to bottom, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.58) 18%, rgba(0, 0, 0, 0.12) 42%, rgba(0, 0, 0, 0) 68%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.58) 18%, rgba(0, 0, 0, 0.12) 42%, rgba(0, 0, 0, 0) 68%)",
              pointerEvents: "none",
              zIndex: 0,
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundImage: "var(--hero-bg-image)",
                backgroundSize: "cover",
                backgroundPosition: "center top",
                opacity: 0.78,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: "var(--hero-bg-image)",
                backgroundSize: "cover",
                backgroundPosition: "center top",
                filter: "blur(18px)",
                transform: "scale(1.08)",
                opacity: 0.72,
                maskImage:
                  "linear-gradient(to bottom, rgba(0, 0, 0, 0) 12%, rgba(0, 0, 0, 0.92) 40%, rgba(0, 0, 0, 0) 78%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, rgba(0, 0, 0, 0) 12%, rgba(0, 0, 0, 0.92) 40%, rgba(0, 0, 0, 0) 78%)",
              }}
            />
          </div>
          <RevealFx fill position="absolute">
            <Background
              mask={{
                x: effects.mask.x,
                y: effects.mask.y,
                radius: effects.mask.radius,
                cursor: effects.mask.cursor,
              }}
              gradient={{
                display: effects.gradient.display,
                opacity: effects.gradient.opacity as Opacity,
                x: effects.gradient.x,
                y: effects.gradient.y,
                width: effects.gradient.width,
                height: effects.gradient.height,
                tilt: effects.gradient.tilt,
                colorStart: effects.gradient.colorStart,
                colorEnd: effects.gradient.colorEnd,
              }}
              dots={{
                display: effects.dots.display,
                opacity: effects.dots.opacity as Opacity,
                size: effects.dots.size as SpacingToken,
                color: effects.dots.color,
              }}
              grid={{
                display: effects.grid.display,
                opacity: effects.grid.opacity as Opacity,
                color: effects.grid.color,
                width: effects.grid.width,
                height: effects.grid.height,
              }}
              lines={{
                display: effects.lines.display,
                opacity: effects.lines.opacity as Opacity,
                size: effects.lines.size as SpacingToken,
                thickness: effects.lines.thickness,
                angle: effects.lines.angle,
                color: effects.lines.color,
              }}
            />
          </RevealFx>
          <Header />
          <Flex
            zIndex={0}
            fillWidth
            padding="l"
            horizontal="center"
            flex={1}
            className="main-content-shell"
            style={{ position: "relative" }}
          >
            <div
              aria-hidden="true"
              className="hero-bg-overlay"
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "410px",
                overflow: "hidden",
                maskImage:
                  "linear-gradient(to top, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.58) 18%, rgba(0, 0, 0, 0.12) 42%, rgba(0, 0, 0, 0) 68%)",
                WebkitMaskImage:
                  "linear-gradient(to top, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.58) 18%, rgba(0, 0, 0, 0.12) 42%, rgba(0, 0, 0, 0) 68%)",
                pointerEvents: "none",
                zIndex: 0,
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundImage: "var(--hero-bg-image)",
                  backgroundSize: "cover",
                  backgroundPosition: "center bottom",
                  opacity: 0.78,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: "var(--hero-bg-image)",
                  backgroundSize: "cover",
                  backgroundPosition: "center bottom",
                  filter: "blur(18px)",
                  transform: "scale(1.08)",
                  opacity: 0.72,
                  maskImage:
                    "linear-gradient(to top, rgba(0, 0, 0, 0) 12%, rgba(0, 0, 0, 0.92) 40%, rgba(0, 0, 0, 0) 78%)",
                  WebkitMaskImage:
                    "linear-gradient(to top, rgba(0, 0, 0, 0) 12%, rgba(0, 0, 0, 0.92) 40%, rgba(0, 0, 0, 0) 78%)",
                }}
              />
            </div>
            <Flex horizontal="center" fillWidth minHeight="0" style={{ position: "relative", zIndex: 1 }}>
              <RouteGuard>{children}</RouteGuard>
            </Flex>
          </Flex>
          <Footer />
        </Column>
      </Providers>
    </Flex>
  );
}
