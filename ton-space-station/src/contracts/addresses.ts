export const CONTRACTS = {
  TON: '0x2be5e8c109e2197D077D13A82dAead6a9b3433C5',
  WTON: '0xc4A11aaf6ea915Ed7Ac194161d2fC9384F15bff2',
  DepositManager: '0x0b58ca72b12f01fc05f8f252e226f3e2089bd00e',
  SeigManager: '0x0b55a0f463b6defb81c6063973763951712d0e5f',
  Layer2Registry: '0x7846c2248a7b4de77e9c2bae7fbb93bfc286837b',
} as const

export type ContractName = keyof typeof CONTRACTS
