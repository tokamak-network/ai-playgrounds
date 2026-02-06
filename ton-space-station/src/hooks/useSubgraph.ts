'use client'

import { useQuery } from '@tanstack/react-query'
import { gql } from 'graphql-request'
import { graphqlClient } from '@/lib/graphql'
import type { Planet, PlanetsResponse, User, UserResponse } from '@/types'

const GET_PLANETS = gql`
  query GetPlanets {
    candidates(orderBy: stakedAmount, orderDirection: desc, first: 100) {
      id
      candidate
      stakedAmount
      commissionRate
      stakedUserList {
        id
      }
    }
  }
`

const GET_USER_STAKES = gql`
  query GetUserStakes($user: ID!) {
    user(id: $user) {
      id
      totalStaked
      pendingWithdrawalAmount
      staked {
        amount
        timestamp
        candidate {
          candidate
        }
      }
    }
  }
`

export function usePlanets() {
  return useQuery<Planet[]>({
    queryKey: ['planets'],
    queryFn: async () => {
      const data = await graphqlClient.request<PlanetsResponse>(GET_PLANETS)
      return data.candidates
    },
    staleTime: 60_000,
  })
}

export function useUserStakes(address: string | undefined) {
  return useQuery<User | null>({
    queryKey: ['userStakes', address],
    queryFn: async () => {
      if (!address) return null
      const data = await graphqlClient.request<UserResponse>(GET_USER_STAKES, {
        user: address.toLowerCase(),
      })
      return data.user
    },
    enabled: !!address,
    staleTime: 60_000,
  })
}

export function useGuildLeaderboard() {
  const { data: planets, ...rest } = usePlanets()

  const leaderboard = planets?.map((planet, index) => ({
    rank: index + 1,
    id: planet.id,
    address: planet.candidate,
    tvl: planet.stakedAmount,
    memberCount: planet.stakedUserList.length,
    commissionRate: planet.commissionRate,
  }))

  return { data: leaderboard, ...rest }
}
