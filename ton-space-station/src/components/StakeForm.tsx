'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'
import { useStake } from '@/hooks/useStake'
import { formatWton } from '@/lib/decimals'
import type { Planet } from '@/types'

interface StakeFormProps {
  planet: Planet
  onClose: () => void
}

export function StakeForm({ planet, onClose }: StakeFormProps) {
  const [amount, setAmount] = useState('')
  const { isConnected } = useAccount()
  const {
    stake,
    wtonBalance,
    isPending,
    isConfirming,
    isDepositConfirmed,
    approveError,
    depositError,
  } = useStake()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!amount || parseFloat(amount) <= 0) return
    await stake(planet.candidate, amount)
  }

  const handleMax = () => {
    if (wtonBalance) {
      setAmount(formatWton(wtonBalance))
    }
  }

  const error = approveError || depositError
  const isLoading = isPending || isConfirming

  if (!isConnected) {
    return (
      <div className="nes-container is-dark" style={{ padding: '1rem' }}>
        <p style={{ color: '#ff0000', fontSize: '0.7rem' }}>
          Connect your wallet to stake.
        </p>
      </div>
    )
  }

  if (isDepositConfirmed) {
    return (
      <div className="nes-container is-dark" style={{ padding: '1rem', textAlign: 'center' }}>
        <p style={{ color: '#39ff14', fontSize: '0.8rem', marginBottom: '1rem' }}>
          ✓ MINING SHIP DEPLOYED!
        </p>
        <p style={{ fontSize: '0.6rem', color: '#888' }}>
          Your ship is now mining on this planet.
        </p>
        <button
          className="nes-btn is-primary"
          style={{ marginTop: '1rem', fontSize: '0.5rem' }}
          onClick={onClose}
        >
          CLOSE
        </button>
      </div>
    )
  }

  return (
    <div className="nes-container is-dark" style={{ padding: '1rem' }}>
      <h3 style={{ fontSize: '0.8rem', color: '#00ffff', marginBottom: '1rem' }}>
        🚀 DEPLOY MINING SHIP
      </h3>

      <p style={{ fontSize: '0.5rem', color: '#888', marginBottom: '0.5rem' }}>
        Available: {wtonBalance ? formatWton(wtonBalance) : '0'} WTON
      </p>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
          <input
            type="number"
            className="nes-input is-dark"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={isLoading}
            step="0.0001"
            min="0"
            style={{ fontSize: '0.6rem' }}
          />
          <button
            type="button"
            className="nes-btn"
            onClick={handleMax}
            disabled={isLoading}
            style={{ fontSize: '0.5rem' }}
          >
            MAX
          </button>
        </div>

        {error && (
          <p style={{ color: '#ff0000', fontSize: '0.5rem', marginBottom: '0.5rem' }}>
            ⚠️ {error.message?.slice(0, 100)}
          </p>
        )}

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            type="submit"
            className="nes-btn is-primary"
            disabled={isLoading || !amount}
            style={{ flex: 1, fontSize: '0.5rem' }}
          >
            {isLoading ? '⏳ DEPLOYING...' : '🚀 DEPLOY'}
          </button>
          <button
            type="button"
            className="nes-btn"
            onClick={onClose}
            disabled={isLoading}
            style={{ fontSize: '0.5rem' }}
          >
            CANCEL
          </button>
        </div>
      </form>
    </div>
  )
}
