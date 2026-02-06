export interface Planet {
  id: string
  candidate: string // L2 address
  stakedAmount: string // bigint as string (27 decimals)
  commissionRate: string
  stakedUserList: { id: string }[]
}

export interface UserStake {
  amount: string
  timestamp: string
  candidate: {
    candidate: string
  }
}

export interface User {
  id: string
  totalStaked: string
  pendingWithdrawalAmount: string
  staked: UserStake[]
}

export interface PlanetsResponse {
  candidates: Planet[]
}

export interface UserResponse {
  user: User | null
}
