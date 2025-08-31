// Centralized, categorized endpoint health data and helpers

export type HealthRecord = {
  readonly id: string
  readonly host: string
  // Time since last incident and last heartbeat/check in seconds
  readonly lastIncidentAgoS: number
  readonly lastCheckAgoS: number
}

export type HealthGroup = {
  readonly category: string
  readonly items: ReadonlyArray<HealthRecord>
}

// Helper to format "ago" durations into compact labels
export function formatAgo(seconds: number): string {
  if (seconds <= 0) return "now"
  if (seconds < 60) return `${seconds}s`
  const m = Math.floor(seconds / 60)
  if (m < 60) return `${m}m`
  const h = Math.floor(m / 60)
  return `${h}h`
}

// The status is derived from the freshness threshold and last check time.
// - healthy: lastCheck <= threshold
// - stale: lastCheck > threshold but < 15m
// - unknown: >= 15m (considered outdated)
export type DerivedStatus = "healthy" | "stale" | "unknown"

export function deriveStatus(lastCheckAgoS: number, thresholdS: number): DerivedStatus {
  if (lastCheckAgoS <= thresholdS) return "healthy"
  if (lastCheckAgoS < 15 * 60) return "stale"
  return "unknown"
}

// Data derived from the user-provided list.
// Note: Values are encoded as seconds to avoid relying on runtime clocks.
export const healthGroups: ReadonlyArray<HealthGroup> = [
  {
    category: "Kusama",
    items: [
      {
        id: "asset-hub-kusama-websocket-health",
        host: "asset-hub-kusama.rotko.net",
        lastIncidentAgoS: 3 * 3600,
        lastCheckAgoS: 10 * 60,
      },
      {
        id: "bridge-hub-kusama-websocket-health",
        host: "bridge-hub-kusama.rotko.net",
        lastIncidentAgoS: 3 * 3600,
        lastCheckAgoS: 10 * 60,
      },
      {
        id: "coretime-kusama-websocket-health",
        host: "coretime-kusama.rotko.net",
        lastIncidentAgoS: 3 * 3600,
        lastCheckAgoS: 9 * 60,
      },
      {
        id: "encointer-kusama-websocket-health",
        host: "encointer-kusama.rotko.net",
        lastIncidentAgoS: 3 * 3600,
        lastCheckAgoS: 10 * 60,
      },
      { id: "kusama-websocket-health", host: "kusama.rotko.net", lastIncidentAgoS: 3 * 3600, lastCheckAgoS: 10 * 60 },
      {
        id: "people-kusama-websocket-health",
        host: "people-kusama.rotko.net",
        lastIncidentAgoS: 3 * 3600,
        lastCheckAgoS: 10 * 60,
      },
    ],
  },
  {
    category: "Paseo",
    items: [
      {
        id: "asset-hub-paseo-websocket-health",
        host: "asset-hub-paseo.rotko.net",
        lastIncidentAgoS: 20 * 60,
        lastCheckAgoS: 20,
      },
      {
        id: "bridge-hub-paseo-websocket-health",
        host: "bridge-hub-paseo.rotko.net",
        lastIncidentAgoS: 20 * 60,
        lastCheckAgoS: 22,
      },
      {
        id: "coretime-paseo-websocket-health",
        host: "coretime-paseo.rotko.net",
        lastIncidentAgoS: 20 * 60,
        lastCheckAgoS: 20,
      },
      { id: "paseo-websocket-health", host: "paseo.rotko.net", lastIncidentAgoS: 3 * 3600, lastCheckAgoS: 55 },
      // The original list seems to contain a "passet-hub-paseo" typo; normalize to asset-hub-paseo.
      {
        id: "asset-hub-paseo-websocket-health-secondary",
        host: "asset-hub-paseo.rotko.net",
        lastIncidentAgoS: 20 * 60,
        lastCheckAgoS: 19,
      },
      {
        id: "people-paseo-websocket-health",
        host: "people-paseo.rotko.net",
        lastIncidentAgoS: 20 * 60,
        lastCheckAgoS: 21,
      },
    ],
  },
  {
    category: "Polkadot",
    items: [
      {
        id: "bridge-hub-polkadot-websocket-health",
        host: "bridge-hub-polkadot.rotko.net",
        lastIncidentAgoS: 3 * 3600,
        lastCheckAgoS: 8,
      },
      {
        id: "collectives-polkadot-websocket-health",
        host: "collectives-polkadot.rotko.net",
        lastIncidentAgoS: 3 * 3600,
        lastCheckAgoS: 1,
      },
      {
        id: "coretime-polkadot-websocket-health",
        host: "coretime-polkadot.rotko.net",
        lastIncidentAgoS: 3 * 3600,
        lastCheckAgoS: 10 * 60,
      },
      {
        id: "people-polkadot-websocket-health",
        host: "people-polkadot.rotko.net",
        lastIncidentAgoS: 3 * 3600,
        lastCheckAgoS: 10 * 60,
      },
      { id: "polkadot-websocket-health", host: "polkadot.rotko.net", lastIncidentAgoS: 3 * 3600, lastCheckAgoS: 3 },
      {
        id: "statemint-websocket-health",
        host: "asset-hub-polkadot.rotko.net",
        lastIncidentAgoS: 3 * 3600,
        lastCheckAgoS: 0,
      },
      {
        id: "bifrost-polkadot-websocket-health",
        host: "bifrost-polkadot.rotko.net",
        lastIncidentAgoS: 3 * 3600,
        lastCheckAgoS: 53,
      },
    ],
  },
  {
    category: "Parachains & Ecosystem",
    items: [
      { id: "acala-websocket-health", host: "acala.rotko.net", lastIncidentAgoS: 3 * 3600, lastCheckAgoS: 54 },
      { id: "ajuna-websocket-health", host: "ajuna.rotko.net", lastIncidentAgoS: 3 * 3600, lastCheckAgoS: 42 },
      { id: "hydration-websocket-health", host: "hydration.rotko.net", lastIncidentAgoS: 3 * 3600, lastCheckAgoS: 55 },
      { id: "kilt-websocket-health", host: "kilt.rotko.net", lastIncidentAgoS: 3 * 3600, lastCheckAgoS: 40 },
      { id: "moonbeam-websocket-health", host: "moonbeam.rotko.net", lastIncidentAgoS: 3 * 3600, lastCheckAgoS: 39 },
      { id: "mythos-websocket-health", host: "mythos.rotko.net", lastIncidentAgoS: 3 * 3600, lastCheckAgoS: 38 },
      { id: "nexus-websocket-health", host: "nexus.rotko.net", lastIncidentAgoS: 3 * 3600, lastCheckAgoS: 9 * 60 },
      { id: "polimec-websocket-health", host: "polimec.rotko.net", lastIncidentAgoS: 3 * 3600, lastCheckAgoS: 9 },
      { id: "unique-websocket-health", host: "unique.rotko.net", lastIncidentAgoS: 3 * 3600, lastCheckAgoS: 37 },
      { id: "xcavate-websocket-health", host: "xcavate.rotko.net", lastIncidentAgoS: 3 * 3600, lastCheckAgoS: 9 },
    ],
  },
  {
    category: "Services",
    items: [
      { id: "rotko-homepage", host: "rotko.net", lastIncidentAgoS: 2 * 3600, lastCheckAgoS: 5 * 60 },
      { id: "rotko-metrics", host: "ibp-metrics.rotko.net", lastIncidentAgoS: 2 * 3600, lastCheckAgoS: 5 * 60 },
    ],
  },
] as const
