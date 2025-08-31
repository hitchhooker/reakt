"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { getAllNetworks } from "../lib/networks-data"

export default function Navigation() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const networks = getAllNetworks()

  const handleMouseEnter = (dropdown: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setActiveDropdown(dropdown)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null)
    }, 150)
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const navItems = [
    {
      label: "Software",
      key: "software",
      items: [
        {
          name: "W3REG.org",
          href: "https://w3reg.org",
          description: "Decentralized identity registrar",
          external: true,
        },
      ],
    },
    {
      label: "Services",
      key: "services",
      items: [
        {
          name: "Staking Services",
          href: "/networks",
          description: "Professional validator services",
          subItems: networks.slice(0, 6).map((network) => ({
            name: network.name,
            href: `/networks/${network.id}`,
          })),
        },
        {
          name: "RPC Endpoints",
          href: "/endpoints",
          description: "High-performance blockchain APIs",
        },
      ],
    },
    {
      label: "Company",
      key: "company",
      items: [
        { name: "About", href: "/about", description: "Our story and mission" },
        { name: "Blog", href: "/blog", description: "Technical insights and updates" },
        { name: "Team", href: "/team", description: "Meet our engineers" },
        { name: "Contact", href: "/contact", description: "Get in touch" },
        { name: "Community", href: "/community", description: "Join our community" },
      ],
    },
  ]

  return (
    <nav className="flex items-center space-x-8" role="navigation">
      {navItems.map((item) => (
        <div
          key={item.key}
          className="relative"
          onMouseEnter={() => handleMouseEnter(item.key)}
          onMouseLeave={handleMouseLeave}
        >
          <button
            className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors py-2 focus:outline-none focus:ring-2 focus:ring-[#09fcf5] focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg px-2"
            aria-expanded={activeDropdown === item.key}
            aria-haspopup="true"
          >
            <span className="font-medium">{item.label}</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === item.key ? "rotate-180" : ""}`}
            />
          </button>

          {/* Dropdown Menu */}
          {activeDropdown === item.key && (
            <div className="absolute top-full left-0 mt-2 w-80 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-50 py-2">
              {item.items.map((subItem, index) => (
                <div key={index}>
                  <Link
                    href={subItem.href}
                    target={subItem.external ? "_blank" : undefined}
                    rel={subItem.external ? "noopener noreferrer" : undefined}
                    className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-slate-700/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#09fcf5] focus:ring-inset"
                  >
                    <div className="font-medium">{subItem.name}</div>
                    <div className="text-sm text-gray-400 mt-1">{subItem.description}</div>
                  </Link>

                  {/* Sub-items for Staking Services */}
                  {subItem.subItems && (
                    <div className="ml-4 border-l border-slate-600 pl-4 py-2">
                      <div className="grid grid-cols-2 gap-1">
                        {subItem.subItems.map((networkItem, networkIndex) => (
                          <Link
                            key={networkIndex}
                            href={networkItem.href}
                            className="block px-2 py-1 text-xs text-gray-400 hover:text-gray-300 transition-colors rounded"
                          >
                            {networkItem.name}
                          </Link>
                        ))}
                      </div>
                      <Link
                        href="/networks"
                        className="block px-2 py-1 text-xs text-[#09fcf5] hover:text-white transition-colors mt-2"
                      >
                        View All Networks →
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Resources - Direct Link */}
      <Link
        href="/resources"
        className="text-gray-300 hover:text-white transition-colors font-medium py-2 px-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#09fcf5] focus:ring-offset-2 focus:ring-offset-slate-900"
      >
        Resources
      </Link>
    </nav>
  )
}
