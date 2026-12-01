import { Column } from "@once-ui-system/core";
import { ProjectCard } from "@/components";
import { getLocalizedProjects } from "@/utils/utils";
import type { Locale } from "@/utils/i18n";

interface ProjectListProps {
  range?: [number, number?];
  exclude?: string[];
  locale?: Locale;
}

export function ProjectList({ range, exclude, locale = "th" }: ProjectListProps) {
  let allProjects = getLocalizedProjects(locale).filter((post) => !post.metadata.parent);

  // Exclude by slug (exact match)
  if (exclude && exclude.length > 0) {
    allProjects = allProjects.filter((post) => !exclude.includes(post.slug));
  }

  const sortedProjects = allProjects.sort((a, b) => {
    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <Column fillWidth gap="xl" marginBottom="40" paddingX="l">
      {displayedProjects.map((post, index) => (
        <ProjectCard
          priority={index < 2}
          key={post.slug}
          href={`/projects/${post.slug}`}
          images={
            post.metadata.images?.length > 0
              ? post.metadata.images
              : post.metadata.cover
                ? [post.metadata.cover]
                : []
          }
          title={post.metadata.title}
          description={post.metadata.summary}
          content={post.content}
          avatars={post.metadata.team?.map((member) => ({ src: member.avatar })) || []}
          link={post.metadata.link || ""}
          googlePlay={post.metadata.googlePlay || ""}
          appStore={post.metadata.appStore || ""}
          links={post.metadata.links || []}
        />
      ))}
    </Column>
  );
}
