
import { ColorModeButton } from "@/components/ui/color-mode";
import MyMarkdown2 from "@/components/ui/markdown";
import MyMarkdown from "@/components/ui/markdown";
import { Avatar, Box, Button, Card, For, Heading, Link, Stack, Text } from "@chakra-ui/react"
import axios from "axios";
import Markdown from "react-markdown";

export default async function Home() {

  //var recipee = //await axios.get("http://localhost:8055/items/Recipee/1", {headers: {"Cookie": "directus_session_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImI5YmYzNzNhLWVjYWEtNGJjYy1hNzAzLTNhZGIwMzc5MmVhNyIsInJvbGUiOiJjYzgzYWUzYS0wNmIwLTQ4NTUtYjc1ZS1kZjljZjAxYTgxMTEiLCJhcHBfYWNjZXNzIjp0cnVlLCJhZG1pbl9hY2Nlc3MiOnRydWUsInNlc3Npb24iOiJhVS12aG1JNnI4bmR3QVFMaEdsdExkTERzQ0F3YURpb0c0Q2NyakptZDVialNXS2hPTTlkMnBLZEJvOXA5amt4IiwiaWF0IjoxNzY3MTY0NDIzLCJleHAiOjE3NjcyNTA4MjMsImlzcyI6ImRpcmVjdHVzIn0.bSMniIQPFlVXzCllARiaQDxev0YxIbLiFrPY3GGoOvw; __next_hmr_refresh_hash__=109"}});
  // console.log(recipee);
  return (<>
  <Box>
          <Heading>Example Heading</Heading>
          <Text>
            Example paragraph 3{" "}
            <Link
              href="https://wellfednutrition.ca"
              target="_blank"
              rel="noopener noreferrer"
            >
              Example Link
            </Link>
          </Text>

          <ColorModeButton></ColorModeButton>
          
<Stack gap="4" direction="row" wrap="wrap">
          <Card.Root width="320px" variant="elevated" key="1">
            <Card.Body gap="2">
              <Avatar.Root size="lg" shape="rounded">
                <Avatar.Image src="https://bing.com/th?id=OSK.aa53dcea3454f27979ff49b581615fda" />
                <Avatar.Fallback name="Nue Camp" />
              </Avatar.Root>
              {/* <Card.Title mb="2">{recipee.data.data.Title}</Card.Title> */}
              <Card.Description as="div">
                {/* <MyMarkdown2 source={recipee.data.data.Content}/> */}
                {/* <MyMarkdown compiledSource={recipee.data.data.Content} scope={{}} frontmatter={{}}/> */}
              </Card.Description>
            </Card.Body>
            <Card.Footer justifyContent="flex-end">
              <Button variant="outline">View</Button>
            </Card.Footer>
          </Card.Root>
    </Stack></Box>
    </>
  );
}
