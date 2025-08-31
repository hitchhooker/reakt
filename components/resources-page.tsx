"use client"

import { useState, useEffect, useMemo } from "react"
import { Search, Filter, ExternalLink, Wrench, Activity, Code, Globe, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Navigation from "./navigation"
import Footer from "./footer"
import RotkoLogo from "./rotko-logo"
import { getAllResources, getResourcesByCategory, type ResourceTool } from "../lib/resources-data"

export default function ResourcesPage() {
  const [displayText, setDisplayText] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const fullText = "RESOURCES.TOOLS"

  // Get all resources
  const allResources = useMemo(() => getAllResources(), [])

  // Filter resources based on search and category
  const filteredResources = useMemo(() => {
    let resources = [...allResources]

    // Filter by category
    if (selectedCategory !== "all") {
      resources = resources.filter((resource) => resource.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      resources = resources.filter(
        (resource) =>
          resource.name.toLowerCase().includes(query) ||
          resource.description.toLowerCase().includes(query) ||
          resource.longDescription.toLowerCase().includes(query) ||
          resource.tags.some((tag) => tag.toLowerCase().includes(query)),
      )
    }

    return resources
  }, [allResources, selectedCategory, searchQuery])

  // Typing animation
  useEffect(() => {
    let currentIndex = 0
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(typingInterval)
      }
    }, 150)

    return () => clearInterval(typingInterval)
  }, [])

  const getCategoryIcon = (category: ResourceTool["category"]) => {
    switch (category) {
      case "network":
        return <Globe className="w-5 h-5" />
      case "development":
        return <Code className="w-5 h-5" />
      case "monitoring":
        return <Activity className="w-5 h-5" />
      case "utility":
        return <Wrench className="w-5 h-5" />
      default:
        return <Wrench className="w-5 h-5" />
    }
  }

  const getCategoryColor = (category: ResourceTool["category"]) => {
    switch (category) {
      case "network":
        return "#3B82F6" // Blue
      case "development":
        return "#10B981" // Green
      case "monitoring":
        return "#F59E0B" // Orange
      case "utility":
        return "#8B5CF6" // Purple
      default:
        return "#09fcf5"
    }
  }

  const getStatusColor = (status: ResourceTool["status"]) => {
    switch (status) {
      case "active":
        return "#10B981"
      case "beta":
        return "#F59E0B"
      case "experimental":
        return "#EF4444"
      default:
        return "#6B7280"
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

      {/* Hero Section */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl lg:text-6xl font-bold font-mono tracking-wider mb-6" style={{ color: "#09fcf5" }}>
              {displayText}
              <span className="animate-pulse">|</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-mono">
              {">"} Comprehensive collection of blockchain development tools, network monitoring utilities, and
              infrastructure resources built by Rotko Networks.
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Total Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold" style={{ color: "#09fcf5" }}>
                  {allResources.length}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold" style={{ color: "#09fcf5" }}>
                  4
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Active Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold" style={{ color: "#09fcf5" }}>
                  {allResources.filter((r) => r.status === "active").length}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Open Source</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold" style={{ color: "#09fcf5" }}>
                  100%
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filter */}
          <div className="mb-8 flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-black border-gray-600 text-white font-mono"
                style={{ borderColor: "#09fcf5" }}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-gray-400 text-sm mr-2">Category:</span>
              <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
                <TabsList className="bg-black border border-gray-700">
                  <TabsTrigger
                    value="all"
                    className="data-[state=active]:bg-[#09fcf5] data-[state=active]:text-black text-xs"
                  >
                    All
                  </TabsTrigger>
                  <TabsTrigger
                    value="network"
                    className="data-[state=active]:bg-[#3B82F6] data-[state=active]:text-white text-xs"
                  >
                    Network
                  </TabsTrigger>
                  <TabsTrigger
                    value="development"
                    className="data-[state=active]:bg-[#10B981] data-[state=active]:text-white text-xs"
                  >
                    Development
                  </TabsTrigger>
                  <TabsTrigger
                    value="monitoring"
                    className="data-[state=active]:bg-[#F59E0B] data-[state=active]:text-white text-xs"
                  >
                    Monitoring
                  </TabsTrigger>
                  <TabsTrigger
                    value="utility"
                    className="data-[state=active]:bg-[#8B5CF6] data-[state=active]:text-white text-xs"
                  >
                    Utility
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>

          {/* Resources Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource) => (
              <Card
                key={resource.id}
                className="bg-slate-800 border-slate-700 hover:border-[#09fcf5] transition-all duration-300 group h-full"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div style={{ color: getCategoryColor(resource.category) }}>
                        {getCategoryIcon(resource.category)}
                      </div>
                      <h3 className="text-xl font-bold text-white">{resource.name}</h3>
                    </div>
                    <Badge
                      variant="outline"
                      style={{
                        borderColor: getStatusColor(resource.status),
                        color: getStatusColor(resource.status),
                      }}
                    >
                      {resource.status}
                    </Badge>
                  </div>
                  <p className="text-gray-400 text-sm">{resource.description}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 text-sm mb-4 leading-relaxed">{resource.longDescription}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {resource.tags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {resource.tags.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{resource.tags.length - 3} more
                      </Badge>
                    )}
                  </div>

                  {/* Features */}
                  <div className="space-y-1 mb-4">
                    {resource.features.slice(0, 3).map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2 text-xs text-gray-400">
                        <div
                          className="w-1 h-1 rounded-full"
                          style={{ backgroundColor: getCategoryColor(resource.category) }}
                        ></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      Category: {resource.category.charAt(0).toUpperCase() + resource.category.slice(1)}
                    </span>
                    <Button
                      size="sm"
                      onClick={() => window.open(resource.url, "_blank")}
                      className="group-hover:scale-105 transition-transform"
                      style={{ backgroundColor: getCategoryColor(resource.category), color: "white" }}
                    >
                      Open Tool
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* No Results */}
          {filteredResources.length === 0 && (
            <div className="text-center py-16">
              <div
                className="inline-block p-8 rounded border font-mono"
                style={{
                  backgroundColor: "rgba(9, 252, 245, 0.1)",
                  borderColor: "#09fcf5",
                  color: "#09fcf5",
                }}
              >
                <h3 className="text-xl font-bold mb-4">NO.RESULTS.FOUND</h3>
                <p className="text-gray-300 mb-4">{">"} No tools match your search criteria</p>
                <Button
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedCategory("all")
                  }}
                  style={{ backgroundColor: "#09fcf5", color: "#000000" }}
                  className="font-mono"
                >
                  CLEAR FILTERS
                </Button>
              </div>
            </div>
          )}

          {/* Categories Overview */}
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-center mb-12" style={{ color: "#09fcf5" }}>
              Tool Categories
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div
                className="text-center p-6 rounded-lg border transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: "rgba(59, 130, 246, 0.1)",
                  borderColor: "rgba(59, 130, 246, 0.3)",
                }}
              >
                <Globe className="w-12 h-12 mx-auto mb-4" style={{ color: "#3B82F6" }} />
                <h3 className="text-xl font-bold mb-2">Network Tools</h3>
                <p className="text-gray-400 text-sm">
                  BGP utilities, network analysis, and infrastructure management tools
                </p>
                <p className="text-sm mt-2" style={{ color: "#3B82F6" }}>
                  {getResourcesByCategory("network").length} tools
                </p>
              </div>

              <div
                className="text-center p-6 rounded-lg border transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: "rgba(16, 185, 129, 0.1)",
                  borderColor: "rgba(16, 185, 129, 0.3)",
                }}
              >
                <Code className="w-12 h-12 mx-auto mb-4" style={{ color: "#10B981" }} />
                <h3 className="text-xl font-bold mb-2">Development</h3>
                <p className="text-gray-400 text-sm">
                  API explorers, testing tools, and development utilities for blockchain
                </p>
                <p className="text-sm mt-2" style={{ color: "#10B981" }}>
                  {getResourcesByCategory("development").length} tools
                </p>
              </div>

              <div
                className="text-center p-6 rounded-lg border transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: "rgba(245, 158, 11, 0.1)",
                  borderColor: "rgba(245, 158, 11, 0.3)",
                }}
              >
                <Activity className="w-12 h-12 mx-auto mb-4" style={{ color: "#F59E0B" }} />
                <h3 className="text-xl font-bold mb-2">Monitoring</h3>
                <p className="text-gray-400 text-sm">
                  Network inspectors, health checkers, and real-time monitoring tools
                </p>
                <p className="text-sm mt-2" style={{ color: "#F59E0B" }}>
                  {getResourcesByCategory("monitoring").length} tools
                </p>
              </div>

              <div
                className="text-center p-6 rounded-lg border transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: "rgba(139, 92, 246, 0.1)",
                  borderColor: "rgba(139, 92, 246, 0.3)",
                }}
              >
                <Wrench className="w-12 h-12 mx-auto mb-4" style={{ color: "#8B5CF6" }} />
                <h3 className="text-xl font-bold mb-2">Utilities</h3>
                <p className="text-gray-400 text-sm">
                  Performance testing, latency measurement, and general-purpose tools
                </p>
                <p className="text-sm mt-2" style={{ color: "#8B5CF6" }}>
                  {getResourcesByCategory("utility").length} tools
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center">
            <div
              className="p-8 rounded-lg border"
              style={{
                backgroundColor: "rgba(9, 252, 245, 0.05)",
                borderColor: "#09fcf5",
              }}
            >
              <h3 className="text-2xl font-bold mb-4">Need a Custom Tool?</h3>
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                We're constantly developing new tools and utilities for the blockchain ecosystem. Have a specific need
                or idea for a tool? Let us know!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => (window.location.href = "/community")}
                  className="font-bold px-6 py-2 text-base"
                  style={{ backgroundColor: "#09fcf5", color: "#00181e" }}
                >
                  JOIN OUR COMMUNITY
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button
                  onClick={() => window.open("https://github.com/rotkonetworks", "_blank")}
                  variant="outline"
                  className="font-bold px-6 py-2 text-base"
                  style={{ borderColor: "#09fcf5", color: "#09fcf5" }}
                >
                  VIEW ON GITHUB
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
