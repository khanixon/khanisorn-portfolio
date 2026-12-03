import type { IconName } from "@/resources/icons";

const LOGO_BASE = "/images/icons/logos";

const TECH_LOGO_MATCHERS: [RegExp, string][] = [
  [/typescript/i, `${LOGO_BASE}/typescript.svg`],
  [/javascript/i, `${LOGO_BASE}/javascript.svg`],
  [/next\.?js|next-intl/i, `${LOGO_BASE}/next-js.svg`],
  [/react/i, `${LOGO_BASE}/react-native.svg`],
  [/flutter/i, `${LOGO_BASE}/flutter.svg`],
  [/dart/i, `${LOGO_BASE}/dart.svg`],
  [/nestjs/i, `${LOGO_BASE}/nestjs.svg`],
  [/postgres/i, `${LOGO_BASE}/postgresql.svg`],
  [/redis/i, `${LOGO_BASE}/redis.svg`],
  [/docker/i, `${LOGO_BASE}/docker.svg`],
  [/\baws\b|\bs3\b|cognito/i, `${LOGO_BASE}/aws.svg`],
  [/figma|figjam/i, `${LOGO_BASE}/figma.svg`],
  [/illustrator/i, `${LOGO_BASE}/adobe-illustrator.svg`],
  [/affinity/i, `${LOGO_BASE}/affinity-designer.svg`],
  [/playwright/i, `${LOGO_BASE}/playwright.svg`],
  [/openclaw/i, `${LOGO_BASE}/openclaw.svg`],
  [/hermes/i, `${LOGO_BASE}/hermes-agent.svg`],
  [/firebase/i, `${LOGO_BASE}/firebase.svg`],
  [/fastlane/i, `${LOGO_BASE}/fastlane.svg`],
  [/gitlab/i, `${LOGO_BASE}/gitlab.svg`],
  [/github/i, `${LOGO_BASE}/github.svg`],
  [/golang|\bgo\b/i, `${LOGO_BASE}/golang.svg`],
  [/jest/i, `${LOGO_BASE}/jest.svg`],
  [/mongodb/i, `${LOGO_BASE}/mongodb.svg`],
  [/postman/i, `${LOGO_BASE}/postman.svg`],
  [/python/i, `${LOGO_BASE}/python.svg`],
  [/slack/i, `${LOGO_BASE}/slack.svg`],
  [/storybook/i, `${LOGO_BASE}/storybook.svg`],
  [/c#|csharp|c-sharp/i, `${LOGO_BASE}/c-sharp.svg`],
  [/asana/i, `${LOGO_BASE}/asana.svg`],
  [/atlassian|jira|confluence/i, `${LOGO_BASE}/atlassian.svg`],
];

const TECH_ICON_MATCHERS: [RegExp, IconName][] = [
  [/typescript/i, "typescript"],
  [/javascript/i, "javascript"],
  [/next\.?js|next-intl/i, "nextjs"],
  [/react/i, "react"],
  [/flutter/i, "flutter"],
  [/dart/i, "dart"],
  [/nestjs/i, "nestjs"],
  [/express/i, "express"],
  [/postgres/i, "postgresql"],
  [/redis/i, "redis"],
  [/elasticsearch/i, "elasticsearch"],
  [/sqlite/i, "sqlite"],
  [/docker/i, "docker"],
  [/terraform/i, "terraform"],
  [/\baws\b|\bs3\b|cognito/i, "aws"],
  [/figma|figjam/i, "figma"],
  [/expo|eas build/i, "expo"],
  [/google\s*maps/i, "googleMaps"],
  [/axios/i, "axios"],
  [/chakra/i, "chakraui"],
  [/tailwind|nativewind/i, "tailwind"],
  [/minio/i, "minio"],
  [/draw\.?io/i, "drawio"],
  [/supabase/i, "supabase"],
];

export function resolveTechLogo(name: string): string | undefined {
  for (const [pattern, logo] of TECH_LOGO_MATCHERS) {
    if (pattern.test(name)) {
      return logo;
    }
  }
  return undefined;
}

export function resolveTechIcon(name: string): IconName | undefined {
  for (const [pattern, icon] of TECH_ICON_MATCHERS) {
    if (pattern.test(name)) {
      return icon;
    }
  }
  return undefined;
}

export function resolveLinkLogo(url: string, label?: string): string | undefined {
  const target = `${url} ${label || ""}`.toLowerCase();

  if (target.includes("apps.apple.com") || target.includes("app store")) {
    return `${LOGO_BASE}/app-store.svg`;
  }
  if (target.includes("play.google.com") || target.includes("google play")) {
    return `${LOGO_BASE}/google-play.svg`;
  }
  if (target.includes("figma.com") || target.includes("figma") || target.includes("ui design")) {
    return `${LOGO_BASE}/figma.svg`;
  }
  if (target.includes("github.com") || target.includes("github")) {
    return `${LOGO_BASE}/github.svg`;
  }
  if (target.includes("linkedin.com") || target.includes("linkedin")) {
    return `${LOGO_BASE}/linkedin.svg`;
  }
  if (target.includes("line.me") || /\bline\b/.test(target)) {
    return `${LOGO_BASE}/line.svg`;
  }
  if (target.includes("facebook.com") || target.includes("facebook")) {
    return `${LOGO_BASE}/facebook.svg`;
  }

  return undefined;
}

export function resolveLinkIcon(url: string, label?: string): IconName {
  const target = `${url} ${label || ""}`.toLowerCase();

  if (target.includes("apps.apple.com") || target.includes("app store")) {
    return "appStore";
  }
  if (target.includes("play.google.com") || target.includes("google play")) {
    return "googlePlay";
  }
  if (target.includes("figma.com") || target.includes("figma") || target.includes("ui design")) {
    return "figma";
  }
  if (target.includes("github.com") || target.includes("github")) {
    return "github";
  }
  if (target.includes("linkedin.com") || target.includes("linkedin")) {
    return "linkedin";
  }
  if (target.includes("line.me") || /\bline\b/.test(target)) {
    return "line";
  }
  if (target.includes("facebook.com") || target.includes("facebook")) {
    return "facebook";
  }
  if (url.startsWith("mailto:") || target.includes("email")) {
    return "email";
  }
  if (url.startsWith("tel:") || target.includes("phone")) {
    return "phone";
  }

  return "globe";
}
