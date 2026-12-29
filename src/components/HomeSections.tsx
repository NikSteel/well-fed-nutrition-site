"use client";

import NextLink from "next/link";
import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Grid,
  Heading,
  HStack,
  Image,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import type { Home } from "@/lib/content";
import { PostCard, type PostSummary } from "./PostCard";

type L = { label: string; href: string };

function CtaLink({ link, variant = "solid", palette = "gold" }: { link: L; variant?: "solid" | "outline"; palette?: string }) {
  const external = /^https?:\/\//.test(link.href);
  return (
    <Button asChild colorPalette={palette} variant={variant} rounded="full" size="lg">
      {external ? (
        <a href={link.href} target="_blank" rel="noopener noreferrer">
          {link.label}
        </a>
      ) : (
        <NextLink href={link.href}>{link.label}</NextLink>
      )}
    </Button>
  );
}

function SectionHeading({ eyebrow, title, align = "start" }: { eyebrow?: string; title: string; align?: "start" | "center" }) {
  return (
    <Stack gap="2" textAlign={align} align={align === "center" ? "center" : "flex-start"} mb="10">
      {eyebrow ? (
        <Text fontSize="sm" fontWeight="600" color="gold.700" textTransform="uppercase" letterSpacing="0.1em">
          {eyebrow}
        </Text>
      ) : null}
      <Heading as="h2" fontFamily="heading" fontWeight="500" fontSize={{ base: "3xl", md: "4xl" }} color="sage.900" letterSpacing="-0.02em">
        {title}
      </Heading>
    </Stack>
  );
}

export function Hero({ hero }: { hero: Home["hero"] }) {
  return (
    <Box position="relative" overflow="hidden">
      <Container maxW="contentWide" py={{ base: "12", md: "20" }}>
        <Grid templateColumns={{ base: "1fr", md: "1.1fr 1fr" }} gap={{ base: "10", md: "14" }} alignItems="center">
          <Stack gap="6">
            {hero.eyebrow ? (
              <Text fontSize="sm" fontWeight="600" color="gold.700" textTransform="uppercase" letterSpacing="0.1em">
                {hero.eyebrow}
              </Text>
            ) : null}
            <Heading
              as="h1"
              fontFamily="heading"
              fontWeight="500"
              fontSize={{ base: "4xl", md: "5xl" }}
              lineHeight="1.05"
              letterSpacing="-0.03em"
              color="sage.900"
            >
              {hero.title}
            </Heading>
            <Text fontFamily="heading" fontSize={{ base: "xl", md: "2xl" }} lineHeight="1.35" color="sage.700" maxW="heroText">
              {hero.lead}
            </Text>
            <Text fontSize="lg" color="inkMuted" maxW="heroText">
              {hero.text}
            </Text>
            <HStack gap="3" flexWrap="wrap" pt="2">
              <CtaLink link={hero.primaryCta} />
              <CtaLink link={hero.secondaryCta} variant="outline" palette="sage" />
            </HStack>
          </Stack>
          {hero.image ? (
            <Box position="relative">
              <Box
                position="absolute"
                inset="0"
                transform="translate(14px, 14px)"
                bg="sage.200"
                rounded="3xl"
                aria-hidden="true"
              />
              <Image
                position="relative"
                src={hero.image}
                alt=""
                rounded="3xl"
                w="full"
                aspectRatio={4 / 3}
                objectFit="cover"
              />
            </Box>
          ) : null}
        </Grid>
      </Container>
    </Box>
  );
}

/** Heading beside body copy. Blank lines in `text` start a new paragraph. `compactTitle` shrinks the heading column to fit a short title. */
export function TextSection({ section, tinted = false, compactTitle = false }: { section: { title: string; text: string }; tinted?: boolean; compactTitle?: boolean }) {
  return (
    <Box bg={tinted ? "sage.50" : undefined} borderBlockWidth={tinted ? "1px" : undefined} borderColor="sage.100">
      <Container maxW="contentWide" py={{ base: "12", md: "20" }}>
        <Grid templateColumns={{ base: "1fr", md: compactTitle ? "auto 1fr" : "1fr 1.6fr" }} gap={{ base: "5", md: "14" }}>
          <Heading as="h2" fontFamily="heading" fontWeight="500" fontSize={{ base: "3xl", md: "4xl" }} lineHeight="1.15" color="sage.900" letterSpacing="-0.02em">
            {section.title}
          </Heading>
          <Stack gap="5">
            {section.text.split(/\n\s*\n/).map((paragraph, i) => (
              <Text key={i} fontSize="lg" color="inkMuted">
                {paragraph}
              </Text>
            ))}
          </Stack>
        </Grid>
      </Container>
    </Box>
  );
}

