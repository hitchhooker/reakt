// Immutable type definitions with strict typing for security
export interface NetworkMetrics {
  readonly uptime: number
  readonly cpuUsage: number
  readonly memoryUsage: number
}

export interface PriceData {
  readonly current: number
  readonly change24h: number
  readonly changePercent: string
  readonly volume24h: number
  readonly marketCap: number
}

export interface StakingMetrics {
  readonly estimatedAPY: number
  readonly inflationRate: number
  readonly totalStaked: number
  readonly totalStakedPercent: number
  readonly minimumStake: number
  readonly directStakeThreshold: number // USD value threshold
}

export interface NetworkData {
  readonly id: string
  readonly name: string
  readonly description: string
  readonly nativeToken: string
  readonly isTestnet: boolean
  readonly type: string
  readonly metrics: NetworkMetrics
  readonly priceData: PriceData | null
  readonly stakingMetrics: StakingMetrics
  readonly priceHistory: ReadonlyArray<{ readonly value: number }>
  readonly features: ReadonlyArray<string>
  readonly liquidStakingAvailable?: boolean
}

export interface StakingConfig {
  readonly amount: number
  readonly amountUSD: number
  readonly stakingType: "pool" | "direct" | "liquid"
  readonly estimatedRewards: number
}
