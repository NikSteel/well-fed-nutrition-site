import type { Metadata } from "next";
import "./globals.css";
import { Provider } from "@/components/ui/provider"

export const metadata: Metadata = {
  title: "Well Fed Nutrition",
  description: "Well Fed Nutrition with Alexandra Steel, RHNP",
};

export default function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props
  return (
    <html suppressHydrationWarning>
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  )
}
