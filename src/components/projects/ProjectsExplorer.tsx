"use client";

import { useState } from "react";
import { Column, Row, Input, Button, Text, Heading, Grid, ToggleButton } from "@once-ui-system/core";
import { ProjectCard } from "@/components/ProjectCard";
import type { UIStrings } from "@/resources";

interface ProjectsExplorerProps {
  allProjects: any[];
  ui?: UIStrings;
}

export function ProjectsExplorer({ allProjects, ui }: ProjectsExplorerProps) {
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
          label={ui?.searchProjects || "Search projects"}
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
            {ui?.all || "All"}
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

      {/* Featured Projects Section */}
      {selectedCategory === null && featuredProjects.length > 0 && (
        <Column fillWidth gap="l" marginBottom="40">
          <Heading variant="heading-strong-xl">
            {ui?.featuredProjects || "Featured Projects"}
          </Heading>
          <Grid columns={2} s={{ columns: 1 }} fillWidth gap="24">
            {featuredProjects.map((post, index) => (
              <ProjectCard
                key={post.slug}
                priority={index < 2}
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
                avatars={post.metadata.team?.map((member: any) => ({ src: member.avatar })) || []}
                link={post.metadata.link || ""}
                googlePlay={post.metadata.googlePlay || ""}
                appStore={post.metadata.appStore || ""}
                readCaseStudyLabel={ui?.readCaseStudy}
                viewProjectLabel={ui?.viewProject}
              />
            ))}
          </Grid>
        </Column>
      )}

      {/* Selected Category or Other Projects Section */}
      {displayedOtherProjects.length > 0 ? (
        <Column fillWidth gap="l">
          <Heading variant="heading-strong-xl">
            {selectedCategory
              ? `${selectedCategory}${ui?.projectsSuffix ?? " Projects"}`
              : ui?.otherProjects || "Other Projects"}
          </Heading>
          <Grid columns={2} s={{ columns: 1 }} fillWidth gap="24">
            {displayedOtherProjects.map((post) => (
              <ProjectCard
                key={post.slug}
                priority={false}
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
                avatars={post.metadata.team?.map((member: any) => ({ src: member.avatar })) || []}
                link={post.metadata.link || ""}
                googlePlay={post.metadata.googlePlay || ""}
                appStore={post.metadata.appStore || ""}
                readCaseStudyLabel={ui?.readCaseStudy}
                viewProjectLabel={ui?.viewProject}
              />
            ))}
          </Grid>
          {hasMore && (
            <Row horizontal="center" fillWidth paddingTop="m">
              <Button onClick={() => setVisibleCount((prev) => prev + 6)} variant="secondary" size="l">
                {ui?.loadMoreProjects || "Load more projects"}
              </Button>
            </Row>
          )}
        </Column>
      ) : (
        selectedCategory !== null && (
          <Text variant="body-default-m" onBackground="neutral-weak">
            {ui?.noProjectsFound || "No projects found matching your criteria."}
          </Text>
        )
      )}
    </Column>
  );
}
