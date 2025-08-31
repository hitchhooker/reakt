"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Copy, Search, ExternalLink, Zap, Shield, Globe } from "lucide-react"
import Header from "./header"
import Footer from "./footer"
import { getAllEndpoints } from "../lib/endpoints-data"

export default function EndpointsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null)

  const allEndpoints = getAllEndpoints()

  const filteredEndpoints = allEndpoints.filter(
    (endpoint) =>
      endpoint.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      endpoint.network.toLowerCase().includes(searchTerm.toLowerCase()) ||
      endpoint.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const copyToClipboard = async (text: string, endpointId: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedEndpoint(endpointId)
      setTimeout(() => setCopiedEndpoint(null), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  const groupedEndpoints = filteredEndpoints.reduce(
    (acc, endpoint) => {
      if (!acc[endpoint.network]) {
        acc[endpoint.network] = []
      }
      acc[endpoint.network].push(endpoint)
      return acc
    },
    {} as Record<string, typeof filteredEndpoints>,
  )

  return (
    <div className="min-h-screen bg-slate-950">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              RPC <span className="text-[#09fcf5]">Endpoints</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              High-performance, enterprise-grade RPC endpoints for blockchain networks. Built for reliability, speed,
              and scale.
            </p>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="flex flex-col items-center p-6 bg-slate-900/50 rounded-lg border border-slate-700">
                <Zap className="w-8 h-8 text-[#09fcf5] mb-3" />
                <h3 className="text-lg font-semibold text-white mb-2">High Performance</h3>
                <p className="text-sm text-gray-400 text-center">
                  Sub-100ms response times with global CDN distribution
                </p>
              </div>
              <div className="flex flex-col items-center p-6 bg-slate-900/50 rounded-lg border border-slate-700">
                <Shield className="w-8 h-8 text-[#09fcf5] mb-3" />
                <h3 className="text-lg font-semibold text-white mb-2">99.9% Uptime</h3>
                <p className="text-sm text-gray-400 text-center">Enterprise SLA with redundant infrastructure</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-slate-900/50 rounded-lg border border-slate-700">
                <Globe className="w-8 h-8 text-[#09fcf5] mb-3" />
                <h3 className="text-lg font-semibold text-white mb-2">Global Access</h3>
                <p className="text-sm text-gray-400 text-center">Unlimited requests with no rate limiting</p>
              </div>
            </div>
          </div>
        </section>

        {/* Search Section */}
        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="relative mb-8">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search endpoints by network or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-900 border-slate-700 text-white placeholder-gray-400"
              />
            </div>
          </div>
        </section>

        {/* Endpoints Grid */}
        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            {Object.entries(groupedEndpoints).map(([network, endpoints]) => (
              <div key={network} className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-6 capitalize">{network} Network</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {endpoints.map((endpoint) => (
                    <Card
                      key={endpoint.id}
                      className="bg-slate-900 border-slate-700 hover:border-[#09fcf5]/50 transition-colors"
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg text-white">{endpoint.name}</CardTitle>
                            <CardDescription className="text-gray-400 mt-1">{endpoint.description}</CardDescription>
                          </div>
                          <Badge variant="secondary" className="bg-slate-800 text-[#09fcf5] border-[#09fcf5]/20">
                            {endpoint.type}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-400">WebSocket</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(endpoint.websocket, `${endpoint.id}-ws`)}
                              className="h-8 px-2 text-gray-400 hover:text-white"
                            >
                              {copiedEndpoint === `${endpoint.id}-ws` ? "Copied!" : <Copy className="w-4 h-4" />}
                            </Button>
                          </div>
                          <div className="bg-slate-800 p-2 rounded text-sm text-gray-300 font-mono break-all">
                            {endpoint.websocket}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-400">HTTPS</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(endpoint.https, `${endpoint.id}-https`)}
                              className="h-8 px-2 text-gray-400 hover:text-white"
                            >
                              {copiedEndpoint === `${endpoint.id}-https` ? "Copied!" : <Copy className="w-4 h-4" />}
                            </Button>
                          </div>
                          <div className="bg-slate-800 p-2 rounded text-sm text-gray-300 font-mono break-all">
                            {endpoint.https}
                          </div>
                        </div>

                        {endpoint.features && endpoint.features.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {endpoint.features.map((feature, index) => (
                              <Badge key={index} variant="outline" className="text-xs border-slate-600 text-gray-400">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-xs text-gray-400">Online</span>
                          </div>
                          <Button variant="ghost" size="sm" asChild className="text-[#09fcf5] hover:text-[#08e6d9] h-8">
                            <a href={`/endpoints/${endpoint.network}`} className="flex items-center space-x-1">
                              <span className="text-xs">Details</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Need Custom Infrastructure?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Get dedicated endpoints, custom configurations, and enterprise support.
            </p>
            <Button asChild className="bg-[#09fcf5] text-slate-900 hover:bg-[#08e6d9] font-semibold px-8 py-3">
              <a href="/contact">Contact Sales</a>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
