"use client";

import { Box, type BoxProps } from "@chakra-ui/react";

/** Typography for markdown/HTML that came from WordPress or Pages CMS. */
export function Prose({ html, ...rest }: { html: string } & BoxProps) {
  return (
    <Box
      fontSize={{ base: "md", md: "lg" }}
      lineHeight="1.75"
      color="ink"
      css={{
        "& > * + *": { marginTop: "1.1em" },
        "& h2, & h3, & h4": {
          fontFamily: "heading",
          color: "sage.800",
          lineHeight: "1.25",
          letterSpacing: "-0.01em",
          marginTop: "1.8em",
        },
        "& h2": { fontSize: { base: "2xl", md: "3xl" } },
        "& h3": { fontSize: { base: "xl", md: "2xl" } },
        "& h4": { fontSize: "lg" },
        "& a": {
          color: "gold.700",
          textDecoration: "underline",
          textUnderlineOffset: "3px",
          textDecorationColor: "gold.300",
        },
        "& a:hover": { textDecorationColor: "gold.600" },
        "& strong": { fontWeight: "650" },
        "& ul, & ol": { paddingInlineStart: "1.4em" },
        "& ul": { listStyleType: "disc" },
        "& ol": { listStyleType: "decimal" },
        "& li + li": { marginTop: "0.4em" },
        "& li::marker": { color: "sage.500" },
        "& blockquote": {
          borderInlineStartWidth: "4px",
          borderColor: "gold.300",
          paddingInlineStart: "1.2em",
          fontStyle: "italic",
          color: "inkMuted",
        },
        "& img": { borderRadius: "lg", maxWidth: "100%", height: "auto", marginInline: "auto" },
        // GAIN membership seal: show as a badge, not a full-width photo.
        "& img[src$=\"/seal.png\"]": { width: "200px" },
        // Portrait on the About page: a third of the column with text wrapping; full width on mobile.
        "& p:has(> img[src$=\"/alexandra-steel-kitchen.webp\"])": {
          float: { md: "left" },
          width: { md: "33.333%" },
          marginTop: { md: "1.5em" },
          marginInlineEnd: { md: "8" },
          marginBottom: { md: "4" },
        },
        "& figure figcaption, & img + em": {
          display: "block",
          fontSize: "sm",
          color: "inkMuted",
          textAlign: "center",
          marginTop: "0.5em",
        },
        "& hr": { borderColor: "oat.300", marginBlock: "2.5em" },
        "& table": { width: "100%", borderCollapse: "collapse", fontSize: "md" },
        "& th, & td": { borderBottomWidth: "1px", borderColor: "oat.300", padding: "0.5em 0.75em", textAlign: "start" },
        "& th": { fontWeight: "600", bg: "oat.100" },
        "& iframe": { width: "100%", aspectRatio: "16 / 9", borderRadius: "lg", height: "auto" },
        "& code": { fontSize: "0.9em", bg: "oat.100", paddingInline: "0.3em", borderRadius: "sm" },
      }}
      dangerouslySetInnerHTML={{ __html: html }}
      {...rest}
    />
  );
}
