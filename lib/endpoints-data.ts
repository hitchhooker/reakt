// API-ready data structures with strict typing for security
export interface RPCEndpoint {
  readonly type: "http" | "ws"
  readonly url: string
  readonly description: string
  readonly rateLimit?: number | "unlimited"
  readonly maxConnections?: number
  readonly featured?: boolean
}

export interface Provider {
  readonly name: string
  readonly rpcUrls: ReadonlyArray<string>
}

export interface NetworkConfiguration {
  readonly name: string
  readonly serviceType: string
  readonly active: number
  readonly levelRequired: number
  readonly networkName: string
  readonly stateRootHash?: string
}

export interface NetworkResources {
  readonly nodes: number
  readonly cores: number
  readonly memory: number // GB
  readonly disk: number // GB
  readonly bandwidth: number // Mbps
}

export interface EndpointMetrics {
  readonly totalRequests24h: number
  readonly cachedRequests24h: number
  readonly avgRequestsPerSecond24h: number
  readonly currentRequestsPerSecond: number
  readonly avgBlockTime: number // milliseconds
  readonly uptime: number // percentage
}

export interface EndpointStats {
  readonly period: "24h" | "7d" | "28d"
  readonly totalRequests: number
  readonly cachedRequests: number
  readonly avgRequestsPerSecond: number
  readonly cacheHitRate: number // percentage
  readonly avgResponseTime: number // milliseconds
  readonly p99ResponseTime: number // milliseconds
}

export interface GeographicDistribution {
  readonly region: string
  readonly percentage: number
  readonly requestCount: number
}

export interface EndpointNetwork {
  readonly id: string
  readonly configuration: NetworkConfiguration
  readonly resources: NetworkResources
  readonly providers: ReadonlyArray<Provider>
  readonly primaryEndpoints: {
    readonly rpcHttp: RPCEndpoint
    readonly rpcWebSocket: RPCEndpoint
  }
  readonly metrics: EndpointMetrics
  readonly stats: ReadonlyArray<EndpointStats>
  readonly geographicDistribution: ReadonlyArray<GeographicDistribution>
  readonly features: ReadonlyArray<string>
  readonly status: "operational" | "degraded" | "maintenance"
  readonly lastUpdated: string // ISO 8601
}

