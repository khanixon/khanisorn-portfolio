import { Grid } from "@once-ui-system/core";
import { ExplorerProjectCard } from "@/components/projects/ProjectsExplorer";
import { getLocalizedProjects } from "@/utils/utils";
import type { Locale } from "@/utils/i18n";

interface ProjectListProps {
  range?: [number, number?];
  exclude?: string[];
  locale?: Locale;
}

export function ProjectList({ range, exclude, locale = "th" }: ProjectListProps) {
  const rawProjects = getLocalizedProjects(locale);
  let allProjects = rawProjects.filter((post) => !post.metadata.parent);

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
    <Grid columns={3} m={{ columns: 2 }} s={{ columns: 1 }} fillWidth gap="20" marginBottom="40">
      {displayedProjects.map((post, index) => (
        <ExplorerProjectCard
          key={post.slug}
          post={post}
          allProjects={rawProjects}
          priority={index < 2}
        />
      ))}
    </Grid>
  );
}
