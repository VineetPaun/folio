import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import ConvexClientProvider from "./ConvexClientProvider"

// RootLayout wires app-level providers without relying on remote font fetches.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="antialiased"
    >
      <body>
        <ThemeProvider>
          <ConvexClientProvider>{children}</ConvexClientProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
