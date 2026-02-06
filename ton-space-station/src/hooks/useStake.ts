'use client'

import { useWriteContract, useWaitForTransactionReceipt, useReadContract, useAccount } from 'wagmi'
import { parseUnits } from 'viem'
import { CONTRACTS } from '@/contracts/addresses'
import { depositManagerAbi } from '@/contracts/abis/depositManager'
import { erc20Abi } from '@/contracts/abis/erc20'
import { WTON_DECIMALS } from '@/lib/decimals'

export function useStake() {
  const { address } = useAccount()

  const { data: allowance } = useReadContract({
    address: CONTRACTS.WTON as `0x${string}`,
    abi: erc20Abi,
    functionName: 'allowance',
    args: address ? [address, CONTRACTS.DepositManager as `0x${string}`] : undefined,
    query: { enabled: !!address },
  })

  const { data: wtonBalance } = useReadContract({
    address: CONTRACTS.WTON as `0x${string}`,
    abi: erc20Abi,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  })

  const {
    writeContract: approve,
    data: approveHash,
    isPending: isApprovePending,
    error: approveError,
  } = useWriteContract()

  const {
    writeContract: deposit,
    data: depositHash,
    isPending: isDepositPending,
    error: depositError,
  } = useWriteContract()

  const { isLoading: isApproveConfirming, isSuccess: isApproveConfirmed } =
    useWaitForTransactionReceipt({ hash: approveHash })

  const { isLoading: isDepositConfirming, isSuccess: isDepositConfirmed } =
    useWaitForTransactionReceipt({ hash: depositHash })

  const stake = async (layer2Address: string, amount: string) => {
    const amountBigInt = parseUnits(amount, WTON_DECIMALS)

    if (!allowance || allowance < amountBigInt) {
      approve({
        address: CONTRACTS.WTON as `0x${string}`,
        abi: erc20Abi,
        functionName: 'approve',
        args: [CONTRACTS.DepositManager as `0x${string}`, amountBigInt],
      })
      return { needsApproval: true }
    }

    deposit({
      address: CONTRACTS.DepositManager as `0x${string}`,
      abi: depositManagerAbi,
      functionName: 'deposit',
      args: [layer2Address as `0x${string}`, amountBigInt],
    })
    return { needsApproval: false }
  }

  return {
    stake,
    wtonBalance,
    allowance,
    isApprovePending,
    isApproveConfirming,
    isApproveConfirmed,
    isDepositPending,
    isDepositConfirming,
    isDepositConfirmed,
    approveError,
    depositError,
    isPending: isApprovePending || isDepositPending,
    isConfirming: isApproveConfirming || isDepositConfirming,
  }
}
