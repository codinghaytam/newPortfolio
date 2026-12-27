import type React from "react"
import "@/app/globals.css"
import { Mona_Sans } from "next/font/google"
import type { Metadata, Viewport } from "next"

const sans = Mona_Sans({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "Mohamed Haytam Soukrati, Research & Development Engineer",
  description:
    "Portfolio of Mohamed Haytam Soukrati, Research & Development Engineer working on knowledge graphs, data pipelines, machine learning and health-data interoperability (HL7/FHIR).",
}

export const viewport: Viewport = { themeColor: "#e9e9ef" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
