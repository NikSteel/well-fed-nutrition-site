"use client";

import NextLink from "next/link";
import { AspectRatio, Box, Image, LinkBox, LinkOverlay, Stack, Text } from "@chakra-ui/react";

export type PostSummary = {
  title: string;
  href: string;
  excerpt: string;
  image?: string;
  dateLabel: string;
};

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <LinkBox
      as="article"
      bg="white"
      rounded="2xl"
      overflow="hidden"
      borderWidth="1px"
      borderColor="oat.200"
      transition="transform 0.2s ease, box-shadow 0.2s ease"
      _hover={{ transform: "translateY(-3px)", shadow: "lg" }}
      display="flex"
      flexDirection="column"
    >
      <AspectRatio ratio={16 / 10} bg="sage.100">
        {post.image ? (
          <Image src={post.image} alt="" objectFit="cover" loading="lazy" />
        ) : (
          <Box bgGradient="to-br" gradientFrom="sage.100" gradientTo="clay.100" />
        )}
      </AspectRatio>
      <Stack gap="2" p="5" flex="1">
        <Text fontSize="xs" color="clay.700" fontWeight="600" textTransform="uppercase" letterSpacing="0.08em">
          {post.dateLabel}
        </Text>
        <LinkOverlay asChild>
          <NextLink href={post.href}>
            <Text as="h3" fontFamily="heading" fontSize="xl" lineHeight="1.3" color="sage.900">
              {post.title}
            </Text>
          </NextLink>
        </LinkOverlay>
        <Text color="inkMuted" fontSize="sm" lineClamp={3}>
          {post.excerpt}
        </Text>
      </Stack>
    </LinkBox>
  );
}
