import { MDXRemote, MDXRemoteProps } from "next-mdx-remote/rsc";
import React, { ReactNode } from "react";
import remarkGfm from "remark-gfm";
import { slugify as transliterate } from "transliteration";
import { SkeletonMedia } from "@/components/SkeletonMedia";

import {
  Heading,
  Text,
  InlineCode,
  CodeBlock,
  TextProps,
  MediaProps,
  Accordion,
  AccordionGroup,
  Table,
  Feedback,
  Button,
  Card,
  Grid,
  Row,
  Column,
  Icon,
  SmartLink,
  List,
  ListItem,
  Line,
} from "@once-ui-system/core";

type CustomLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

function CustomLink({ href, children, ...props }: CustomLinkProps) {
  if (href.startsWith("/")) {
    return (
      <SmartLink href={href} {...props}>
        {children}
      </SmartLink>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

function createImage({ alt, src, ...props }: MediaProps & { src: string }) {
  if (!src) {
    console.error("Media requires a valid 'src' property.");
    return null;
  }

  return (
    <SkeletonMedia
      marginTop="8"
      marginBottom="16"
      enlarge
      radius="m"
      border="neutral-alpha-medium"
      sizes="(max-width: 960px) 100vw, 960px"
      alt={alt}
      src={src}
      {...props}
    />
  );
}

function slugify(str: string): string {
  const strWithAnd = str.replace(/&/g, " and "); // Replace & with 'and'
  return transliterate(strWithAnd, {
    lowercase: true,
    separator: "-", // Replace spaces with -
  }).replace(/\-\-+/g, "-"); // Replace multiple - with single -
}

const headingVariantMap = {
  h1: "display-strong-m",
  h2: "display-strong-xs",
  h3: "heading-strong-l",
  h4: "heading-strong-m",
  h5: "heading-strong-s",
  h6: "heading-strong-s",
} as const;

function createHeading(as: "h1" | "h2" | "h3" | "h4" | "h5" | "h6") {
  const CustomHeading = ({
    children,
    ...props
  }: Omit<React.ComponentProps<typeof Heading>, "as" | "id">) => {
    const slug = slugify(children as string);
    if (as === "h2") {
      return (
        <Column fillWidth gap="12" marginTop="32" marginBottom="12">
          <Heading as="h2" id={slug} variant={headingVariantMap.h2} onBackground="neutral-strong" {...props}>
            {children}
          </Heading>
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

    return (
      <Heading
        marginTop="24"
        marginBottom="8"
        as={as}
        id={slug}
        variant={headingVariantMap[as]}
        onBackground="neutral-strong"
        {...props}
      >
        {children}
      </Heading>
    );
  };

  CustomHeading.displayName = `${as}`;

  return CustomHeading;
}

function createParagraph({ children }: TextProps) {
  return (
    <Text
      style={{ lineHeight: "175%" }}
      variant="body-default-m"
      onBackground="neutral-medium"
      marginTop="8"
      marginBottom="12"
    >
      {children}
    </Text>
  );
}

function createInlineCode({ children }: { children: ReactNode }) {
  return (
    <code
      style={{
        fontFamily: "var(--font-code)",
        fontSize: "0.875em",
        padding: "0.15em 0.4em",
        borderRadius: "4px",
        background: "var(--neutral-alpha-weak)",
        color: "var(--neutral-on-background-strong)",
      }}
    >
      {children}
    </code>
  );
}

function createCodeBlock(props: any) {
  // For pre tags that contain code blocks
  if (props.children && props.children.props && props.children.props.className) {
    const { className, children } = props.children.props;

    // Extract language from className (format: language-xxx)
    const language = className.replace("language-", "");
    const label = language.charAt(0).toUpperCase() + language.slice(1);

    return (
      <CodeBlock
        compact
        radius="m"
        marginTop="8"
        marginBottom="16"
        className="mdx-code-block"
        codes={[
          {
            code: children,
            language,
            label,
          },
        ]}
        copyButton={true}
      />
    );
  }

  // Fallback for other pre tags or empty code blocks
  return (
    <pre
      className="mdx-pre"
      style={{
        marginTop: "0.5rem",
        marginBottom: "1rem",
        padding: "0.875rem 1rem",
        borderRadius: "var(--radius-m)",
        background: "var(--neutral-alpha-weak)",
        overflowX: "auto",
        fontFamily: "var(--font-code)",
        fontSize: "0.875rem",
        lineHeight: "1.65",
        color: "var(--neutral-on-background-strong)",
      }}
      {...props}
    />
  );
}

function createList(as: "ul" | "ol") {
  return ({ children }: { children: ReactNode }) => <List as={as}>{children}</List>;
}

function createListItem({ children }: { children: ReactNode }) {
  return (
    <ListItem marginTop="4" marginBottom="8" style={{ lineHeight: "175%" }}>
      {children}
    </ListItem>
  );
}

function createHR() {
  return (
    <Row fillWidth horizontal="center">
      <Line maxWidth="40" />
    </Row>
  );
}

function createTable({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        overflowX: "auto",
        marginTop: "1.25rem",
        marginBottom: "1.5rem",
      }}
    >
      <table style={{ width: "100%", minWidth: "100%", borderCollapse: "collapse" }}>
        {children}
      </table>
    </div>
  );
}

function createTh({ children }: { children: ReactNode }) {
  return (
    <th
      style={{
        padding: "0.5rem 0.75rem",
        borderBottom: "1px solid var(--neutral-alpha-medium)",
        textAlign: "left",
      }}
    >
      <Text variant="label-strong-s" onBackground="neutral-strong">
        {children}
      </Text>
    </th>
  );
}

function createTd({ children }: { children: ReactNode }) {
  return (
    <td
      style={{
        padding: "0.625rem 0.75rem",
        borderBottom: "1px solid var(--neutral-alpha-weak)",
        verticalAlign: "top",
      }}
    >
      <Text variant="body-default-s" onBackground="neutral-medium" style={{ lineHeight: "1.6" }}>
        {children}
      </Text>
    </td>
  );
}

function createBlockquote({ children }: { children: ReactNode }) {
  return (
    <blockquote
      className="mdx-callout"
      style={{
        margin: "1.25rem 0",
        padding: "0.75rem 1rem",
        borderRadius: 0,
        background: "var(--neutral-alpha-weak)",
        borderLeft: "3px solid var(--brand-on-background-weak)",
      }}
    >
      {children}
    </blockquote>
  );
}

function Callout({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <Column
      fillWidth
      paddingY="12"
      paddingX="16"
      radius="none"
      gap="4"
      marginY="16"
      className="mdx-callout"
      style={{
        background: "var(--neutral-alpha-weak)",
        borderLeft: "3px solid var(--brand-on-background-weak)",
      }}
    >
      {title && (
        <Text variant="label-strong-s" onBackground="brand-weak">
          {title}
        </Text>
      )}
      <Column gap="4" fillWidth>
        {children}
      </Column>
    </Column>
  );
}

const components = {
  p: createParagraph as any,
  h1: createHeading("h1") as any,
  h2: createHeading("h2") as any,
  h3: createHeading("h3") as any,
  h4: createHeading("h4") as any,
  h5: createHeading("h5") as any,
  h6: createHeading("h6") as any,
  img: createImage as any,
  a: CustomLink as any,
  code: createInlineCode as any,
  pre: createCodeBlock as any,
  ol: createList("ol") as any,
  ul: createList("ul") as any,
  li: createListItem as any,
  hr: createHR as any,
  blockquote: createBlockquote as any,
  table: createTable as any,
  th: createTh as any,
  td: createTd as any,
  Callout,
  Heading,
  Text,
  CodeBlock,
  InlineCode,
  Accordion,
  AccordionGroup,
  Table,
  Feedback,
  Button,
  Card,
  Grid,
  Row,
  Column,
  Icon,
  Media: SkeletonMedia,
  SmartLink,
};

type CustomMDXProps = MDXRemoteProps & {
  components?: typeof components;
};

export function CustomMDX(props: CustomMDXProps) {
  return (
    <MDXRemote
      options={{
        blockJS: false,
        mdxOptions: {
          remarkPlugins: [remarkGfm],
        },
      }}
      {...props}
      components={{ ...components, ...(props.components || {}) }}
    />
  );
}