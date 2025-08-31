"use client"

import { getAllNetworks } from "@/lib/networks-data"
import OptimizedNetworkCard from "./optimized-network-card"
import Navigation from "./navigation"
import Footer from "./footer"
import RotkoLogo from "./rotko-logo"

const NetworksPage = () => {
  const networks = getAllNetworks()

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
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">STAKE & EARN</h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
              Secure blockchain networks with our enterprise infrastructure and earn rewards
            </p>

            {/* Infrastructure Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 max-w-3xl mx-auto">
              <div className="border border-gray-700 rounded-lg p-4 bg-gray-900/50">
                <div className="text-2xl sm:text-3xl font-bold" style={{ color: "#09fcf5" }}>
                  12G
                </div>
                <div className="text-xs sm:text-sm text-gray-400">Network Capacity</div>
              </div>
              <div className="border border-gray-700 rounded-lg p-4 bg-gray-900/50">
                <div className="text-2xl sm:text-3xl font-bold" style={{ color: "#09fcf5" }}>
                  3TB
                </div>
                <div className="text-xs sm:text-sm text-gray-400">RAM (DDR4/DDR5)</div>
              </div>
              <div className="border border-gray-700 rounded-lg p-4 bg-gray-900/50">
                <div className="text-2xl sm:text-3xl font-bold" style={{ color: "#09fcf5" }}>
                  728
                </div>
                <div className="text-xs sm:text-sm text-gray-400">vCPU Cores</div>
              </div>
              <div className="border border-gray-700 rounded-lg p-4 bg-gray-900/50">
                <div className="text-2xl sm:text-3xl font-bold" style={{ color: "#09fcf5" }}>
                  99.84%
                </div>
                <div className="text-xs sm:text-sm text-gray-400">Uptime</div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {networks.map((network) => (
              <OptimizedNetworkCard key={network.id} network={network} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default NetworksPage
