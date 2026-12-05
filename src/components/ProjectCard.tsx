"use client";

import {
  AvatarGroup,
  Column,
  Flex,
  Heading,
  SmartLink,
  Text,
} from "@once-ui-system/core";
import { SkeletonMedia } from "@/components/SkeletonMedia";

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  images: string[];
  title: string;
  content: string;
  description: string;
  avatars: { src: string }[];
  link: string;
  googlePlay?: string;
  appStore?: string;
  links?: { label: string; url: string }[];
  subpages?: { title: string; href: string }[];
  readCaseStudyLabel?: string;
  viewProjectLabel?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  images = [],
  title,
  content,
  description,
  avatars,
  link,
  googlePlay,
  appStore,
  links = [],
  subpages,
  readCaseStudyLabel = "Read case study",
  viewProjectLabel = "View project",
}) => {
  return (
    <Column fillWidth gap="m">
      {images && images.length > 0 && (
        <SkeletonMedia
          src={images[0]}
          alt={title}
          aspectRatio="16 / 9"
          radius="m"
          sizes="(max-width: 960px) 100vw, 960px"
        />
      )}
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
        {(avatars?.length > 0 || description?.trim() || content?.trim()) && (
          <Column fillWidth gap="16">
            {avatars?.length > 0 && <AvatarGroup avatars={avatars} size="m" reverse />}
            {description?.trim() && (
              <Text wrap="balance" variant="body-default-s" onBackground="neutral-weak">
                {description}
              </Text>
            )}
            
            <Flex gap="24" wrap marginTop="8">
              {content?.trim() && (
                <SmartLink
                  suffixIcon="arrowRight"
                  style={{ margin: "0", width: "fit-content" }}
                  href={href}
                >
                  <Text variant="body-default-s">{readCaseStudyLabel}</Text>
                </SmartLink>
              )}
              {links.length > 0 ? (
                links.map((item, idx) => (
                  <SmartLink
                    key={idx}
                    suffixIcon="arrowUpRightFromSquare"
                    style={{ margin: "0", width: "fit-content" }}
                    href={item.url}
                  >
                    <Text variant="body-default-s">{item.label}</Text>
                  </SmartLink>
                ))
              ) : (
                <>
                  {link && (
                    <SmartLink
                      suffixIcon="arrowUpRightFromSquare"
                      style={{ margin: "0", width: "fit-content" }}
                      href={link}
                    >
                      <Text variant="body-default-s">{viewProjectLabel}</Text>
                    </SmartLink>
                  )}
                  {googlePlay && (
                    <SmartLink
                      suffixIcon="arrowUpRightFromSquare"
                      style={{ margin: "0", width: "fit-content" }}
                      href={googlePlay}
                    >
                      <Text variant="body-default-s">Google Play</Text>
                    </SmartLink>
                  )}
                  {appStore && (
                    <SmartLink
                      suffixIcon="arrowUpRightFromSquare"
                      style={{ margin: "0", width: "fit-content" }}
                      href={appStore}
                    >
                      <Text variant="body-default-s">App Store</Text>
                    </SmartLink>
                  )}
                </>
              )}
            </Flex>
          </Column>
        )}
      </Column>
    </Column>
  );
};
