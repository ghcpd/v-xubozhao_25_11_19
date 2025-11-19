import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'UI Bug Demo',
  description: 'Demonstrating UI bugs and fixes',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
