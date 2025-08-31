"use client"

import { useEffect, useState, useRef } from "react"

interface PriceChartCompactProps {
  data: Array<{ time: string; price: number }>
  height?: number
  color?: string
}

export default function PriceChartCompact({ data, height = 60, color = "#09fcf5" }: PriceChartCompactProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient || !data.length) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas resolution with safety check
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    // Rest of existing drawing code...
  }, [data, height, color, isClient])

  if (!isClient) {
    return (
      <div className="w-full bg-black/20 rounded flex items-center justify-center" style={{ height }}>
        <div className="w-4 h-4 border border-gray-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return <canvas ref={canvasRef} className="w-full" style={{ height }} />
}
