import {
  Avatar,
  Button,
  Column,
  Grid,
  Heading,
  Icon,
  IconButton,
  Media,
  SmartLink,
  Tag,
  Text,
  Meta,
  Schema,
  Row,
} from "@once-ui-system/core";
import { baseURL, getLocalizedContent, home as defaultHome, person, social } from "@/resources";
import TableOfContents from "@/components/home/TableOfContents";
import styles from "@/components/home/home.module.scss";
import { getLocalizedProjects } from "@/utils/utils";
import { getLocale } from "@/utils/i18n";
import React from "react";

export async function generateMetadata() {
  return Meta.generate({
    title: defaultHome.title,
    description: defaultHome.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(defaultHome.title)}`,
    path: defaultHome.path,
  });
}

function SectionHeader({
  id,
  title,
  rightSlot,
}: {
  id: string;
  title: string;
  icon?: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <Column fillWidth gap="12" marginBottom="m">
      <Row fillWidth horizontal="between" vertical="center" wrap gap="12">
        <Heading as="h2" id={id} variant="display-strong-s">
          {title}
        </Heading>
        {rightSlot}
      </Row>
      <div
        style={{
          width: "100%",
          height: "1px",
          background: "var(--neutral-alpha-medium)",
        }}
      />
    </Column>
  );
}

function TimelineItem({
  isLast,
  children,
}: {
  isLast: boolean;
  children: React.ReactNode;
}) {
  return (
    <Row fillWidth gap="16" style={{ alignItems: "stretch" }}>
      <Column
        horizontal="center"
        style={{ width: "16px", flexShrink: 0, paddingTop: "10px" }}
      >
        <div
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "999px",
            background: "var(--neutral-on-background-weak)",
            flexShrink: 0,
          }}
        />
        {!isLast && (
          <div
            style={{
              width: "2px",
              flex: 1,
              marginTop: "8px",
              borderRadius: "999px",
              background: "var(--neutral-alpha-medium)",
            }}
          />
        )}
      </Column>
      <Column flex={1} style={{ paddingBottom: isLast ? "0px" : "28px" }}>
        {children}
      </Column>
    </Row>
  );
}

export default async function Home() {
  const locale = await getLocale();
  const { home, ui } = getLocalizedContent(locale);
  const allProjects = getLocalizedProjects(locale);
  const featuredProjects = allProjects
    .filter((post) => !post.metadata.parent && post.content.trim().length > 0)
    .sort((a, b) => {
      if (a.metadata.featured && !b.metadata.featured) return -1;
      if (!a.metadata.featured && b.metadata.featured) return 1;
      return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
    })
    .slice(0, 4);

  const structure = [
    {
      title: home.intro.title,
      display: home.intro.display,
      items: [],
      icon: "user",
    },
    {
      title: home.work.title,
      display: home.work.display,
      items: home.work.experiences.map((experience) => experience.company),
      icon: "briefcase",
    },
    {
      title: home.projects?.title || "Projects",
      display: Boolean(home.projects?.display && featuredProjects.length > 0),
      items: [],
      icon: "squares",
    },
    {
      title: home.studies.title,
      display: home.studies.display,
      items: home.studies.institutions.map((institution) => institution.name),
      icon: "academicCap",
    },
    {
      title: home.technical.title,
      display: home.technical.display,
      items: home.technical.skills.map((skill) => skill.title),
      icon: "codeBracket",
    },
    {
      title: home.softSkills?.title || "Soft Skills",
      display: Boolean(home.softSkills?.display),
      items: [],
      icon: "sparkles",
    },
  ];
  return (
    <Column maxWidth="m">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={home.title}
        description={home.description}
        path={home.path}
        image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${home.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Row fillWidth s={{ direction: "column" }} horizontal="center">
        {home.avatar.display && (
          <Column
            className={styles.avatar}
            top="64"
            position="sticky"
            s={{ position: "relative", style: { top: "auto" } }}
            xs={{ style: { top: "auto" } }}
            style={{ maxHeight: "calc(100vh - 64px)", overflowY: "auto" }}
            minWidth={14}
            paddingX="m"
            paddingBottom="xl"
            gap="m"
            flex={3}
            horizontal="center"
          >
            <Column
              fillWidth
              radius="l"
              border="neutral-alpha-medium"
              style={{
                background: "transparent",
                overflow: "hidden",
              }}
            >
              {/* macOS Window Title Bar */}
              <Row
                fillWidth
                paddingX="16"
                paddingY="12"
                horizontal="between"
                vertical="center"
                style={{
                  borderBottom: "1px solid var(--neutral-alpha-medium)",
                }}
              >
                <Row gap="8" vertical="center">
                  <div
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "999px",
                      background: "#FF5F56",
                      opacity: 0.85,
                    }}
                  />
                  <div
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "999px",
                      background: "#FFBD2E",
                      opacity: 0.85,
                    }}
                  />
                  <div
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "999px",
                      background: "#27C93F",
                      opacity: 0.85,
                    }}
                  />
                </Row>
                <Text variant="label-default-xs" onBackground="neutral-weak">
                  ~/about
                </Text>
              </Row>

              {/* Window Content */}
              <Column fillWidth gap="m" padding="20" horizontal="center">
                <Avatar
                  src={person.avatar}
                  size="xl"
                  style={{
                    border: "1px solid var(--neutral-alpha-medium)",
                  }}
                />
                <Column fillWidth gap="12" paddingTop="4">
                  {person.email && (
                    <Row gap="12" vertical="center">
                      <Icon onBackground="neutral-weak" name="email" size="s" />
                      <SmartLink
                        href={`mailto:${person.email}`}
                        style={{ color: "var(--link-color)", cursor: "pointer" }}
                      >
                        <Text variant="body-default-s">{person.email}</Text>
                      </SmartLink>
                    </Row>
                  )}
                  {person.phone && (
                    <Row gap="12" vertical="center">
                      <Icon onBackground="neutral-weak" name="phone" size="s" />
                      <SmartLink
                        href={`tel:${person.phone.replace(/-/g, "")}`}
                        style={{ color: "var(--link-color)", cursor: "pointer" }}
                      >
                        <Text variant="body-default-s">{person.phone}</Text>
                      </SmartLink>
                    </Row>
                  )}
                  {(person.address || person.location) && (
                    <Row gap="12" vertical="center">
                      <Icon onBackground="neutral-weak" name="mapPin" size="s" />
                      <Text variant="body-default-s" onBackground="neutral-weak">
                        {person.address || person.location}
                      </Text>
                    </Row>
                  )}
                  {social.length > 0 && (
                    <Row gap="8" vertical="center" paddingTop="4">
                      {social
                        .filter((item) => item.essential && item.name !== "Email")
                        .map(
                          (item) =>
                            item.link && (
                              <IconButton
                                key={item.name}
                                href={item.link}
                                icon={item.icon}
                                size="m"
                                variant="secondary"
                                tooltip={item.name}
                              />
                            ),
                        )}
                    </Row>
                  )}
                </Column>

                {home.tableOfContent.display && (
                  <Column s={{ hide: true }} fillWidth gap="12">
                    <div
                      style={{
                        width: "100%",
                        height: "1px",
                        background: "var(--neutral-alpha-medium)",
                      }}
                    />
                    <TableOfContents structure={structure} about={home} label={ui.onThisPage} />
                  </Column>
                )}
              </Column>
            </Column>
          </Column>
        )}
        <Column className={styles.blockAlign} flex={9} maxWidth={42}>
          <Column
            id={home.intro.title}
            fillWidth
            minHeight="160"
            vertical="center"
            marginBottom="32"
          >
            {home.calendar.display && (
              <Row
                fitWidth
                border="brand-alpha-medium"
                background="brand-alpha-weak"
                radius="full"
                padding="4"
                gap="8"
                marginBottom="m"
                vertical="center"
                className={styles.blockAlign}
                style={{
                  backdropFilter: "blur(var(--static-space-1))",
                }}
              >
                <Icon paddingLeft="12" name="calendar" onBackground="brand-weak" />
                <Row paddingX="8">Schedule a call</Row>
                <IconButton
                  href={home.calendar.link}
                  data-border="rounded"
                  variant="secondary"
                  icon="chevronRight"
                />
              </Row>
            )}
            <Heading className={styles.textAlign} variant="display-strong-l">
              {person.name}
            </Heading>
            <Text
              className={styles.textAlign}
              variant="display-default-xs"
              onBackground="neutral-weak"
            >
              {person.role}
            </Text>
            {person.roles && person.roles.length > 0 && (
              <Row
                className={styles.blockAlign}
                paddingTop="20"
                paddingBottom="8"
                gap="8"
                wrap
                horizontal="start"
                s={{ horizontal: "center" }}
                fitWidth
                data-border="rounded"
              >
                {person.roles.map((role, index) => (
                  <Tag
                    key={index}
                    size="l"
                    radius="full"
                    paddingX="16"
                    paddingY="8"
                    background="surface"
                    border="neutral-alpha-medium"
                  >
                    {role}
                  </Tag>
                ))}
              </Row>
            )}
          </Column>

          {home.intro.display && (
            <Column fillWidth textVariant="body-default-l" marginBottom="40">
              {home.intro.description}
            </Column>
          )}

          {home.work.display && (
            <>
              <SectionHeader id={home.work.title} title={home.work.title} icon="briefcase" />
              <Column fillWidth marginBottom="40">
                {home.work.experiences.map((experience, index) => (
                  <TimelineItem
                    key={`${experience.company}-${experience.role}-${index}`}
                    isLast={index === home.work.experiences.length - 1}
                  >
                    <Column fillWidth gap="12">
                      <Row fillWidth horizontal="between" vertical="end" wrap gap="8">
                        <Column gap="2">
                          <Text id={experience.company} variant="heading-strong-l">
                            {experience.company}
                          </Text>
                          <Text variant="body-default-m" onBackground="neutral-weak">
                            {experience.role}
                          </Text>
                        </Column>
                        <Text variant="body-default-s" onBackground="neutral-weak">
                          {experience.timeframe}
                        </Text>
                      </Row>
                      <Column as="ul" gap="12" paddingLeft="16" margin="0">
                        {experience.achievements.map(
                          (achievement: React.ReactNode, achIndex: number) => (
                            <Text
                              as="li"
                              variant="body-default-m"
                              key={`${experience.company}-${achIndex}`}
                            >
                              {achievement}
                            </Text>
                          ),
                        )}
                      </Column>
                      {experience.images && experience.images.length > 0 && (
                        <Row fillWidth paddingTop="s" gap="12" wrap>
                          {experience.images.map((image, imgIndex) => (
                            <Row
                              key={imgIndex}
                              border="neutral-medium"
                              radius="m"
                              minWidth={image.width}
                              height={image.height}
                            >
                              <Media
                                enlarge
                                radius="m"
                                sizes={image.width.toString()}
                                alt={image.alt}
                                src={image.src}
                              />
                            </Row>
                          ))}
                        </Row>
                      )}
                    </Column>
                  </TimelineItem>
                ))}
              </Column>
            </>
          )}

          {home.projects?.display && featuredProjects.length > 0 && (
            <>
              <SectionHeader
                id={home.projects.title}
                title={home.projects.title}
                icon="squares"
                rightSlot={
                  <Button
                    href="/projects"
                    variant="secondary"
                    size="s"
                    suffixIcon="arrowRight"
                    label={ui.viewAllProjects}
                  />
                }
              />
              <Grid columns={2} s={{ columns: 1 }} gap="16" fillWidth marginBottom="40">
                {featuredProjects.map((post) => {
                  const thumbnail =
                    post.metadata.thumbnail ||
                    post.metadata.cover ||
                    post.metadata.images?.[0] ||
                    post.metadata.image ||
                    "";
                  return (
                    <SmartLink
                      key={post.slug}
                      href={`/projects/${post.slug}`}
                      style={{ textDecoration: "none", width: "100%" }}
                    >
                      <Column
                        fillWidth
                        gap="12"
                        padding="12"
                        radius="m"
                        border="neutral-alpha-medium"
                        background="surface"
                        style={{ height: "100%" }}
                      >
                        {thumbnail && (
                          <Media
                            src={thumbnail}
                            alt={post.metadata.title}
                            aspectRatio="16 / 9"
                            radius="m"
                            sizes="(max-width: 768px) 100vw, 320px"
                          />
                        )}
                        <Column gap="4" fillWidth>
                          <Text variant="heading-strong-m">{post.metadata.title}</Text>
                          {post.metadata.summary && (
                            <Text
                              variant="body-default-s"
                              onBackground="neutral-weak"
                              style={{
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                              }}
                            >
                              {post.metadata.summary}
                            </Text>
                          )}
                        </Column>
                      </Column>
                    </SmartLink>
                  );
                })}
              </Grid>
            </>
          )}

          {home.studies.display && (
            <>
              <SectionHeader id={home.studies.title} title={home.studies.title} icon="academicCap" />
              <Column fillWidth marginBottom="40">
                {home.studies.institutions.map((institution, index) => (
                  <TimelineItem
                    key={`${institution.name}-${index}`}
                    isLast={index === home.studies.institutions.length - 1}
                  >
                    <Column fillWidth gap="4">
                      <Text id={institution.name} variant="heading-strong-l">
                        {institution.name}
                      </Text>
                      <Text variant="body-default-m" onBackground="neutral-weak">
                        {institution.description}
                      </Text>
                    </Column>
                  </TimelineItem>
                ))}
              </Column>
            </>
          )}

          {home.technical.display && (
            <>
              <SectionHeader
                id={home.technical.title}
                title={home.technical.title}
                icon="codeBracket"
              />
              <Column fillWidth gap="l" marginBottom="40">
                {home.technical.skills.map((skill, index) => (
                  <Column key={`${skill.title}-${index}`} fillWidth gap="8">
                    <Text id={skill.title} variant="heading-strong-l">
                      {skill.title}
                    </Text>
                    {skill.description && (
                      <Text variant="body-default-m" onBackground="neutral-weak">
                        {skill.description}
                      </Text>
                    )}
                    {skill.tags && skill.tags.length > 0 && (
                      <Row wrap gap="8" paddingTop="4">
                        {skill.tags.map((tag, tagIndex) => (
                          <Tag
                            key={`${skill.title}-${tagIndex}`}
                            size="l"
                            radius="full"
                            paddingX="16"
                            paddingY="8"
                            gap="8"
                            background="surface"
                            border="neutral-alpha-medium"
                            prefixIcon={tag.icon}
                          >
                            {tag.name}
                          </Tag>
                        ))}
                      </Row>
                    )}
                    {skill.images && skill.images.length > 0 && (
                      <Row fillWidth paddingTop="m" gap="12" wrap>
                        {skill.images.map((image, index) => (
                          <Row
                            key={index}
                            border="neutral-medium"
                            radius="m"
                            minWidth={image.width}
                            height={image.height}
                          >
                            <Media
                              enlarge
                              radius="m"
                              sizes={image.width.toString()}
                              alt={image.alt}
                              src={image.src}
                            />
                          </Row>
                        ))}
                      </Row>
                    )}
                  </Column>
                ))}
              </Column>
            </>
          )}

          {home.softSkills?.display && (
            <>
              <SectionHeader
                id={home.softSkills.title}
                title={home.softSkills.title}
                icon="sparkles"
              />
              <Grid columns={2} s={{ columns: 1 }} gap="20" fillWidth>
                {home.softSkills.skills.map((skill, index) => (
                  <Column key={`${skill.title}-${index}`} fillWidth gap="4">
                    <Text variant="heading-strong-m">{skill.title}</Text>
                    <Text variant="body-default-m" onBackground="neutral-weak">
                      {skill.description}
                    </Text>
                  </Column>
                ))}
              </Grid>
            </>
          )}
        </Column>
      </Row>
    </Column>
  );
}
