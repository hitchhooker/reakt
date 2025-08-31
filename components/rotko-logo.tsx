import Image from "next/image"

interface RotkoLogoProps {
  width?: number
  height?: number
  className?: string
}

export default function RotkoLogo({ width = 180, height = 54, className = "" }: RotkoLogoProps) {
  return (
    <Image
      src="/images/r0tko-logo.svg"
      alt="Rotko Networks"
      width={width}
      height={height}
      className={className}
      priority
    />
  )
}
