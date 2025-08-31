import type React from "react"
import type { RackConfig, RackDeviceConfig } from "@/lib/rack-config"

interface RackDiagramProps {
  config: RackConfig
}

const RackDiagram: React.FC<RackDiagramProps> = ({ config }) => {
  const { rack_u, unit_px, rack_width, label_width, devices } = config

  const total_rack_height = rack_u * unit_px
  const svg_padding = 10
  const svg_width = rack_width + label_width + 2 * svg_padding + 10 // +10 for U label padding
  const svg_height = total_rack_height + 2 * svg_padding

  const rack_left = svg_padding
  const rack_top = svg_padding
  const rack_right = rack_left + rack_width
  const rack_bottom = rack_top + total_rack_height

  const getHexBrightness = (hexColor: string): number => {
    const hex = hexColor.startsWith("#") ? hexColor.substring(1) : hexColor
    const r = Number.parseInt(hex.substring(0, 2), 16)
    const g = Number.parseInt(hex.substring(2, 4), 16)
    const b = Number.parseInt(hex.substring(4, 6), 16)
    return r * 0.299 + g * 0.587 + b * 0.114
  }

  const occupied_units = new Set<number>()
  devices.forEach((dev) => {
    for (let i = 0; i < dev.height_u; i++) {
      occupied_units.add(dev.bottom_u + i)
    }
  })

  // Create a map for quick device lookup by its top U
  const deviceMap = new Map<number, RackDeviceConfig>()
  devices.forEach((dev) => {
    // Map by the top-most U the device occupies when looking from bottom of rack
    deviceMap.set(dev.bottom_u + dev.height_u - 1, dev)
  })

  return (
    <svg
      width="100%"
      viewBox={`0 0 ${svg_width} ${svg_height}`}
      xmlns="http://www.w3.org/2000/svg"
      className="bg-gray-800 rounded-lg shadow-lg"
      fontFamily="Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace"
      fontSize="10px"
    >
      {/* Rack Outline */}
      <rect
        x={rack_left}
        y={rack_top}
        width={rack_width}
        height={total_rack_height}
        fill="none"
        stroke="#374151" // gray-700
        strokeWidth="2"
      />

      {/* Fill all U slots with default empty color */}
      {Array.from({ length: rack_u }, (_, i) => {
        const u_number_from_bottom = rack_u - i // U1 is at the bottom
        const y_coord = rack_top + i * unit_px
        return (
          <rect
            key={`empty-u-${u_number_from_bottom}`}
            x={rack_left + 1}
            y={y_coord + 1}
            width={rack_width - 2}
            height={unit_px - 1} // -1 to not overdraw boundary lines
            fill="#00181e" // Dark background for empty slots
          />
        )
      })}

      {/* Draw Devices */}
      {devices.map((dev) => {
        const device_actual_height_px = dev.height_u * unit_px
        // Y coordinate is calculated from the top of the SVG canvas.
        // bottom_u is 1-indexed from the physical bottom of the rack.
        // (rack_u - (dev.bottom_u + dev.height_u - 1)) gives the 0-indexed U slot from the top.
        const y_coord = rack_top + (rack_u - (dev.bottom_u + dev.height_u - 1)) * unit_px

        const textColor = getHexBrightness(dev.color) < 128 ? "white" : "black"

        return (
          <g key={dev.name}>
            <rect
              x={rack_left + 1}
              y={y_coord + 1}
              width={rack_width - 2}
              height={device_actual_height_px - 1} // -1 to not overdraw boundary lines
              fill={dev.color}
            />
            <text
              x={rack_left + rack_width / 2}
              y={y_coord + device_actual_height_px / 2}
              fill={textColor}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="10px"
              fontWeight="bold"
            >
              {dev.name}
            </text>
          </g>
        )
      })}

      {/* U Boundary Lines (Horizontal) */}
      {Array.from({ length: rack_u - 1 }, (_, i) => {
        // i goes from 0 to rack_u - 2.
        // This corresponds to lines between U(rack_u) & U(rack_u-1) down to U2 & U1.
        const y_coord = rack_top + (i + 1) * unit_px

        // Check if this line is internal to a multi-U device
        // The line is *below* U slot `rack_u - i`.
        // It separates U slot `rack_u - i` (above) from `rack_u - i - 1` (below).
        const u_above_line = rack_u - i
        const u_below_line = rack_u - i - 1

        let is_internal_to_device = false
        for (const dev of devices) {
          if (dev.height_u > 1) {
            // A line is internal if it's between dev.bottom_u and dev.bottom_u + dev.height_u - 1
            if (u_below_line >= dev.bottom_u && u_above_line < dev.bottom_u + dev.height_u) {
              is_internal_to_device = true
              break
            }
          }
        }

        if (is_internal_to_device) return null

        return (
          <line
            key={`hline-${i}`}
            x1={rack_left + 1}
            y1={y_coord}
            x2={rack_right - 1}
            y2={y_coord}
            stroke="#4A5568" // gray-600, subtle lines
            strokeWidth="0.5"
          />
        )
      })}

      {/* U Labels */}
      {Array.from({ length: rack_u }, (_, i) => {
        const u_number = rack_u - i // U49 at top, U1 at bottom
        const y_center = rack_top + i * unit_px + unit_px / 2
        const label_text = `U${u_number}`
        const text_x = rack_right + svg_padding + 2 // Small padding from rack

        // Estimate text width for background (simple estimation)
        const estimated_text_width = label_text.length * 6 // Approx 6px per char for 10px font
        const text_height = 8 // Approx height for 10px font
        const bg_padding = 2

        return (
          <g key={`label-u-${u_number}`}>
            <rect
              x={text_x - bg_padding}
              y={y_center - text_height / 2 - bg_padding}
              width={estimated_text_width + 2 * bg_padding}
              height={text_height + 2 * bg_padding}
              fill="white"
              rx="2"
            />
            <text x={text_x} y={y_center} fill="black" dominantBaseline="central" fontSize="9px">
              {label_text}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export default RackDiagram
