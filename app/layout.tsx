import type React from "react"
import "@/app/globals.css"
import { Archivo, Pixelify_Sans } from "next/font/google"
import type { Metadata } from "next"

const archivo = Archivo({ subsets: ["latin"], variable: "--font-sans" })

/** Bitmap face for headings. Only used large, where its pixels stay readable. */
const pixelify = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixel" })

const SITE_DESCRIPTION =
  "Mohamed Haytam Soukrati, R&D engineer in AI and systems. Knowledge Graph Engineer at SevenBlue, working on knowledge graphs, data pipelines, machine learning and health-data interoperability (HL7/FHIR)."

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
        className={`${archivo.variable} ${pixelify.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
