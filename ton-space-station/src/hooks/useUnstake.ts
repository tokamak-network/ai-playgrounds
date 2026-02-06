'use client'

import { useWriteContract, useWaitForTransactionReceipt, useReadContract, useAccount, useBlockNumber } from 'wagmi'
import { parseUnits } from 'viem'
import { CONTRACTS } from '@/contracts/addresses'
import { depositManagerAbi } from '@/contracts/abis/depositManager'
import { WTON_DECIMALS, blocksToTime } from '@/lib/decimals'

export function useUnstake() {
  const { address } = useAccount()
  const { data: currentBlock } = useBlockNumber()

  const { data: withdrawalDelay } = useReadContract({
    address: CONTRACTS.DepositManager as `0x${string}`,
    abi: depositManagerAbi,
    functionName: 'globalWithdrawalDelay',
  })

  const { data: pendingAmount } = useReadContract({
    address: CONTRACTS.DepositManager as `0x${string}`,
    abi: depositManagerAbi,
    functionName: 'pendingUnstaked',
    args: address ? [CONTRACTS.SeigManager as `0x${string}`, address] : undefined,
    query: { enabled: !!address },
  })

  const {
    writeContract: requestWithdrawal,
    data: requestHash,
    isPending: isRequestPending,
    error: requestError,
  } = useWriteContract()

  const {
    writeContract: processRequest,
    data: processHash,
    isPending: isProcessPending,
    error: processError,
  } = useWriteContract()

  const { isLoading: isRequestConfirming, isSuccess: isRequestConfirmed } =
    useWaitForTransactionReceipt({ hash: requestHash })

  const { isLoading: isProcessConfirming, isSuccess: isProcessConfirmed } =
    useWaitForTransactionReceipt({ hash: processHash })

  const unstake = async (layer2Address: string, amount: string) => {
    const amountBigInt = parseUnits(amount, WTON_DECIMALS)
    requestWithdrawal({
      address: CONTRACTS.DepositManager as `0x${string}`,
      abi: depositManagerAbi,
      functionName: 'requestWithdrawal',
      args: [layer2Address as `0x${string}`, amountBigInt],
    })
  }

  const claimWithdrawal = async (layer2Address: string, receiveTON: boolean = false) => {
    processRequest({
      address: CONTRACTS.DepositManager as `0x${string}`,
      abi: depositManagerAbi,
      functionName: 'processRequest',
      args: [layer2Address as `0x${string}`, receiveTON],
    })
  }

  const withdrawalDelayTime = withdrawalDelay ? blocksToTime(withdrawalDelay) : '~7 days'

  return {
    unstake,
    claimWithdrawal,
    pendingAmount,
    withdrawalDelay,
    withdrawalDelayTime,
    currentBlock,
    isRequestPending,
    isRequestConfirming,
    isRequestConfirmed,
    isProcessPending,
    isProcessConfirming,
    isProcessConfirmed,
    requestError,
    processError,
    isPending: isRequestPending || isProcessPending,
    isConfirming: isRequestConfirming || isProcessConfirming,
  }
}
