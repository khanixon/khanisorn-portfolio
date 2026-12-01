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
import { baseURL, home, person, social } from "@/resources";
import TableOfContents from "@/components/home/TableOfContents";
import styles from "@/components/home/home.module.scss";
import { getPosts } from "@/utils/utils";
import React from "react";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(home.title)}`,
    path: home.path,
  });
}

export default function Home() {
  const allProjects = getPosts(["src", "app", "projects", "posts"]);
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
            minWidth={15}
            paddingX="l"
            paddingBottom="xl"
            gap="l"
            flex={3}
            horizontal="center"
          >
            <Avatar src={person.avatar} size="xl" />
            {person.languages && person.languages.length > 0 && (
              <Row wrap gap="8" horizontal="center">
                {person.languages.map((language, index) => (
                  <Tag key={index} size="l">
                    {language}
                  </Tag>
                ))}
              </Row>
            )}
            <Column
              fillWidth
              gap="12"
              padding="16"
              radius="m"
              background="surface"
              border="neutral-alpha-medium"
            >
              {person.email && (
                <Row gap="12" vertical="center">
                  <Icon onBackground="neutral-weak" name="email" size="s" />
                  <SmartLink href={`mailto:${person.email}`}>
                    <Text variant="body-default-s">{person.email}</Text>
                  </SmartLink>
                </Row>
              )}
              {person.phone && (
                <Row gap="12" vertical="center">
                  <Icon onBackground="neutral-weak" name="phone" size="s" />
                  <SmartLink href={`tel:${person.phone.replace(/-/g, "")}`}>
                    <Text variant="body-default-s">{person.phone}</Text>
                  </SmartLink>
                </Row>
              )}
              {person.website && (
                <Row gap="12" vertical="center">
                  <Icon onBackground="neutral-weak" name="globe" size="s" />
                  <SmartLink href={person.website}>
                    <Text variant="body-default-s">
                      {person.website.replace(/^https?:\/\//, "")}
                    </Text>
                  </SmartLink>
                </Row>
              )}
              {(person.address || person.location) && (
                <Row gap="12" vertical="center">
                  <Icon onBackground="neutral-weak" name="mapPin" size="s" />
                  <Text variant="body-default-s">{person.address || person.location}</Text>
                </Row>
              )}
            </Column>

            {home.tableOfContent.display && (
              <Column s={{ hide: true }} fillWidth paddingX="8">
                <TableOfContents structure={structure} about={home} />
              </Column>
            )}
          </Column>
        )}
        <Column className={styles.blockAlign} flex={9} maxWidth={40}>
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
            {social.length > 0 && (
              <Row
                className={styles.blockAlign}
                paddingTop="20"
                paddingBottom="8"
                gap="8"
                wrap
                horizontal="center"
                fitWidth
                data-border="rounded"
              >
                {social
                  .filter((item) => item.essential)
                  .map(
                    (item) =>
                      item.link && (
                        <React.Fragment key={item.name}>
                          <Row s={{ hide: true }}>
                            <Button
                              key={item.name}
                              href={item.link}
                              prefixIcon={item.icon}
                              label={item.name}
                              size="s"
                              weight="default"
                              variant="secondary"
                            />
                          </Row>
                          <Row hide s={{ hide: false }}>
                            <IconButton
                              size="l"
                              key={`${item.name}-icon`}
                              href={item.link}
                              icon={item.icon}
                              variant="secondary"
                            />
                          </Row>
                        </React.Fragment>
                      ),
                  )}
              </Row>
            )}
          </Column>

          {home.intro.display && (
            <Column textVariant="body-default-l" fillWidth gap="m" marginBottom="xl">
              {home.intro.description}
            </Column>
          )}

          {home.work.display && (
            <>
              <Heading as="h2" id={home.work.title} variant="display-strong-s" marginBottom="m">
                {home.work.title}
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {home.work.experiences.map((experience, index) => (
                  <Column key={`${experience.company}-${experience.role}-${index}`} fillWidth>
                    <Row fillWidth horizontal="between" vertical="end" marginBottom="4">
                      <Text id={experience.company} variant="heading-strong-l">
                        {experience.company}
                      </Text>
                      <Text variant="heading-default-xs" onBackground="neutral-weak">
                        {experience.timeframe}
                      </Text>
                    </Row>
                    <Text variant="body-default-s" onBackground="brand-weak" marginBottom="m">
                      {experience.role}
                    </Text>
                    <Column as="ul" gap="16">
                      {experience.achievements.map(
                        (achievement: React.ReactNode, index: number) => (
                          <Text
                            as="li"
                            variant="body-default-m"
                            key={`${experience.company}-${index}`}
                          >
                            {achievement}
                          </Text>
                        ),
                      )}
                    </Column>
                    {experience.images && experience.images.length > 0 && (
                      <Row fillWidth paddingTop="m" paddingLeft="40" gap="12" wrap>
                        {experience.images.map((image, index) => (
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

          {home.projects?.display && featuredProjects.length > 0 && (
            <>
              <Row
                fillWidth
                horizontal="between"
                vertical="center"
                marginBottom="m"
                wrap
                gap="12"
              >
                <Heading as="h2" id={home.projects.title} variant="display-strong-s">
                  {home.projects.title}
                </Heading>
                <Button
                  href="/projects"
                  variant="secondary"
                  size="s"
                  suffixIcon="arrowRight"
                  label="View all projects"
                />
              </Row>
              <Grid columns={2} s={{ columns: 1 }} gap="16" fillWidth marginBottom="40">
                {featuredProjects.map((post) => {
                  const thumbnail =
                    post.metadata.images?.[0] || post.metadata.image || "";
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
                          <Text variant="heading-strong-s">{post.metadata.title}</Text>
                          {post.metadata.summary && (
                            <Text
                              variant="body-default-xs"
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
              <Heading as="h2" id={home.studies.title} variant="display-strong-s" marginBottom="m">
                {home.studies.title}
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {home.studies.institutions.map((institution, index) => (
                  <Column key={`${institution.name}-${index}`} fillWidth gap="4">
                    <Text id={institution.name} variant="heading-strong-l">
                      {institution.name}
                    </Text>
                    <Text variant="heading-default-xs" onBackground="neutral-weak">
                      {institution.description}
                    </Text>
                  </Column>
                ))}
              </Column>
            </>
          )}

          {home.technical.display && (
            <>
              <Heading
                as="h2"
                id={home.technical.title}
                variant="display-strong-s"
                marginBottom="40"
              >
                {home.technical.title}
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {home.technical.skills.map((skill, index) => (
                  <Column key={`${skill}-${index}`} fillWidth gap="4">
                    <Text id={skill.title} variant="heading-strong-l">
                      {skill.title}
                    </Text>
                    {skill.description && (
                      <Text variant="body-default-m" onBackground="neutral-weak">
                        {skill.description}
                      </Text>
                    )}
                    {skill.tags && skill.tags.length > 0 && (
                      <Row wrap gap="8" paddingTop="8">
                        {skill.tags.map((tag, tagIndex) => (
                          <Tag key={`${skill.title}-${tagIndex}`} size="l" prefixIcon={tag.icon}>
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
              <Heading
                as="h2"
                id={home.softSkills.title}
                variant="display-strong-s"
                marginBottom="m"
              >
                {home.softSkills.title}
              </Heading>
              <Grid columns={2} s={{ columns: 1 }} gap="16" fillWidth>
                {home.softSkills.skills.map((skill, index) => (
                  <Column
                    key={`${skill.title}-${index}`}
                    fillWidth
                    gap="4"
                    padding="16"
                    radius="m"
                    border="neutral-alpha-medium"
                    background="surface"
                  >
                    <Text variant="heading-strong-s">{skill.title}</Text>
                    <Text variant="body-default-s" onBackground="neutral-weak">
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
