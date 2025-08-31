export interface ResourceTool {
  readonly id: string
  readonly name: string
  readonly description: string
  readonly longDescription: string
  readonly url: string
  readonly category: "network" | "development" | "monitoring" | "utility"
  readonly tags: ReadonlyArray<string>
  readonly features: ReadonlyArray<string>
  readonly status: "active" | "beta" | "experimental"
  readonly lastUpdated: string
}

// Immutable resources data
export const resourcesData: ReadonlyArray<ResourceTool> = Object.freeze([
  {
    id: "chatbgp",
    name: "CHATBGP",
    description: "RFC 9003 SHUTDOWN MESSAGE ENCODER/DECODER",
    longDescription:
      "Advanced BGP shutdown message encoder and decoder implementing RFC 9003 standards. Essential tool for network operators managing BGP sessions with proper shutdown procedures.",
    url: "https://9003.rotko.net/",
    category: "network",
    tags: ["BGP", "RFC 9003", "Network", "Shutdown", "Encoder", "Decoder"],
    features: [
      "RFC 9003 compliant encoding/decoding",
      "Real-time message validation",
      "Copy-paste friendly interface",
      "Network operator focused",
      "Standards compliant implementation",
    ],
    status: "active",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "bootyspector-polkadot",
    name: "Bootyspector (Polkadot)",
    description: "Polkadot network bootnode and RPC testing utility",
    longDescription:
      "Comprehensive testing tool for Polkadot network infrastructure. Test bootnode connectivity, RPC endpoint performance, and network health with real-time diagnostics and monitoring capabilities.",
    url: "https://bootyspector.rotko.net/polkadot",
    category: "monitoring",
    tags: ["Polkadot", "Bootnode", "RPC", "Testing", "Network", "Monitoring"],
    features: [
      "Bootnode connectivity testing",
      "RPC endpoint performance analysis",
      "Real-time network diagnostics",
      "Latency measurement tools",
      "Connection health monitoring",
      "Multi-endpoint comparison",
    ],
    status: "active",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "bootyspector-kusama",
    name: "Bootyspector (Kusama)",
    description: "Kusama network bootnode and RPC testing utility",
    longDescription:
      "Specialized testing tool for Kusama canary network infrastructure. Validate bootnode connections, test RPC performance, and monitor network health with comprehensive diagnostics.",
    url: "https://bootyspector.rotko.net/kusama",
    category: "monitoring",
    tags: ["Kusama", "Bootnode", "RPC", "Testing", "Canary", "Monitoring"],
    features: [
      "Kusama-specific network testing",
      "Bootnode discovery validation",
      "RPC call performance metrics",
      "Network topology analysis",
      "Connection stability testing",
      "Real-time health checks",
    ],
    status: "active",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "rpc-latency-tester",
    name: "RPC Latency Tester",
    description: "Multi-network RPC endpoint latency measurement tool",
    longDescription:
      "Professional-grade latency testing tool for blockchain RPC endpoints. Measure response times, test throughput, and compare performance across multiple networks and providers.",
    url: "https://latency.rotko.net/",
    category: "utility",
    tags: ["RPC", "Latency", "Performance", "Testing", "Benchmarking"],
    features: [
      "Multi-network support",
      "Real-time latency measurement",
      "Throughput testing",
      "Provider comparison",
      "Historical data tracking",
      "Export performance reports",
    ],
    status: "beta",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "whodb",
    name: "WHODB.ORG",
    description: "Comprehensive domain and IP ownership database.",
    longDescription:
      "Access extensive Whois records, IP address information, and related network data through WHODB.ORG. A powerful resource for network administrators, security researchers, and domain investors.",
    url: "https://whodb.org/",
    category: "utility",
    tags: ["Whois", "Domain", "IP Address", "Network Information", "Database", "Utility"],
    features: [
      "Extensive Whois lookup",
      "IP address geolocation",
      "Reverse IP lookup",
      "Domain ownership history",
      "User-friendly interface",
    ],
    status: "active",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "substrate-api-explorer",
    name: "Substrate API Explorer",
    description: "Interactive Substrate chain API exploration tool",
    longDescription:
      "Comprehensive API explorer for Substrate-based blockchains. Browse chain metadata, test RPC calls, and explore runtime functions with an intuitive interface designed for developers.",
    url: "https://api-explorer.rotko.net/",
    category: "development",
    tags: ["Substrate", "API", "Explorer", "Development", "RPC", "Metadata"],
    features: [
      "Interactive API exploration",
      "Chain metadata browser",
      "RPC call testing interface",
      "Runtime function discovery",
      "Type definitions viewer",
      "Developer-friendly UI",
    ],
    status: "beta",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "network-topology-visualizer",
    name: "Network Topology Visualizer",
    description: "Real-time blockchain network topology visualization",
    longDescription:
      "Advanced visualization tool for blockchain network topology. Monitor peer connections, visualize network structure, and analyze connectivity patterns in real-time.",
    url: "https://topology.rotko.net/",
    category: "monitoring",
    tags: ["Network", "Topology", "Visualization", "Monitoring", "P2P"],
    features: [
      "Real-time topology mapping",
      "Peer connection visualization",
      "Network health indicators",
      "Geographic distribution view",
      "Connection quality metrics",
      "Interactive network graph",
    ],
    status: "experimental",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "chain-state-diff",
    name: "Chain State Diff Tool",
    description: "Blockchain state comparison and diff analysis tool",
    longDescription:
      "Professional tool for comparing blockchain states across different blocks or networks. Essential for debugging, auditing, and understanding state changes in blockchain applications.",
    url: "https://diff.rotko.net/",
    category: "development",
    tags: ["Blockchain", "State", "Diff", "Analysis", "Debugging"],
    features: [
      "State comparison across blocks",
      "Cross-network state analysis",
      "Visual diff representation",
      "Export diff reports",
      "Historical state tracking",
      "Developer debugging tools",
    ],
    status: "experimental",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "validator-performance-tracker",
    name: "Validator Performance Tracker",
    description: "Comprehensive validator performance monitoring and analytics",
    longDescription:
      "Advanced monitoring solution for blockchain validators. Track performance metrics, analyze rewards, monitor uptime, and get insights into validator operations across multiple networks.",
    url: "https://validators.rotko.net/",
    category: "monitoring",
    tags: ["Validator", "Performance", "Monitoring", "Analytics", "Staking"],
    features: [
      "Multi-network validator tracking",
      "Performance analytics dashboard",
      "Uptime monitoring",
      "Reward calculation tools",
      "Slash event tracking",
      "Comparative analysis",
    ],
    status: "beta",
    lastUpdated: new Date().toISOString(),
  },
]) as ReadonlyArray<ResourceTool>

// Secure getter functions
export function getAllResources(): ReadonlyArray<ResourceTool> {
  return resourcesData
}

export function getResourcesByCategory(category: ResourceTool["category"]): ReadonlyArray<ResourceTool> {
  return resourcesData.filter((resource) => resource.category === category)
}

export function getResourceById(id: string): ResourceTool | null {
  if (!id || typeof id !== "string") {
    return null
  }

  const sanitizedId = id.toLowerCase().trim()
  return resourcesData.find((resource) => resource.id === sanitizedId) || null
}

export function getActiveResources(): ReadonlyArray<ResourceTool> {
  return resourcesData.filter((resource) => resource.status === "active")
}

export function searchResources(query: string): ReadonlyArray<ResourceTool> {
  if (!query || typeof query !== "string") {
    return resourcesData
  }

  const searchTerm = query.toLowerCase().trim()
  return resourcesData.filter(
    (resource) =>
      resource.name.toLowerCase().includes(searchTerm) ||
      resource.description.toLowerCase().includes(searchTerm) ||
      resource.longDescription.toLowerCase().includes(searchTerm) ||
      resource.tags.some((tag) => tag.toLowerCase().includes(searchTerm)),
  )
}
