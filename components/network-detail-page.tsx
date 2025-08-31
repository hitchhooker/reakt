"use client"

import { getNetworkById } from "@/lib/networks-data"
import Navigation from "./navigation"
import Footer from "./footer"
import RotkoLogo from "./rotko-logo"
import OptimizedNetworkCard from "./optimized-network-card"

interface NetworkDetailPageProps {
  networkSlug: string
}

const NetworkDetailPage = ({ networkSlug }: NetworkDetailPageProps) => {
  const network = getNetworkById(networkSlug)

  if (!network) {
    return (
      <div className="min-h-screen bg-[#00181e] text-white">
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-12 relative">
          <div className="flex items-center">
            <a href="/">
              <RotkoLogo width={140} height={42} className="sm:w-[180px] sm:h-[54px]" />
            </a>
          </div>
          <Navigation />
        </header>

        <main className="px-4 sm:px-6 lg:px-12 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">Network Not Found</h1>
            <p className="text-xl text-gray-300 mb-8">
              The network you're looking for doesn't exist or has been moved.
            </p>
            <a
              href="/networks"
              className="inline-block px-8 py-4 bg-[#09fcf5] text-black font-bold rounded-lg hover:bg-[#08e6d9] transition-colors"
            >
              View All Networks
            </a>
          </div>
        </main>

        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#00181e] text-white">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-12 relative">
        <div className="flex items-center">
          <a href="/">
            <RotkoLogo width={140} height={42} className="sm:w-[180px] sm:h-[54px]" />
          </a>
        </div>
        <Navigation />
      </header>

      <main className="px-4 sm:px-6 lg:px-12 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center space-x-2 text-sm text-gray-400">
              <li>
                <a href="/" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>/</li>
              <li>
                <a href="/networks" className="hover:text-white">
                  Networks
                </a>
              </li>
              <li>/</li>
              <li className="text-white">{network.name}</li>
            </ol>
          </nav>

          {/* Network Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">{network.name}</h1>
            <p className="text-xl text-gray-300 mb-8">{network.description}</p>
          </div>

          {/* Network Card */}
          <div className="flex justify-center mb-12">
            <div className="w-full max-w-sm">
              <OptimizedNetworkCard network={network} />
            </div>
          </div>

          {/* Network Details */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-4" style={{ color: "#09fcf5" }}>
                Network Information
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Network ID:</span>
                  <span className="text-white">{network.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Chain ID:</span>
                  <span className="text-white">{network.chainId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Currency:</span>
                  <span className="text-white">{network.currency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Type:</span>
                  <span className="text-white">{network.isTestnet ? "Testnet" : "Mainnet"}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-4" style={{ color: "#09fcf5" }}>
                Infrastructure Stats
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold" style={{ color: "#09fcf5" }}>
                    12G
                  </div>
                  <div className="text-sm text-gray-400">Network Capacity</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold" style={{ color: "#09fcf5" }}>
                    3TB
                  </div>
                  <div className="text-sm text-gray-400">RAM</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold" style={{ color: "#09fcf5" }}>
                    728
                  </div>
                  <div className="text-sm text-gray-400">vCPU Cores</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold" style={{ color: "#09fcf5" }}>
                    99.84%
                  </div>
                  <div className="text-sm text-gray-400">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default NetworkDetailPage
