import '../styles/globals.css'
import type { Metadata } from 'next'
import BackgroundStyle from './(components)/BackgroundStyle'
import FooterSection from './(components)/FooterSection'

export const metadata: Metadata = {
  title: 'Rosewood Beauty – Laser, Aesthetics and Wellness',
  description: 'Luxury Aesthetics & Wellness in Centurion',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <BackgroundStyle />
        <main>{children}</main>
        <FooterSection />
      </body>
    </html>
  )
}
