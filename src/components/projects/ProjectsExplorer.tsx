"use client";

import { useState } from "react";
import { Column, Row, Input, Button, Text, Heading } from "@once-ui-system/core";
import { ProjectCardLarge, ProjectCardSmall } from "@/components";

interface ProjectsExplorerProps {
  allProjects: any[];
}

export function ProjectsExplorer({ allProjects }: ProjectsExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(4);

  // Extract unique categories (tags)
  const categories = Array.from(new Set(allProjects.map((p) => p.metadata.tag).filter(Boolean))) as string[];

  const filteredProjects = allProjects.filter((project) => {
    const matchesSearch = project.metadata.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.metadata.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? project.metadata.tag === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const featuredProjects = filteredProjects.slice(0, 2); // Pick top 2 as featured, or use featured flag
  const otherProjects = filteredProjects.slice(2);
  const displayedOtherProjects = (selectedCategory ? filteredProjects : otherProjects).slice(0, visibleCount);
  const hasMore = (selectedCategory ? filteredProjects.length : otherProjects.length) > visibleCount;

  return (
    <Column fillWidth gap="xl" marginBottom="40" paddingX="l">
      {/* Search and Filter */}
      <Column fillWidth gap="m">
        <Input
          id="search"
          label="Search projects"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Row gap="s" wrap>
          <Button
            variant={selectedCategory === null ? "primary" : "secondary"}
            onClick={() => { setSelectedCategory(null); setVisibleCount(4); }}
            size="m"
          >
            All
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "primary" : "secondary"}
              onClick={() => { setSelectedCategory(category); setVisibleCount(4); }}
              size="m"
            >
              {category}
            </Button>
          ))}
        </Row>
      </Column>

      {/* Featured Section */}
      {selectedCategory === null && featuredProjects.length > 0 && (
        <Column fillWidth gap="l">
          <Heading variant="heading-strong-xl">Featured Projects</Heading>
          <Column fillWidth gap="l">
            {featuredProjects.map((post) => (
              <ProjectCardLarge key={post.slug} post={post} />
            ))}
          </Column>
        </Column>
      )}

      {/* Selected Category or Other Projects Section */}
      {filteredProjects.length > 0 ? (
        <Column fillWidth gap="l">
          <Heading variant="heading-strong-xl">
            {selectedCategory ? `${selectedCategory} Projects` : "Other Projects"}
          </Heading>
          <Column fillWidth gap="m">
            {displayedOtherProjects.map((post) => (
              <ProjectCardSmall key={post.slug} post={post} />
            ))}
          </Column>
          {hasMore && (
            <Row horizontal="center" fillWidth paddingTop="m">
              <Button onClick={() => setVisibleCount((prev) => prev + 4)} variant="secondary" size="l">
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
