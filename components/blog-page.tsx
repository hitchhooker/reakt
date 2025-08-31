"use client"

import { useState, useEffect, useMemo } from "react"
import Navigation from "./navigation"
import Footer from "./footer"
import RotkoLogo from "./rotko-logo"
import { Calendar, Clock, User, ArrowRight, Search, Rss } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { getAllPosts, getFeaturedPosts, getAllTags } from "../lib/blog"

export default function BlogPage() {
  const [displayText, setDisplayText] = useState("")
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const fullText = "BLOG.MD"

  // Get posts from markdown files
  const allPosts = getAllPosts()
  const featuredPosts = getFeaturedPosts(2) // Always show 2 most recent featured
  const allTags = getAllTags()

  // Search and filter logic
  const filteredPosts = useMemo(() => {
    let posts = allPosts

    // Filter by tag
    if (selectedTag) {
      posts = posts.filter((post) => post.tags.includes(selectedTag))
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      posts = posts.filter((post) => {
        return (
          post.title.toLowerCase().includes(query) ||
          post.excerpt.toLowerCase().includes(query) ||
          post.content.toLowerCase().includes(query) ||
          post.author.toLowerCase().includes(query) ||
          post.tags.some((tag) => tag.toLowerCase().includes(query))
        )
      })
    }

    return posts
  }, [allPosts, selectedTag, searchQuery])

  // Remove featured posts from regular posts to avoid duplication
  const regularPosts = filteredPosts.filter((post) => !post.featured)

  // Filter featured posts by search query too
  const searchFilteredFeaturedPosts = useMemo(() => {
    if (!searchQuery.trim()) return featuredPosts

    const query = searchQuery.toLowerCase()
    return featuredPosts.filter((post) => {
      return (
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query) ||
        post.tags.some((tag) => tag.toLowerCase().includes(query))
      )
    })
  }, [featuredPosts, searchQuery])

  useEffect(() => {
    // Typing animation for title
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getTagColor = (tag: string) => {
    const colors = {
      Infrastructure: "#09fcf5",
      DevOps: "#ff0080",
      Reliability: "#00ff80",
      Rust: "#ff8040",
      Blockchain: "#8040ff",
      Performance: "#40ff80",
      Networking: "#ff4080",
      BGP: "#80ff40",
      UX: "#4080ff",
      Web3: "#ff8080",
      Frontend: "#80ff80",
      Mobile: "#8080ff",
      "React Native": "#ff4040",
      Staking: "#40ff40",
    }
    return colors[tag as keyof typeof colors] || "#09fcf5"
  }

  const handlePostClick = (slug: string) => {
    // Navigate to individual post page
    window.location.href = `/blog/${slug}`
  }

  const clearFilters = () => {
    setSelectedTag(null)
    setSearchQuery("")
  }

  const totalResults = searchFilteredFeaturedPosts.length + regularPosts.length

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

      {/* Blog content */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-5xl lg:text-6xl font-bold font-mono tracking-wider mb-6" style={{ color: "#09fcf5" }}>
              {displayText}
              <span className="animate-pulse">|</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-mono">
              {">"} Loading articles.json... Technical insights, infrastructure deep-dives, and engineering stories from
              the Rotko Networks team.
            </p>
            <div className="mt-6 text-sm font-mono" style={{ color: "#09fcf5" }}>
              [SEARCH, FILTER BY TAGS, OR BROWSE ALL POSTS]
            </div>
          </div>

          {/* Search and RSS */}
          <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-center">
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-black border-gray-600 text-white font-mono"
                style={{ borderColor: "#09fcf5" }}
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open("/api/rss", "_blank")}
              className="font-mono"
              style={{ borderColor: "#09fcf5", color: "#09fcf5" }}
            >
              <Rss className="w-4 h-4 mr-2" />
              RSS FEED
            </Button>
          </div>

          {/* Search Results Info */}
          {(searchQuery || selectedTag) && (
            <div className="mb-8 text-center">
              <div
                className="inline-block px-4 py-2 rounded border font-mono text-sm"
                style={{
                  backgroundColor: "rgba(9, 252, 245, 0.1)",
                  borderColor: "#09fcf5",
                  color: "#09fcf5",
                }}
              >
                {">"} Found {totalResults} post{totalResults !== 1 ? "s" : ""}
                {searchQuery && ` matching "${searchQuery}"`}
                {selectedTag && ` tagged with "${selectedTag}"`}
                <Button
                  variant="link"
                  size="sm"
                  onClick={clearFilters}
                  className="ml-2 p-0 h-auto font-mono underline"
                  style={{ color: "#09fcf5" }}
                >
                  [CLEAR]
                </Button>
              </div>
            </div>
          )}

          {/* Tag Filter */}
          <div className="mb-12">
            <div className="flex flex-wrap justify-center gap-2">
              <Button
                variant={selectedTag === null ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTag(null)}
                className="font-mono text-xs"
                style={
                  selectedTag === null
                    ? { backgroundColor: "#09fcf5", color: "#000000" }
                    : { borderColor: "#09fcf5", color: "#09fcf5" }
                }
              >
                ALL
              </Button>
              {allTags.map((tag) => (
                <Button
                  key={tag}
                  variant={selectedTag === tag ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTag(tag)}
                  className="font-mono text-xs"
                  style={
                    selectedTag === tag
                      ? { backgroundColor: getTagColor(tag), color: "#000000" }
                      : { borderColor: getTagColor(tag), color: getTagColor(tag) }
                  }
                >
                  {tag.toUpperCase()}
                </Button>
              ))}
            </div>
          </div>

          {/* Featured Posts - Show only if no search/filter or if featured posts match */}
          {searchFilteredFeaturedPosts.length > 0 && !selectedTag && (
            <div className="mb-16">
              <h3 className="text-2xl font-bold font-mono mb-8" style={{ color: "#09fcf5" }}>
                FEATURED.POSTS
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                {searchFilteredFeaturedPosts.map((post) => (
                  <Card
                    key={post.slug}
                    className="border-2 transition-all duration-300 hover:scale-105 cursor-pointer"
                    style={{
                      backgroundColor: "rgba(9, 252, 245, 0.05)",
                      borderColor: "#09fcf5",
                      boxShadow: `0 0 20px rgba(9, 252, 245, 0.2)`,
                    }}
                    onClick={() => handlePostClick(post.slug)}
                  >
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between mb-3">
                        <Badge className="font-mono text-xs" style={{ backgroundColor: "#09fcf5", color: "#000000" }}>
                          FEATURED
                        </Badge>
                        <div className="flex flex-wrap gap-1">
                          {post.tags.slice(0, 2).map((tag) => (
                            <Badge
                              key={tag}
                              variant="outline"
                              className="font-mono text-xs"
                              style={{ borderColor: getTagColor(tag), color: getTagColor(tag) }}
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <h4 className="text-xl font-bold text-white mb-3 leading-tight">{post.title}</h4>
                      <p className="text-gray-300 text-sm leading-relaxed">{post.excerpt}</p>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-between text-xs text-gray-400 font-mono">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <User className="w-3 h-3" />
                            <span>{post.author}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{formatDate(post.date)}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4" style={{ color: "#09fcf5" }} />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Regular Posts */}
          {regularPosts.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold font-mono mb-8" style={{ color: "#09fcf5" }}>
                {searchQuery || selectedTag ? "SEARCH.RESULTS" : "ALL.POSTS"}
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularPosts.map((post) => (
                  <Card
                    key={post.slug}
                    className="border transition-all duration-300 hover:scale-105 cursor-pointer"
                    style={{
                      backgroundColor: "rgba(0, 0, 0, 0.3)",
                      borderColor: "rgba(9, 252, 245, 0.3)",
                    }}
                    onClick={() => handlePostClick(post.slug)}
                  >
                    <CardHeader className="pb-4">
                      <div className="flex flex-wrap gap-1 mb-3">
                        {post.tags.slice(0, 2).map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="font-mono text-xs"
                            style={{ borderColor: getTagColor(tag), color: getTagColor(tag) }}
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <h4 className="text-lg font-bold text-white mb-2 leading-tight">{post.title}</h4>
                      <p className="text-gray-300 text-sm leading-relaxed">{post.excerpt}</p>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-between text-xs text-gray-400 font-mono">
                        <div className="flex items-center space-x-2">
                          <span>{post.author}</span>
                          <span>•</span>
                          <span>{formatDate(post.date)}</span>
                        </div>
                        <span>{post.readTime}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* No Results */}
          {totalResults === 0 && (searchQuery || selectedTag) && (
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
                <p className="text-gray-300 mb-4">{">"} No posts match your search criteria</p>
                <Button
                  onClick={clearFilters}
                  style={{ backgroundColor: "#09fcf5", color: "#000000" }}
                  className="font-mono"
                >
                  CLEAR FILTERS
                </Button>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="mt-20 text-center">
            <div
              className="inline-block p-4 rounded border font-mono text-sm"
              style={{
                backgroundColor: "rgba(9, 252, 245, 0.1)",
                borderColor: "#09fcf5",
                color: "#09fcf5",
              }}
            >
              {">"} EOF: Stay tuned for more technical insights and infrastructure stories.
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
