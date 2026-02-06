'use client'

import Link from 'next/link'
import { useAccount } from 'wagmi'
import { useUserStakes, useGuildLeaderboard } from '@/hooks/useSubgraph'
import { formatWton } from '@/lib/decimals'

export default function Home() {
  const { address, isConnected } = useAccount()
  const { data: userStakes } = useUserStakes(address)
  const { data: guilds } = useGuildLeaderboard()

  const totalStaked = userStakes?.totalStaked
    ? formatWton(userStakes.totalStaked)
    : '0'

  const userGuildAddresses =
    userStakes?.staked.map((s) => s.candidate.candidate.toLowerCase()) || []

  const userGuildRanks = guilds
    ?.filter((g) => userGuildAddresses.includes(g.address.toLowerCase()))
    .map((g) => g.rank) || []

  const bestRank = userGuildRanks.length > 0 ? Math.min(...userGuildRanks) : null

  return (
    <div className="nes-container is-dark with-title">
      <p className="title" style={{ backgroundColor: '#050510' }}>
        COMMAND CENTER
      </p>

      <div style={{ textAlign: 'center', padding: '2rem 0' }}>
        {isConnected ? (
          <>
            <p
              style={{
                color: '#39ff14',
                textShadow: '0 0 10px #39ff14',
                marginBottom: '1rem',
              }}
            >
              ✓ SYSTEM ONLINE
            </p>
            <p style={{ fontSize: '0.5rem', wordBreak: 'break-all', color: '#888' }}>
              Commander: {address}
            </p>

            <div
              style={{
                marginTop: '2rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '1rem',
              }}
            >
              <div className="nes-container is-rounded" style={{ background: '#111' }}>
                <p style={{ color: '#00ffff', fontSize: '0.6rem' }}>⚡ TOTAL STAKED</p>
                <p
                  style={{
                    fontSize: '1rem',
                    color: '#39ff14',
                    textShadow: '0 0 5px #39ff14',
                  }}
                >
                  {totalStaked}
                </p>
                <p style={{ fontSize: '0.4rem', color: '#888' }}>WTON</p>
              </div>

              <div className="nes-container is-rounded" style={{ background: '#111' }}>
                <p style={{ color: '#ff00ff', fontSize: '0.6rem' }}>🪐 ACTIVE PLANETS</p>
                <p style={{ fontSize: '1rem', color: '#fff' }}>
                  {userStakes?.staked.length || 0}
                </p>
                <p style={{ fontSize: '0.4rem', color: '#888' }}>DEPLOYMENTS</p>
              </div>

              <div className="nes-container is-rounded" style={{ background: '#111' }}>
                <p style={{ color: '#ffd700', fontSize: '0.6rem' }}>🏆 BEST GUILD RANK</p>
                <p style={{ fontSize: '1rem', color: bestRank ? '#ffd700' : '#888' }}>
                  {bestRank ? `#${bestRank}` : '---'}
                </p>
                <p style={{ fontSize: '0.4rem', color: '#888' }}>LEADERBOARD</p>
              </div>
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/planets">
                <button className="nes-btn is-primary" style={{ fontSize: '0.5rem' }}>
                  🚀 DEPLOY SHIPS
                </button>
              </Link>
              <Link href="/guild">
                <button className="nes-btn is-warning" style={{ fontSize: '0.5rem' }}>
                  🏆 VIEW RANKINGS
                </button>
              </Link>
            </div>
          </>
        ) : (
          <>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛸</div>
            <p style={{ marginBottom: '1rem', fontSize: '0.8rem' }}>
              Welcome, Commander.
            </p>
            <p style={{ color: '#00ffff', fontSize: '0.6rem', marginBottom: '2rem' }}>
              Connect your wallet to begin your mission.
            </p>

            <div
              className="nes-container is-rounded"
              style={{
                background: '#111',
                maxWidth: '400px',
                margin: '0 auto',
                textAlign: 'left',
              }}
            >
              <p style={{ fontSize: '0.6rem', color: '#00ffff', marginBottom: '0.5rem' }}>
                📡 MISSION BRIEFING
              </p>
              <ul style={{ fontSize: '0.5rem', color: '#888', paddingLeft: '1rem' }}>
                <li>Deploy mining ships to planets (L2s)</li>
                <li>Earn resources automatically over time</li>
                <li>Compete with other commanders in guild rankings</li>
                <li>Recall ships to withdraw your stake</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
