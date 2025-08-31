import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-inter",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://rotko.net"),
  title: {
    default: "Rotko Networks - Enterprise Blockchain Infrastructure & Staking Services",
    template: "%s | Rotko Networks",
  },
  description:
    "Enterprise-grade blockchain infrastructure, validator services, and RPC endpoints. High-performance staking solutions for Polkadot, Kusama, and parachain networks with 99.9% uptime guarantee.",
  keywords: [
    "blockchain infrastructure",
    "validator services",
    "staking services",
    "RPC endpoints",
    "Polkadot validator",
    "Kusama validator",
    "parachain infrastructure",
    "enterprise blockchain",
    "Web3 infrastructure",
    "blockchain API",
  ],
  authors: [{ name: "Rotko Networks" }],
  creator: "Rotko Networks",
  publisher: "Rotko Networks",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rotko.net",
    siteName: "Rotko Networks",
    title: "Rotko Networks - Enterprise Blockchain Infrastructure",
    description:
      "Enterprise-grade blockchain infrastructure, validator services, and RPC endpoints with 99.9% uptime guarantee.",
    images: [
      {
        url: "/images/rotko-icon.png",
        width: 1200,
        height: 630,
        alt: "Rotko Networks - Enterprise Blockchain Infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@rotkonetworks",
    creator: "@rotkonetworks",
    title: "Rotko Networks - Enterprise Blockchain Infrastructure",
    description:
      "Enterprise-grade blockchain infrastructure, validator services, and RPC endpoints with 99.9% uptime guarantee.",
    images: ["/images/rotko-icon.png"],
  },
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://rotko.net",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <head>
        {/* Preload critical resources */}
        <link rel="preload" href="/images/r0tko-logo.svg" as="image" type="image/svg+xml" />
        <link rel="preload" href="/images/rotko-icon.png" as="image" type="image/png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/images/rotko-icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/rotko-icon.png" />

        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content="#00181e" />
        <meta name="msapplication-TileColor" content="#00181e" />

        {/* Viewport optimization for mobile */}
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />

        {/* Critical CSS inlined for performance */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
            :root {
              --font-inter: ${inter.style.fontFamily};
            }
            * {
              box-sizing: border-box;
            }
            body { 
              background-color: #00181e; 
              color: white; 
              margin: 0; 
              font-family: var(--font-inter), system-ui, -apple-system, sans-serif;
              line-height: 1.6;
              -webkit-font-smoothing: antialiased;
              -moz-osx-font-smoothing: grayscale;
              overflow-x: hidden;
            }
            .hero-skeleton {
              background: linear-gradient(90deg, #00181e 25%, #002832 50%, #00181e 75%);
              background-size: 200% 100%;
              animation: loading 1.5s infinite;
            }
            @keyframes loading {
              0% { background-position: 200% 0; }
              100% { background-position: -200% 0; }
            }
            /* Mobile optimizations */
            @media (max-width: 768px) {
              body {
                font-size: 16px;
              }
              .container {
                padding-left: 1rem;
                padding-right: 1rem;
              }
            }
          `,
          }}
        />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Rotko Networks",
              url: "https://rotko.net",
              logo: "https://rotko.net/images/rotko-icon.png",
              description: "Enterprise-grade blockchain infrastructure, validator services, and RPC endpoints",
              foundingDate: "2023",
              sameAs: ["https://twitter.com/rotkonetworks", "https://github.com/rotkonetworks"],
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+1-555-0123",
                contactType: "customer service",
                email: "hq@rotko.net",
              },
              address: {
                "@type": "PostalAddress",
                addressCountry: "US",
              },
              service: [
                {
                  "@type": "Service",
                  name: "Blockchain Validator Services",
                  description: "Professional validator services for Polkadot, Kusama, and parachain networks",
                },
                {
                  "@type": "Service",
                  name: "RPC Endpoints",
                  description: "High-performance RPC endpoints for blockchain networks",
                },
              ],
            }),
          }}
        />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <div id="__next">{children}</div>
      </body>
    </html>
  )
}
