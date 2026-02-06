export const seigManagerAbi = [
  {
    name: 'stakeOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [
      { name: 'layer2', type: 'address' },
      { name: 'account', type: 'address' },
    ],
    outputs: [{ type: 'uint256' }],
  },
  {
    name: 'coinages',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'layer2', type: 'address' }],
    outputs: [{ type: 'address' }],
  },
  {
    name: 'tot',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'address' }],
  },
] as const
