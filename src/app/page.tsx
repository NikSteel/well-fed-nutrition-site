
import Image from "next/image";
import styles from "./page.module.css";
import { Button, VStack } from "@chakra-ui/react"

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Example Heading</h1>
          <p>
            Example paragraph 3{" "}
            <a
              href="https://wellfednutrition.ca"
              target="_blank"
              rel="noopener noreferrer"
            >
              Example Link
            </a>
          </p>
          
          <VStack>
            <Button>Click me</Button>
            <Button>Click me</Button>
          </VStack>
        </div>
      </main>
    </div>
  );
}
