"use client"

import { useState, useEffect } from "react"
import PriceChart from "./price-chart"

interface PriceChartWrapperProps {
  symbol: string
  className?: string
}

export default function PriceChartWrapper({ symbol, className }: PriceChartWrapperProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className={`p-4 ${className || ""}`}>
        <div className="animate-pulse">
          <div className="h-4 bg-gray-600 rounded w-20 mb-2"></div>
          <div className="h-6 bg-gray-600 rounded w-24 mb-4"></div>
          <div className="h-24 bg-gray-600 rounded"></div>
        </div>
      </div>
    )
  }

  return <PriceChart symbol={symbol} className={className} />
}
