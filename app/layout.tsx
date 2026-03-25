import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "BDMS - Blood Delivery Management System",
  description: "Safe, fast, and reliable blood delivery management platform for hospitals and blood banks.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen bg-background font-sans">{children}</body>
    </html>
  )
}
