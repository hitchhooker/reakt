"use client"

import { memo, useState, useCallback, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, TrendingUp, TrendingDown, Play, ExternalLink } from "lucide-react"
import NetworkLogo from "./network-logo"
import NetworkPerformanceCard from "./network-performance-card"
import type { NetworkData, StakingConfig } from "../types/network"

interface OptimizedNetworkCardProps {
  readonly network: NetworkData
}

function OptimizedNetworkCard({ network }: OptimizedNetworkCardProps) {
  const [stakingConfig, setStakingConfig] = useState<StakingConfig>({
    amount: 0,
    amountUSD: 500,
    stakingType: "pool",
    estimatedRewards: 0,
  })
  const [showStakingDetails, setShowStakingDetails] = useState(false)

  const handleStakingChange = useCallback((config: StakingConfig) => {
    setStakingConfig(config)
  }, [])

  const toggleStakingDetails = useCallback(() => {
    setShowStakingDetails((prev) => !prev)
  }, [])

  const priceChangeData = useMemo(() => {
    if (!network.priceData) return null

    const isPositive = network.priceData.change24h >= 0
    return {
      isPositive,
      color: isPositive ? "#10B981" : "#EF4444",
      icon: isPositive ? TrendingUp : TrendingDown,
    }
  }, [network.priceData])

  const stakingButtonConfig = useMemo(() => {
    if (network.isTestnet) {
      return {
        text: "Start Free",
        icon: Play,
        className:
          "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 border-2 border-green-400/50 hover:border-green-300",
        action: () => window.open(`/networks/${network.id}`, "_blank"),
      }
    }

    switch (stakingConfig.stakingType) {
      case "direct":
        return {
          text: "Stake on Node",
          icon: ArrowRight,
          className:
            "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200",
          action: () => window.open(`https://staking.rotko.net/${network.id}/direct`, "_blank"),
        }
      case "liquid":
        return {
          text: "Buy Liquid Tokens",
          icon: ExternalLink,
          className:
            "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200",
          action: () => window.open(`https://liquid.rotko.net/${network.id}`, "_blank"),
        }
      default:
        return {
          text: "STAKE NOW",
          icon: ArrowRight,
          className:
            "bg-gradient-to-r from-[#09fcf5] to-cyan-500 hover:from-cyan-400 hover:to-[#09fcf5] text-black font-bold py-2 px-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200",
          action: () => window.open(`https://staking.rotko.net/${network.id}/pool`, "_blank"),
        }
    }
  }, [network, stakingConfig.stakingType])

  return (
    <Card className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-slate-700 hover:border-[#09fcf5]/50 transition-all duration-300 h-full backdrop-blur-sm hover:shadow-2xl hover:shadow-[#09fcf5]/10">
      <CardHeader className="pb-2 px-4 pt-4 sm:px-6 sm:pt-6">
        {/* Network Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <NetworkLogo name={network.name} size={36} />
            <div>
              <h3 className="text-white text-lg font-bold">{network.name}</h3>
              <p className="text-gray-400 text-xs">{network.description}</p>
            </div>
          </div>
          <Badge
            variant={network.isTestnet ? "secondary" : "default"}
            className={network.isTestnet ? "bg-green-600 text-white text-xs" : "bg-[#09fcf5] text-black text-xs"}
          >
            {network.type}
          </Badge>
        </div>

        {/* Performance Metrics */}
        <NetworkPerformanceCard metrics={network.metrics} isTestnet={network.isTestnet} />

        {/* Price Information (Non-testnet only) */}
        {!network.isTestnet && network.priceData && priceChangeData && (
          <div className="mt-3">
            {/* Current Price */}
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-400 uppercase tracking-wider">/USD</span>
                </div>
                <p className="text-xl font-bold text-white">${network.priceData.current.toFixed(2)}</p>
                <div className="flex items-center space-x-1">
                  <priceChangeData.icon className="w-3 h-3" style={{ color: priceChangeData.color }} />
                  <span className="text-xs font-medium" style={{ color: priceChangeData.color }}>
                    {network.priceData.changePercent}
                  </span>
                </div>
              </div>
            </div>

            {/* APY and Inflation */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-[#09fcf5]/10 border border-[#09fcf5]/20 rounded-lg p-2 text-center">
                <p className="text-xs font-medium text-[#09fcf5]">Est. APY</p>
                <p className="text-base font-bold text-[#09fcf5]">{network.stakingMetrics.estimatedAPY.toFixed(1)}%</p>
              </div>
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2 text-center">
                <p className="text-xs font-medium text-emerald-400">Inflation</p>
                <p className="text-base font-bold text-emerald-400">
                  {network.stakingMetrics.inflationRate.toFixed(2)}%
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Testnet Benefits */}
        {network.isTestnet && (
          <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-3 mt-3">
            <div className="text-center mb-2">
              <p className="text-green-400 text-xs font-medium uppercase tracking-wider">Risk-Free Learning</p>
              <p className="text-green-400 text-sm font-bold">No Value • No Risk</p>
            </div>
            <div className="space-y-1">
              {network.features.slice(0, 2).map((feature, index) => (
                <div key={index} className="flex items-center text-xs text-green-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2 flex-shrink-0 animate-pulse" />
                  {feature}
                </div>
              ))}
            </div>
          </div>
        )}
      </CardHeader>

      <CardContent className="p-4 sm:p-6 pt-0 sm:pt-2">
        {/* Market Data (Non-testnet only) */}
        {!network.isTestnet && network.priceData && (
          <div className="grid grid-cols-2 gap-4 text-xs mb-3">
            <div>
              <p className="text-gray-400">Market Cap</p>
              <p className="text-white font-medium">${network.priceData.marketCap.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-400">Total Staked</p>
              <p className="text-white font-medium">{network.stakingMetrics.totalStakedPercent}%</p>
            </div>
          </div>
        )}

        {/* Action Button - Always Visible */}
        <div className="mt-2">
          <Button
            onClick={stakingButtonConfig.action}
            className={`w-full font-bold transition-all ${stakingButtonConfig.className}`}
          >
            <stakingButtonConfig.icon className="w-4 h-4 mr-2" />
            {stakingButtonConfig.text}
          </Button>
          {!network.isTestnet && (
            <p className="text-center text-xs text-gray-400 mt-1">
              Earn {network.stakingMetrics.estimatedAPY.toFixed(1)}% APY
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default memo(OptimizedNetworkCard)
