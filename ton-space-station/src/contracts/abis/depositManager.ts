export const depositManagerAbi = [
  {
    name: 'deposit',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'layer2', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ type: 'bool' }],
  },
  {
    name: 'requestWithdrawal',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'layer2', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ type: 'bool' }],
  },
  {
    name: 'processRequest',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'layer2', type: 'address' },
      { name: 'receiveTON', type: 'bool' },
    ],
    outputs: [{ type: 'bool' }],
  },
  {
    name: 'globalWithdrawalDelay',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'uint256' }],
  },
  {
    name: 'pendingUnstaked',
    type: 'function',
    stateMutability: 'view',
    inputs: [
      { name: 'layer2', type: 'address' },
      { name: 'account', type: 'address' },
    ],
    outputs: [{ type: 'uint256' }],
  },
  {
    name: 'withdrawalRequestIndex',
    type: 'function',
    stateMutability: 'view',
    inputs: [
      { name: 'layer2', type: 'address' },
      { name: 'account', type: 'address' },
    ],
    outputs: [{ type: 'uint256' }],
  },
] as const
