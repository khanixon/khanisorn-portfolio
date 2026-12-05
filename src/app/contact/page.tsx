import fs from "node:fs";
import path from "node:path";
import { Column, Heading, Icon, Meta, Row, Schema, SmartLink, Text } from "@once-ui-system/core";
import { baseURL, contact, getLocalizedContent, person } from "@/resources";
import { getLocale } from "@/utils/i18n";
import { resolveLinkIcon, resolveLinkLogo } from "@/utils/iconResolver";
import { BrandMark } from "@/components/BrandMark";
import { SkeletonImage } from "@/components/SkeletonMedia";

export async function generateMetadata() {
  return Meta.generate({
    title: contact.title,
    description: contact.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(contact.title)}`,
    path: contact.path,
  });
}

function getContactIllustrationSrc(): string {
  const candidates = [
    "/images/illustrations/contact.png",
    "/images/illustrations/contact.webp",
    "/images/illustrations/contact-phone.png",
    "/images/illustrations/contact-phone.webp",
  ];
  for (const relPath of candidates) {
    const absPath = path.join(process.cwd(), "public", relPath);
    if (fs.existsSync(absPath)) {
      return relPath;
    }
  }
  return "/images/illustrations/processing.png";
}

export default async function Contact() {
  const locale = await getLocale();
  const { contact: localizedContact, ui } = getLocalizedContent(locale);
  const illustrationSrc = getContactIllustrationSrc();

  const phoneDigits = (person.phone ?? "").replace(/-/g, "");

  const channels = [
    ...(person.phone
      ? [
          {
            name: ui.contactPhoneLabel,
            description: person.phone,
            link: `tel:${phoneDigits}`,
            icon: "phone" as const,
          },
        ]
      : []),
    ...localizedContact.links,
  ];

  return (
    <Column maxWidth="m" paddingX="m" fillWidth gap="l">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={localizedContact.title}
        description={localizedContact.description}
        path={localizedContact.path}
        image={`/api/og/generate?title=${encodeURIComponent(localizedContact.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${localizedContact.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      {/* Page Header */}
      <Column fillWidth gap="12">
        <Heading variant="display-strong-m" onBackground="neutral-strong">
          {ui.contactPageTitle}
        </Heading>
        <div
          style={{
            width: "48px",
            height: "3px",
            background: "var(--brand-on-background-weak)",
            borderRadius: "2px",
          }}
        />

        <Text
          variant="body-default-m"
          onBackground="neutral-medium"
          style={{ lineHeight: "1.6", maxWidth: "42rem" }}
        >
          {ui.contactPageSubtitle}
        </Text>

        <Row gap="16" wrap vertical="center" paddingTop="4">
          <Row gap="8" vertical="center">
            <Icon name="mapPin" size="xs" onBackground="neutral-weak" />
            <Text variant="label-default-s" onBackground="neutral-weak">
              {ui.contactLocationValue}
            </Text>
            <img
              src="/images/flags/th.svg"
              alt="Thailand"
              style={{
                width: "15px",
                height: "15px",
                borderRadius: "999px",
                flexShrink: 0,
                display: "block",
              }}
            />
          </Row>
          <Row gap="8" vertical="center">
            <Icon name="globe" size="xs" onBackground="neutral-weak" />
            <Text variant="label-default-s" onBackground="neutral-weak">
              {person.location} (GMT+7)
            </Text>
          </Row>
        </Row>

        <div
          style={{
            width: "100%",
            height: "1px",
            background: "var(--neutral-alpha-medium)",
            marginTop: "8px",
          }}
        />
      </Column>

      {/* Minimal Channel List + Right Illustration Slot */}
      <Row
        fillWidth
        gap="m"
        wrap
        vertical="center"
        s={{ direction: "column", horizontal: "center", gap: "l" }}
      >
        <Column
          fillWidth
          gap="0"
          style={{ flex: "1 1 340px", maxWidth: "540px" }}
          s={{ style: { flex: "0 1 auto", maxWidth: "100%" } }}
        >
          {channels.map((item, index) => (
            <SmartLink
              key={item.name}
              href={item.link}
              unstyled
              className="contact-row-link"
              style={{
                width: "100%",
                textDecoration: "none",
                borderBottom:
                  index < channels.length - 1
                    ? "1px solid var(--neutral-alpha-weak)"
                    : "none",
              }}
            >
              <Row
                fillWidth
                paddingY="16"
                paddingX="12"
                horizontal="between"
                vertical="center"
                gap="16"
                className="contact-row-content"
              >
                <Row gap="16" vertical="center">
                  <span className="contact-row-accent">
                    <BrandMark
                      logoSrc={resolveLinkLogo(item.link, item.name)}
                      fallbackIcon={item.icon || resolveLinkIcon(item.link, item.name)}
                      size={22}
                      onBackground="neutral-weak"
                    />
                  </span>
                  <Column gap="2">
                    <Text
                      variant="heading-strong-s"
                      onBackground="neutral-strong"
                      className="contact-row-accent"
                    >
                      {item.name}
                    </Text>
                    <Text variant="body-default-s" onBackground="neutral-weak">
                      {item.description}
                    </Text>
                  </Column>
                </Row>
                <span
                  className="contact-row-arrow"
                  style={{ display: "inline-flex", alignItems: "center" }}
                >
                  <Icon name="arrowRight" size="s" onBackground="neutral-weak" />
                </span>
              </Row>
            </SmartLink>
          ))}
        </Column>

        {illustrationSrc && (
          <Column
            horizontal="center"
            align="center"
            style={{ width: "300px", maxWidth: "100%", flexShrink: 0 }}
          >
            <SkeletonImage
              src={illustrationSrc}
              alt={ui.contactPageTitle}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                borderRadius: "var(--radius-m)",
                opacity: 0.85,
              }}
            />
          </Column>
        )}
      </Row>
    </Column>
  );
}