// Updated data based on the provided JSON structure
export const endpointsData: ReadonlyArray<EndpointNetwork> = Object.freeze([
  {
    id: "paseo",
    configuration: {
      name: "Paseo",
      serviceType: "RPC",
      active: 1,
      levelRequired: 3,
      networkName: "Paseo Testnet",
      stateRootHash: "0x2b2a8395a8ec27c54d322d3a6602152da0e3bd0c8f4c01f17a572a44a8e36ab6",
    },
    resources: {
      nodes: 2,
      cores: 4,
      memory: 16,
      disk: 832,
      bandwidth: 1400,
    },
    providers: [
      {
        name: "Dotters",
        rpcUrls: ["wss://paseo.dotters.network", "wss://rpc.dotters.network/paseo"],
      },
      {
        name: "IBP",
        rpcUrls: ["wss://paseo.ibp.network", "wss://rpc.ibp.network/paseo"],
      },
      {
        name: "Rotko",
        rpcUrls: ["wss://paseo.rotko.net", "https://paseo.rotko.net"],
      },
    ],
    primaryEndpoints: {
      rpcHttp: {
        type: "http",
        url: "https://paseo.rotko.net",
        description: "Load-balanced testnet RPC gateway",
        rateLimit: 50,
      },
      rpcWebSocket: {
        type: "ws",
        url: "wss://paseo.rotko.net",
        description: "High-performance WebSocket endpoint - Rate unlimited for development",
        rateLimit: "unlimited",
        maxConnections: 5000,
        featured: true,
      },
    },
    metrics: {
      totalRequests24h: 284729,
      cachedRequests24h: 170837,
      avgRequestsPerSecond24h: 3.29,
      currentRequestsPerSecond: 4.1,
      avgBlockTime: 6015,
      uptime: 99.95,
    },
    stats: [
      {
        period: "24h",
        totalRequests: 284729,
        cachedRequests: 170837,
        avgRequestsPerSecond: 3.29,
        cacheHitRate: 60.0,
        avgResponseTime: 52,
        p99ResponseTime: 140,
      },
      {
        period: "7d",
        totalRequests: 1993103,
        cachedRequests: 1195862,
        avgRequestsPerSecond: 3.29,
        cacheHitRate: 60.0,
        avgResponseTime: 51,
        p99ResponseTime: 138,
      },
      {
        period: "28d",
        totalRequests: 7972412,
        cachedRequests: 4783447,
        avgRequestsPerSecond: 3.29,
        cacheHitRate: 60.0,
        avgResponseTime: 53,
        p99ResponseTime: 145,
      },
    ],
    geographicDistribution: [
      { region: "Southeast Asia", percentage: 35, requestCount: 99655 },
      { region: "East Asia", percentage: 30, requestCount: 85419 },
      { region: "Europe", percentage: 25, requestCount: 71182 },
      { region: "North America", percentage: 8, requestCount: 22778 },
      { region: "Other", percentage: 2, requestCount: 5695 },
    ],
    features: [
      "Free testnet tokens available",
      "Regular network resets",
      "Full archive node access",
      "WebSocket support",
      "No rate limiting for development",
      "Identical API to mainnet",
    ],
    status: "operational",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "asset-hub-paseo",
    configuration: {
      name: "Asset-Hub-Paseo",
      serviceType: "RPC",
      active: 1,
      levelRequired: 5,
      networkName: "Paseo Asset Hub",
      stateRootHash: "0xe24abb446f9aa757610fedc53cc631536f3b456a927a1ab1b9018ea2df3c925d",
    },
    resources: {
      nodes: 2,
      cores: 4,
      memory: 16,
      disk: 320,
      bandwidth: 300,
    },
    providers: [
      {
        name: "Dotters",
        rpcUrls: ["wss://asset-hub-paseo.dotters.network", "wss://sys.dotters.network/asset-hub-paseo"],
      },
      {
        name: "IBP",
        rpcUrls: ["wss://asset-hub-paseo.ibp.network", "wss://sys.ibp.network/asset-hub-paseo"],
      },
      {
        name: "Rotko",
        rpcUrls: ["wss://asset-hub-paseo.rotko.net", "https://asset-hub-paseo.rotko.net"],
      },
    ],
    primaryEndpoints: {
      rpcHttp: {
        type: "http",
        url: "https://asset-hub-paseo.rotko.net",
        description: "Asset Hub testnet RPC endpoint",
        rateLimit: 50,
      },
      rpcWebSocket: {
        type: "ws",
        url: "wss://asset-hub-paseo.rotko.net",
        description: "Asset Hub WebSocket endpoint for real-time data",
        rateLimit: "unlimited",
        maxConnections: 2000,
        featured: true,
      },
    },
    metrics: {
      totalRequests24h: 125000,
      cachedRequests24h: 75000,
      avgRequestsPerSecond24h: 1.45,
      currentRequestsPerSecond: 1.8,
      avgBlockTime: 6000,
      uptime: 99.92,
    },
    stats: [
      {
        period: "24h",
        totalRequests: 125000,
        cachedRequests: 75000,
        avgRequestsPerSecond: 1.45,
        cacheHitRate: 60.0,
        avgResponseTime: 48,
        p99ResponseTime: 130,
      },
    ],
    geographicDistribution: [
      { region: "Southeast Asia", percentage: 40, requestCount: 50000 },
      { region: "Europe", percentage: 35, requestCount: 43750 },
      { region: "North America", percentage: 15, requestCount: 18750 },
      { region: "Other", percentage: 10, requestCount: 12500 },
    ],
    features: [
      "Asset management operations",
      "Cross-chain asset transfers",
      "NFT support",
      "Multi-asset transactions",
      "Testnet environment",
    ],
    status: "operational",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "bridge-hub-paseo",
    configuration: {
      name: "Bridge-Hub-Paseo",
      serviceType: "RPC",
      active: 1,
      levelRequired: 5,
      networkName: "Paseo Bridge Hub",
      stateRootHash: "0x779cb1a37592231ecbce66fc97136f6d5894fb3debb73975a0c6a74eec4758b4",
    },
    resources: {
      nodes: 2,
      cores: 4,
      memory: 16,
      disk: 320,
      bandwidth: 300,
    },
    providers: [
      {
        name: "Dotters",
        rpcUrls: ["wss://bridge-hub-paseo.dotters.network", "wss://sys.dotters.network/bridgehub-paseo"],
      },
      {
        name: "IBP",
        rpcUrls: ["wss://bridge-hub-paseo.ibp.network", "wss://sys.ibp.network/bridgehub-paseo"],
      },
      {
        name: "Rotko",
        rpcUrls: ["wss://bridge-hub-paseo.rotko.net", "https://bridge-hub-paseo.rotko.net"],
      },
    ],
    primaryEndpoints: {
      rpcHttp: {
        type: "http",
        url: "https://bridge-hub-paseo.rotko.net",
        description: "Bridge Hub testnet RPC endpoint",
        rateLimit: 50,
      },
      rpcWebSocket: {
        type: "ws",
        url: "wss://bridge-hub-paseo.rotko.net",
        description: "Bridge Hub WebSocket endpoint for cross-chain operations",
        rateLimit: "unlimited",
        maxConnections: 2000,
        featured: true,
      },
    },
    metrics: {
      totalRequests24h: 95000,
      cachedRequests24h: 57000,
      avgRequestsPerSecond24h: 1.1,
      currentRequestsPerSecond: 1.3,
      avgBlockTime: 6000,
      uptime: 99.89,
    },
    stats: [
      {
        period: "24h",
        totalRequests: 95000,
        cachedRequests: 57000,
        avgRequestsPerSecond: 1.1,
        cacheHitRate: 60.0,
        avgResponseTime: 52,
        p99ResponseTime: 145,
      },
    ],
    geographicDistribution: [
      { region: "Southeast Asia", percentage: 35, requestCount: 33250 },
      { region: "Europe", percentage: 30, requestCount: 28500 },
      { region: "North America", percentage: 20, requestCount: 19000 },
      { region: "Other", percentage: 15, requestCount: 14250 },
    ],
    features: [
      "Cross-chain bridge operations",
      "Multi-chain asset transfers",
      "Bridge state monitoring",
      "Cross-consensus messaging",
      "Testnet environment",
    ],
    status: "operational",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "polkadot",
    configuration: {
      name: "Polkadot",
      serviceType: "RPC",
      active: 1,
      levelRequired: 3,
      networkName: "Polkadot Relay Chain",
      stateRootHash: "0x91b171bb158e2d3848fa23a9f1c25182fb8e20313b2c1eb49219da7a70ce90c3",
    },
    resources: {
      nodes: 4,
      cores: 16,
      memory: 64,
      disk: 2048,
      bandwidth: 10000,
    },
    providers: [
      {
        name: "Rotko",
        rpcUrls: ["wss://polkadot.rotko.net", "https://polkadot.rotko.net"],
      },
      {
        name: "Dotters",
        rpcUrls: ["wss://polkadot.dotters.network"],
      },
    ],
    primaryEndpoints: {
      rpcHttp: {
        type: "http",
        url: "https://polkadot.rotko.net",
        description: "Load-balanced RPC gateway with automatic failover and intelligent caching",
        rateLimit: 100,
      },
      rpcWebSocket: {
        type: "ws",
        url: "wss://polkadot.rotko.net",
        description: "High-performance WebSocket endpoint - Rate unlimited for development",
        rateLimit: "unlimited",
        maxConnections: 10000,
        featured: true,
      },
    },
    metrics: {
      totalRequests24h: 2847293,
      cachedRequests24h: 1708376,
      avgRequestsPerSecond24h: 32.95,
      currentRequestsPerSecond: 41.2,
      avgBlockTime: 6012,
      uptime: 99.98,
    },
    stats: [
      {
        period: "24h",
        totalRequests: 2847293,
        cachedRequests: 1708376,
        avgRequestsPerSecond: 32.95,
        cacheHitRate: 60.0,
        avgResponseTime: 45,
        p99ResponseTime: 120,
      },
      {
        period: "7d",
        totalRequests: 19931051,
        cachedRequests: 11958630,
        avgRequestsPerSecond: 32.96,
        cacheHitRate: 60.0,
        avgResponseTime: 44,
        p99ResponseTime: 118,
      },
      {
        period: "28d",
        totalRequests: 79724204,
        cachedRequests: 47834522,
        avgRequestsPerSecond: 32.91,
        cacheHitRate: 60.0,
        avgResponseTime: 46,
        p99ResponseTime: 125,
      },
    ],
    geographicDistribution: [
      { region: "Southeast Asia", percentage: 45, requestCount: 1281282 },
      { region: "East Asia", percentage: 25, requestCount: 711823 },
      { region: "Europe", percentage: 20, requestCount: 569459 },
      { region: "North America", percentage: 8, requestCount: 227783 },
      { region: "Other", percentage: 2, requestCount: 56946 },
    ],
    features: [
      "Load-balanced across multiple nodes",
      "Automatic failover and retry logic",
      "Response caching for common queries",
      "WebSocket support for subscriptions",
      "Archive node with full history",
      "Rate limiting with burst allowance",
    ],
    status: "operational",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "kusama",
    configuration: {
      name: "Kusama",
      serviceType: "RPC",
      active: 1,
      levelRequired: 3,
      networkName: "Kusama",
      stateRootHash: "0xb0a8d493285c2df73290dfb7e61f870f17b41801197a149ca93654499ea3dafe",
    },
    resources: {
      nodes: 3,
      cores: 12,
      memory: 48,
      disk: 1536,
      bandwidth: 7500,
    },
    providers: [
      {
        name: "Rotko",
        rpcUrls: ["wss://kusama.rotko.net", "https://kusama.rotko.net"],
      },
      {
        name: "Dotters",
        rpcUrls: ["wss://kusama.dotters.network"],
      },
    ],
    primaryEndpoints: {
      rpcHttp: {
        type: "http",
        url: "https://kusama.rotko.net",
        description: "Load-balanced RPC gateway with automatic failover and intelligent caching",
        rateLimit: 100,
      },
      rpcWebSocket: {
        type: "ws",
        url: "wss://kusama.rotko.net",
        description: "High-performance WebSocket endpoint - Rate unlimited for development",
        rateLimit: "unlimited",
        maxConnections: 10000,
        featured: true,
      },
    },
    metrics: {
      totalRequests24h: 1523847,
      cachedRequests24h: 914308,
      avgRequestsPerSecond24h: 17.64,
      currentRequestsPerSecond: 22.8,
      avgBlockTime: 6008,
      uptime: 99.97,
    },
    stats: [
      {
        period: "24h",
        totalRequests: 1523847,
        cachedRequests: 914308,
        avgRequestsPerSecond: 17.64,
        cacheHitRate: 60.0,
        avgResponseTime: 48,
        p99ResponseTime: 130,
      },
      {
        period: "7d",
        totalRequests: 10666929,
        cachedRequests: 6400157,
        avgRequestsPerSecond: 17.63,
        cacheHitRate: 60.0,
        avgResponseTime: 47,
        p99ResponseTime: 128,
      },
      {
        period: "28d",
        totalRequests: 42667716,
        cachedRequests: 25600630,
        avgRequestsPerSecond: 17.62,
        cacheHitRate: 60.0,
        avgResponseTime: 49,
        p99ResponseTime: 135,
      },
    ],
    geographicDistribution: [
      { region: "Southeast Asia", percentage: 40, requestCount: 609539 },
      { region: "East Asia", percentage: 28, requestCount: 426677 },
      { region: "Europe", percentage: 22, requestCount: 335246 },
      { region: "North America", percentage: 7, requestCount: 106669 },
      { region: "Other", percentage: 3, requestCount: 45715 },
    ],
    features: [
      "Load-balanced across multiple nodes",
      "Automatic failover and retry logic",
      "Response caching for common queries",
      "WebSocket support for subscriptions",
      "Archive node with full history",
      "Rate limiting with burst allowance",
    ],
    status: "operational",
    lastUpdated: new Date().toISOString(),
  },
]) as ReadonlyArray<EndpointNetwork>

// Secure getter functions with validation
export function getAllEndpoints(): ReadonlyArray<EndpointNetwork> {
  return endpointsData
}

export function getEndpointBySlug(slug: string): EndpointNetwork | null {
  if (!slug || typeof slug !== "string") {
    return null
  }

  const sanitizedSlug = slug.toLowerCase().trim()
  return endpointsData.find((endpoint) => endpoint.id === sanitizedSlug) || null
}

export function getOperationalEndpoints(): ReadonlyArray<EndpointNetwork> {
  return endpointsData.filter((endpoint) => endpoint.status === "operational")
}

// API simulation functions for future integration
export async function fetchEndpointMetrics(networkId: string): Promise<EndpointMetrics | null> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  const endpoint = getEndpointBySlug(networkId)
  return endpoint ? endpoint.metrics : null
}

export async function fetchEndpointStats(
  networkId: string,
  period: "24h" | "7d" | "28d",
): Promise<EndpointStats | null> {
  await new Promise((resolve) => setTimeout(resolve, 150))
  const endpoint = getEndpointBySlug(networkId)
  if (!endpoint) return null
  return endpoint.stats.find((stat) => stat.period === period) || null
}
