import ResourcesPage from "../../components/resources-page"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Developer Resources & Tools | Rotko Networks",
  description:
    "Comprehensive collection of blockchain development tools, network monitoring utilities, and infrastructure resources built by Rotko Networks.",
}

export default function Resources() {
  return <ResourcesPage />
}
