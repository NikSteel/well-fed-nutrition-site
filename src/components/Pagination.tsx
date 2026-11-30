"use client";

import NextLink from "next/link";
import { Button, HStack, Text } from "@chakra-ui/react";

export function pageHref(page: number) {
  return page <= 1 ? "/blog/" : `/blog/page/${page}/`;
}

export function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  if (totalPages <= 1) return null;
  return (
    <HStack as="nav" aria-label="Blog pages" justify="center" gap="4" mt="12">
      {page > 1 ? (
        <Button asChild variant="outline" colorPalette="sage" rounded="full">
          <NextLink href={pageHref(page - 1)}>← Newer posts</NextLink>
        </Button>
      ) : null}
      <Text color="inkMuted" fontSize="sm">
        Page {page} of {totalPages}
      </Text>
      {page < totalPages ? (
        <Button asChild variant="outline" colorPalette="sage" rounded="full">
          <NextLink href={pageHref(page + 1)}>Older posts →</NextLink>
        </Button>
      ) : null}
    </HStack>
  );
}
