import EndpointsPage from "../../components/endpoints-page"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "RPC Endpoints | Rotko Networks - High-Performance Infrastructure",
  description:
    "Enterprise-grade RPC endpoints for Polkadot, Kusama, Paseo and other blockchain networks. High-performance infrastructure with 99.9% uptime and unlimited access.",
  keywords: "RPC endpoints, blockchain infrastructure, Polkadot, Kusama, Paseo, API endpoints",
}

export default function Endpoints() {
  return <EndpointsPage />
}
