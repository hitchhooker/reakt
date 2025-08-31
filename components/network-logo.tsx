import { memo } from "react"

interface NetworkLogoProps {
  name: string
  size?: number
}

function NetworkLogoComponent({ name, size = 40 }: NetworkLogoProps) {
  const getLogoStyle = (networkName: string) => {
    switch (networkName.toLowerCase()) {
      case "polkadot":
        return {
          background: "linear-gradient(135deg, #E6007A, #FF1493)",
          icon: "●",
        }
      case "kusama":
        return {
          background: "linear-gradient(135deg, #000000, #333333)",
          icon: "🕊",
          textColor: "#FFFFFF",
        }
      case "penumbra":
        return {
          background: "linear-gradient(135deg, #FF6B35, #F7931E, #4ECDC4, #45B7D1)",
          icon: "●",
          textColor: "#000000",
          fontSize: size * 0.6, // Larger dot for Penumbra
        }
      case "paseo":
        return {
          background: "linear-gradient(135deg, #10B981, #059669)",
          icon: "▲",
        }
      default:
        return {
          background: "linear-gradient(135deg, #06B6D4, #0891B2)",
          icon: "●",
        }
    }
  }

  const { background, icon, textColor = "#FFFFFF", fontSize } = getLogoStyle(name)

  return (
    <div
      className="rounded-full flex items-center justify-center font-bold"
      style={{
        width: size,
        height: size,
        background,
        fontSize: fontSize || size * 0.4,
        color: textColor,
      }}
      aria-label={`${name} logo`}
    >
      {icon}
    </div>
  )
}

// Memoize the component to prevent unnecessary re-renders
export default memo(NetworkLogoComponent)
