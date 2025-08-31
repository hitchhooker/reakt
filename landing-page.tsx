"use client"

import type React from "react"
import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Server, Shield, MapPin, Activity, BookOpen, Users, MessageSquare, Info, ArrowRight } from "lucide-react" // Added icons
import Navigation from "./components/navigation"
import NetworkCard from "./components/network-card"
import Footer from "./components/footer"
import RotkoLogo from "./components/rotko-logo"
import Image from "next/image"
import Link from "next/link"

// Simple infrastructure stats component without dynamic imports
function InfrastructureStatsSimple() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <div className="text-3xl font-bold mb-2" style={{ color: "#09fcf5" }}>
          12Gbps
        </div>
        <div className="text-gray-400">Network Capacity</div>
        <div className="text-sm text-gray-500 mt-1">Multihomed BGP</div>
      </div>
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <div className="text-3xl font-bold mb-2" style={{ color: "#09fcf5" }}>
          3TB
        </div>
        <div className="text-gray-400">Total RAM</div>
        <div className="text-sm text-gray-500 mt-1">DDR4/DDR5</div>
      </div>
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <div className="text-3xl font-bold mb-2" style={{ color: "#09fcf5" }}>
          728
        </div>
        <div className="text-gray-400">vCPU Cores</div>
        <div className="text-sm text-gray-500 mt-1">AMD EPYC</div>
      </div>
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <div className="text-3xl font-bold mb-2" style={{ color: "#09fcf5" }}>
          99.84%
        </div>
        <div className="text-gray-400">Uptime</div>
        <div className="text-sm text-gray-500 mt-1">Last 30 days</div>
      </div>
    </div>
  )
}

// Network data - consistent with networks-data.ts
const networks = [
  {
    name: "Paseo",
    description: "Risk-Free Learning Environment",
    type: "Testnet",
    isTestnet: true,
    estimatedAPY: "0%",
    currentPrice: "$0.00",
    priceChange: "0%",
    priceData: [],
    marketCap: "N/A",
    totalStaked: "N/A",
    nodeUptime: "99.98%",
    cpuUsage: "12%",
    memoryUsage: "34%",
  },
  {
    name: "Polkadot",
    description: "Enterprise Blockchain",
    type: "Mainnet",
    isTestnet: false,
    estimatedAPY: "14.2%",
    inflationRate: "7.88%",
    currentPrice: "$7.45",
    priceChange: "+2.8%",
    priceData: [],
    marketCap: "$9.2B",
    totalStaked: "68%",
    nodeUptime: "99.99%",
    cpuUsage: "18%",
    memoryUsage: "42%",
  },
  {
    name: "Kusama",
    description: "Canary Network",
    type: "Canary",
    isTestnet: false,
    estimatedAPY: "16.8%",
    inflationRate: "10%",
    currentPrice: "$28.92",
    priceChange: "-1.2%",
    priceData: [],
    marketCap: "$245M",
    totalStaked: "45%",
    nodeUptime: "99.97%",
    cpuUsage: "15%",
    memoryUsage: "38%",
  },
  {
    name: "Penumbra",
    description: "Privacy DEX",
    type: "Privacy",
    isTestnet: false,
    estimatedAPY: "2.5%",
    inflationRate: "0.45%",
    currentPrice: "$0.85",
    priceChange: "+5.4%",
    priceData: [],
    marketCap: "$12M",
    totalStaked: "32%",
    nodeUptime: "99.95%",
    cpuUsage: "22%",
    memoryUsage: "45%",
  },
]

const ExploreLinkCard = ({
  href,
  icon: Icon,
  title,
  description,
}: {
  href: string
  icon: React.ElementType
  title: string
  description: string
}) => (
  <Link href={href} passHref legacyBehavior>
    <a className="block p-6 bg-slate-800/50 border border-slate-700 rounded-lg hover:border-[#09fcf5] transition-colors group text-left">
      <div className="flex items-center mb-3">
        <Icon className="w-7 h-7 mr-3 text-[#09fcf5]" />
        <h3 className="text-xl font-bold text-white">{title}</h3>
      </div>
      <p className="text-gray-400 text-sm mb-4">{description}</p>
      <div className="text-sm font-semibold text-[#09fcf5] group-hover:underline flex items-center">
        Learn More <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
      </div>
    </a>
  </Link>
)

