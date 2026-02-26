import type { Metadata } from "next";

import "./globals.css";


export const metadata = {
  title: "Gor Dhana",
  description: "Premium matchmaking for serious relationships",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "sans-serif" }}>
        {children}
      </body>
    </html>
  )
}
