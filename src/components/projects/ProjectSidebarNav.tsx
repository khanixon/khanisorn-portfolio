"use client";

import React from "react";
import { Column, Flex, Text } from "@once-ui-system/core";
import { usePathname, useRouter } from "next/navigation";

interface Subpage {
  title: string;
  slug: string;
  order: number;
}

interface ProjectSidebarNavProps {
  subpages: Subpage[];
}

export function ProjectSidebarNav({ subpages }: ProjectSidebarNavProps) {
  const pathname = usePathname();
  const router = useRouter();

  if (!subpages || subpages.length === 0) return null;

  return (
    <Column 
      gap="4" 
      padding="16" 
      background="surface" 
      border="neutral-alpha-medium" 
      radius="m"
    >
      {subpages.map((subpage, index) => {
        const isActive = pathname.endsWith(`/${subpage.slug}`);
        return (
          <Flex
            key={index}
            cursor="interactive"
            vertical="center"
            paddingY="12"
            paddingX="16"
            radius="s"
            background={isActive ? "neutral-alpha-weak" : "transparent"}
            onClick={() => router.push(`/projects/${subpage.slug}`)}
            style={{
            }}
          >
            <Text
              variant="label-strong-m"
              onBackground={isActive ? "brand-strong" : "neutral-medium"}
            >
              {subpage.title}
            </Text>
          </Flex>
        );
      })}
    </Column>
  );
}

