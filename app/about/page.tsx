import AboutPage from "../../components/about-page"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Rotko Networks | Enterprise Blockchain Infrastructure",
  description: "Learn about Rotko Networks' mission to build user-owned internet infrastructure with enterprise-grade hardware, redundant network architecture, and high-performance blockchain validators.",
  keywords: "blockchain infrastructure, network topology, validator nodes, decentralized internet, user privacy, AS142108",
  openGraph: {
    title: "About Rotko Networks | Enterprise Blockchain Infrastructure",
    description: "Enterprise-grade blockchain infrastructure with redundant network architecture and high-performance validators.",
    url: "https://rotko.net/about",
    siteName: "Rotko Networks",
    images: [
      {
        url: "https://rotko.net/images/og-about.jpg",
        width: 1200,
        height: 630,
        alt: "Rotko Networks Infrastructure",
      },
    ],
    locale: "en_US",
    type: "website",
  },
}

export default function About() {
  return <AboutPage />
}
