"use client"

import { Icons } from "@/components/icons"

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/94757303823?text=Hi%20Evliq%20Labs%2C%20I%20want%20to%20build%20a%20website%20for%20my%20business."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-[999] group"
    >
      {/* Pulse rings */}
      <span className="absolute inset-0 rounded-full bg-evliqMain opacity-20 animate-ping" />
      <span className="absolute inset-0 rounded-full bg-evliqMain opacity-10 animate-ping" style={{ animationDelay: "0.4s" }} />

      {/* Button */}
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-evliqMain shadow-xl shadow-evliqMain/40 group-hover:scale-110 group-hover:shadow-evliqMain/60 transition-all duration-300">
        {Icons.whatsapp}
      </span>

      {/* Tooltip */}
      <span className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap bg-lText text-white text-xs font-medium px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none shadow-lg">
        Chat with us →
      </span>
    </a>
  )
}
