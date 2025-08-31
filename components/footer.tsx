"use client"

import { useEffect, useState } from "react"
import { Twitter, Github, Mail } from "lucide-react"
import RotkoLogo from "./rotko-logo"

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2025) // Fallback year

  useEffect(() => {
    // Get current year on client side
    setCurrentYear(new Date().getFullYear())
  }, [])

  return (
    <footer className="border-t border-slate-800 py-12" style={{ backgroundColor: "#00181e" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo */}
          <div className="flex items-center">
            <RotkoLogo width={120} height={36} />
          </div>

          {/* Links */}
          <div className="flex justify-center">
            <div className="flex space-x-8 text-sm">
              <a href="#" className="text-gray-400 hover:opacity-80 transition-opacity" style={{ color: "#09fcf5" }}>
                Privacy
              </a>
              <a href="#" className="text-gray-400 hover:opacity-80 transition-opacity" style={{ color: "#09fcf5" }}>
                Terms
              </a>
              <a
                href="#community"
                className="text-gray-400 hover:opacity-80 transition-opacity"
                style={{ color: "#09fcf5" }}
              >
                Community
              </a>
            </div>
          </div>

          {/* Social */}
          <div className="flex justify-end space-x-4">
            <a
              href="http://x.com/rotkonetworks"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:opacity-80 transition-opacity"
              style={{ color: "#09fcf5" }}
              aria-label="Twitter/X"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/rotkonetworks"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:opacity-80 transition-opacity"
              style={{ color: "#09fcf5" }}
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="mailto:hq@rotko.net"
              className="text-gray-400 hover:opacity-80 transition-opacity"
              style={{ color: "#09fcf5" }}
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800 text-center">
          <p className="text-gray-500 text-sm">© {currentYear} Rotko Networks. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
