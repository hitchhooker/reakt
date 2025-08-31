"use client"

import { useEffect, useState } from "react"
import Navigation from "./navigation"
import Footer from "./footer"
import RotkoLogo from "./rotko-logo"
import { Calendar, Clock, User, ArrowLeft, Tag } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getPostBySlug, type BlogPost } from "../lib/blog"
import { parseMarkdown } from "../lib/markdown"

interface BlogPostPageProps {
  slug: string
}

export default function BlogPostPage({ slug }: BlogPostPageProps) {
  const [post, setPost] = useState<BlogPost | null>(null)
  const [displayText, setDisplayText] = useState("")
  const [renderedContent, setRenderedContent] = useState("")

  useEffect(() => {
    const foundPost = getPostBySlug(slug)
    setPost(foundPost || null)

    if (foundPost) {
      // Render markdown content
      setRenderedContent(parseMarkdown(foundPost.content))

      // Typing animation for title
      let currentIndex = 0
      const typingInterval = setInterval(() => {
        if (currentIndex <= foundPost.title.length) {
          setDisplayText(foundPost.title.slice(0, currentIndex))
          currentIndex++
        } else {
          clearInterval(typingInterval)
        }
      }, 50)

      return () => clearInterval(typingInterval)
    }
  }, [slug])

  if (!post) {
    return (
      <div className="min-h-screen text-white flex items-center justify-center" style={{ backgroundColor: "#00181e" }}>
        <div className="text-center font-mono">
          <h1 className="text-4xl font-bold mb-4" style={{ color: "#09fcf5" }}>
            404.ERROR
          </h1>
          <p className="text-gray-300 mb-6">{">"} Blog post not found</p>
          <Button
            onClick={() => (window.location.href = "/blog")}
            style={{ backgroundColor: "#09fcf5", color: "#000000" }}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Button>
        </div>
      </div>
    )
  }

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

      {/* Blog Post Content */}
      <article className="py-24 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <div className="mb-8">
            <Button
              onClick={() => (window.location.href = "/blog")}
              variant="outline"
              className="font-mono"
              style={{ borderColor: "#09fcf5", color: "#09fcf5" }}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              BACK.TO.BLOG
            </Button>
          </div>

          {/* Post Header */}
          <header className="mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold font-mono mb-6 leading-tight" style={{ color: "#09fcf5" }}>
              {displayText}
              <span className="animate-pulse">|</span>
            </h1>

            {/* Post Meta */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400 font-mono mb-6">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(post.date)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {post.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="font-mono text-xs"
                  style={{ borderColor: getTagColor(tag), color: getTagColor(tag) }}
                >
                  <Tag className="w-3 h-3 mr-1" />
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Excerpt */}
            <p
              className="text-xl text-gray-300 leading-relaxed font-mono border-l-4 pl-6"
              style={{ borderColor: "#09fcf5" }}
            >
              {post.excerpt}
            </p>
          </header>

          {/* Post Content - Rendered Markdown */}
          <div
            className="prose prose-invert prose-lg max-w-none font-mono leading-relaxed text-gray-300"
            dangerouslySetInnerHTML={{ __html: renderedContent }}
          />

          {/* Footer */}
          <footer className="mt-16 pt-8 border-t border-gray-700">
            <div className="text-center">
              <div
                className="inline-block p-4 rounded border font-mono text-sm"
                style={{
                  backgroundColor: "rgba(9, 252, 245, 0.1)",
                  borderColor: "#09fcf5",
                  color: "#09fcf5",
                }}
              >
                {">"} EOF: Thanks for reading! More posts coming soon.
              </div>
            </div>
          </footer>
        </div>
      </article>

      <Footer />
    </div>
  )
}
