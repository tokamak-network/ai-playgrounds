import type { Metadata } from 'next'
import { Web3Provider } from '@/providers/Web3Provider'
import { Header } from '@/components/Header'
import './globals.css'

export const metadata: Metadata = {
  title: 'TON Space Station',
  description: 'A retro SF idle game built on TON Staking V2',
  openGraph: {
    title: 'TON Space Station',
    description: 'A retro SF idle game built on TON Staking V2',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Web3Provider>
          <div
            style={{
              minHeight: '100vh',
              padding: '1rem',
              maxWidth: '1200px',
              margin: '0 auto',
            }}
          >
            <Header />
            <main>{children}</main>
          </div>
        </Web3Provider>
      </body>
    </html>
  )
}
