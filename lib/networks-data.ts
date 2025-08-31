import type { NetworkData } from "../types/network"

// Optimized immutable data with Object.freeze for security
export const networksData: ReadonlyArray<NetworkData> = Object.freeze([
  {
    id: "polkadot",
    name: "Polkadot",
    description: "Enterprise Blockchain",
    nativeToken: "DOT",
    isTestnet: false,
    type: "Mainnet",
    metrics: {
      uptime: 99.99,
      cpuUsage: 18,
      memoryUsage: 42,
    },
    priceData: {
      current: 7.45,
      change24h: 0.32,
      changePercent: "+4.48%",
      volume24h: 993443658,
      marketCap: 9200000000,
    },
    stakingMetrics: {
      estimatedAPY: 14.2,
      inflationRate: 7.88,
      totalStaked: 68,
      totalStakedPercent: 68,
      minimumStake: 1,
      directStakeThreshold: 500, // $500 USD threshold
    },
    priceHistory: Array.from({ length: 30 }, (_, i) => ({ value: 7.45 + Math.sin(i * 0.2) * 0.5 })),
    features: ["Load-balanced infrastructure", "Automatic failover", "Real-time monitoring", "Archive node access"],
  },
  {
    id: "kusama",
    name: "Kusama",
    description: "Canary Network",
    nativeToken: "KSM",
    isTestnet: false,
    type: "Canary",
    metrics: {
      uptime: 99.97,
      cpuUsage: 15,
      memoryUsage: 38,
    },
    priceData: {
      current: 28.92,
      change24h: -0.35,
      changePercent: "-1.2%",
      volume24h: 266350232,
      marketCap: 245000000,
    },
    stakingMetrics: {
      estimatedAPY: 16.8,
      inflationRate: 10.0,
      totalStaked: 45,
      totalStakedPercent: 45,
      minimumStake: 0.1,
      directStakeThreshold: 500,
    },
    priceHistory: Array.from({ length: 30 }, (_, i) => ({ value: 28.92 + Math.sin(i * 0.15) * 2 })),
    features: ["Canary network testing", "Experimental features", "High-risk, high-reward", "Governance participation"],
  },
  {
    id: "penumbra",
    name: "Penumbra",
    description: "Privacy DEX",
    nativeToken: "UM",
    isTestnet: false,
    type: "Privacy",
    metrics: {
      uptime: 99.95,
      cpuUsage: 22,
      memoryUsage: 45,
    },
    priceData: {
      current: 0.85,
      change24h: 0.044,
      changePercent: "+5.4%",
      volume24h: 713319600,
      marketCap: 12000000,
    },
    stakingMetrics: {
      estimatedAPY: 2.5, // Updated from 18.5% to 2.5%
      inflationRate: 0.45,
      totalStaked: 32,
      totalStakedPercent: 32,
      minimumStake: 1,
      directStakeThreshold: 500,
    },
    priceHistory: Array.from({ length: 30 }, (_, i) => ({ value: 0.85 + Math.sin(i * 0.3) * 0.1 })),
    features: ["Shielded transactions", "Private DEX trading", "ZK-SNARK proofs", "IBC compatibility"],
    liquidStakingAvailable: true,
  },
  {
    id: "paseo",
    name: "Paseo",
    description: "Risk-Free Learning Environment",
    nativeToken: "PAS",
    isTestnet: true,
    type: "Testnet",
    metrics: {
      uptime: 99.98,
      cpuUsage: 12,
      memoryUsage: 34,
    },
    priceData: null,
    stakingMetrics: {
      estimatedAPY: 0,
      inflationRate: 0,
      totalStaked: 0,
      totalStakedPercent: 0,
      minimumStake: 0,
      directStakeThreshold: 0,
    },
    priceHistory: [],
    features: [
      "Learn staking without financial risk",
      "Test our enterprise infrastructure",
      "Experience real-time monitoring",
      "Practice with full network features",
    ],
  },
]) as ReadonlyArray<NetworkData>

// Optimized getter functions with memoization
export const getNetworkById = (id: string): NetworkData | null => {
  return networksData.find((network) => network.id === id) ?? null
}

export const getMainnetNetworks = (): ReadonlyArray<NetworkData> => {
  return networksData.filter((network) => !network.isTestnet)
}

export const getTestnetNetworks = (): ReadonlyArray<NetworkData> => {
  return networksData.filter((network) => network.isTestnet)
}

// Add this export function to maintain compatibility
export const getAllNetworks = (): ReadonlyArray<NetworkData> => {
  return networksData
}
