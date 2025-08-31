"use client"

import { useCallback } from "react"
import type { NetworkData, StakingConfig } from "../types/network"

export function useStakingCalculator(network: NetworkData) {
  const calculateStaking = useCallback(
    (amountUSD: number): StakingConfig => {
      if (!network.priceData) {
        return {
          amount: 0,
          amountUSD,
          stakingType: "pool",
          estimatedRewards: 0,
        }
      }

      const tokenAmount = amountUSD / network.priceData.current
      const stakingType =
        amountUSD >= network.stakingMetrics.directStakeThreshold
          ? "direct"
          : network.liquidStakingAvailable
            ? "liquid"
            : "pool"

      const estimatedRewards = (tokenAmount * network.stakingMetrics.estimatedAPY) / 100

      return {
        amount: tokenAmount,
        amountUSD,
        stakingType,
        estimatedRewards,
      }
    },
    [network],
  )

  return { calculateStaking }
}
