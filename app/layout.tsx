import type React from "react"
import "@/app/globals.css"

import { ThemeProvider } from "@/components/theme-provider"

export const metadata = {
  title: "Wine Quality Detection",
  description: "Analyze your wine's chemical properties to predict its quality",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
