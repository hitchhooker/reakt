import ContactPage from "@/components/contact-page"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us | Rotko Networks - Get in Touch",
  description:
    "Contact Rotko Networks for enterprise blockchain infrastructure, RPC endpoints, staking services, and technical consultation. We're here to help with your Web3 needs.",
  keywords: "contact, support, blockchain infrastructure, RPC endpoints, staking services, Web3 consultation",
}

export default function Contact() {
  return <ContactPage />
}
