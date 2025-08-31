"use client"

import { useEffect, useState, useRef } from "react"

interface PriceChartProps {
  data: Array<{ time: string; price: number }>
  height?: number
  color?: string
}

export default function PriceChart({ data, height = 200, color = "#09fcf5" }: PriceChartProps) {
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

    // Set canvas resolution
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    // Rest of the existing chart drawing code...
    // Clear canvas
    ctx.clearRect(0, 0, rect.width, rect.height)

    // Continue with existing drawing logic...
  }, [data, height, color, isClient])

  if (!isClient) {
    return (
      <div className="w-full bg-slate-800 rounded-lg flex items-center justify-center" style={{ height }}>
        <div className="text-gray-400 text-sm">Loading chart...</div>
      </div>
    )
  }

  return <canvas ref={canvasRef} className="w-full rounded-lg" style={{ height }} />
}
