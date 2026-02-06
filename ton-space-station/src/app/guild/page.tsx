'use client'

import { useGuildLeaderboard } from '@/hooks/useSubgraph'
import { LeaderboardTable } from '@/components/LeaderboardTable'

export default function GuildPage() {
  const { data: guilds, isLoading, error } = useGuildLeaderboard()

  return (
    <div className="nes-container is-dark with-title">
      <p className="title" style={{ backgroundColor: '#050510' }}>
        🏆 GUILD LEADERBOARD
      </p>

      <p style={{ fontSize: '0.6rem', marginBottom: '1rem', color: '#888' }}>
        Top performing guilds ranked by Total Value Locked (TVL).
      </p>

      {isLoading && (
        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
          <p style={{ color: '#ff00ff', fontSize: '0.7rem' }}>
            Loading guild rankings...
          </p>
          <div style={{ marginTop: '1rem', fontSize: '2rem' }}>🏆</div>
        </div>
      )}

      {error && (
        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
          <p style={{ color: '#ff0000', fontSize: '0.7rem' }}>
            ⚠️ Error loading leaderboard
          </p>
          <p style={{ color: '#888', fontSize: '0.5rem', marginTop: '0.5rem' }}>
            {error.message}
          </p>
        </div>
      )}

      {guilds && guilds.length > 0 && <LeaderboardTable guilds={guilds} />}

      {guilds && guilds.length === 0 && (
        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
          <p style={{ color: '#888', fontSize: '0.7rem' }}>
            No guilds found.
          </p>
        </div>
      )}
    </div>
  )
}
