import { MDXRemote, MDXRemoteProps } from "next-mdx-remote";
import remarkGfm from "remark-gfm";
import { Text, List, Table, Link, Box, Heading } from "@chakra-ui/react";
import { MDXRemoteSerializeResult } from "next-mdx-remote/rsc";
import Markdown from "react-markdown";
import { serialize } from "v8";



const MyMarkdown = (props: MDXRemoteProps) => {
    return (
        <MDXRemote
            {...props}
            //remarkPlugins={[remarkGfm]}
            // options={{
            //     mdxOptions: {
            //         remarkPlugins: [remarkGfm],
            //     },
            // }}
            components={{
                p: ({children}) => (
                    <Text marginBottom="md" marginTop="md">
                        {children}
                    </Text>
                ),
                h1: ({children}) => (
                    <Heading as="h1" marginBottom="md">
                        {children}
                    </Heading>
                ),
                h2: ({children}) => (
                    <Heading as="h2" marginBottom="md">
                        {children}
                    </Heading>
                ),
                h3: ({children}) => (
                    <Heading as="h3" marginBottom="md">
                        {children}
                    </Heading>
                ),
                h4: ({children}) => (
                    <Heading as="h4" marginBottom="md">
                        {children}
                    </Heading>
                ),
                h5: ({children}) => (
                    <Heading as="h5" marginBottom="md">
                        {children}
                    </Heading>
                ),
                h6: ({children}) => (
                    <Heading as="h6" marginBottom="md">
                        {children}
                    </Heading>
                ),
                div: Box,
                ul: ({children}) => <List.Root as="ul" listStylePos="inside">{children}</List.Root>,
                ol: ({children}) => <List.Root as="ol" listStylePos="inside">{children}</List.Root>,
                li: ({children}) => <List.Item marginLeft="md">{children}</List.Item>,
                table: Table.Root,
                th: Table.ColumnHeader,
                tr: Table.Row,
                thead: Table.Header,
                tbody: Table.Body,
                tfoot: Table.Footer,
                td: Table.Cell,
                a: Link
            }}
        />
    );
};

interface myprops {
    source: string;
}
const MyMarkdown2 = (props: myprops) => {
    return (
        <Markdown
            //remarkPlugins={[remarkGfm]}
            // options={{
            //     mdxOptions: {
            //         remarkPlugins: [remarkGfm],
            //     },
            // }}
            components={{
                p: ({children}) => (
                    <Text marginBottom="md" marginTop="md">
                        {children}
                    </Text>
                ),
                h1: ({children}) => (
                    <Heading as="h1" marginBottom="md">
                        {children}
                    </Heading>
                ),
                h2: ({children}) => (
                    <Heading as="h2" marginBottom="md">
                        {children}
                    </Heading>
                ),
                h3: ({children}) => (
                    <Heading as="h3" marginBottom="md">
                        {children}
                    </Heading>
                ),
                h4: ({children}) => (
                    <Heading as="h4" marginBottom="md">
                        {children}
                    </Heading>
                ),
                h5: ({children}) => (
                    <Heading as="h5" marginBottom="md">
                        {children}
                    </Heading>
                ),
                h6: ({children}) => (
                    <Heading as="h6" marginBottom="md">
                        {children}
                    </Heading>
                ),
                div: Box,
                ul: ({children}) => <List.Root as="ul" listStylePos="inside">{children}</List.Root>,
                ol: ({children}) => <List.Root as="ol" listStylePos="inside">{children}</List.Root>,
                li: ({children}) => <List.Item marginLeft="md">{children}</List.Item>,
                table: Table.Root,
                th: Table.ColumnHeader,
                tr: Table.Row,
                thead: Table.Header,
                tbody: Table.Body,
                tfoot: Table.Footer,
                td: Table.Cell,
                a: Link
            }}
        >{props.source}</Markdown>
    );
};

export default MyMarkdown2;