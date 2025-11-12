import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MarketRoyale - Balatro PvP Deckbuilder',
  description: 'Battle other players in this Balatro-styled poker deckbuilder game',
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

