'use client'

import { useAccount } from 'wagmi'
import { useUserStakes } from '@/hooks/useSubgraph'
import { formatWton } from '@/lib/decimals'

interface GuildEntry {
  rank: number
  id: string
  address: string
  tvl: string
  memberCount: number
  commissionRate: string
}

interface LeaderboardTableProps {
  guilds: GuildEntry[]
}

function shortenAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

function getRankEmoji(rank: number): string {
  if (rank === 1) return '🥇'
  if (rank === 2) return '🥈'
  if (rank === 3) return '🥉'
  return `#${rank}`
}

export function LeaderboardTable({ guilds }: LeaderboardTableProps) {
  const { address } = useAccount()
  const { data: userStakes } = useUserStakes(address)

  const userGuilds = userStakes?.staked.map((s) => s.candidate.candidate.toLowerCase()) || []

  return (
    <div style={{ overflowX: 'auto' }} data-testid="leaderboard-table">
      <table
        className="nes-table is-bordered is-dark"
        style={{ width: '100%', fontSize: '0.5rem' }}
      >
        <thead>
          <tr>
            <th>RANK</th>
            <th>GUILD</th>
            <th>TVL (WTON)</th>
            <th>MINERS</th>
          </tr>
        </thead>
        <tbody>
          {guilds.map((guild) => {
            const isMyGuild = userGuilds.includes(guild.address.toLowerCase())
            return (
              <tr
                key={guild.id}
                style={{
                  background: isMyGuild ? 'rgba(0, 255, 255, 0.1)' : undefined,
                }}
              >
                <td style={{ color: guild.rank <= 3 ? '#ffd700' : '#fff' }}>
                  {getRankEmoji(guild.rank)}
                </td>
                <td>
                  <span style={{ color: '#00ffff' }}>
                    {shortenAddress(guild.address)}
                  </span>
                  {isMyGuild && (
                    <span
                      style={{
                        marginLeft: '0.5rem',
                        color: '#39ff14',
                        fontSize: '0.4rem',
                      }}
                    >
                      ★ MY GUILD
                    </span>
                  )}
                </td>
                <td style={{ color: '#ff00ff' }} data-testid="guild-tvl">
                  {formatWton(guild.tvl)}
                </td>
                <td>{guild.memberCount}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
