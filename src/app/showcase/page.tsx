import { Suspense } from "react";
import { Column, Heading, Meta, Schema, Text } from "@once-ui-system/core";
import {
  ShowcaseGallery,
  type ShowcaseExternalPreview,
} from "@/components/showcase/ShowcaseGallery";
import { baseURL, getLocalizedContent, person } from "@/resources";
import { getLocale } from "@/utils/i18n";
import { getLocalizedProjects } from "@/utils/utils";
import { fetchOpenGraphPreview } from "@/utils/ogPreview";

export async function generateMetadata() {
  const locale = await getLocale();
  const { ui } = getLocalizedContent(locale);
  return Meta.generate({
    title: `${ui.showcaseNavLabel} – ${person.name}`,
    description: ui.showcasePageSubtitle,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(ui.showcasePageTitle)}`,
    path: "/showcase",
  });
}

function resolveShowcaseCategory(url: string, label: string, locale: "th" | "en"): string {
  const target = `${url} ${label}`.toLowerCase();

  if (
    target.includes("apps.apple.com") ||
    target.includes("play.google.com") ||
    target.includes("app store") ||
    target.includes("google play")
  ) {
    return locale === "th" ? "แอปที่เผยแพร่" : "Published Apps";
  }

  if (target.includes("figma.com") || target.includes("figma") || target.includes("ui design")) {
    return locale === "th" ? "ไฟล์ออกแบบ (Figma)" : "Design Files (Figma)";
  }

  if (target.includes("github.com") || target.includes("gitlab.com")) {
    return locale === "th" ? "ซอร์สโค้ด" : "Source Code";
  }

  return locale === "th" ? "เว็บไซต์และอื่นๆ" : "Web & Others";
}

const EXTRA_SHOWCASE_LINKS: {
  projectName: string;
  projectType: string;
  label: string;
  url: string;
  caseStudyUrl: string;
}[] = [
  {
    projectName: "SMK Logistics",
    projectType: "Web Platform",
    label: "UI Design",
    url: "https://www.figma.com/design/e5nlAzK3G85rMVEFf1HoqO/SMK-Logistics---UI-Design?node-id=49823-12141&t=SesYZaLWhC9EdK01-1",
    caseStudyUrl: "",
  },
];

export default async function Showcase() {
  const locale = await getLocale();
  const { ui } = getLocalizedContent(locale);
  const allProjects = getLocalizedProjects(locale);

  // Collect all external http(s) links dynamically from project frontmatter `links` (no hardcoding)
  const seenUrls = new Set<string>();
  const linkTargets: {
    projectName: string;
    projectType: string;
    category: string;
    label: string;
    url: string;
    caseStudyUrl: string;
  }[] = [];

  for (const project of allProjects) {
    const links =
      project.metadata.links && project.metadata.links.length > 0
        ? project.metadata.links
        : project.metadata.external_links || [];

    for (const item of links) {
      if (!item.url.startsWith("http://") && !item.url.startsWith("https://")) continue;
      if (seenUrls.has(item.url)) continue;
      seenUrls.add(item.url);

      linkTargets.push({
        projectName: project.metadata.project || project.metadata.title,
        projectType: project.metadata.project_type || project.metadata.subtitle || "",
        category: resolveShowcaseCategory(item.url, item.label, locale),
        label: item.label,
        url: item.url,
        caseStudyUrl: `/projects/${project.slug}`,
      });
    }
  }

  for (const extra of EXTRA_SHOWCASE_LINKS) {
    if (seenUrls.has(extra.url)) continue;
    seenUrls.add(extra.url);

    linkTargets.push({
      projectName: extra.projectName,
      projectType: extra.projectType,
      category: resolveShowcaseCategory(extra.url, extra.label, locale),
      label: extra.label,
      url: extra.url,
      caseStudyUrl: extra.caseStudyUrl,
    });
  }

  const livePreviews: ShowcaseExternalPreview[] = await Promise.all(
    linkTargets.map(async (target) => {
      const og = await fetchOpenGraphPreview(target.url);
      let host = target.url;
      try {
        host = new URL(target.url).hostname.replace(/^www\./, "");
      } catch {
        // Keep raw URL on parse failure
      }

      return {
        projectName: target.projectName,
        projectType: target.projectType,
        category: target.category,
        label: target.label,
        url: target.url,
        host,
        caseStudyUrl: target.caseStudyUrl,
        title: `${target.projectName} – ${target.label}`,
        description: og?.description || "",
      };
    }),
  );

  return (
    <Column maxWidth="m" paddingX="m" fillWidth gap="m">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path="/showcase"
        title={ui.showcasePageTitle}
        description={ui.showcasePageSubtitle}
        image={`/api/og/generate?title=${encodeURIComponent(ui.showcasePageTitle)}`}
        author={{
          name: person.name,
          url: `${baseURL}/showcase`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column fillWidth gap="12">
        <Heading variant="display-strong-m" onBackground="neutral-strong">
          {ui.showcasePageTitle}
        </Heading>
        <div
          style={{
            width: "48px",
            height: "3px",
            background: "var(--brand-on-background-weak)",
            borderRadius: "2px",
          }}
        />
        <Text variant="body-default-m" onBackground="neutral-medium" style={{ maxWidth: "42rem" }}>
          {ui.showcasePageSubtitle}
        </Text>
      </Column>
      <Suspense fallback={null}>
        <ShowcaseGallery
          locale={locale}
          caseStudyLabel={ui.showcaseCaseStudyCta}
          livePreviews={livePreviews}
        />
      </Suspense>
    </Column>
  );
}
