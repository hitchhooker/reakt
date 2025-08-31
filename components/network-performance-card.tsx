"use client"

import { memo } from "react"

interface NetworkMetrics {
  uptime: number
  cpuUsage: number
  memoryUsage: number
}

interface NetworkPerformanceCardProps {
  metrics: NetworkMetrics
  isTestnet: boolean
  compact?: boolean
}

function NetworkPerformanceCard({ metrics, isTestnet, compact = false }: NetworkPerformanceCardProps) {
  // Safe number conversion with fallbacks
  const safeUptime = typeof metrics?.uptime === "number" ? metrics.uptime : 99.9
  const safeCpuUsage = typeof metrics?.cpuUsage === "number" ? metrics.cpuUsage : 15
  const safeMemoryUsage = typeof metrics?.memoryUsage === "number" ? metrics.memoryUsage : 35

  const getUptimeColor = (uptime: number) => {
    if (uptime >= 99.9) return "#10B981" // Green
    if (uptime >= 99.5) return "#FBBF24" // Yellow
    return "#EF4444" // Red
  }

  const getCpuColor = (usage: number) => {
    if (usage <= 20) return "#3B82F6" // Blue
    if (usage <= 50) return "#FBBF24" // Yellow
    return "#EF4444" // Red
  }

  const getMemoryColor = (usage: number) => {
    if (usage <= 30) return "#8B5CF6" // Purple
    if (usage <= 60) return "#FBBF24" // Yellow
    return "#EF4444" // Red
  }

  const uptimeColor = getUptimeColor(safeUptime)
  const cpuColor = getCpuColor(safeCpuUsage)
  const memoryColor = getMemoryColor(safeMemoryUsage)

  return (
    <div
      className={`bg-slate-700/50 border border-slate-600/50 rounded-lg ${
        compact ? "p-2" : "p-3"
      } flex items-center justify-between`}
    >
      <div className="flex items-center space-x-4">
        <div className="text-center">
          <p className={`${compact ? "text-xs" : "text-sm"} text-gray-400`}>Uptime</p>
          <p className={`${compact ? "text-xs" : "text-sm"} font-bold`} style={{ color: uptimeColor }}>
            {safeUptime.toFixed(2)}%
          </p>
        </div>
        <div className="text-center">
          <p className={`${compact ? "text-xs" : "text-sm"} text-gray-400`}>CPU</p>
          <p className={`${compact ? "text-xs" : "text-sm"} font-bold`} style={{ color: cpuColor }}>
            {safeCpuUsage}%
          </p>
        </div>
        <div className="text-center">
          <p className={`${compact ? "text-xs" : "text-sm"} text-gray-400`}>Memory</p>
          <p className={`${compact ? "text-xs" : "text-sm"} font-bold`} style={{ color: memoryColor }}>
            {safeMemoryUsage}%
          </p>
        </div>
      </div>
    </div>
  )
}

export default memo(NetworkPerformanceCard)
