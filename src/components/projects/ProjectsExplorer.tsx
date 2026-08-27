"use client";

import { useState } from "react";
import { Column, Row, Input, Button, Text, Heading, Grid, ToggleButton } from "@once-ui-system/core";
import { ProjectCard } from "@/components/ProjectCard";


interface ProjectsExplorerProps {
  allProjects: any[];
}

export function ProjectsExplorer({ allProjects }: ProjectsExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(6);

  const mainProjects = allProjects.filter((p) => !p.metadata.parent);
  // Extract unique categories (tags)
  const categories = Array.from(new Set(mainProjects.map((p) => p.metadata.tag).filter(Boolean))) as string[];

  const filteredProjects = mainProjects.filter((project) => {
    const matchesSearch = project.metadata.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.metadata.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? project.metadata.tag === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const featuredProjects = filteredProjects.filter((p) => p.metadata.featured);
  const otherProjects = filteredProjects.filter((p) => !p.metadata.featured);
  const displayedOtherProjects = (selectedCategory ? filteredProjects : otherProjects).slice(0, visibleCount);
  const hasMore = (selectedCategory ? filteredProjects.length : otherProjects.length) > visibleCount;

  return (
    <Column fillWidth gap="40" marginBottom="40" paddingX="l">
      {/* Search and Filter */}
      <Column fillWidth gap="m" marginBottom="40">
        <Input
          id="search"
          label="Search projects"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Row gap="s" wrap>
          <ToggleButton
            selected={selectedCategory === null}
            onClick={() => { setSelectedCategory(null); setVisibleCount(6); }}
            prefixIcon="sparkle"
            size="m"
          >
            All
          </ToggleButton>
          {categories.map((category) => {
            let icon = "document";
            if (category.toLowerCase().includes("develop")) icon = "computer";
            if (category.toLowerCase().includes("design")) icon = "edit";

            return (
              <ToggleButton
                key={category}
                selected={selectedCategory === category}
                onClick={() => { setSelectedCategory(category); setVisibleCount(6); }}
                prefixIcon={icon}
                size="m"
              >
                {category}
              </ToggleButton>
            );
          })}
        </Row>
      </Column>

      {/* Projects Grid */}
      {displayedOtherProjects.length > 0 || (selectedCategory === null && featuredProjects.length > 0) ? (
        <Column fillWidth gap="l">
          <Grid columns={2} s={{ columns: 1 }} fillWidth gap="24">
            {/* If All is selected, we merge featured and other. If a category is selected, we just show displayedOtherProjects */}
            {(selectedCategory === null ? [...featuredProjects, ...displayedOtherProjects] : displayedOtherProjects).map((post, index) => {
              // Find subpages
              const allPosts = allProjects;
              const subpages = allPosts
                .filter((p) => p.metadata.parent === post.slug || p.slug === post.slug)
                .sort((a, b) => (a.metadata.order || 0) - (b.metadata.order || 0))
                .map((p) => ({
                  title: p.slug === post.slug ? "Overview" : p.metadata.title,
                  href: `/projects/${p.slug}`,
                }));

              return (
                <ProjectCard
                  key={post.slug}
                  priority={index < 2}
                  href={`/projects/${post.slug}`}
                  images={post.metadata.images || (post.metadata.image ? [post.metadata.image] : [])}
                  title={post.metadata.title}
                  description={post.metadata.summary}
                  content={post.content}
                  avatars={post.metadata.team?.map((member: any) => ({ src: member.avatar })) || []}
                  link={post.metadata.link || ""}
                  subpages={subpages.length > 1 ? subpages : undefined}
                />
              );
            })}
          </Grid>
          {hasMore && (
            <Row horizontal="center" fillWidth paddingTop="m">
              <Button onClick={() => setVisibleCount((prev) => prev + 6)} variant="secondary" size="l">
                Load more projects
              </Button>
            </Row>
          )}
        </Column>
      ) : (
        <Text variant="body-default-m" onBackground="neutral-weak">
          No projects found matching your criteria.
        </Text>
      )}
    </Column>
  );
}
