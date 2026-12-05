import {
  Button,
  Column,
  Grid,
  Heading,
  Icon,
  IconButton,
  SmartLink,
  Tag,
  Text,
  Meta,
  Schema,
  Row,
} from "@once-ui-system/core";
import { baseURL, getLocalizedContent, home as defaultHome, person, social } from "@/resources";
import TableOfContents from "@/components/home/TableOfContents";
import { ProfileAvatar } from "@/components/home/ProfileAvatar";
import { CollapsibleProfileDetails } from "@/components/home/CollapsibleProfileDetails";
import styles from "@/components/home/home.module.scss";
import { getLocalizedProjects } from "@/utils/utils";
import { resolveProjectInternalLinks } from "@/utils/projectLinks";
import { getLocale } from "@/utils/i18n";
import { resolveTechIcon, resolveTechLogo } from "@/utils/iconResolver";
import { BrandMark } from "@/components/BrandMark";
import { SkeletonMedia } from "@/components/SkeletonMedia";
import Link from "next/link";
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
        <Heading as="h2" id={id} variant="display-strong-xs">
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
  const { person: localizedPerson, home, ui } = getLocalizedContent(locale);
  const allProjects = getLocalizedProjects(locale);
  const featuredProjects = allProjects
    .filter(
      (post) =>
        !post.metadata.parent &&
        post.metadata.featured === true &&
        post.content.trim().length > 0,
    )
    .sort(
      (a, b) =>
        new Date(b.metadata.publishedAt).getTime() -
        new Date(a.metadata.publishedAt).getTime(),
    );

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
          name: localizedPerson.name,
          url: `${baseURL}${home.path}`,
          image: `${baseURL}${localizedPerson.avatar}`,
        }}
      />
      <Row fillWidth className="profile-main-row" s={{ direction: "column" }} horizontal="center">
        {home.avatar.display && (
          <Column
            className={`${styles.avatar} profile-sidebar-col`}
            position="sticky"
            fitHeight
            style={{ top: "84px", alignSelf: "flex-start", width: "360px", flexShrink: 0 }}
            s={{ position: "relative", style: { top: "auto", width: "100%", minWidth: 0 } }}
            xs={{ style: { top: "auto", width: "100%", minWidth: 0 } }}
            paddingX="m"
            paddingBottom="xl"
            gap="m"
            horizontal="center"
          >
            <Column
              fillWidth
              radius="l"
              background="surface"
              border="neutral-alpha-medium"
              className="sidebar-window"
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
                  ~/khanisorn-profile
                </Text>
              </Row>

              {/* Window Content */}
              <Column fillWidth gap="m" padding="20" horizontal="center">
                <ProfileAvatar
                  cartoonSrc="/images/avatars/cartoon-profile.webp"
                  realSrc="/images/avatars/real-profile.webp"
                  alt={localizedPerson.name}
                />
                {/* Mobile-only Name, Role & Role Chips inside Profile Card */}
                <Column hide s={{ hide: false }} fillWidth horizontal="center" gap="8">
                  <Heading variant="display-strong-s" align="center">
                    {localizedPerson.name}
                  </Heading>
                  <Text variant="display-default-xs" onBackground="brand-weak" align="center">
                    {person.role}
                  </Text>
                  {person.roles && person.roles.length > 0 && (
                    <Row
                      paddingTop="2"
                      gap="8"
                      wrap
                      horizontal="center"
                      fillWidth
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
                <Row
                  fillWidth
                  paddingY="8"
                  vertical="center"
                  style={{
                    borderTop: "1px solid var(--neutral-alpha-medium)",
                    borderBottom: "1px solid var(--neutral-alpha-medium)",
                  }}
                >
                  <Column flex={1} horizontal="center" gap="2">
                    <Text variant="heading-strong-s" onBackground="neutral-strong">
                      4+
                    </Text>
                    <Text variant="label-default-xs" onBackground="neutral-weak">
                      {ui.yearsExpLabel}
                    </Text>
                  </Column>
                  <div
                    style={{
                      width: "1px",
                      height: "28px",
                      background: "var(--neutral-alpha-medium)",
                    }}
                  />
                  <Column flex={1} horizontal="center" gap="2">
                    <Text variant="heading-strong-s" onBackground="neutral-strong">
                      {allProjects.length}
                    </Text>
                    <Text variant="label-default-xs" onBackground="neutral-weak">
                      {ui.projectsCountLabel}
                    </Text>
                  </Column>
                </Row>

                <CollapsibleProfileDetails collapseTriggerId={home.work.title}>
                  <div className="profile-contact-layout">
                    <div className="profile-contact-info">
                      <Row gap="12" vertical="center">
                        <Icon onBackground="neutral-weak" name="checkCircle" size="s" />
                        <Text
                          variant="label-strong-s"
                          style={{ color: "var(--status-available-text)", fontWeight: 600 }}
                        >
                          {ui.openToWork}
                        </Text>
                      </Row>
                      {person.email && (
                        <SmartLink
                          href={`mailto:${person.email}`}
                          unstyled
                          className={styles.hover}
                          style={{ cursor: "pointer", textDecoration: "none" }}
                        >
                          <Row gap="12" vertical="center">
                            <Icon onBackground="neutral-weak" name="email" size="s" />
                            <Text variant="label-strong-s" onBackground="neutral-medium">
                              {person.email}
                            </Text>
                          </Row>
                        </SmartLink>
                      )}
                      {person.phone && (
                        <SmartLink
                          href={`tel:${person.phone.replace(/-/g, "")}`}
                          unstyled
                          className={styles.hover}
                          style={{ cursor: "pointer", textDecoration: "none" }}
                        >
                          <Row gap="12" vertical="center">
                            <Icon onBackground="neutral-weak" name="phone" size="s" />
                            <Text variant="label-strong-s" onBackground="neutral-medium">
                              {person.phone}
                            </Text>
                          </Row>
                        </SmartLink>
                      )}
                      {(localizedPerson.address || localizedPerson.location) && (
                        <Row gap="12" vertical="center">
                          <Icon onBackground="neutral-weak" name="mapPin" size="s" />
                          <Text variant="body-default-s" onBackground="neutral-weak">
                            {localizedPerson.address || localizedPerson.location}
                          </Text>
                        </Row>
                      )}
                    </div>
                    {social.length > 0 && (
                      <div className="profile-social-chips">
                        {social
                          .filter((item) => item.essential && item.name !== "Email")
                          .map(
                            (item) =>
                              item.link && (
                                <SmartLink
                                  key={item.name}
                                  href={item.link}
                                  unstyled
                                  className="card-icon-btn has-tooltip profile-social-chip"
                                  aria-label={item.name}
                                >
                                  <Icon name={item.icon} size="s" />
                                  <span className="profile-social-label">{item.name}</span>
                                  <span className="tooltip-bubble">{item.name}</span>
                                </SmartLink>
                              ),
                          )}
                      </div>
                    )}
                  </div>
                </CollapsibleProfileDetails>

                {home.tableOfContent.display && (
                  <Column s={{ hide: true }} fillWidth gap="12">
                    <TableOfContents
                      structure={structure}
                      about={home}
                      label={ui.onThisPage}
                      collapsedIntroLabel={
                        locale === "th" ? "แนะนำตัว และติดต่อ" : "Intro & Contact"
                      }
                    />
                  </Column>
                )}
              </Column>
            </Column>
          </Column>
        )}
        <Column
          className={styles.blockAlign}
          flex={9}
          maxWidth={42}
          paddingX="m"
          style={{ minWidth: 0 }}
        >
          <Column
            s={{ hide: true }}
            fillWidth
            marginBottom="m"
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
            <Heading className={styles.textAlign} variant="display-strong-m">
              {localizedPerson.name}
            </Heading>
            <Text
              className={styles.textAlign}
              variant="display-default-xs"
              onBackground="brand-weak"
            >
              {person.role}
            </Text>
            {person.roles && person.roles.length > 0 && (
              <Row
                className={styles.blockAlign}
                paddingTop="8"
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
            <Column
              id={home.intro.title}
              fillWidth
              textVariant="body-default-m"
              onBackground="neutral-medium"
              marginBottom="40"
            >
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
                      <Row fillWidth horizontal="between" vertical="start" wrap gap="8">
                        <Column gap="2">
                          <Text id={experience.company} variant="heading-strong-m">
                            {experience.company}
                          </Text>
                          <Text variant="body-default-m" onBackground="brand-weak">
                            {experience.role}
                          </Text>
                        </Column>
                        <Text
                          variant="body-default-s"
                          onBackground="neutral-weak"
                          style={{ paddingTop: "2px", whiteSpace: "nowrap" }}
                        >
                          {experience.timeframe}
                        </Text>
                      </Row>
                      <Column as="ul" gap="12" paddingLeft="16" margin="0">
                        {experience.achievements.map(
                          (achievement: React.ReactNode, achIndex: number) => (
                            <Text
                              as="li"
                              variant="body-default-m"
                              onBackground="neutral-medium"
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
                              <SkeletonMedia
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
                  <SmartLink href="/projects" unstyled className="card-link-btn">
                    <Text variant="label-strong-s">{ui.viewAllProjects}</Text>
                    <Icon name="arrowRight" size="xs" />
                  </SmartLink>
                }
              />
              <Grid columns={2} m={{ columns: 1 }} s={{ columns: 1 }} gap="16" fillWidth marginBottom="40">
                {featuredProjects.map((post) => {
                  const thumbnail =
                    post.metadata.thumbnail ||
                    post.metadata.cover ||
                    post.metadata.images?.[0] ||
                    post.metadata.image ||
                    "";
                  const internalLinks = resolveProjectInternalLinks(
                    post,
                    allProjects,
                    ui.caseStudyTypes,
                  );
                  return (
                    <Column
                      key={post.slug}
                      fillWidth
                      gap="0"
                      radius="l"
                      border="neutral-alpha-medium"
                      background="surface"
                      className="project-card"
                      style={{ height: "100%", position: "relative", overflow: "hidden" }}
                    >
                      <Link
                        href={`/projects/${post.slug}`}
                        className="project-card-link"
                        aria-label={post.metadata.title}
                        style={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          zIndex: 1,
                          display: "block",
                        }}
                      />
                      {thumbnail && (
                        <div
                          style={{
                            width: "100%",
                            pointerEvents: "none",
                            borderBottom: "1px solid var(--neutral-alpha-medium)",
                          }}
                        >
                          <SkeletonMedia
                            src={thumbnail}
                            alt={post.metadata.title}
                            aspectRatio="16 / 9"
                            radius="none"
                            sizes="(max-width: 768px) 100vw, 340px"
                          />
                        </div>
                      )}

                      <Column fillWidth gap="12" padding="16" flex={1}>
                        <Column gap="8" fillWidth style={{ pointerEvents: "none" }}>
                          {(post.metadata.project_type || post.metadata.subtitle) && (
                            <Text variant="label-default-xs" onBackground="brand-weak">
                              {post.metadata.project_type || post.metadata.subtitle}
                            </Text>
                          )}
                          <Row gap="8" vertical="center">
                            <Text
                              variant="heading-strong-m"
                              onBackground="neutral-strong"
                              className="project-card-title"
                            >
                              {post.metadata.title}
                            </Text>
                            <span className="project-card-arrow">
                              <Icon name="arrowRight" size="s" />
                            </span>
                          </Row>
                          {post.metadata.summary && (
                            <Text
                              variant="body-default-s"
                              onBackground="neutral-weak"
                              style={{
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                                lineHeight: "1.65",
                              }}
                            >
                              {post.metadata.summary}
                            </Text>
                          )}
                        </Column>

                        {internalLinks.length > 0 && (
                          <Row
                            gap="8"
                            wrap
                            paddingTop="4"
                            style={{
                              marginTop: "auto",
                              position: "relative",
                              zIndex: 2,
                              pointerEvents: "none",
                            }}
                          >
                            {internalLinks.map((item, idx) => (
                              <SmartLink
                                key={`${post.slug}-int-${idx}`}
                                href={item.url}
                                unstyled
                                className="card-link-btn"
                              >
                                <Text variant="label-strong-s">{item.label}</Text>
                                <Icon name="arrowRight" size="xs" />
                              </SmartLink>
                            ))}
                          </Row>
                        )}
                      </Column>
                    </Column>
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
                    <Column fillWidth gap="12">
                      <Row fillWidth horizontal="between" vertical="start" wrap gap="8">
                        <Column gap="2">
                          <Text id={institution.name} variant="heading-strong-m">
                            {institution.name}
                          </Text>
                          {institution.degree && (
                            <Text variant="body-default-m" onBackground="brand-weak">
                              {institution.degree}
                            </Text>
                          )}
                        </Column>
                        {institution.timeframe && (
                          <Text
                            variant="body-default-s"
                            onBackground="neutral-weak"
                            style={{ paddingTop: "2px", whiteSpace: "nowrap" }}
                          >
                            {institution.timeframe}
                          </Text>
                        )}
                      </Row>
                      <Text variant="body-default-m" onBackground="neutral-medium">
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
              <Column fillWidth gap="24" marginBottom="40">
                {home.technical.skills.map((skill, index) => (
                  <Column key={`${skill.title}-${index}`} fillWidth gap="8">
                    <Text id={skill.title} variant="heading-strong-m">
                      {skill.title}
                    </Text>
                    {skill.description && (
                      <Text variant="body-default-m" onBackground="neutral-medium">
                        {skill.description}
                      </Text>
                    )}
                    {skill.tags && skill.tags.length > 0 && (
                      <Row wrap gap="8" paddingTop="4">
                        {skill.tags.map((tag, tagIndex) => {
                          const logoSrc = resolveTechLogo(tag.name);
                          const fallbackIcon = tag.icon || resolveTechIcon(tag.name);
                          return (
                            <Tag
                              key={`${skill.title}-${tagIndex}`}
                              size="l"
                              radius="full"
                              paddingX="16"
                              paddingY="8"
                              gap="8"
                              background="surface"
                              border="neutral-alpha-medium"
                            >
                              <Row gap="8" vertical="center">
                                <BrandMark
                                  logoSrc={logoSrc}
                                  fallbackIcon={fallbackIcon}
                                  size={18}
                                />
                                <span>{tag.name}</span>
                              </Row>
                            </Tag>
                          );
                        })}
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
                            <SkeletonMedia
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
                    <Text variant="heading-strong-s">{skill.title}</Text>
                    <Text variant="body-default-m" onBackground="neutral-medium">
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
