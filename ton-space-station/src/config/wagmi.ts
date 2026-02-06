'use client'

import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { mainnet } from 'wagmi/chains'

export const config = getDefaultConfig({
  appName: 'TON Space Station',
  projectId: 'ton-space-station',
  chains: [mainnet],
  ssr: true,
})
