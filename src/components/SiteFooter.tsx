"use client";

import NextLink from "next/link";
import { Box, Container, Flex, HStack, Link, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { Link as NavLink } from "@/lib/content";

type Props = {
  title: string;
  description: string;
  email: string;
  nav: NavLink[];
  social: NavLink[];
};

export function SiteFooter({ title, description, email, nav, social }: Props) {
  const year = new Date().getFullYear();
  return (
    <Box as="footer" bg="sage.900" color="sage.100" mt="24">
      <Container maxW="contentWide" py={{ base: "12", md: "16" }}>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap="10">
          <Stack gap="3">
            <Text fontFamily="heading" fontSize="2xl" color="white">
              {title}
            </Text>
            <Text color="sage.200" fontSize="sm" maxW="xs">
              {description}
            </Text>
          </Stack>
          <Stack gap="2" as="nav" aria-label="Footer">
            <Text fontWeight="600" color="white" fontSize="sm" textTransform="uppercase" letterSpacing="0.08em">
              Explore
            </Text>
            {nav.map((item) => (
              <Link key={item.href} asChild color="sage.200" _hover={{ color: "white" }}>
                <NextLink href={item.href}>{item.label}</NextLink>
              </Link>
            ))}
          </Stack>
          <Stack gap="2">
            <Text fontWeight="600" color="white" fontSize="sm" textTransform="uppercase" letterSpacing="0.08em">
              Say hello
            </Text>
            {email ? (
              <Link href={`mailto:${email}`} color="sage.200" _hover={{ color: "white" }}>
                {email}
              </Link>
            ) : null}
            <HStack gap="4" flexWrap="wrap">
              {social.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  color="sage.200"
                  _hover={{ color: "white" }}
                >
                  {s.label}
                </Link>
              ))}
            </HStack>
          </Stack>
        </SimpleGrid>
        <Flex
          mt="12"
          pt="6"
          borderTopWidth="1px"
          borderColor="sage.700"
          justify="space-between"
          gap="4"
          direction={{ base: "column", md: "row" }}
          fontSize="xs"
          color="sage.300"
        >
          <Text>
            © {year} {title}. All rights reserved.
          </Text>
          <Text maxW="lg">
            Content is for educational purposes and is not a substitute for advice from a qualified
            healthcare provider.
          </Text>
        </Flex>
      </Container>
    </Box>
  );
}
