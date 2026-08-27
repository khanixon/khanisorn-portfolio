"use client";

import {
  AvatarGroup,
  Carousel,
  Column,
  Flex,
  Heading,
  SmartLink,
  Text,
} from "@once-ui-system/core";

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  images: string[];
  title: string;
  content: string;
  description: string;
  avatars: { src: string }[];
  link: string;
  subpages?: { title: string; href: string }[];
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  images = [],
  title,
  content,
  description,
  avatars,
  link,
  subpages,
}) => {
  return (
    <Column fillWidth gap="m">
      <Carousel
        aspectRatio="16 / 9"
        sizes="(max-width: 960px) 100vw, 960px"
        items={images.map((image) => ({
          slide: image,
          alt: title,
        }))}
      />
      <Column
        fillWidth
        paddingX="s"
        paddingTop="12"
        paddingBottom="24"
        gap="16"
      >
        {title && (
          <Heading as="h2" wrap="balance" variant="heading-strong-xl">
            {title}
          </Heading>
        )}
        {(avatars?.length > 0 || description?.trim() || content?.trim() || subpages?.length) && (
          <Column fillWidth gap="16">
            {avatars?.length > 0 && <AvatarGroup avatars={avatars} size="m" reverse />}
            {description?.trim() && (
              <Text wrap="balance" variant="body-default-s" onBackground="neutral-weak">
                {description}
              </Text>
            )}
            
            {/* Buttons Section */}
            {subpages && subpages.length > 0 ? (
              <Column gap="8" marginTop="8">
                {subpages.map((subpage, idx) => (
                  <SmartLink
                    key={idx}
                    suffixIcon="arrowRight"
                    style={{ margin: "0", width: "fit-content" }}
                    href={subpage.href}
                  >
                    <Text variant="body-default-s">Read {subpage.title}</Text>
                  </SmartLink>
                ))}
              </Column>
            ) : (
              <Flex gap="24" wrap marginTop="8">
                {content?.trim() && (
                  <SmartLink
                    suffixIcon="arrowRight"
                    style={{ margin: "0", width: "fit-content" }}
                    href={href}
                  >
                    <Text variant="body-default-s">Read case study</Text>
                  </SmartLink>
                )}
                {link && (
                  <SmartLink
                    suffixIcon="arrowUpRightFromSquare"
                    style={{ margin: "0", width: "fit-content" }}
                    href={link}
                  >
                    <Text variant="body-default-s">View project</Text>
                  </SmartLink>
                )}
              </Flex>
            )}
          </Column>
        )}
      </Column>
    </Column>
  );
};
