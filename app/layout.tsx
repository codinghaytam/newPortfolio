import type React from "react"
import "@/app/globals.css"
import { Archivo, IBM_Plex_Mono, Silkscreen } from "next/font/google"
import type { Metadata } from "next"

/** Display: Archivo, cut wide and heavy for headlines. */
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
})

/** Data, labels and captions: IBM Plex Mono. Body text stays in Archivo at 400. */
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400", "500", "600"],
})

/** Marks, numerals and badges: a real bitmap face, used in small doses. */
const silkscreen = Silkscreen({
  subsets: ["latin"],
  variable: "--font-pixel",
  weight: ["400", "700"],
})

const SITE_DESCRIPTION =
  "R&D engineer working across AI and systems: knowledge graphs and Semantic Web at SevenBlue, reinforcement learning for clinical decision support, data pipelines and health-data interoperability (HL7/FHIR)."

export const metadata: Metadata = {
  title: "Mohamed Haytam Soukrati — R&D Engineer, AI & Systems",
  description: SITE_DESCRIPTION,
  openGraph: {
    title: "Mohamed Haytam Soukrati — R&D Engineer, AI & Systems",
    description: SITE_DESCRIPTION,
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${archivo.variable} ${plexMono.variable} ${silkscreen.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
