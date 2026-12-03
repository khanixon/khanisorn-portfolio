import { Suspense } from "react";
import { Column, Heading, Meta, Schema, Text } from "@once-ui-system/core";
import { ProjectsExplorer } from "@/components";
import { getLocalizedProjects } from "@/utils/utils";
import { getLocale } from "@/utils/i18n";
import { baseURL, getLocalizedContent, home, person, projects } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: projects.title,
    description: projects.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(projects.title)}`,
    path: projects.path,
  });
}

export default async function Projects() {
  const locale = await getLocale();
  const { projects: localizedProjects, ui } = getLocalizedContent(locale);
  const allProjects = getLocalizedProjects(locale);

  const sortedProjects = allProjects.sort((a, b) => {
    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  return (
    <Column maxWidth="m" paddingX="m" fillWidth gap="m">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={localizedProjects.path}
        title={localizedProjects.title}
        description={localizedProjects.description}
        image={`/api/og/generate?title=${encodeURIComponent(localizedProjects.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${home.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column fillWidth gap="12">
        <Heading variant="display-strong-m" onBackground="neutral-strong">
          {localizedProjects.title}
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
          {ui.projectsPageSubtitle}
        </Text>
      </Column>
      <Suspense fallback={null}>
        <ProjectsExplorer allProjects={sortedProjects} ui={ui} />
      </Suspense>
    </Column>
  );
}
