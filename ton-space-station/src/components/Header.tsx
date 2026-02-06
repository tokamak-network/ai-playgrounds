'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount, useChainId } from 'wagmi'
import { mainnet } from 'wagmi/chains'

export function Header() {
  const pathname = usePathname()
  const { isConnected } = useAccount()
  const chainId = useChainId()
  const isWrongNetwork = isConnected && chainId !== mainnet.id

  const navItems = [
    { href: '/', label: 'STATION' },
    { href: '/planets', label: 'PLANETS' },
    { href: '/guild', label: 'GUILD' },
  ]

  return (
    <header className="nes-container is-dark" style={{ marginBottom: '1rem' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <h1
          style={{
            fontSize: '1rem',
            color: '#00ffff',
            textShadow: '0 0 10px #00ffff, 0 0 20px #00ffff',
            margin: 0,
          }}
        >
          🚀 TON SPACE STATION
        </h1>

        <nav style={{ display: 'flex', gap: '0.5rem' }}>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <button
                className={`nes-btn ${pathname === item.href ? 'is-primary' : ''}`}
                style={{ fontSize: '0.6rem' }}
              >
                {item.label}
              </button>
            </Link>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {isWrongNetwork && (
            <span
              className="nes-text is-error"
              style={{ fontSize: '0.5rem' }}
            >
              ⚠️ Switch to Mainnet
            </span>
          )}
          <ConnectButton
            accountStatus="address"
            chainStatus="icon"
            showBalance={false}
          />
        </div>
      </div>
    </header>
  )
}
