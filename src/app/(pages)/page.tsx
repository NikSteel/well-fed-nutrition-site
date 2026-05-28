'use client'
import {
  VStack,
  Text,
} from "@chakra-ui/react";
import Section from "../(common)/section";

export default function Home() {
  return (
    <VStack width="100%" gap={0} marginBottom={{base: "80px", mdDown: "100px"}}>
      <VStack width="100%" gap={0}>
        <Section p={4}>
          <Text fontSize={{base: "xl", mdDown: "md"}} textAlign={"center"}>
            Well Fed Nutrition
          </Text>
        </Section>
      </VStack>
    </VStack>
  );
}
