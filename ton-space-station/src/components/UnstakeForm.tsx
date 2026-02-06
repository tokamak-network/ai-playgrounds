'use client'

import { useState } from 'react'
import { useAccount, useReadContract } from 'wagmi'
import { useUnstake } from '@/hooks/useUnstake'
import { formatWton } from '@/lib/decimals'
import { CONTRACTS } from '@/contracts/addresses'
import { seigManagerAbi } from '@/contracts/abis'

interface UnstakeFormProps {
  layer2Address: string
  onClose: () => void
}

export function UnstakeForm({ layer2Address, onClose }: UnstakeFormProps) {
  const [amount, setAmount] = useState('')
  const { address, isConnected } = useAccount()

  const { data: stakedBalance } = useReadContract({
    address: CONTRACTS.SeigManager as `0x${string}`,
    abi: seigManagerAbi,
    functionName: 'stakeOf',
    args: address ? [layer2Address as `0x${string}`, address] : undefined,
    query: { enabled: !!address },
  })

  const {
    unstake,
    withdrawalDelayTime,
    isPending,
    isConfirming,
    isRequestConfirmed,
    requestError,
  } = useUnstake()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!amount || parseFloat(amount) <= 0) return
    await unstake(layer2Address, amount)
  }

  const handleMax = () => {
    if (stakedBalance) {
      setAmount(formatWton(stakedBalance))
    }
  }

  const isLoading = isPending || isConfirming

  if (!isConnected) {
    return (
      <div className="nes-container is-dark" style={{ padding: '1rem' }}>
        <p style={{ color: '#ff0000', fontSize: '0.7rem' }}>
          Connect your wallet to unstake.
        </p>
      </div>
    )
  }

  if (isRequestConfirmed) {
    return (
      <div className="nes-container is-dark" style={{ padding: '1rem', textAlign: 'center' }}>
        <p style={{ color: '#ff00ff', fontSize: '0.8rem', marginBottom: '1rem' }}>
          🔄 SHIP RETURNING
        </p>
        <p style={{ fontSize: '0.6rem', color: '#888' }}>
          Your mining ship is returning. ETA: {withdrawalDelayTime}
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
      <h3 style={{ fontSize: '0.8rem', color: '#ff00ff', marginBottom: '1rem' }}>
        🔄 RECALL MINING SHIP
      </h3>

      <p style={{ fontSize: '0.5rem', color: '#888', marginBottom: '0.5rem' }}>
        Staked: {stakedBalance ? formatWton(stakedBalance) : '0'} WTON
      </p>

      <p style={{ fontSize: '0.5rem', color: '#ff9900', marginBottom: '1rem' }}>
        ⚠️ Return time: {withdrawalDelayTime}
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

        {requestError && (
          <p style={{ color: '#ff0000', fontSize: '0.5rem', marginBottom: '0.5rem' }}>
            ⚠️ {requestError.message?.slice(0, 100)}
          </p>
        )}

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            type="submit"
            className="nes-btn is-warning"
            disabled={isLoading || !amount}
            style={{ flex: 1, fontSize: '0.5rem' }}
          >
            {isLoading ? '⏳ RECALLING...' : '🔄 RECALL'}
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
