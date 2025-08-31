"use client"

import React from "react"
import { useState } from "react"
import Navigation from "./navigation"
import Footer from "./footer"
import RotkoLogo from "./rotko-logo"
import { Mail, MessageSquare, Send, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactPage() {
  const [displayText, setDisplayText] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const fullText = "CONTACT.NOC"

  // Typing animation
  React.useEffect(() => {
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setSubmitStatus("success")
      setFormData({ name: "", email: "", subject: "", message: "" })
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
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

      {/* Contact content */}
      <section className="py-12 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold font-mono tracking-wider mb-4" style={{ color: "#09fcf5" }}>
              {displayText}
              <span className="animate-pulse">|</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed font-mono">
              {">"} Get in touch with our Network Operations Center. We're here to help with technical support,
              partnerships, and general inquiries.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold font-mono mb-6" style={{ color: "#09fcf5" }}>
                  {">"} DIRECT_CONTACT
                </h3>
                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex items-start space-x-4">
                    <div
                      className="p-3 rounded-lg"
                      style={{
                        backgroundColor: "rgba(9, 252, 245, 0.1)",
                        border: "1px solid rgba(9, 252, 245, 0.3)",
                      }}
                    >
                      <Mail className="w-6 h-6" style={{ color: "#09fcf5" }} />
                    </div>
                    <div>
                      <h4 className="font-mono font-bold text-white mb-1">Network Operations Center</h4>
                      <a href="mailto:noc@rotko.net" className="font-mono hover:underline" style={{ color: "#09fcf5" }}>
                        noc@rotko.net
                      </a>
                      <p className="text-sm text-gray-400 mt-1">
                        Technical support, network issues, and infrastructure inquiries
                      </p>
                    </div>
                  </div>

                  {/* Matrix Chat */}
                  <div className="flex items-start space-x-4">
                    <div
                      className="p-3 rounded-lg"
                      style={{
                        backgroundColor: "rgba(9, 252, 245, 0.1)",
                        border: "1px solid rgba(9, 252, 245, 0.3)",
                      }}
                    >
                      <MessageSquare className="w-6 h-6" style={{ color: "#09fcf5" }} />
                    </div>
                    <div>
                      <h4 className="font-mono font-bold text-white mb-1">Real-time Chat</h4>
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-mono" style={{ color: "#09fcf5" }}>
                          matrix.rotko.net
                        </span>
                        <a
                          href="/community"
                          className="inline-flex items-center space-x-1 text-sm hover:underline"
                          style={{ color: "#09fcf5" }}
                        >
                          <span>Join Chat</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <p className="text-sm text-gray-400">
                        Connect instantly via our Matrix homeserver - no registration required
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Response Times */}
              <div
                className="p-6 rounded-lg"
                style={{
                  backgroundColor: "rgba(9, 252, 245, 0.05)",
                  border: "1px solid rgba(9, 252, 245, 0.2)",
                }}
              >
                <h4 className="font-mono font-bold mb-4" style={{ color: "#09fcf5" }}>
                  {">"} RESPONSE_TIMES
                </h4>
                <div className="space-y-2 font-mono text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Critical Issues:</span>
                    <span className="text-white">{"< 1 hour"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">General Support:</span>
                    <span className="text-white">{"< 24 hours"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Matrix Chat:</span>
                    <span style={{ color: "#09fcf5" }}>Real-time</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h3 className="text-2xl font-bold font-mono mb-6" style={{ color: "#09fcf5" }}>
                {">"} SEND_MESSAGE
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-mono font-bold text-white mb-2">
                      Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="font-mono bg-black/50 border-gray-600 text-white focus:border-[#09fcf5] focus:ring-[#09fcf5]"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-mono font-bold text-white mb-2">
                      Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="font-mono bg-black/50 border-gray-600 text-white focus:border-[#09fcf5] focus:ring-[#09fcf5]"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-mono font-bold text-white mb-2">
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="font-mono bg-black/50 border-gray-600 text-white focus:border-[#09fcf5] focus:ring-[#09fcf5]"
                    placeholder="Brief description of your inquiry"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-mono font-bold text-white mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="font-mono bg-black/50 border-gray-600 text-white focus:border-[#09fcf5] focus:ring-[#09fcf5] resize-none"
                    placeholder="Detailed description of your request or question..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full font-mono text-lg py-3 flex items-center justify-center space-x-2"
                  style={{
                    backgroundColor: "#09fcf5",
                    color: "#000000",
                  }}
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </Button>

                {/* Status Messages */}
                {submitStatus === "success" && (
                  <div
                    className="p-4 rounded-lg font-mono text-sm"
                    style={{
                      backgroundColor: "rgba(0, 255, 0, 0.1)",
                      border: "1px solid rgba(0, 255, 0, 0.3)",
                      color: "#00ff00",
                    }}
                  >
                    ✓ Message sent successfully! We'll get back to you soon.
                  </div>
                )}

                {submitStatus === "error" && (
                  <div
                    className="p-4 rounded-lg font-mono text-sm"
                    style={{
                      backgroundColor: "rgba(255, 0, 0, 0.1)",
                      border: "1px solid rgba(255, 0, 0, 0.3)",
                      color: "#ff4444",
                    }}
                  >
                    ✗ Failed to send message. Please try again or contact us directly at noc@rotko.net
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Embedded Matrix Client */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold font-mono mb-6 text-center" style={{ color: "#09fcf5" }}>
              {">"} LIVE_CHAT
            </h3>
            <div className="max-w-4xl mx-auto">
              <div
                className="rounded-lg overflow-hidden"
                style={{
                  border: "2px solid #09fcf5",
                  boxShadow: "0 0 20px rgba(9, 252, 245, 0.3)",
                }}
              >
                <iframe
                  src="https://client.matrix.rotko.net"
                  className="w-full h-96 md:h-[500px]"
                  title="Matrix Chat Client"
                  allow="microphone; camera; encrypted-media; autoplay"
                />
              </div>
              <p className="text-center text-sm text-gray-400 mt-4 font-mono">
                {">"} Connect as guest - no registration required | Powered by Matrix Protocol
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
