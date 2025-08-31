"use client"

import { useState, useEffect } from "react"
import Navigation from "./navigation"
import Footer from "./footer"
import RotkoLogo from "./rotko-logo"
import TeamCard from "./team-card"

const teamData = {
  team: [
    {
      name: "Tommi",
      title: "Chief Executive Operator",
      description:
        "Two decades building systems that don't break when they meet reality. Got tired of SEA telecom monopolies throttling connections, so learned BGP and OSPF to route around the problem. Post-Snowden, decided corporate surveillance was getting out of hand and founded Rotko to build infrastructure that users actually own. Previously scaled hosting infrastructure from garage servers to handling ridiculous traffic spikes. Believes good engineering beats marketing budgets.",
      image: "tommi.webp",
      location: "Southeast Asia",
      github: "https://github.com/orgs/rotkonetworks/people/hitchhooker",
      linkedin: "https://www.linkedin.com/in/tomminiemi",
      setup: {
        editor: "neovim",
        os: "NixOS",
        de: "bspwm",
        shell: "zsh",
      },
    },
    {
      name: "Yass",
      title: "Backend Developer",
      description:
        "Rust purist who thinks garbage collectors are admissions of defeat. Contributes to tokio ecosystem and audio processing crates when not building systems that handle network partitions gracefully. Runs NixOS because debugging deployment differences is a waste of time. Built terminal apps that somehow make complex tasks feel simple. Currently optimizing database queries that were 'fast enough' until they weren't.",
      image: "yass.webp",
      location: "Mediterranean",
      github: "https://github.com/orgs/rotkonetworks/people/yassinebenarbia",
      setup: {
        editor: "neovim",
        os: "NixOS",
        de: "hyprland/niri",
        shell: "zsh",
      },
    },
    {
      name: "Al",
      title: "DevOps Engineer",
      description:
        "Reformed mathematician who discovered that infrastructure problems have more elegant solutions than abstract algebra. Wrote vim macros so powerful they're basically a DSL for deployment. Treats monitoring dashboards like theorem proofs - everything must be provable and minimal. Currently automating the last manual process in the company, which happens to be his own job. Deploys to production on Fridays just to prove the monitoring works.",
      image: "al.webp",
      location: "Southeast Asia",
      github: "https://github.com/orgs/rotkonetworks/people/Catopish",
      setup: {
        editor: "neovim",
        os: "Arch Linux",
        de: "bspwm",
        shell: "zsh",
      },
    },
    {
      name: "Walt",
      title: "Frontend Developer",
      description:
        "TypeScript wizard who makes blockchain complexity disappear behind clean interfaces. Built DEX frontends that stayed responsive during gas fee chaos and market crashes. Automates deployment pipelines so thoroughly that pushing to main is basically meditation. Solves browser compatibility issues that other devs didn't know existed. Makes Web3 feel like Web2 but with better privacy guarantees.",
      image: "walt.webp",
      location: "Pacific Coast",
      github: "https://github.com/71walceli",
      setup: {
        editor: "vscode",
        os: "Ubuntu",
        de: "GNOME",
        shell: "bash",
      },
    },
    {
      name: "Allan",
      title: "Fullstack Developer",
      description:
        "Brazilian developer who stars Jetpack Compose chart libraries and Rust components like he's building a wishlist for the perfect stack. Contributes to company's identity registrar and peering infrastructure while somehow finding time to explore everything from Android memory leak detection to terminal emulators. Part-time contributor who ships more features than most full-timers. Has an eye for UI libraries that actually work across different screen sizes and network conditions.",
      image: "allan.webp",
      location: "South America",
      github: "https://github.com/orgs/rotkonetworks/people/allanveloso",
      setup: {
        editor: "android_studio",
        os: "Windows",
        de: "Windows 11",
        shell: "wsl",
      },
    },
    {
      name: "Mikko",
      title: "Advisor",
      description:
        "Over 40 years of technical experience spanning all layers from hardware programming to application interfaces. Started at Nokia Mobile Phones in the mid-1980s, hand-writing UI in NEC Assembly without compilers and inventing the menu buttons on mobile displays - a feature now ubiquitous in mobile interfaces. Served as IT Manager at University of Turku, managing complete infrastructure including datacenter upgrades, WLAN, network topology, and private cloud services. Deep expertise in everything from Novell NetWare to modern networking makes him invaluable for building robust Internet infrastructure at Rotko Networks.",
      image: "mikko.webp",
      location: "Nordic",
      github: "https://github.com/mikko-nokia",
      linkedin: "https://www.linkedin.com/in/mniemi/",
      setup: {
        editor: "notepad",
        os: "Windows",
        de: "Windows 11",
        shell: "cmd",
      },
    },
  ],
}

export default function TeamPage() {
  const [displayText, setDisplayText] = useState("")
  const [isPageLoaded, setIsPageLoaded] = useState(false)
  const fullText = "TEAM.EXE"

  useEffect(() => {
    // Preload all team images
    const preloadImages = async () => {
      const imagePromises = teamData.team.map((member) => {
        return new Promise((resolve, reject) => {
          const img = new window.Image()
          img.onload = resolve
          img.onerror = resolve // Don't fail the whole page if one image fails
          img.src = `/images/team/${member.image}`
        })
      })

      try {
        await Promise.all(imagePromises)
      } catch (error) {
        console.log("Some images failed to preload, but continuing...")
      }

      setIsPageLoaded(true)
    }

    preloadImages()

    // Start typing animation
    let currentIndex = 0
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(typingInterval)
      }
    }, 150) // Slightly faster typing for longer text

    return () => clearInterval(typingInterval)
  }, [])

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

      {/* Team content */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <div className="relative inline-block">
              <h2 className="text-5xl lg:text-6xl font-bold font-mono tracking-wider mb-6" style={{ color: "#09fcf5" }}>
                {displayText}
                <span className="animate-pulse">|</span>
              </h2>
            </div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-mono">
              {">"} Loading crew.proto... Systems engineers who build proactive infrastructure that doesn't break when
              reality hits.
            </p>
            <div className="mt-6 text-sm font-mono" style={{ color: "#09fcf5" }}>
              [CLICK CARDS TO VIEW SYSTEM.CONFIG]
            </div>
          </div>

          {/* Team Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
            {teamData.team.map((member, index) => (
              <div
                key={member.name}
                className="transform transition-all duration-300 hover:scale-105"
                style={{
                  animation: `float 3s ease-in-out infinite ${index * 0.5}s`,
                }}
              >
                <TeamCard member={member} index={index} />
              </div>
            ))}
          </div>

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
              {">"} EOF: All systems operational. Ready for next challenge.
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
