import { Column, Flex, Heading, Text, Button, IconButton, Meta, Schema, Row } from "@once-ui-system/core";
import { baseURL, contact, person } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: contact.title,
    description: contact.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(contact.title)}`,
    path: contact.path,
  });
}

export default function Contact() {
  return (
    <Column maxWidth="m" paddingTop="24" fillWidth>
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={contact.title}
        description={contact.description}
        path={contact.path}
        image={`/api/og/generate?title=${encodeURIComponent(contact.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${contact.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading marginBottom="l" variant="heading-strong-xl" align="center">
        {contact.title}
      </Heading>
      
      <Flex direction="column" gap="24" paddingX="l" fillWidth>
        <Text variant="body-default-l" onBackground="neutral-weak" align="center" marginBottom="32">
          Feel free to reach out for collaborations or just a friendly hello.
        </Text>

        <Flex gap="16" wrap horizontal="center">
          {contact.links.map((link) => (
            <Button
              key={link.name}
              href={link.link}
              prefixIcon={link.icon}
              label={link.name}
              size="l"
              variant="secondary"
            />
          ))}
        </Flex>

      </Flex>
    </Column>
  );
}

