"use client";

import NextLink from "next/link";
import { Box, Button, Container, Heading, Image, Separator, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { Prose } from "./Prose";
import { PostCard, type PostSummary } from "./PostCard";
import { ContactForm } from "./ContactForm";

export function PostArticle({
  title,
  dateLabel,
  image,
  html,
  related,
}: {
  title: string;
  dateLabel: string;
  image?: string;
  html: string;
  related: PostSummary[];
}) {
  return (
    <>
      <Container as="article" maxW="contentArticle" py={{ base: "10", md: "16" }}>
        <Stack gap="4" mb="10" textAlign="center" align="center">
          <Text fontSize="sm" fontWeight="600" color="gold.700" textTransform="uppercase" letterSpacing="0.1em">
            {dateLabel}
          </Text>
          <Heading
            as="h1"
            fontFamily="heading"
            fontWeight="500"
            fontSize={{ base: "3xl", md: "5xl" }}
            lineHeight="1.1"
            letterSpacing="-0.02em"
            color="sage.900"
          >
            {title}
          </Heading>
        </Stack>
        {image ? <Image src={image} alt="" rounded="2xl" w="full" maxH="520px" objectFit="cover" mb="10" /> : null}
        <Prose html={html} />
        <Separator my="12" borderColor="oat.300" />
        <Stack direction={{ base: "column", sm: "row" }} gap="4" justify="space-between" align={{ sm: "center" }}>
          <Text color="inkMuted">Want help putting this into practice?</Text>
          <Button asChild colorPalette="gold" rounded="full">
            <NextLink href="/contact/">Book a free discovery call</NextLink>
          </Button>
        </Stack>
      </Container>
      {related.length ? (
        <Box bg="sage.50" borderTopWidth="1px" borderColor="sage.100">
          <Container maxW="contentWide" py="14">
            <Heading as="h2" fontFamily="heading" fontWeight="500" fontSize="3xl" color="sage.900" mb="8">
              Keep reading
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 3 }} gap="6">
              {related.map((p) => (
                <PostCard key={p.href} post={p} />
              ))}
            </SimpleGrid>
          </Container>
        </Box>
      ) : null}
    </>
  );
}

export function PageArticle({
  title,
  image,
  html,
  contact,
}: {
  title: string;
  image?: string;
  html: string;
  contact?: { action?: string; email?: string };
}) {
  return (
    <Container maxW={contact ? "contentContact" : "contentArticle"} py={{ base: "10", md: "16" }}>
      <Heading
        as="h1"
        fontFamily="heading"
        fontWeight="500"
        fontSize={{ base: "4xl", md: "5xl" }}
        letterSpacing="-0.02em"
        color="sage.900"
        mb="10"
      >
        {title}
      </Heading>
      {contact ? (
        <SimpleGrid columns={{ base: 1, md: 2 }} gap="10" alignItems="start">
          {/* Linked images on the contact page are social icons: small, in one row. */}
          <Box
            css={{
              "& p:has(> a > img)": { display: "inline-block", marginTop: "1.2em", marginInlineEnd: "4" },
              "& a > img": { boxSize: "11", objectFit: "contain", borderRadius: "0" },
            }}
          >
            <Prose html={html} />
          </Box>
          <ContactForm action={contact.action} email={contact.email} />
        </SimpleGrid>
      ) : (
        <>
          {image ? <Image src={image} alt="" rounded="2xl" w="full" maxH="480px" objectFit="cover" mb="10" /> : null}
          <Prose html={html} />
        </>
      )}
    </Container>
  );
}
