"use client";

import NextLink from "next/link";
import { Button, Container, Heading, HStack, Text } from "@chakra-ui/react";

export function NotFoundView() {
  return (
    <Container maxW="contentNarrow" py="24" textAlign="center">
      <Heading as="h1" fontFamily="heading" fontWeight="500" fontSize="5xl" color="sage.900" mb="4">
        Page not found
      </Heading>
      <Text color="inkMuted" fontSize="lg" mb="8">
        This page may have moved when the site was rebuilt. Try the blog or head back home.
      </Text>
      <HStack justify="center" gap="3">
        <Button asChild colorPalette="gold" rounded="full">
          <NextLink href="/">Home</NextLink>
        </Button>
        <Button asChild variant="outline" colorPalette="sage" rounded="full">
          <NextLink href="/blog/">Blog & Recipes</NextLink>
        </Button>
      </HStack>
    </Container>
  );
}
