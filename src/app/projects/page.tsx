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
    <Column maxWidth="m" paddingX="m" fillWidth gap="32">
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
        <Text variant="body-default-m" onBackground="neutral-medium" style={{ maxWidth: "42rem" }}>
          {ui.projectsPageSubtitle}
        </Text>
        <div
          style={{
            width: "100%",
            height: "1px",
            background: "var(--neutral-alpha-medium)",
            marginTop: "8px",
          }}
        />
      </Column>
      <ProjectsExplorer allProjects={sortedProjects} ui={ui} />
    </Column>
  );
}
