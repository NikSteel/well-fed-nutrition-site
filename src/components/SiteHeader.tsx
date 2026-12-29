"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Box,
  Button,
  CloseButton,
  Container,
  Drawer,
  Flex,
  HStack,
  IconButton,
  Image,
  Link,
  Portal,
  Text,
  VStack,
} from "@chakra-ui/react";
import type { Link as NavLink } from "@/lib/content";

type Props = { title: string; logo?: string; nav: NavLink[] };

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href);
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SiteHeader({ title, logo, nav }: Props) {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const contact = nav.find((n) => n.href.includes("contact"));
  const links = nav.filter((n) => n !== contact);

  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex="sticky"
      bg="oat.50/90"
      backdropFilter="saturate(180%) blur(8px)"
      borderBottomWidth="1px"
      borderColor="oat.200"
    >
      <Link
        href="#content"
        position="absolute"
        left="-9999px"
        _focus={{ left: "4", top: "4", bg: "white", p: "2", zIndex: "max" }}
      >
        Skip to content
      </Link>
      <Container maxW="contentWide" py="3">
        <Flex align="center" justify="space-between" gap="6">
          <Link asChild _hover={{ textDecoration: "none" }}>
            <NextLink href="/">
              {logo ? (
                // The logo is a JPG with a white background; a blurred white halo
                // behind it feathers that edge into the translucent header.
                <Box
                  as="span"
                  display="block"
                  position="relative"
                  isolation="isolate"
                  _before={{
                    content: '""',
                    position: "absolute",
                    inset: "-6px",
                    zIndex: -1,
                    bg: "white",
                    filter: "blur(4px)",
                    pointerEvents: "none",
                  }}
                >
                  <Image src={logo} alt={title} h="12" w="auto" />
                </Box>
              ) : (
                <Text
                  fontFamily="heading"
                  fontSize={{ base: "xl", md: "2xl" }}
                  fontWeight="600"
                  color="sage.800"
                  letterSpacing="-0.01em"
                >
                  {title}
                </Text>
              )}
            </NextLink>
          </Link>

          <HStack as="nav" aria-label="Main" gap="1" display={{ base: "none", lg: "flex" }}>
            {links.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  asChild
                  px="3"
                  py="2"
                  rounded="full"
                  fontSize="sm"
                  fontWeight="500"
                  color={active ? "sage.800" : "inkMuted"}
                  bg={active ? "sage.100" : "transparent"}
                  _hover={{ color: "sage.800", bg: "sage.50", textDecoration: "none" }}
                >
                  <NextLink href={item.href} aria-current={active ? "page" : undefined}>
                    {item.label}
                  </NextLink>
                </Link>
              );
            })}
            {contact ? (
              <Button asChild colorPalette="gold" size="sm" rounded="full" ms="2">
                <NextLink href={contact.href}>Book a call</NextLink>
              </Button>
            ) : null}
          </HStack>

          <Drawer.Root open={open} onOpenChange={(e) => setOpen(e.open)} placement="end">
            <Drawer.Trigger asChild>
              <IconButton
                aria-label="Open menu"
                variant="ghost"
                colorPalette="sage"
                display={{ base: "inline-flex", lg: "none" }}
              >
                <MenuIcon />
              </IconButton>
            </Drawer.Trigger>
            <Portal>
              <Drawer.Backdrop />
              <Drawer.Positioner>
                <Drawer.Content bg="oat.50">
                  <Drawer.Header>
                    <Drawer.Title fontFamily="heading" color="sage.800">
                      {title}
                    </Drawer.Title>
                  </Drawer.Header>
                  <Drawer.Body>
                    <VStack as="nav" aria-label="Mobile" align="stretch" gap="1">
                      {nav.map((item) => (
                        <Link
                          key={item.href}
                          asChild
                          px="3"
                          py="3"
                          rounded="md"
                          fontSize="lg"
                          color={isActive(pathname, item.href) ? "sage.800" : "ink"}
                          bg={isActive(pathname, item.href) ? "sage.100" : "transparent"}
                          onClick={() => setOpen(false)}
                        >
                          <NextLink href={item.href}>{item.label}</NextLink>
                        </Link>
                      ))}
                    </VStack>
                  </Drawer.Body>
                  <Drawer.CloseTrigger asChild>
                    <CloseButton size="sm" />
                  </Drawer.CloseTrigger>
                </Drawer.Content>
              </Drawer.Positioner>
            </Portal>
          </Drawer.Root>
        </Flex>
      </Container>
    </Box>
  );
}
