import NetworkDetailPage from "@/components/network-detail-page"

interface PageProps {
  params: {
    network: string
  }
}

export default function NetworkPage({ params }: PageProps) {
  return <NetworkDetailPage networkSlug={params.network} />
}
