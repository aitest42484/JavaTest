import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Product Catalog',
  description: 'A simple product catalog built with Next.js and Spring Boot',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        {children}
      </body>
    </html>
  )
}
