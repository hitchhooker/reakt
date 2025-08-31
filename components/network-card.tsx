"use client"

import { useState } from "react"
import Link from "next/link"

interface NetworkCardProps {
  name: string
  description: string
  type: string
  isTestnet: boolean
  estimatedAPY: string
  inflationRate?: string
  currentPrice: string
  priceChange: string
  priceData: any[]
  marketCap: string
  totalStaked: string
  nodeUptime: string
  cpuUsage: string
  memoryUsage: string
}

export default function NetworkCard({
  name,
  description,
  type,
  isTestnet,
  estimatedAPY,
  currentPrice,
  priceChange,
  marketCap,
  totalStaked,
  nodeUptime,
}: NetworkCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "testnet":
        return "#10B981" // green
      case "mainnet":
        return "#09fcf5" // cyan
      case "canary":
        return "#F59E0B" // amber
      case "privacy":
        return "#8B5CF6" // purple
      default:
        return "#6B7280" // gray
    }
  }

  const typeColor = getTypeColor(type)

  return (
    <Link href={`/networks/${name.toLowerCase()}`}>
      <div
        className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 transition-all duration-300 cursor-pointer h-full"
        style={{
          borderColor: isHovered ? typeColor : "#374151",
          boxShadow: isHovered ? `0 0 20px ${typeColor}20` : "none",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-white">{name}</h3>
            <p className="text-sm text-gray-400">{description}</p>
          </div>
          <div
            className="px-3 py-1 rounded-full text-xs font-medium"
            style={{
              backgroundColor: `${typeColor}20`,
              color: typeColor,
              border: `1px solid ${typeColor}40`,
            }}
          >
            {type}
          </div>
        </div>

        {/* Price Info */}
        {!isTestnet && (
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-bold text-white">{currentPrice}</span>
              <span
                className={`text-sm font-medium ${priceChange.startsWith("+") ? "text-green-400" : "text-red-400"}`}
              >
                {priceChange}
              </span>
            </div>
            <div className="text-xs text-gray-500">Market Cap: {marketCap}</div>
          </div>
        )}

        {/* APY */}
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Estimated APY</span>
            <span className="text-lg font-bold" style={{ color: typeColor }}>
              {estimatedAPY}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Total Staked</span>
            <span className="text-white">{totalStaked}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Node Uptime</span>
            <span className="text-green-400">{nodeUptime}</span>
          </div>
        </div>

        {/* Action */}
        <div className="mt-6">
          <div
            className="w-full py-2 px-4 rounded-lg text-center text-sm font-medium transition-colors"
            style={{
              backgroundColor: isHovered ? typeColor : `${typeColor}20`,
              color: isHovered ? "#000" : typeColor,
            }}
          >
            {isTestnet ? "Start Learning" : "View Details"}
          </div>
        </div>
      </div>
    </Link>
  )
}
