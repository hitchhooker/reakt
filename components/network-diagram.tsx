"use client"

import { useEffect, useState } from "react"

export default function NetworkDiagram() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <div className="w-full h-96 bg-slate-800 rounded-lg flex items-center justify-center">
        <div className="text-gray-400">Loading network diagram...</div>
      </div>
    )
  }

  // Rest of existing component code...
  return <div>Network Diagram Content Here</div>
}
