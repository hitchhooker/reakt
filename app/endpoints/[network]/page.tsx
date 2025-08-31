import EndpointDetailPage from "../../../components/endpoint-detail-page"
import type { Metadata } from "next"

interface EndpointDetailProps {
  params: {
    network: string
  }
}

export async function generateMetadata({ params }: EndpointDetailProps): Promise<Metadata> {
  const networkName = params.network.charAt(0).toUpperCase() + params.network.slice(1)

  return {
    title: `${networkName} RPC Endpoint | Rotko Networks`,
    description: `Enterprise-grade RPC endpoints for ${networkName}. High-performance infrastructure with real-time monitoring and unlimited access.`,
  }
}

export default function EndpointDetail({ params }: EndpointDetailProps) {
  return <EndpointDetailPage networkSlug={params.network} />
}
