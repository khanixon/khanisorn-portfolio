"use client";

import { useState } from "react";
import { Column, Row, Input, Button, Text, Heading, Grid, ToggleButton } from "@once-ui-system/core";
import { ProjectCardLarge, ProjectCardSmall } from "@/components";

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
                prefixIcon={icon as any}
                size="m"
              >
                {category}
              </ToggleButton>
            );
          })}
        </Row>
      </Column>

      {/* Featured Section */}
      {selectedCategory === null && featuredProjects.length > 0 && (
        <Column fillWidth gap="l" marginBottom="40">
          <Heading variant="heading-strong-xl">Featured Projects</Heading>
          <Grid columns={2} s={{ columns: 1 }} fillWidth gap="16">
            {featuredProjects.map((post) => (
              <ProjectCardLarge key={post.slug} post={post} />
            ))}
          </Grid>
        </Column>
      )}

      {/* Selected Category or Other Projects Section */}
      {filteredProjects.length > 0 ? (
        <Column fillWidth gap="l">
          <Heading variant="heading-strong-xl">
            {selectedCategory ? `${selectedCategory} Projects` : "Other Projects"}
          </Heading>
          <Grid columns={1} fillWidth gap="16">
            {displayedOtherProjects.map((post) => (
              <ProjectCardSmall key={post.slug} post={post} />
            ))}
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
