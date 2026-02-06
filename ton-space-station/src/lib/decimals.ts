import { formatUnits, parseUnits } from 'viem'

// WTON has 27 decimals (RAY format)
// TON has 18 decimals
// Conversion: WTON = TON × 10^9

export const WTON_DECIMALS = 27
export const TON_DECIMALS = 18
export const RAY_FACTOR = 10n ** 9n

/**
 * Convert WTON (27 decimals) to display string
 */
export function wtonToDisplay(wtonAmount: bigint): string {
  return formatUnits(wtonAmount, WTON_DECIMALS)
}

/**
 * Convert display amount to WTON (27 decimals)
 */
export function displayToWton(displayAmount: string): bigint {
  return parseUnits(displayAmount, WTON_DECIMALS)
}

/**
 * Convert WTON to TON
 */
export function wtonToTon(wtonAmount: bigint): bigint {
  return wtonAmount / RAY_FACTOR
}

/**
 * Convert TON to WTON
 */
export function tonToWton(tonAmount: bigint): bigint {
  return tonAmount * RAY_FACTOR
}

/**
 * Format balance for display with specified decimals
 */
export function formatBalance(
  amount: bigint,
  decimals: number = WTON_DECIMALS
): string {
  const formatted = formatUnits(amount, decimals)
  const num = parseFloat(formatted)
  return num.toLocaleString('en-US', {
    maximumFractionDigits: 4,
    minimumFractionDigits: 0,
  })
}

/**
 * Format WTON amount for display (27 decimals -> human readable)
 */
export function formatWton(amount: string | bigint): string {
  const bigAmount = typeof amount === 'string' ? BigInt(amount) : amount
  return formatBalance(bigAmount, WTON_DECIMALS)
}

/**
 * Convert blocks to approximate time string
 * Ethereum block time ~12 seconds
 */
export function blocksToTime(blocks: bigint): string {
  const seconds = Number(blocks) * 12
  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)

  if (days > 0) {
    return `${days}d ${hours}h`
  } else if (hours > 0) {
    return `${hours}h ${minutes}m`
  } else {
    return `${minutes}m`
  }
}
