"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Cpu, HardDrive, Activity, Server, Wifi, Shield } from "lucide-react"
import Image from "next/image"

interface InfrastructureStatsProps {
  className?: string
}

export default function InfrastructureStats({ className }: InfrastructureStatsProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const stats = [
    {
      title: "Total Compute Power",
      value: "1,280 Cores",
      subtitle: "AMD EPYC @ 2.45GHz avg",
      metric: "14% avg load",
      icon: <Cpu className="w-6 h-6" />,
      color: "#09fcf5",
      bgColor: "rgba(9, 252, 245, 0.15)",
      borderColor: "rgba(9, 252, 245, 0.3)",
    },
    {
      title: "Total Memory",
      value: "10.2TB DDR4",
      subtitle: "ECC Registered",
      metric: "38% avg utilized",
      icon: <HardDrive className="w-6 h-6" />,
      color: "#09fcf5",
      bgColor: "rgba(9, 252, 245, 0.15)",
      borderColor: "rgba(9, 252, 245, 0.3)",
    },
    {
      title: "Total Storage",
      value: "84TB NVMe",
      subtitle: "Enterprise Grade SSD",
      metric: "2.8GB/s aggregate I/O",
      icon: <Server className="w-6 h-6" />,
      color: "#09fcf5",
      bgColor: "rgba(9, 252, 245, 0.15)",
      borderColor: "rgba(9, 252, 245, 0.3)",
    },
    {
      title: "Network Capacity",
      value: "200Gbps",
      subtitle: "Multihomed BGP",
      metric: "12.4Gbps current",
      icon: <Wifi className="w-6 h-6" />,
      color: "#09fcf5",
      bgColor: "rgba(9, 252, 245, 0.15)",
      borderColor: "rgba(9, 252, 245, 0.3)",
    },
    {
      title: "RPC Uptime",
      value: "99.64%",
      subtitle: "Last 30 days",
      metric: "Polkadot node uptime",
      icon: <Activity className="w-6 h-6" />,
      color: "#09fcf5",
      bgColor: "rgba(9, 252, 245, 0.15)",
      borderColor: "rgba(9, 252, 245, 0.3)",
    },
    {
      title: "Infrastructure SLA",
      value: "99.6%",
      subtitle: "RPC Infrastructure",
      metric: "0 incidents this month",
      icon: <Shield className="w-6 h-6" />,
      color: "#09fcf5",
      bgColor: "rgba(9, 252, 245, 0.15)",
      borderColor: "rgba(9, 252, 245, 0.3)",
    },
  ]

  if (!isClient) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 animate-pulse">
            <div className="h-8 bg-gray-600 rounded mb-2"></div>
            <div className="h-4 bg-gray-600 rounded w-3/4"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className={`grid lg:grid-cols-2 gap-12 items-start ${className}`}>
      {/* Left Side - Real-time Metrics */}
      <div className="space-y-6 flex flex-col">
        <div className="text-center lg:text-left mb-8">
          <h3 className="text-2xl font-bold text-white mb-2">Aggregate Infrastructure</h3>
          <p className="text-gray-400">Live metrics from our complete compute infrastructure</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="border transition-all duration-300 hover:scale-105 h-full"
              style={{
                backgroundColor: stat.bgColor,
                borderColor: stat.borderColor,
              }}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-3">
                  <div style={{ color: stat.color }}>{stat.icon}</div>
                  <div className="flex-1">
                    <CardTitle className="text-sm font-medium" style={{ color: stat.color }}>
                      {stat.title}
                    </CardTitle>
                    <p className="text-lg font-bold text-white">{stat.value}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-xs text-gray-300 mb-1">{stat.subtitle}</p>
                <p className="text-sm font-medium text-white">{stat.metric}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Status Indicators */}
        <div
          className="border rounded-lg p-4 mt-auto"
          style={{
            backgroundColor: "rgba(9, 252, 245, 0.1)",
            borderColor: "rgba(9, 252, 245, 0.2)",
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-white font-medium">Infrastructure Status</h4>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm font-medium">All Systems Operational</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-300">BGP Sessions:</span>
              <span className="text-green-400">Active</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">RPC Endpoints:</span>
              <span className="text-green-400">Online</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Monitoring:</span>
              <span className="text-green-400">Active</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Redundancy:</span>
              <span className="text-green-400">100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Infrastructure Diagram */}
      <div className="flex flex-col items-center space-y-6 h-full">
        <div className="text-center lg:text-left mb-4">
          <h3 className="text-2xl font-bold text-white mb-2">Network Architecture</h3>
          <p className="text-gray-400">Enterprise-grade infrastructure topology</p>
        </div>

        <div className="relative w-full max-w-lg flex-grow flex items-center justify-center">
          <Image
            src="/images/rotko_infra.webp"
            alt="Rotko Networks Infrastructure Architecture"
            width={500}
            height={400}
            className="w-full h-auto max-h-full object-contain"
            priority
          />
        </div>

        {/* Architecture Details */}
        <div
          className="border rounded-lg p-4 w-full mt-auto"
          style={{
            backgroundColor: "rgba(9, 252, 245, 0.1)",
            borderColor: "rgba(9, 252, 245, 0.2)",
          }}
        >
          <h4 className="text-white font-medium mb-3">Infrastructure Components</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#09fcf5" }}></div>
              <span className="text-gray-200">Multihomed BGP with ASN 142108</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#09fcf5" }}></div>
              <span className="text-gray-200">Multiple IXP connections (BKNIX, AMS-IX)</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#09fcf5" }}></div>
              <span className="text-gray-200">Redundant edge routers with 200G LAG</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#09fcf5" }}></div>
              <span className="text-gray-200">Geographic diversity (TH, HK, SG, EU)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
