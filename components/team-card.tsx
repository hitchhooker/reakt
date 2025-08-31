"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, MapPin, Terminal, Monitor, Layers, Shell } from "lucide-react"
import Image from "next/image"

interface TeamMember {
  name: string
  title: string
  description: string
  image: string
  location: string
  github?: string
  linkedin?: string
  setup: {
    editor: string
    os: string
    de: string
    shell: string
  }
}

interface TeamCardProps {
  member: TeamMember
  index: number
}

// Skeleton loading component
function CardSkeleton({ scheme }: { scheme: any }) {
  return (
    <CardContent className="p-0 h-full flex flex-col animate-pulse">
      {/* Header skeleton */}
      <div
        className="relative h-14 flex items-center justify-center"
        style={{
          background: `linear-gradient(90deg, ${scheme.primary}40, ${scheme.secondary}40)`,
        }}
      >
        <div className="w-24 h-5 bg-black/20 rounded"></div>
      </div>

      {/* Content skeleton */}
      <div className="relative flex-1 p-4 flex flex-col items-center">
        {/* Portrait skeleton - larger but more compact spacing */}
        <div
          className="w-48 h-48 rounded-lg mb-3 border-2"
          style={{
            borderColor: scheme.secondary,
            backgroundColor: scheme.bg,
          }}
        >
          <div className="w-full h-full bg-gray-600/30 rounded-lg"></div>
        </div>

        {/* Title skeleton */}
        <div className="space-y-2 mb-3 text-center">
          <div className="w-20 h-5 rounded" style={{ backgroundColor: scheme.accent }}></div>
          <div className="flex items-center justify-center space-x-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: scheme.primary }}></div>
            <div className="w-24 h-4 rounded" style={{ backgroundColor: scheme.primary }}></div>
          </div>
        </div>

        {/* Social links skeleton */}
        <div className="flex justify-center space-x-3 mb-3">
          <div
            className="w-8 h-8 rounded"
            style={{ backgroundColor: scheme.bg, border: `1px solid ${scheme.primary}` }}
          ></div>
          <div
            className="w-8 h-8 rounded"
            style={{ backgroundColor: scheme.bg, border: `1px solid ${scheme.secondary}` }}
          ></div>
        </div>

        {/* Flip indicator skeleton */}
        <div className="mt-auto">
          <div className="w-32 h-3 rounded" style={{ backgroundColor: scheme.secondary }}></div>
        </div>
      </div>
    </CardContent>
  )
}

