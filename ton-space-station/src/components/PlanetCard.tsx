'use client'

import type { Planet } from '@/types'
import { formatWton } from '@/lib/decimals'

interface PlanetCardProps {
  planet: Planet
  rank: number
  onDeploy?: (planet: Planet) => void
}

const PLANET_NAMES: Record<string, string> = {
  '0x39a13a796a3cd9f480c28259230d2ef0a7026033': 'Titan Alpha',
  '0x41fb4bad6fba9e9b6e45f3f96ba3ad7ec9c7c7a3': 'Nova Prime',
  '0x99e839c9a6b5e5d5f5e0f5f3f3f3f3f3f3f3f3f3': 'Nebula X',
}

function getPlanetEmoji(rank: number): string {
  const emojis = ['🌍', '🌕', '🪐', '🌑', '☀️', '🌙', '⭐', '💫', '🌟', '✨']
  return emojis[rank % emojis.length]
}

function shortenAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export function PlanetCard({ planet, rank, onDeploy }: PlanetCardProps) {
  const planetName = PLANET_NAMES[planet.candidate.toLowerCase()] || `Planet ${rank}`
  const tvl = formatWton(planet.stakedAmount)
  const memberCount = planet.stakedUserList.length

  return (
    <div
      className="nes-container is-dark"
      style={{ padding: '1rem' }}
      data-testid="planet-card"
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '0.8rem', color: '#00ffff' }}>
            {getPlanetEmoji(rank)} {planetName}
          </h3>
          <p style={{ fontSize: '0.5rem', color: '#888', margin: '0.25rem 0' }}>
            {shortenAddress(planet.candidate)}
          </p>
        </div>
        <span
          style={{
            background: '#333',
            padding: '0.25rem 0.5rem',
            fontSize: '0.5rem',
            color: '#39ff14',
          }}
        >
          #{rank}
        </span>
      </div>

      <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
        <div>
          <p style={{ fontSize: '0.5rem', color: '#888', margin: 0 }}>TVL</p>
          <p style={{ fontSize: '0.7rem', color: '#ff00ff', margin: 0 }} data-testid="planet-tvl">
            {tvl} WTON
          </p>
        </div>
        <div>
          <p style={{ fontSize: '0.5rem', color: '#888', margin: 0 }}>MINERS</p>
          <p style={{ fontSize: '0.7rem', color: '#fff', margin: 0 }}>
            {memberCount}
          </p>
        </div>
      </div>

      {onDeploy && (
        <button
          className="nes-btn is-primary"
          style={{ marginTop: '1rem', width: '100%', fontSize: '0.5rem' }}
          onClick={() => onDeploy(planet)}
          data-testid="deploy-btn"
        >
          🚀 DEPLOY
        </button>
      )}
    </div>
  )
}
