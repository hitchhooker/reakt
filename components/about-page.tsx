"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { Shield, Globe, Network, Lock, Users, Layers, ArrowRight, ChevronDown, Router } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Navigation from "./navigation"
import Footer from "./footer"
import RotkoLogo from "./rotko-logo"
import InfrastructureStats from "./infrastructure-stats"
import RackDiagram from "@/components/rack-diagram"
import { rackConfiguration } from "@/lib/rack-config"

export default function AboutPage() {
  const [displayText, setDisplayText] = useState("")
  const [activeTab, setActiveTab] = useState("mission")
  const [isInfrastructureVisible, setIsInfrastructureVisible] = useState(false)
  const infrastructureRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll()
  const fullText = "ABOUT.ROTKO"

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 0.8, 0])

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

  useEffect(() => {
    if (typeof window !== "undefined" && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setIsInfrastructureVisible(true)
            observer.disconnect()
          }
        },
        { threshold: 0.1 },
      )
      if (infrastructureRef.current) {
        observer.observe(infrastructureRef.current)
      }
      return () => observer.disconnect()
    }
  }, [])

  const scrollToInfrastructure = () => {
    infrastructureRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen text-white" style={{ backgroundColor: "#00181e" }}>
      <header className="flex items-center justify-between px-6 py-6 lg:px-12 relative">
        <div className="flex items-center">
          <a href="/">
            <RotkoLogo width={180} height={54} />
          </a>
        </div>
        <Navigation />
      </header>

      <section className="relative min-h-[60vh] flex items-center px-6 lg:px-12 py-24 overflow-hidden">
        <motion.div className="absolute inset-0 z-0 opacity-20" style={{ y: y1, opacity }} aria-hidden="true">
          <div
            className="absolute top-20 left-[10%] w-64 h-64 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(9, 252, 245, 0.3) 0%, rgba(9, 252, 245, 0) 70%)" }}
          ></div>
          <div
            className="absolute top-40 right-[15%] w-96 h-96 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(9, 252, 245, 0.2) 0%, rgba(9, 252, 245, 0) 70%)" }}
          ></div>
          <div
            className="absolute bottom-20 left-[30%] w-80 h-80 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(9, 252, 245, 0.15) 0%, rgba(9, 252, 245, 0) 70%)" }}
          ></div>
        </motion.div>
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="space-y-8">
            <div>
              <h1
                className="text-5xl lg:text-7xl font-bold tracking-tight leading-tight mb-6"
                style={{ color: "#09fcf5" }}
              >
                {displayText}
                <span className="animate-pulse">|</span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-300 leading-relaxed">
                Infrastructure that doesn't compromise. Built for a world where privacy isn't negotiable and centralized
                control is the exception, not the rule.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={scrollToInfrastructure}
                className="font-bold px-8 py-4 text-lg border-0 h-auto"
                style={{ backgroundColor: "#09fcf5", color: "#00181e" }}
              >
                EXPLORE INFRASTRUCTURE
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-12 relative">
        <div className="max-w-7xl mx-auto">
          <Tabs defaultValue="mission" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="bg-black border border-gray-700 p-1">
                <TabsTrigger
                  value="mission"
                  className="data-[state=active]:bg-[#09fcf5] data-[state=active]:text-black px-6"
                >
                  Mission
                </TabsTrigger>
                <TabsTrigger
                  value="story"
                  className="data-[state=active]:bg-[#09fcf5] data-[state=active]:text-black px-6"
                >
                  Story
                </TabsTrigger>
                <TabsTrigger
                  value="principles"
                  className="data-[state=active]:bg-[#09fcf5] data-[state=active]:text-black px-6"
                >
                  Principles
                </TabsTrigger>
                <TabsTrigger
                  value="team"
                  className="data-[state=active]:bg-[#09fcf5] data-[state=active]:text-black px-6"
                >
                  Team
                </TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="mission" className="mt-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-6" style={{ color: "#09fcf5" }}>
                  Building Infrastructure That Doesn't Suck
                </h2>
                <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                  <p>
                    Most infrastructure is built backwards. Security bolted on as an afterthought. Privacy treated as
                    optional. Users reduced to products. We're fixing that.
                  </p>
                  <p>
                    Rotko Networks builds infrastructure where security isn't negotiable, privacy is fundamental, and
                    users actually control their data. No surveillance capitalism. No single points of failure. No
                    trusting us because we said so.
                  </p>
                  <p>
                    We operate on the assumption that everything will be attacked, everything will fail, and governments
                    will overreach. Our systems are designed to work anyway.
                  </p>
                </div>
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Lock className="w-6 h-6" style={{ color: "#09fcf5" }} />
                      <h3 className="text-xl font-bold">Security by Design</h3>
                    </div>
                    <p className="text-gray-400">
                      Defense in depth. Multiple independent security layers. Assume breach, design for containment.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Shield className="w-6 h-6" style={{ color: "#09fcf5" }} />
                      <h3 className="text-xl font-bold">Fault Tolerance</h3>
                    </div>
                    <p className="text-gray-400">
                      Everything fails. Plan for it. Build systems that degrade gracefully and recover automatically.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Users className="w-6 h-6" style={{ color: "#09fcf5" }} />
                      <h3 className="text-xl font-bold">User Sovereignty</h3>
                    </div>
                    <p className="text-gray-400">
                      Users own their data. Period. No backdoors, no surveillance, no "trust us" bullshit.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Globe className="w-6 h-6" style={{ color: "#09fcf5" }} />
                      <h3 className="text-xl font-bold">Jurisdictional Diversity</h3>
                    </div>
                    <p className="text-gray-400">
                      Distributed across multiple jurisdictions. No single government can shut us down.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="story" className="mt-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-6" style={{ color: "#09fcf5" }}>
                  How We Got Here
                </h2>
                <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                  <p>
                    Started running nodes in 2021 on cloud providers. Quickly realized that "decentralized"
                    infrastructure running on AWS isn't actually decentralized. It's just centralized with extra steps
                    and worse security.
                  </p>
                  <p>
                    2022: Moved to local operations. Better, but still limited by residential internet and single points
                    of failure. Started planning proper infrastructure.
                  </p>
                  <p>
                    2023: First datacenter deployment. Real hardware, real redundancy, real security. No more trusting
                    cloud providers with critical infrastructure.
                  </p>
                  <p>
                    2024: Acquired ASN 142108. Now we control our own routing, peering relationships, and network paths.
                    True infrastructure independence.
                  </p>
                  <p>
                    Today: Multi-region infrastructure with our own ASN, direct IXP connections, and hardware we
                    actually control. Building the foundation for a user-owned internet.
                  </p>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="principles" className="mt-8">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: "#09fcf5" }}>
                  Engineering Principles
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="border border-gray-700 rounded-lg p-6 bg-gray-900/50">
                    <Lock className="w-8 h-8 mb-4" style={{ color: "#09fcf5" }} />
                    <h3 className="text-xl font-bold mb-3">Defense in Depth</h3>
                    <p className="text-gray-300">
                      Multiple independent security layers. If one fails, others contain the damage. Assume compromise,
                      design for containment.
                    </p>
                  </div>
                  <div className="border border-gray-700 rounded-lg p-6 bg-gray-900/50">
                    <Shield className="w-8 h-8 mb-4" style={{ color: "#09fcf5" }} />
                    <h3 className="text-xl font-bold mb-3">Fault Tolerance</h3>
                    <p className="text-gray-300">
                      Everything will fail. Design systems that continue operating when components break. Graceful
                      degradation, not catastrophic failure.
                    </p>
                  </div>
                  <div className="border border-gray-700 rounded-lg p-6 bg-gray-900/50">
                    <Users className="w-8 h-8 mb-4" style={{ color: "#09fcf5" }} />
                    <h3 className="text-xl font-bold mb-3">Minimal Trust</h3>
                    <p className="text-gray-300">
                      Don't trust what you can verify. Cryptographic proofs over promises. Open source over proprietary
                      black boxes.
                    </p>
                  </div>
                  <div className="border border-gray-700 rounded-lg p-6 bg-gray-900/50">
                    <Layers className="w-8 h-8 mb-4" style={{ color: "#09fcf5" }} />
                    <h3 className="text-xl font-bold mb-3">Immutable Infrastructure</h3>
                    <p className="text-gray-300">
                      Infrastructure as code. Immutable deployments. No configuration drift. Reproducible, auditable,
                      secure.
                    </p>
                  </div>
                  <div className="border border-gray-700 rounded-lg p-6 bg-gray-900/50">
                    <Globe className="w-8 h-8 mb-4" style={{ color: "#09fcf5" }} />
                    <h3 className="text-xl font-bold mb-3">Geographic Distribution</h3>
                    <p className="text-gray-300">
                      Multiple jurisdictions, multiple data centers, multiple network paths. No single point of legal or
                      technical failure.
                    </p>
                  </div>
                  <div className="border border-gray-700 rounded-lg p-6 bg-gray-900/50">
                    <Network className="w-8 h-8 mb-4" style={{ color: "#09fcf5" }} />
                    <h3 className="text-xl font-bold mb-3">Path Diversity</h3>
                    <p className="text-gray-300">
                      Multiple upstream providers, IXP connections, diverse routing paths. Network resilience through
                      redundancy.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="team" className="mt-8">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-6" style={{ color: "#09fcf5" }}>
                  The Team
                </h2>
                <p className="text-xl text-gray-300 mb-8">
                  Infrastructure engineers, security specialists, and network architects who've been building systems
                  that don't break for decades.
                </p>
                <Button
                  onClick={() => (window.location.href = "/team")}
                  className="font-bold mb-12"
                  style={{ backgroundColor: "#09fcf5", color: "#00181e" }}
                >
                  VIEW FULL TEAM <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <div className="grid md:grid-cols-3 gap-8 text-left">
                  <div className="border border-gray-700 rounded-lg p-6 bg-gray-900/50">
                    <div className="flex items-center space-x-4 mb-4">
                      <div
                        className="relative w-16 h-16 rounded-full overflow-hidden border-2"
                        style={{ borderColor: "#09fcf5" }}
                      >
                        <Image src="/images/team/tommi.webp" alt="Tommi" fill className="object-cover" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold" style={{ color: "#09fcf5" }}>
                          Tommi
                        </h3>
                        <p className="text-gray-300">Infrastructure</p>
                      </div>
                    </div>
                    <p className="text-gray-300">
                      Two decades building systems that work when everything else fails. BGP routing, network topology,
                      distributed systems.
                    </p>
                  </div>
                  <div className="border border-gray-700 rounded-lg p-6 bg-gray-900/50">
                    <div className="flex items-center space-x-4 mb-4">
                      <div
                        className="relative w-16 h-16 rounded-full overflow-hidden border-2"
                        style={{ borderColor: "#09fcf5" }}
                      >
                        <Image src="/images/team/yass.webp" alt="Yass" fill className="object-cover" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold" style={{ color: "#09fcf5" }}>
                          Yass
                        </h3>
                        <p className="text-gray-300">Systems</p>
                      </div>
                    </div>
                    <p className="text-gray-300">
                      Rust specialist. Memory-safe systems programming. Formal verification. Building software that
                      doesn't crash.
                    </p>
                  </div>
                  <div className="border border-gray-700 rounded-lg p-6 bg-gray-900/50">
                    <div className="flex items-center space-x-4 mb-4">
                      <div
                        className="relative w-16 h-16 rounded-full overflow-hidden border-2"
                        style={{ borderColor: "#09fcf5" }}
                      >
                        <Image src="/images/team/al.webp" alt="Al" fill className="object-cover" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold" style={{ color: "#09fcf5" }}>
                          Al
                        </h3>
                        <p className="text-gray-300">Security</p>
                      </div>
                    </div>
                    <p className="text-gray-300">
                      Security engineer with formal verification background. Threat modeling, defense strategies, making
                      systems actually secure.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section
        ref={infrastructureRef}
        id="infrastructure"
        className="py-24 px-6 lg:px-12"
        style={{ backgroundColor: "rgba(9, 252, 245, 0.03)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center lg:text-left mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6" style={{ color: "#09fcf5" }}>
              INFRASTRUCTURE
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto lg:mx-0">
              Hardware we control. Networks we own. Security we can verify. This is a look into our physical setup,
              showcasing the backbone of our reliable services.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 max-w-3xl mx-auto">
            <div className="border border-gray-700 rounded-lg p-4 bg-gray-900/50 text-center">
              <div className="text-3xl font-bold" style={{ color: "#09fcf5" }}>
                12G
              </div>
              <div className="text-sm text-gray-400">Network Capacity</div>
            </div>
            <div className="border border-gray-700 rounded-lg p-4 bg-gray-900/50 text-center">
              <div className="text-3xl font-bold" style={{ color: "#09fcf5" }}>
                3TB
              </div>
              <div className="text-sm text-gray-400">RAM (DDR4/DDR5)</div>
            </div>
            <div className="border border-gray-700 rounded-lg p-4 bg-gray-900/50 text-center">
              <div className="text-3xl font-bold" style={{ color: "#09fcf5" }}>
                728
              </div>
              <div className="text-sm text-gray-400">vCPU Cores</div>
            </div>
            <div className="border border-gray-700 rounded-lg p-4 bg-gray-900/50 text-center">
              <div className="text-3xl font-bold" style={{ color: "#09fcf5" }}>
                99.84%
              </div>
              <div className="text-sm text-gray-400">Uptime</div>
            </div>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 mb-16 items-start">
            <div className="lg:col-span-2 order-1 lg:order-none">
              <RackDiagram config={rackConfiguration} />
            </div>
            <div className="lg:col-span-3 order-2 lg:order-none">
              {/* Network Architecture */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold mb-8" style={{ color: "#09fcf5" }}>
                  Network Architecture
                </h3>
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="text-xl font-bold mb-4 text-white">Edge Routers</h4>
                    <div className="space-y-2 text-gray-300 font-mono">
                      <div>BKK00 (MikroTik CRR2216)</div>
                      <div>BKK20 (MikroTik CRR2216)</div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-4 text-white">Core Routers</h4>
                    <div className="space-y-2 text-gray-300 font-mono">
                      <div>BKK10 (MikroTik CRR2116) - VRRP Primary</div>
                      <div>BKK50 (MikroTik CCR2004) - VRRP Fallback</div>
                    </div>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-bold mb-4 text-white">Storage Infrastructure</h4>
                    <div className="space-y-2 text-gray-300 font-mono text-sm">
                      <div>High-speed switches: BKK30, BKK40 (100G)</div>
                      <div>Storage servers:</div>
                      <div className="ml-4">BKK06 (EPYC 7713)</div>
                      <div className="ml-4">BKK07 (EPYC 9654)</div>
                      <div className="ml-4">BKK08 (EPYC 7742)</div>
                      <div>HA Quorum Network for redundancy</div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-4 text-white">Validator Nodes</h4>
                    <div className="space-y-2 text-gray-300 font-mono text-sm">
                      <div>BKK01, BKK02 (Ryzen 5600G)</div>
                      <div>BKK03 (Ryzen 7950X3D)</div>
                      <div>BKK04 (Ryzen 9950X)</div>
                      <div>BKK09 (Ryzen 7945HX)</div>
                      <div>BKK11, BKK13 (Ryzen 5950X)</div>
                      <div>BKK12 (Ryzen 7950X)</div>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <h4 className="text-xl font-bold mb-4 text-white">Management</h4>
                  <div className="text-gray-300 font-mono">BKK60 (MikroTik CRS354) for IPMI access to all devices</div>
                </div>
              </div>
              {/* Routing Infrastructure */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold mb-8" style={{ color: "#09fcf5" }}>
                  Routing Infrastructure
                </h3>
                <div className="space-y-6 text-gray-300 leading-relaxed mb-8">
                  <p>
                    We maintain a full BGP routing table with over 3 million IPv4 prefixes. Not the filtered garbage
                    most providers give you. Real control over your network paths.
                  </p>
                  <p>
                    Our AS142108 connects to multiple Internet Exchange Points and transit providers across Southeast
                    Asia and Europe with 12Gbps aggregate capacity. No single path, no single provider, no single point
                    of failure.
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="border border-gray-700 rounded-lg p-6 bg-gray-900/50">
                    <h4 className="text-xl font-bold mb-4 text-white">Exchange Points</h4>
                    <div className="space-y-3 text-gray-300">
                      <div className="flex items-start space-x-3">
                        <Router className="w-5 h-5 mt-1 flex-shrink-0" style={{ color: "#09fcf5" }} />
                        <div>
                          <div className="font-bold">BKNIX (10G)</div>
                          <div className="text-sm text-gray-400">Local IX, direct peering with Thai networks</div>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Router className="w-5 h-5 mt-1 flex-shrink-0" style={{ color: "#09fcf5" }} />
                        <div>
                          <div className="font-bold">AMS-IX Bangkok (1G)</div>
                          <div className="text-sm text-gray-400">Local IX, diverse regional peers</div>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Router className="w-5 h-5 mt-1 flex-shrink-0" style={{ color: "#09fcf5" }} />
                        <div>
                          <div className="font-bold">AMS-IX Hong Kong (200M)</div>
                          <div className="text-sm text-gray-400">Regional IX, path diversity</div>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Router className="w-5 h-5 mt-1 flex-shrink-0" style={{ color: "#09fcf5" }} />
                        <div>
                          <div className="font-bold">AMS-IX Europe (100M)</div>
                          <div className="text-sm text-gray-400">Remote IX, jurisdictional diversity</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="border border-gray-700 rounded-lg p-6 bg-gray-900/50">
                    <h4 className="text-xl font-bold mb-4 text-white">Transit Providers</h4>
                    <div className="space-y-3 text-gray-300">
                      <div className="flex items-start space-x-3">
                        <Network className="w-5 h-5 mt-1 flex-shrink-0" style={{ color: "#09fcf5" }} />
                        <div>
                          <div className="font-bold">IPTX Singapore (500M)</div>
                          <div className="text-sm text-gray-400">Active/passive configuration across routers</div>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Network className="w-5 h-5 mt-1 flex-shrink-0" style={{ color: "#09fcf5" }} />
                        <div>
                          <div className="font-bold">IPTX Hong Kong (500M)</div>
                          <div className="text-sm text-gray-400">Active/passive configuration across routers</div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6">
                      <h5 className="font-bold mb-2">BGP Path Control</h5>
                      <div className="text-sm text-gray-300">
                        <p>
                          Full control over routing with path prepends, MED, local preference, and BGP communities.
                          Traffic engineering that actually works.
                        </p>
                        <p className="mt-2">
                          ECMP load balancing across 10G connections between edge and core routers. Automatic failover
                          when paths degrade.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Performance Considerations */}
              <div>
                <h3 className="text-2xl font-bold mb-8" style={{ color: "#09fcf5" }}>
                  Performance Considerations
                </h3>
                <div className="space-y-6 text-gray-300 leading-relaxed">
                  <p>
                    Validator services demand high single-thread performance. Validators validate transactions and
                    blocks, acting as arbitrators ensuring data integrity. This involves complex computations and
                    encryption, requiring high-performance single-thread systems for efficiency.
                  </p>
                  <p>
                    Low latency RPC services are critical. RPC allows systems to communicate across networks. Delays in
                    these communications create bottlenecks, slowing overall operations. Our hardware is specifically
                    designed to minimize these latencies.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Hardware Specifications */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold mb-8 text-center lg:text-left" style={{ color: "#09fcf5" }}>
              Hardware Specifications
            </h3>
            <div className="mb-4 text-gray-300">
              <p>
                Total compute resources: 728 vCPU cores, 3TB RAM (DDR4/DDR5 mix), with 99.84% uptime. Hardware selected
                for specific workloads, not generic cloud instances.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-700">
                <thead>
                  <tr className="bg-gray-900">
                    <th className="border border-gray-700 px-4 py-3 text-left text-white">Node Type</th>
                    <th className="border border-gray-700 px-4 py-3 text-left text-white">Processor</th>
                    <th className="border border-gray-700 px-4 py-3 text-left text-white">Memory</th>
                    <th className="border border-gray-700 px-4 py-3 text-left text-white">Storage</th>
                    <th className="border border-gray-700 px-4 py-3 text-left text-white">Purpose</th>
                  </tr>
                </thead>
                <tbody className="text-gray-300">
                  <tr>
                    <td className="border border-gray-700 px-4 py-3">Validator</td>
                    <td className="border border-gray-700 px-4 py-3">AMD Ryzen 7950X/5950X</td>
                    <td className="border border-gray-700 px-4 py-3">DDR5</td>
                    <td className="border border-gray-700 px-4 py-3">NVMe SSDs</td>
                    <td className="border border-gray-700 px-4 py-3">Transaction validation</td>
                  </tr>
                  <tr className="bg-gray-900/50">
                    <td className="border border-gray-700 px-4 py-3">Storage</td>
                    <td className="border border-gray-700 px-4 py-3">AMD EPYC 7713/9654/7742</td>
                    <td className="border border-gray-700 px-4 py-3">High-capacity</td>
                    <td className="border border-gray-700 px-4 py-3">Redundant arrays</td>
                    <td className="border border-gray-700 px-4 py-3">Blockchain data storage</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-700 px-4 py-3">Edge</td>
                    <td className="border border-gray-700 px-4 py-3">MikroTik CRR2216</td>
                    <td className="border border-gray-700 px-4 py-3">-</td>
                    <td className="border border-gray-700 px-4 py-3">-</td>
                    <td className="border border-gray-700 px-4 py-3">Network edge routing</td>
                  </tr>
                  <tr className="bg-gray-900/50">
                    <td className="border border-gray-700 px-4 py-3">Core</td>
                    <td className="border border-gray-700 px-4 py-3">MikroTik CRR2116/CCR2004</td>
                    <td className="border border-gray-700 px-4 py-3">-</td>
                    <td className="border border-gray-700 px-4 py-3">VRRP redundant core routing</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Scalability and Resilience */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold mb-8 text-center lg:text-left" style={{ color: "#09fcf5" }}>
              Scalability and Resilience
            </h3>
            <div className="space-y-4 text-gray-300">
              <p>
                Infrastructure designed for growth and failure tolerance. As blockchain demands increase, our capacity
                scales accordingly.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-[#09fcf5] rounded-full"></div>
                    <span>Cross-connected edge routers with multiple upstream providers</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-[#09fcf5] rounded-full"></div>
                    <span>Geographic diversity: Hong Kong, Singapore, Bangkok, Europe</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-[#09fcf5] rounded-full"></div>
                    <span>Backup IPTX circuits for fallback connectivity</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-[#09fcf5] rounded-full"></div>
                    <span>VRRP router redundancy for core routing</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-[#09fcf5] rounded-full"></div>
                    <span>High-speed 100G storage networking</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-[#09fcf5] rounded-full"></div>
                    <span>HA Quorum Network for storage resilience</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {isInfrastructureVisible && (
            <div>
              <h3 className="text-2xl font-bold mb-6 text-center" style={{ color: "#09fcf5" }}>
                Live Infrastructure Metrics
              </h3>
              <InfrastructureStats />
            </div>
          )}
        </div>
      </section>

      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6" style={{ color: "#09fcf5" }}>
            Infrastructure That Actually Works
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Built for a world where privacy matters and centralized control is the problem, not the solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => (window.location.href = "/networks")}
              className="font-bold px-8 py-4 text-lg border-0 h-auto"
              style={{ backgroundColor: "#09fcf5", color: "#00181e" }}
            >
              EXPLORE NETWORKS <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              onClick={() => (window.location.href = "/community")}
              variant="outline"
              className="font-bold px-8 py-4 text-lg bg-transparent text-white hover:text-[#00181e] h-auto"
              style={{ borderColor: "#09fcf5", "--tw-ring-color": "#09fcf5" } as React.CSSProperties}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#09fcf5"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent"
              }}
            >
              JOIN COMMUNITY
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