export default function TeamCard({ member, index }: TeamCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [isPreloading, setIsPreloading] = useState(true)

  // Demoscene color schemes for each card
  const colorSchemes = [
    { primary: "#ff0080", secondary: "#00ff80", accent: "#8000ff", bg: "rgba(255, 0, 128, 0.1)" },
    { primary: "#00ffff", secondary: "#ff8000", accent: "#ff0040", bg: "rgba(0, 255, 255, 0.1)" },
    { primary: "#80ff00", secondary: "#ff4080", accent: "#4080ff", bg: "rgba(128, 255, 0, 0.1)" },
    { primary: "#ff4000", secondary: "#00ff40", accent: "#4000ff", bg: "rgba(255, 64, 0, 0.1)" },
    { primary: "#ff8040", secondary: "#40ff80", accent: "#8040ff", bg: "rgba(255, 128, 64, 0.1)" },
    { primary: "#4080ff", secondary: "#ff8040", accent: "#80ff40", bg: "rgba(64, 128, 255, 0.1)" },
  ]

  const scheme = colorSchemes[index % colorSchemes.length]

  // Preload image and add entrance animation with stagger
  useEffect(() => {
    const preloadImage = () => {
      const img = new window.Image()
      img.onload = () => {
        setImageLoaded(true)
        setTimeout(() => setIsPreloading(false), 50)
      }
      img.onerror = () => {
        setImageLoaded(false)
        setIsPreloading(false)
      }
      img.src = `/images/team/${member.image}`
    }

    preloadImage()

    const timer = setTimeout(() => setIsVisible(true), index * 100)
    return () => clearTimeout(timer)
  }, [member.image, index])

  const getSetupIcon = (type: string) => {
    switch (type) {
      case "editor":
        return <Terminal className="w-4 h-4" />
      case "os":
        return <Monitor className="w-4 h-4" />
      case "de":
        return <Layers className="w-4 h-4" />
      case "shell":
        return <Shell className="w-4 h-4" />
      default:
        return <Terminal className="w-4 h-4" />
    }
  }

  // PERFORMANCE CRITICAL: Minimal inline styles, no complex animations during flip
  const cardStyle = {
    backgroundColor: "#00181e",
    borderColor: scheme.primary,
    boxShadow: `0 0 20px ${scheme.primary}40`,
    transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
  }

  const frontSideStyle = {
    transform: "rotateY(0deg)",
    backfaceVisibility: "hidden" as const,
  }

  const backSideStyle = {
    transform: "rotateY(180deg)",
    backfaceVisibility: "hidden" as const,
  }

  // Render the front side content
  const renderFrontSide = () => (
    <CardContent className="p-0 h-full flex flex-col">
      {/* Header - more compact */}
      <div
        className="relative h-14 flex items-center justify-center"
        style={{
          background: `linear-gradient(90deg, ${scheme.primary}, ${scheme.secondary})`,
        }}
      >
        <div className="relative z-10">
          <h3 className="text-lg font-bold text-black tracking-wider font-mono">{member.name.toUpperCase()}</h3>
        </div>
      </div>

      {/* Portrait - LARGER SIZE but more compact spacing */}
      <div className="relative flex-1 p-4 flex flex-col items-center">
        <div
          className="relative w-48 h-48 rounded-lg overflow-hidden border-2 mb-3"
          style={{
            borderColor: scheme.secondary,
            boxShadow: `0 0 15px ${scheme.secondary}60`,
          }}
        >
          {imageLoaded ? (
            <Image
              src={`/images/team/${member.image}`}
              alt={member.name}
              fill
              className="object-cover"
              priority={index < 3}
              sizes="192px"
            />
          ) : (
            <div className="w-full h-full bg-gray-600/30 rounded-lg flex items-center justify-center">
              <div className="text-gray-400 text-sm font-mono">Loading...</div>
            </div>
          )}
          {/* Simplified CRT effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-10" />
        </div>

        {/* Title and Location - more compact */}
        <div className="text-center space-y-2 mb-3">
          <Badge
            className="font-mono text-xs tracking-wider border-0"
            style={{
              backgroundColor: scheme.accent,
              color: "#000",
            }}
          >
            {member.title.toUpperCase()}
          </Badge>
          <div className="flex items-center justify-center space-x-2 text-sm">
            <MapPin className="w-4 h-4" style={{ color: scheme.primary }} />
            <span style={{ color: scheme.primary }} className="font-mono">
              {member.location}
            </span>
          </div>
        </div>

        {/* Social Links - more compact */}
        <div className="flex justify-center space-x-3 mb-3">
          {member.github && (
            <a
              href={member.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded transition-transform hover:scale-110"
              style={{
                backgroundColor: scheme.bg,
                color: scheme.primary,
                border: `1px solid ${scheme.primary}`,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded transition-transform hover:scale-110"
              style={{
                backgroundColor: scheme.bg,
                color: scheme.secondary,
                border: `1px solid ${scheme.secondary}`,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Flip indicator - positioned at bottom */}
        <div className="mt-auto text-center">
          <div className="text-xs font-mono tracking-wider" style={{ color: scheme.secondary }}>
            [CLICK TO VIEW PROFILE]
          </div>
        </div>
      </div>
    </CardContent>
  )

  // Render the back side content
  const renderBackSide = () => (
    <CardContent className="p-4 h-full flex flex-col">
      {/* Header - more compact */}
      <div className="text-center mb-4">
        <h3 className="text-lg font-bold font-mono tracking-wider" style={{ color: scheme.primary }}>
          {member.name.toUpperCase()}
        </h3>
        <div className="text-sm font-mono" style={{ color: scheme.secondary }}>
          SYSTEM.PROFILE
        </div>
      </div>

      {/* Description - optimized height */}
      <div className="flex-1 space-y-3">
        <div
          className="text-sm leading-relaxed font-mono p-3 rounded border h-44 overflow-y-auto"
          style={{
            color: "#e0e0e0",
            backgroundColor: scheme.bg,
            borderColor: scheme.primary,
          }}
        >
          {member.description}
        </div>

        {/* Setup - more compact */}
        <div className="space-y-2">
          <div className="text-sm font-mono font-bold tracking-wider" style={{ color: scheme.accent }}>
            SYSTEM.CONFIG
          </div>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(member.setup).map(([key, value]) => (
              <div
                key={key}
                className="flex items-center space-x-2 p-2 rounded text-xs font-mono border"
                style={{
                  backgroundColor: "rgba(0, 0, 0, 0.3)",
                  borderColor: scheme.secondary,
                }}
              >
                <div style={{ color: scheme.secondary }}>{getSetupIcon(key)}</div>
                <div className="flex-1">
                  <div className="text-gray-400 text-xs">{key.toUpperCase()}</div>
                  <div style={{ color: scheme.primary }} className="font-bold text-xs">
                    {value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Back indicator */}
      <div className="mt-3 text-center">
        <div className="text-xs font-mono tracking-wider" style={{ color: scheme.secondary }}>
          [CLICK TO RETURN]
        </div>
      </div>
    </CardContent>
  )

  return (
    <div style={{ perspective: "1000px" }}>
      <Card
        className={`relative h-[520px] cursor-pointer border-2 card-flip-performance ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
        style={cardStyle}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front Side */}
        <div className="absolute inset-0" style={frontSideStyle}>
          {isPreloading ? <CardSkeleton scheme={scheme} /> : renderFrontSide()}
        </div>

        {/* Back Side */}
        <div className="absolute inset-0" style={backSideStyle}>
          {!isPreloading && renderBackSide()}
        </div>
      </Card>
    </div>
  )
}
