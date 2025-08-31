"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronDown, ChevronRight, X } from "lucide-react"
import { getAllNetworks } from "../lib/networks-data"

interface MobileMenuProps {
  isOpen: boolean
  onToggle: () => void
}

export default function MobileMenu({ isOpen, onToggle }: MobileMenuProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const networks = getAllNetworks()

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  const handleLinkClick = () => {
    onToggle()
    setExpandedSection(null)
  }

  if (!isVisible) return null

  return (
    <div
      className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onToggle} aria-hidden="true" />

      {/* Menu Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-slate-900 border-l border-slate-700 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <span className="text-white font-bold text-lg">Menu</span>
          <button
            onClick={onToggle}
            className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg focus:outline-none focus:ring-2 focus:ring-[#09fcf5]"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Menu Content */}
        <nav className="p-4 space-y-2 overflow-y-auto h-full pb-20" role="navigation">
          {/* Software Section */}
          <div>
            <button
              onClick={() => toggleSection("software")}
              className="flex items-center justify-between w-full text-left text-white hover:text-[#09fcf5] transition-colors py-3 px-2 rounded-lg hover:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-[#09fcf5]"
              aria-expanded={expandedSection === "software"}
            >
              <span className="font-medium">Software</span>
              {expandedSection === "software" ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
            {expandedSection === "software" && (
              <div className="ml-4 mt-2 space-y-1">
                <Link
                  href="https://w3reg.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-gray-300 hover:text-white transition-colors py-2 px-2 rounded hover:bg-slate-800/30"
                  onClick={handleLinkClick}
                >
                  W3REG.org
                  <span className="block text-xs text-gray-500 mt-1">Identity Registrar</span>
                </Link>
              </div>
            )}
          </div>

          {/* Services Section */}
          <div>
            <button
              onClick={() => toggleSection("services")}
              className="flex items-center justify-between w-full text-left text-white hover:text-[#09fcf5] transition-colors py-3 px-2 rounded-lg hover:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-[#09fcf5]"
              aria-expanded={expandedSection === "services"}
            >
              <span className="font-medium">Services</span>
              {expandedSection === "services" ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
            {expandedSection === "services" && (
              <div className="ml-4 mt-2 space-y-2">
                <div>
                  <Link
                    href="/networks"
                    className="block text-sm text-gray-300 hover:text-white transition-colors py-2 px-2 rounded hover:bg-slate-800/30 font-medium"
                    onClick={handleLinkClick}
                  >
                    Staking Services
                  </Link>
                  <div className="ml-4 mt-1 space-y-1">
                    {networks.slice(0, 4).map((network) => (
                      <Link
                        key={network.id}
                        href={`/networks/${network.id}`}
                        className="block text-xs text-gray-400 hover:text-gray-300 transition-colors py-1 px-2 rounded hover:bg-slate-800/20"
                        onClick={handleLinkClick}
                      >
                        {network.name}
                      </Link>
                    ))}
                    <Link
                      href="/networks"
                      className="block text-xs text-[#09fcf5] hover:text-white transition-colors py-1 px-2 rounded hover:bg-slate-800/20"
                      onClick={handleLinkClick}
                    >
                      View All Networks →
                    </Link>
                  </div>
                </div>
                <Link
                  href="/endpoints"
                  className="block text-sm text-gray-300 hover:text-white transition-colors py-2 px-2 rounded hover:bg-slate-800/30 font-medium"
                  onClick={handleLinkClick}
                >
                  RPC Endpoints
                </Link>
              </div>
            )}
          </div>

          {/* Company Section */}
          <div>
            <button
              onClick={() => toggleSection("company")}
              className="flex items-center justify-between w-full text-left text-white hover:text-[#09fcf5] transition-colors py-3 px-2 rounded-lg hover:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-[#09fcf5]"
              aria-expanded={expandedSection === "company"}
            >
              <span className="font-medium">Company</span>
              {expandedSection === "company" ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
            {expandedSection === "company" && (
              <div className="ml-4 mt-2 space-y-1">
                <Link
                  href="/about"
                  className="block text-sm text-gray-300 hover:text-white transition-colors py-2 px-2 rounded hover:bg-slate-800/30"
                  onClick={handleLinkClick}
                >
                  About
                </Link>
                <Link
                  href="/blog"
                  className="block text-sm text-gray-300 hover:text-white transition-colors py-2 px-2 rounded hover:bg-slate-800/30"
                  onClick={handleLinkClick}
                >
                  Blog
                </Link>
                <Link
                  href="/team"
                  className="block text-sm text-gray-300 hover:text-white transition-colors py-2 px-2 rounded hover:bg-slate-800/30"
                  onClick={handleLinkClick}
                >
                  Team
                </Link>
                <Link
                  href="/contact"
                  className="block text-sm text-gray-300 hover:text-white transition-colors py-2 px-2 rounded hover:bg-slate-800/30"
                  onClick={handleLinkClick}
                >
                  Contact
                </Link>
                <Link
                  href="/community"
                  className="block text-sm text-gray-300 hover:text-white transition-colors py-2 px-2 rounded hover:bg-slate-800/30"
                  onClick={handleLinkClick}
                >
                  Community
                </Link>
              </div>
            )}
          </div>

          {/* Resources */}
          <Link
            href="/resources"
            className="block text-white hover:text-[#09fcf5] transition-colors py-3 px-2 rounded-lg hover:bg-slate-800/50 font-medium"
            onClick={handleLinkClick}
          >
            Resources
          </Link>
        </nav>
      </div>
    </div>
  )
}
