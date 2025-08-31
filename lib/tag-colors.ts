const COLORS: Record<string, string> = {
  Infrastructure: "#09fcf5",
  DevOps: "#ff0080",
  Reliability: "#00ff80",
  Rust: "#ff8040",
  Blockchain: "#8040ff",
  Performance: "#40ff80",
  Networking: "#ff4080",
  BGP: "#80ff40",
  UX: "#4080ff",
  Web3: "#ff8080",
  Frontend: "#80ff80",
  Mobile: "#8080ff",
  "React Native": "#ff4040",
  Staking: "#40ff40",
}

export function getTagColor(tag: string): string {
  return COLORS[tag] ?? "#09fcf5"
}
