"use client"

import { useState } from "react"
import { type HealthGroup, healthGroups, formatAgo, deriveStatus, type DerivedStatus } from "@/lib/health-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check, Copy, HeartPulse, Network } from "lucide-react"

type ThresholdOption = {
  readonly label: string
  readonly seconds: number
}

const THRESHOLDS: ReadonlyArray<ThresholdOption> = [
  { label: "<10s", seconds: 10 },
  { label: "30s", seconds: 30 },
  { label: "1m", seconds: 60 },
  { label: "2m", seconds: 120 },
  { label: "5m", seconds: 300 },
  { label: "10m", seconds: 600 },
] as const

const statusColor: Record<DerivedStatus, string> = {
  healthy: "bg-green-500",
  stale: "bg-yellow-500",
  unknown: "bg-gray-500",
}

function HealthItem({
  id,
  host,
  lastCheckAgoS,
  lastIncidentAgoS,
  thresholdS,
  onCopy,
  copied,
}: {
  id: string
  host: string
  lastCheckAgoS: number
  lastIncidentAgoS: number
  thresholdS: number
  onCopy: (id: string, host: string) => void
  copied: boolean
}) {
  const status = deriveStatus(lastCheckAgoS, thresholdS)
  return (
    <div className="flex items-center justify-between rounded-md border border-slate-700 bg-slate-900/40 px-3 py-2">
      <div className="flex min-w-0 items-center gap-3">
        <span className={`h-2.5 w-2.5 rounded-full ${statusColor[status]}`} aria-hidden="true" />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="truncate font-mono text-sm text-gray-200">{host}</span>
            <Badge variant="secondary" className="bg-slate-700 text-xs text-white">
              {status.toUpperCase()}
            </Badge>
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <HeartPulse className="h-3.5 w-3.5" />
              <span>
                {"Last check: "}
                {formatAgo(lastCheckAgoS)}
                {" ago"}
              </span>
            </span>
            <span className="flex items-center gap-1">
              <Network className="h-3.5 w-3.5" />
              <span>
                {"Last incident: "}
                {formatAgo(lastIncidentAgoS)}
                {" ago"}
              </span>
            </span>
          </div>
        </div>
      </div>
      <Button
        size="icon"
        variant="ghost"
        className="shrink-0 hover:bg-[#09fcf5]/20"
        onClick={() => onCopy(id, host)}
        aria-label={`Copy ${host}`}
      >
        {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4 text-gray-400" />}
      </Button>
    </div>
  )
}

function HealthGroupCard({ group, thresholdS }: { group: HealthGroup; thresholdS: number }) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = async (id: string, host: string) => {
    try {
      await navigator.clipboard.writeText(host)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 1500)
    } catch (e) {
      console.error("Copy failed:", e)
    }
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white">{group.category}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {group.items.map((item) => (
          <HealthItem
            key={item.id}
            id={item.id}
            host={item.host}
            lastCheckAgoS={item.lastCheckAgoS}
            lastIncidentAgoS={item.lastIncidentAgoS}
            thresholdS={thresholdS}
            onCopy={handleCopy}
            copied={copiedId === item.id}
          />
        ))}
      </CardContent>
    </Card>
  )
}

export default function EndpointHealth() {
  const [threshold, setThreshold] = useState<ThresholdOption>(THRESHOLDS[THRESHOLDS.length - 1]) // default 10m

  return (
    <section aria-labelledby="health-status" className="mt-8">
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <h2 id="health-status" className="text-2xl font-bold tracking-wide" style={{ color: "#09fcf5" }}>
          Health Status
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          {THRESHOLDS.map((opt) => {
            const active = opt.seconds === threshold.seconds
            return (
              <Button
                key={opt.label}
                variant={active ? "default" : "outline"}
                className={
                  active
                    ? "bg-[#09fcf5] text-black hover:bg-[#09fcf5]/80"
                    : "border-slate-600 text-gray-200 hover:bg-slate-800"
                }
                size="sm"
                onClick={() => setThreshold(opt)}
              >
                {opt.label}
              </Button>
            )
          })}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {healthGroups.map((group) => (
          <HealthGroupCard key={group.category} group={group} thresholdS={threshold.seconds} />
        ))}
      </div>
    </section>
  )
}
