import { Column, Heading, Meta, Schema } from "@once-ui-system/core";
import { ProjectsExplorer } from "@/components";
import { getPosts } from "@/utils/utils";
import { baseURL, home, person, projects } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: projects.title,
    description: projects.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(projects.title)}`,
    path: projects.path,
  });
}

export default function Projects() {
  let allProjects = getPosts(["src", "app", "projects", "posts"]);

  const sortedProjects = allProjects.sort((a, b) => {
    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  return (
    <Column maxWidth="m" paddingTop="24" fillWidth>
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={projects.path}
        title={projects.title}
        description={projects.description}
        image={`/api/og/generate?title=${encodeURIComponent(projects.title)}`}
      />
      <Heading marginBottom="l" variant="display-strong-s" align="center">
        {projects.title}
      </Heading>
      <ProjectsExplorer allProjects={sortedProjects} />
    </Column>
  );
}
