export interface ProjectLinkTarget {
  slug: string;
  metadata: {
    title: string;
    case_study_type?: string;
    parent?: string;
    order?: number;
    internal_links?: { label: string; url: string }[];
  };
}

/**
 * Resolves project card action links dynamically from linked posts' `case_study_type`
 * (localized via `caseStudyTypes`) so button labels always match the target case study page.
 */
export function resolveProjectInternalLinks<T extends ProjectLinkTarget>(
  post: T,
  allProjects: T[],
  caseStudyTypes?: Record<string, string>,
): { label: string; url: string }[] {
  const bySlug = new Map(allProjects.map((p) => [p.slug, p]));
  const translateLabel = (raw?: string) =>
    raw ? caseStudyTypes?.[raw] || raw : undefined;

  if (post.metadata.internal_links && post.metadata.internal_links.length > 0) {
    return post.metadata.internal_links.map((item) => {
      const targetSlug = item.url.replace(/^\/projects\//, "").replace(/\/$/, "");
      const targetPost = bySlug.get(targetSlug);
      return {
        label:
          translateLabel(targetPost?.metadata.case_study_type) ||
          targetPost?.metadata.title ||
          translateLabel(item.label) ||
          item.label,
        url: item.url,
      };
    });
  }

  return allProjects
    .filter((p) => p.metadata.parent === post.slug)
    .sort((a, b) => (a.metadata.order || 0) - (b.metadata.order || 0))
    .map((p) => ({
      label: translateLabel(p.metadata.case_study_type) || p.metadata.title,
      url: `/projects/${p.slug}`,
    }));
}
