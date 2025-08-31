"use client"

import { useEffect, useState, useRef } from "react"
import type { GeographicDistribution } from "../lib/bootnodes-data"

interface LiveRequestsMapProps {
  distribution: ReadonlyArray<GeographicDistribution>
}

export default function LiveRequestsMap({ distribution }: LiveRequestsMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const [dimensions, setDimensions] = useState({ width: 800, height: 400 })
  const [isClient, setIsClient] = useState(false)

  // Ensure we're on the client side
  useEffect(() => {
    setIsClient(true)
  }, [])

  // Region coordinates on a simplified world map
  const regionCoordinates: Record<string, { x: number; y: number }> = {
    "Southeast Asia": { x: 0.75, y: 0.55 },
    "East Asia": { x: 0.8, y: 0.35 },
    Europe: { x: 0.5, y: 0.3 },
    "North America": { x: 0.2, y: 0.35 },
    Other: { x: 0.5, y: 0.7 },
  }

  useEffect(() => {
    if (!isClient) return

    const handleResize = () => {
      if (canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect()
        setDimensions({ width: rect.width, height: rect.height })
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [isClient])

  useEffect(() => {
    if (!isClient) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas resolution
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1
    canvas.width = dimensions.width * dpr
    canvas.height = dimensions.height * dpr
    ctx.scale(dpr, dpr)

    // Animation state
    const particles: Array<{
      x: number
      y: number
      targetX: number
      targetY: number
      speed: number
      size: number
      opacity: number
      color: string
    }> = []

    // Create particles based on distribution
    const createParticle = () => {
      // Select region based on distribution percentages
      const rand = Math.random() * 100
      let accumulator = 0
      let selectedRegion = "Other"

      for (const region of distribution) {
        accumulator += region.percentage
        if (rand <= accumulator) {
          selectedRegion = region.region
          break
        }
      }

      const coords = regionCoordinates[selectedRegion] || regionCoordinates["Other"]
      const targetX = coords.x * dimensions.width
      const targetY = coords.y * dimensions.height

      // Start from random edge
      const edge = Math.floor(Math.random() * 4)
      let startX = 0
      let startY = 0

      switch (edge) {
        case 0: // top
          startX = Math.random() * dimensions.width
          startY = 0
          break
        case 1: // right
          startX = dimensions.width
          startY = Math.random() * dimensions.height
          break
        case 2: // bottom
          startX = Math.random() * dimensions.width
          startY = dimensions.height
          break
        case 3: // left
          startX = 0
          startY = Math.random() * dimensions.height
          break
      }

      particles.push({
        x: startX,
        y: startY,
        targetX,
        targetY,
        speed: 0.5 + Math.random() * 1.5,
        size: 2 + Math.random() * 2,
        opacity: 0.8,
        color: "#09fcf5",
      })
    }

    // Animation loop
    const animate = () => {
      if (!isClient || !canvas || !ctx) return

      ctx.fillStyle = "rgba(0, 24, 30, 0.1)"
      ctx.fillRect(0, 0, dimensions.width, dimensions.height)

      // Draw world map outline (simplified)
      ctx.strokeStyle = "rgba(9, 252, 245, 0.2)"
      ctx.lineWidth = 1
      ctx.beginPath()

      // Simple continent outlines
      // Europe/Africa
      ctx.moveTo(dimensions.width * 0.45, dimensions.height * 0.2)
      ctx.lineTo(dimensions.width * 0.55, dimensions.height * 0.2)
      ctx.lineTo(dimensions.width * 0.55, dimensions.height * 0.8)
      ctx.lineTo(dimensions.width * 0.45, dimensions.height * 0.8)
      ctx.lineTo(dimensions.width * 0.45, dimensions.height * 0.2)

      // Asia
      ctx.moveTo(dimensions.width * 0.55, dimensions.height * 0.2)
      ctx.lineTo(dimensions.width * 0.85, dimensions.height * 0.2)
      ctx.lineTo(dimensions.width * 0.85, dimensions.height * 0.6)
      ctx.lineTo(dimensions.width * 0.55, dimensions.height * 0.6)

      // Americas
      ctx.moveTo(dimensions.width * 0.15, dimensions.height * 0.2)
      ctx.lineTo(dimensions.width * 0.35, dimensions.height * 0.2)
      ctx.lineTo(dimensions.width * 0.35, dimensions.height * 0.8)
      ctx.lineTo(dimensions.width * 0.15, dimensions.height * 0.8)
      ctx.lineTo(dimensions.width * 0.15, dimensions.height * 0.2)

      ctx.stroke()

      // Draw region nodes
      for (const [region, coords] of Object.entries(regionCoordinates)) {
        const regionData = distribution.find((d) => d.region === region)
        if (regionData) {
          const x = coords.x * dimensions.width
          const y = coords.y * dimensions.height
          const size = Math.max(8, regionData.percentage * 0.5)

          ctx.beginPath()
          ctx.arc(x, y, size, 0, Math.PI * 2)
          ctx.fillStyle = "#09fcf5"
          ctx.fill()

          // Region label
          ctx.fillStyle = "#ffffff"
          ctx.font = "12px monospace"
          ctx.textAlign = "center"
          ctx.fillText(`${regionData.percentage}%`, x, y - size - 5)
        }
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i]

        // Move towards target
        const dx = particle.targetX - particle.x
        const dy = particle.targetY - particle.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance > 5) {
          particle.x += (dx / distance) * particle.speed
          particle.y += (dy / distance) * particle.speed
        } else {
          // Remove particle when it reaches target
          particles.splice(i, 1)
          continue
        }

        // Draw particle
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.globalAlpha = particle.opacity
        ctx.fill()
        ctx.globalAlpha = 1
      }

      // Create new particles occasionally
      if (Math.random() < 0.1 && particles.length < 20) {
        createParticle()
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [dimensions, distribution, isClient])

  // Show loading state during SSR
  if (!isClient) {
    return (
      <div className="relative w-full h-96 bg-slate-900 rounded-lg overflow-hidden flex items-center justify-center">
        <div className="text-white text-sm">Loading map...</div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-96 bg-slate-900 rounded-lg overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full" style={{ width: "100%", height: "100%" }} />
      <div className="absolute top-4 left-4 text-white">
        <h4 className="text-sm font-bold mb-2">Request Distribution</h4>
        <div className="space-y-1">
          {distribution.map((region, index) => (
            <div key={index} className="flex items-center space-x-2 text-xs">
              <div className="w-2 h-2 rounded-full bg-[#09fcf5]"></div>
              <span>
                {region.region}: {region.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
