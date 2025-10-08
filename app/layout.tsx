import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Bevan } from "next/font/google"
import "./globals.css"
import { Suspense } from "react"

const bevan = Bevan({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-bevan",
})

export const metadata: Metadata = {
  title: "Catalyst — Connecting Potential to Opportunities",
  description: "A professional two-sided platform for job seekers and recruiters.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${bevan.variable} antialiased`}>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
