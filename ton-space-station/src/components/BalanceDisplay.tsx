'use client'

import { useAccount, useReadContract, useBlockNumber } from 'wagmi'
import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { CONTRACTS } from '@/contracts/addresses'
import { seigManagerAbi } from '@/contracts/abis'
import { formatWton } from '@/lib/decimals'

interface BalanceDisplayProps {
  layer2Address?: string
}

export function BalanceDisplay({ layer2Address }: BalanceDisplayProps) {
  const { address, isConnected } = useAccount()
  const queryClient = useQueryClient()

  const { data: blockNumber } = useBlockNumber({ watch: true })

  const { data: stakedBalance, isLoading } = useReadContract({
    address: CONTRACTS.SeigManager as `0x${string}`,
    abi: seigManagerAbi,
    functionName: 'stakeOf',
    args: layer2Address && address
      ? [layer2Address as `0x${string}`, address]
      : undefined,
    query: {
      enabled: !!layer2Address && !!address,
    },
  })

  useEffect(() => {
    if (blockNumber && blockNumber % 5n === 0n) {
      queryClient.invalidateQueries({ queryKey: ['readContract'] })
    }
  }, [blockNumber, queryClient])

  if (!isConnected) {
    return (
      <div className="nes-container is-rounded" style={{ background: '#111', textAlign: 'center' }}>
        <p style={{ color: '#888', fontSize: '0.6rem' }}>Connect wallet to view balance</p>
      </div>
    )
  }

  if (!layer2Address) {
    return (
      <div className="nes-container is-rounded" style={{ background: '#111', textAlign: 'center' }}>
        <p style={{ color: '#888', fontSize: '0.6rem' }}>Select a planet to view stake</p>
      </div>
    )
  }

  return (
    <div
      className="nes-container is-rounded"
      style={{ background: '#111', textAlign: 'center' }}
      data-testid="staked-balance"
    >
      <p style={{ color: '#00ffff', fontSize: '0.6rem', marginBottom: '0.5rem' }}>
        ⚡ STAKED ENERGY
      </p>
      {isLoading ? (
        <p style={{ fontSize: '1rem', color: '#fff' }}>Loading...</p>
      ) : (
        <p
          style={{
            fontSize: '1.2rem',
            color: '#39ff14',
            textShadow: '0 0 10px #39ff14',
          }}
        >
          {stakedBalance ? formatWton(stakedBalance) : '0'} WTON
        </p>
      )}
    </div>
  )
}
