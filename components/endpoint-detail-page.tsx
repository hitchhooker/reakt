"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Copy, Check, Activity, Globe, Zap, Wifi, Star, Server, Database } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Navigation from "./navigation"
import Footer from "./footer"
import RotkoLogo from "./rotko-logo"
import LiveRequestsMap from "./live-requests-map"
import { getEndpointBySlug, type EndpointNetwork } from "../lib/endpoints-data"

interface EndpointDetailPageProps {
  networkSlug: string
}

export default function EndpointDetailPage({ networkSlug }: EndpointDetailPageProps) {
  const router = useRouter()
  const [endpoint, setEndpoint] = useState<EndpointNetwork | null>(null)
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null)
  const [selectedStatsPeriod, setSelectedStatsPeriod] = useState<"24h" | "7d" | "28d">("24h")
  const [isLoading, setIsLoading] = useState(true)

  // Load endpoint data
  useEffect(() => {
    const node = getEndpointBySlug(networkSlug)
    if (node) {
      setEndpoint(node)
      setIsLoading(false)
    } else {
      router.push("/endpoints")
    }
  }, [networkSlug, router])

  // Copy to clipboard with security considerations
  const copyToClipboard = useCallback(async (text: string, endpointType: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text)
      } else {
        const textArea = document.createElement("textarea")
        textArea.value = text
        textArea.style.position = "fixed"
        textArea.style.left = "-999999px"
        textArea.style.top = "-999999px"
        document.body.appendChild(textArea)
        textArea.focus()
        textArea.select()
        document.execCommand("copy")
        textArea.remove()
      }

      setCopiedEndpoint(endpointType)
      setTimeout(() => setCopiedEndpoint(null), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }, [])

  // Get current stats based on selected period
  const currentStats = useMemo(() => {
    if (!endpoint) return null
    return endpoint.stats.find((stat) => stat.period === selectedStatsPeriod)
  }, [endpoint, selectedStatsPeriod])

  // Format large numbers
  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(2)}M`
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`
    }
    return num.toLocaleString()
  }

  if (isLoading || !endpoint) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#00181e" }}>
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-t-[#09fcf5] border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-white font-mono">Loading RPC data...</p>
        </div>
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "#10B981"
      case "degraded":
        return "#F59E0B"
      case "maintenance":
        return "#EF4444"
      default:
        return "#6B7280"
    }
  }

  const getEndpointCardStyle = (endpoint: any, isFeatured = false) => {
    if (isFeatured) {
      return {
        background: "linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(6, 182, 212, 0.15))",
        borderColor: "#10B981",
        boxShadow: "0 0 25px rgba(16, 185, 129, 0.4)",
      }
    }
    return {
      background: "linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1))",
      borderColor: "rgba(59, 130, 246, 0.5)",
    }
  }

  return (
    <div className="min-h-screen text-white" style={{ backgroundColor: "#00181e" }}>
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-6 lg:px-12 relative">
        <div className="flex items-center">
          <a href="/">
            <RotkoLogo width={180} height={54} />
          </a>
        </div>
        <Navigation />
      </header>

      {/* Content */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Back Button */}
          <div className="mb-8">
            <Button
              onClick={() => router.push("/endpoints")}
              variant="outline"
              className="font-mono"
              style={{ borderColor: "#09fcf5", color: "#09fcf5" }}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              BACK.TO.RPC.ENDPOINTS
            </Button>
          </div>

          {/* Header */}
          <div className="mb-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h1
                  className="text-4xl lg:text-5xl font-bold font-mono tracking-wider mb-4"
                  style={{ color: "#09fcf5" }}
                >
                  {endpoint.configuration.networkName}
                </h1>
                <p className="text-xl text-gray-300">
                  {endpoint.configuration.serviceType} endpoint for {endpoint.configuration.name}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Badge
                  variant="outline"
                  className="text-lg px-4 py-2"
                  style={{
                    borderColor: getStatusColor(endpoint.status),
                    color: getStatusColor(endpoint.status),
                  }}
                >
                  {endpoint.status.toUpperCase()}
                </Badge>
              </div>
            </div>
          </div>

          {/* RPC Endpoints */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6" style={{ color: "#09fcf5" }}>
              RPC Endpoints
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Featured WebSocket Endpoint */}
              <Card
                className="border-2 transition-all duration-300 hover:scale-105"
                style={getEndpointCardStyle(
                  endpoint.primaryEndpoints.rpcWebSocket,
                  endpoint.primaryEndpoints.rpcWebSocket.featured,
                )}
              >
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Wifi className="w-5 h-5 mr-2" />
                      WebSocket Endpoint
                      {endpoint.primaryEndpoints.rpcWebSocket.featured && (
                        <Star className="w-4 h-4 ml-2 text-yellow-400 fill-current" />
                      )}
                    </span>
                    <div className="flex space-x-2">
                      <Badge variant="secondary">WS</Badge>
                      {endpoint.primaryEndpoints.rpcWebSocket.rateLimit === "unlimited" && (
                        <Badge style={{ backgroundColor: "#10B981", color: "white" }}>UNLIMITED</Badge>
                      )}
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 text-sm mb-4">{endpoint.primaryEndpoints.rpcWebSocket.description}</p>
                  <div
                    className="rounded-lg p-4 font-mono text-sm flex items-center justify-between mb-3"
                    style={{
                      background: "linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(6, 182, 212, 0.1))",
                      border: "1px solid rgba(16, 185, 129, 0.3)",
                    }}
                  >
                    <span className="text-white font-bold truncate mr-2">
                      {endpoint.primaryEndpoints.rpcWebSocket.url}
                    </span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => copyToClipboard(endpoint.primaryEndpoints.rpcWebSocket.url, "websocket")}
                      className="hover:bg-green-500/20"
                    >
                      {copiedEndpoint === "websocket" ? (
                        <Check className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-green-400" />
                      )}
                    </Button>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-green-400">✓ Rate unlimited for development</span>
                    {endpoint.primaryEndpoints.rpcWebSocket.maxConnections && (
                      <span className="text-gray-400">
                        Max connections: {endpoint.primaryEndpoints.rpcWebSocket.maxConnections.toLocaleString()}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* HTTP Endpoint */}
              <Card className="border-2 transition-all duration-300 hover:scale-105" style={getEndpointCardStyle(null)}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Globe className="w-5 h-5 mr-2" />
                      HTTP Endpoint
                    </span>
                    <Badge variant="secondary">HTTP</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 text-sm mb-4">{endpoint.primaryEndpoints.rpcHttp.description}</p>
                  <div className="bg-black rounded-lg p-3 font-mono text-xs flex items-center justify-between">
                    <span className="text-gray-300 truncate mr-2">{endpoint.primaryEndpoints.rpcHttp.url}</span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => copyToClipboard(endpoint.primaryEndpoints.rpcHttp.url, "http")}
                    >
                      {copiedEndpoint === "http" ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  <div className="mt-3 text-xs text-gray-400">
                    Rate limit: {endpoint.primaryEndpoints.rpcHttp.rateLimit} req/s
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* All Providers */}
            <div className="mt-8">
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <Server className="w-5 h-5 mr-2 text-green-400" />
                All Available Providers
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {endpoint.providers.map((provider, index) => (
                  <Card key={index} className="bg-slate-800 border-slate-700">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">{provider.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {provider.rpcUrls.map((url, urlIndex) => (
                          <div
                            key={urlIndex}
                            className="bg-black rounded p-2 font-mono text-xs flex items-center justify-between"
                          >
                            <span className="text-gray-300 truncate mr-2">{url}</span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => copyToClipboard(url, `${provider.name}-${urlIndex}`)}
                            >
                              {copiedEndpoint === `${provider.name}-${urlIndex}` ? (
                                <Check className="w-3 h-3 text-green-500" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Tabs */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6" style={{ color: "#09fcf5" }}>
              Performance Metrics
            </h2>

            <Tabs value={selectedStatsPeriod} onValueChange={(value) => setSelectedStatsPeriod(value as any)}>
              <TabsList className="bg-black border border-gray-700 mb-6">
                <TabsTrigger value="24h" className="data-[state=active]:bg-[#09fcf5] data-[state=active]:text-black">
                  24 Hours
                </TabsTrigger>
                <TabsTrigger value="7d" className="data-[state=active]:bg-[#09fcf5] data-[state=active]:text-black">
                  7 Days
                </TabsTrigger>
                <TabsTrigger value="28d" className="data-[state=active]:bg-[#09fcf5] data-[state=active]:text-black">
                  28 Days
                </TabsTrigger>
              </TabsList>

              {currentStats && (
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-gray-400">Total Requests</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold" style={{ color: "#09fcf5" }}>
                        {formatNumber(currentStats.totalRequests)}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatNumber(currentStats.cachedRequests)} cached ({currentStats.cacheHitRate}%)
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-gray-400">Avg Requests/Second</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold" style={{ color: "#09fcf5" }}>
                        {currentStats.avgRequestsPerSecond.toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Current: {endpoint.metrics.currentRequestsPerSecond.toFixed(1)} req/s
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-gray-400">Response Time</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold" style={{ color: "#09fcf5" }}>
                        {currentStats.avgResponseTime}ms
                      </p>
                      <p className="text-xs text-gray-500 mt-1">P99: {currentStats.p99ResponseTime}ms</p>
                    </CardContent>
                  </Card>
                </div>
              )}
            </Tabs>
          </div>

          {/* Infrastructure Resources */}
          <div className="mb-12">
            <h3 className="text-xl font-bold mb-4" style={{ color: "#09fcf5" }}>
              Infrastructure Resources
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Server className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-400">Nodes</p>
                    <p className="text-2xl font-bold" style={{ color: "#09fcf5" }}>
                      {endpoint.resources.nodes}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Zap className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-400">CPU Cores</p>
                    <p className="text-2xl font-bold" style={{ color: "#09fcf5" }}>
                      {endpoint.resources.cores}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Database className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-400">Memory</p>
                    <p className="text-2xl font-bold" style={{ color: "#09fcf5" }}>
                      {endpoint.resources.memory}GB
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Database className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-400">Storage</p>
                    <p className="text-2xl font-bold" style={{ color: "#09fcf5" }}>
                      {endpoint.resources.disk}GB
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Activity className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-400">Bandwidth</p>
                    <p className="text-2xl font-bold" style={{ color: "#09fcf5" }}>
                      {endpoint.resources.bandwidth}Mbps
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Live Requests Map */}
          <div className="mb-12">
            <h3 className="text-xl font-bold mb-4" style={{ color: "#09fcf5" }}>
              Live Requests Map
            </h3>
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-0">
                <LiveRequestsMap distribution={endpoint.geographicDistribution} />
              </CardContent>
            </Card>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-xl font-bold mb-4" style={{ color: "#09fcf5" }}>
              Features
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {endpoint.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 p-4 rounded-lg border"
                  style={{
                    backgroundColor: "rgba(9, 252, 245, 0.05)",
                    borderColor: "rgba(9, 252, 245, 0.2)",
                  }}
                >
                  <Zap className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#09fcf5" }} />
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