export default function LandingPage() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const scrollToNetworks = useCallback(() => {
    const element = document.getElementById("networks")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }, [])

  return (
    <div className="min-h-screen text-white" style={{ backgroundColor: "#00181e" }}>
      <header className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-12 relative">
        <div className="flex items-center">
          <RotkoLogo width={140} height={42} className="sm:w-[180px] sm:h-[54px]" />
        </div>
        <Navigation />
      </header>

      <main className="min-h-screen flex items-center px-4 sm:px-6 lg:px-12 py-8 sm:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto w-full">
          <div className="space-y-6 lg:space-y-8">
            <div className="space-y-4 lg:space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-tight">
                ENTERPRISE INFRASTRUCTURE
              </h1>
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 leading-relaxed">
                High-performance hardware and real-time monitoring for professional blockchain staking
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  onClick={scrollToNetworks}
                  className="font-bold px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg border-0 h-auto"
                  style={{ backgroundColor: "#09fcf5", color: "#00181e" }}
                >
                  EXPLORE NETWORKS
                </Button>
                <Link href="/about#infrastructure" passHref legacyBehavior>
                  <Button
                    as="a"
                    variant="outline"
                    className="font-bold px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg bg-transparent text-white hover:text-[#00181e] h-auto"
                    style={{ borderColor: "#09fcf5", "--tw-ring-color": "#09fcf5" } as React.CSSProperties}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#09fcf5"
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent"
                    }}
                  >
                    VIEW INFRASTRUCTURE
                  </Button>
                </Link>
              </div>
            </div>
            <div className="space-y-6 pt-8 lg:pt-12">
              <h2 className="text-2xl sm:text-3xl font-bold">INFRASTRUCTURE FEATURES</h2>
              <div className="grid gap-4 sm:gap-6">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                    style={{ borderColor: "#09fcf5", backgroundColor: "rgba(9, 252, 245, 0.1)" }}
                  >
                    <Server className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: "#09fcf5" }} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Enterprise Hardware</h3>
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                      728 vCPU cores with 3TB RAM across AMD EPYC processors
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                    style={{ borderColor: "#09fcf5", backgroundColor: "rgba(9, 252, 245, 0.1)" }}
                  >
                    <Activity className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: "#09fcf5" }} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Real-time Monitoring</h3>
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                      Live performance metrics and 99.84% uptime
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                    style={{ borderColor: "#09fcf5", backgroundColor: "rgba(9, 252, 245, 0.1)" }}
                  >
                    <MapPin className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: "#09fcf5" }} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">SEA Region Based</h3>
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                      Tier-3 data centers in Southeast Asia
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                    style={{ borderColor: "#09fcf5", backgroundColor: "rgba(9, 252, 245, 0.1)" }}
                  >
                    <Shield className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: "#09fcf5" }} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">12Gbps Network Capacity</h3>
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                      Multihomed BGP redundancy with global connectivity
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div
                className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full border-4 flex items-center justify-center p-8 sm:p-12"
                style={{
                  borderColor: "#09fcf5",
                  backgroundColor: "rgba(9, 252, 245, 0.05)",
                  boxShadow: `0 0 40px rgba(9, 252, 245, 0.3)`,
                }}
              >
                <Image
                  src="/images/rotko-icon.png"
                  alt="Rotko Networks"
                  width={320}
                  height={320}
                  className="w-full h-full object-contain"
                  priority
                  style={{ filter: "drop-shadow(0 0 20px rgba(9, 252, 245, 0.5))" }}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <section
        id="infrastructure"
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12"
        style={{ backgroundColor: "rgba(9, 252, 245, 0.03)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">LIVE INFRASTRUCTURE METRICS</h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Real-time performance data from our complete compute infrastructure
            </p>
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
          {isClient && <InfrastructureStatsSimple />}
        </div>
      </section>

      <section
        id="networks"
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12"
        style={{ backgroundColor: "rgba(9, 252, 245, 0.05)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">SUPPORTED NETWORKS</h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Start risk-free with Paseo testnet, then move to production networks with real rewards
            </p>
          </div>
          {isClient && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {networks.map((network) => (
                <NetworkCard key={network.name} {...network} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Discover More Section */}
      <section
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 text-center"
        style={{ backgroundColor: "rgba(9, 252, 245, 0.02)" }}
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6" style={{ color: "#09fcf5" }}>
            Discover More About Rotko
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-12 sm:mb-16 leading-relaxed">
            Delve deeper into our mission, insights, and the people driving our vision forward.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <ExploreLinkCard
              href="/about"
              icon={Info}
              title="Our Mission"
              description="Learn about Rotko's vision, principles, and commitment to decentralized infrastructure."
            />
            <ExploreLinkCard
              href="/blog"
              icon={BookOpen}
              title="Latest Insights"
              description="Read our articles on technology, security, and the future of the decentralized web."
            />
            <ExploreLinkCard
              href="/team"
              icon={Users}
              title="Meet the Team"
              description="Get to know the experts building and maintaining Rotko's robust infrastructure."
            />
            <ExploreLinkCard
              href="/community"
              icon={MessageSquare}
              title="Join Community"
              description="Connect with us, ask questions, and be part of the Rotko Networks conversation."
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