export function Intro({ intro }: { intro: Home["intro"] }) {
  return (
    <Container maxW="contentWide" py={{ base: "12", md: "16" }}>
      <Flex direction={{ base: "column", md: "row" }} gap={{ base: "8", md: "14" }} align="center">
        {intro.image ? (
          <Image src={intro.image} alt="Alexandra Steel" rounded="full" boxSize={{ base: "220px", md: "300px" }} objectFit="cover" flexShrink={0} borderWidth="6px" borderColor="white" shadow="md" />
        ) : null}
        <Stack gap="5">
          <Heading as="h2" fontFamily="heading" fontWeight="500" fontSize={{ base: "3xl", md: "4xl" }} color="sage.900">
            {intro.title}
          </Heading>
          <Text fontSize="lg" color="inkMuted">
            {intro.text}
          </Text>
          <Box>
            <CtaLink link={intro.link} variant="outline" palette="sage" />
          </Box>
        </Stack>
      </Flex>
    </Container>
  );
}

export function Services({ services, link }: { services: Home["services"]; link?: L }) {
  return (
    <Box>
      <Container maxW="contentWide" py={{ base: "14", md: "20" }}>
        <SectionHeading eyebrow="Work with me" title="Coaching that fits your life" />
        <SimpleGrid columns={{ base: 1, md: 3 }} gap="6">
          {services.map((s) => (
            <Stack key={s.title} bg="sage.50" p="7" rounded="2xl" borderWidth="1px" borderColor="sage.100" gap="3">
              <Badge alignSelf="flex-start" colorPalette="gold" variant="subtle" rounded="full" px="3">
                {s.price}
              </Badge>
              <Heading as="h3" fontFamily="heading" fontWeight="500" fontSize="2xl" color="sage.900">
                {s.title}
              </Heading>
              <Text color="inkMuted">{s.description}</Text>
            </Stack>
          ))}
        </SimpleGrid>
        {link ? (
          <Box mt="10" textAlign="center">
            <CtaLink link={link} variant="outline" palette="sage" />
          </Box>
        ) : null}
      </Container>
    </Box>
  );
}

export function LatestPosts({ posts }: { posts: PostSummary[] }) {
  if (!posts.length) return null;
  return (
    <Container maxW="contentWide" py={{ base: "14", md: "20" }}>
      <Flex justify="space-between" align="flex-end" flexWrap="wrap" gap="4">
        <SectionHeading eyebrow="From the blog" title="Recipes & real talk about food" />
        <Box mb="10">
          <CtaLink link={{ label: "All posts", href: "/blog/" }} variant="outline" palette="sage" />
        </Box>
      </Flex>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap="6">
        {posts.map((p) => (
          <PostCard key={p.href} post={p} />
        ))}
      </SimpleGrid>
    </Container>
  );
}

export function Testimonials({ items }: { items: Home["testimonials"] }) {
  if (!items.length) return null;
  return (
    <Box bg="sage.800" color="white">
      <Container maxW="contentWide" py={{ base: "14", md: "20" }}>
        <Text textAlign="center" fontSize="sm" fontWeight="600" color="gold.200" textTransform="uppercase" letterSpacing="0.1em" mb="10">
          Kind words from clients
        </Text>
        <SimpleGrid columns={{ base: 1, md: items.length >= 3 ? 3 : items.length }} gap="8">
          {items.map((t) => (
            <Stack as="figure" key={t.name} gap="4">
              <Text fontFamily="heading" fontSize="5xl" lineHeight="0.5" color="gold.300" aria-hidden="true">
                “
              </Text>
              <Text as="blockquote" fontSize="lg" lineHeight="1.6" color="sage.50">
                {t.quote}
              </Text>
              <Text as="figcaption" fontWeight="600" color="sage.200">
                — {t.name}
              </Text>
            </Stack>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}

export function Promos({ cookbook, newsletter }: { cookbook: Home["cookbook"]; newsletter: Home["newsletter"] }) {
  return (
    <Container maxW="contentWide" py={{ base: "14", md: "20" }}>
      <SimpleGrid columns={{ base: 1, md: 2 }} gap="6">
        <Flex bg="gold.50" rounded="3xl" p={{ base: "7", md: "10" }} gap="6" align="center" direction={{ base: "column", sm: "row" }}>
          {cookbook.image ? (
            <Image src={cookbook.image} alt={`${cookbook.title} cover`} w="140px" rounded="md" shadow="lg" transform="rotate(-3deg)" flexShrink={0} />
          ) : null}
          <Stack gap="3">
            <Heading as="h2" fontFamily="heading" fontWeight="500" fontSize="2xl" color="gold.900">
              {cookbook.title}
            </Heading>
            <Text color="inkMuted">{cookbook.text}</Text>
            <Box pt="2">
              <CtaLink link={cookbook.link} />
            </Box>
          </Stack>
        </Flex>
        <Stack bg="oat.100" rounded="3xl" p={{ base: "7", md: "10" }} gap="3" justify="center">
          <Heading as="h2" fontFamily="heading" fontWeight="500" fontSize="2xl" color="sage.900">
            {newsletter.title}
          </Heading>
          <Text color="inkMuted">{newsletter.text}</Text>
          <Box pt="2">
            <CtaLink link={newsletter.link} palette="sage" />
          </Box>
        </Stack>
      </SimpleGrid>
    </Container>
  );
}
