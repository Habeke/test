import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'English Course - Learn English Online',
  description: 'Master English with our interactive online course',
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
