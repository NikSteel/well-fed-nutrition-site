"use client";

import { Container, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { PostCard, type PostSummary } from "./PostCard";
import { Pagination } from "./Pagination";

export function BlogIndex({ posts, page, totalPages }: { posts: PostSummary[]; page: number; totalPages: number }) {
  return (
    <Container maxW="contentWide" py={{ base: "12", md: "16" }}>
      <Stack gap="3" mb="12" maxW="contentNarrow">
        <Text fontSize="sm" fontWeight="600" color="gold.700" textTransform="uppercase" letterSpacing="0.1em">
          Blog & Recipes
        </Text>
        <Heading as="h1" fontFamily="heading" fontWeight="500" fontSize={{ base: "4xl", md: "5xl" }} color="sage.900" letterSpacing="-0.02em">
          {page > 1 ? `Older posts, page ${page}` : "Recipes & real talk about food"}
        </Heading>
      </Stack>
      {posts.length ? (
        <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap="6">
          {posts.map((p) => (
            <PostCard key={p.href} post={p} />
          ))}
        </SimpleGrid>
      ) : (
        <Text color="inkMuted">No posts here yet.</Text>
      )}
      <Pagination page={page} totalPages={totalPages} />
    </Container>
  );
}
