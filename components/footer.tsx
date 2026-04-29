"use client"

import Link from "next/link"
import { Icons } from "@/components/icons"

export function Footer() {
  return (
    <footer className="relative bg-lBg border-t border-lBorder">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-3">
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-evliqMain to-evliqMain/70 bg-clip-text text-transparent">
                Evliq Labs
              </span>
            </div>
            <p className="text-sm text-lTextMuted mb-4">Software Company</p>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/evliqlabs/" target="_blank" rel="noopener noreferrer" className="p-2 bg-lSurface hover:bg-evliqMain/10 text-lTextMuted hover:text-evliqMain rounded-lg border border-lBorder transition">
                {Icons.instagram}
              </a>
              <a href="https://www.tiktok.com/@evliqlabs" target="_blank" rel="noopener noreferrer" className="p-2 bg-lSurface hover:bg-evliqMain/10 text-lTextMuted hover:text-evliqMain rounded-lg border border-lBorder transition">
                {Icons.tiktok}
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lText mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2">
              {["Business Websites", "Landing Pages", "Custom Websites", "SaaS Platforms", "Mobile Apps", "E-Commerce", "Website Maintenance"].map((s) => (
                <li key={s}><Link href="#services" className="text-sm text-lTextMuted hover:text-evliqMain transition">{s}</Link></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-lText mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2">
              {[
                { label: "Portfolio", href: "#portfolio" },
                { label: "Why Us", href: "#why-us" },
                { label: "Contact", href: "#contact" },
              ].map((l) => (
                <li key={l.label}><Link href={l.href} className="text-sm text-lTextMuted hover:text-evliqMain transition">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lText mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="https://wa.me/94757303823" target="_blank" rel="noopener noreferrer" className="text-sm text-lTextMuted hover:text-evliqMain flex items-center gap-2 transition">
                  {Icons.whatsapp} +94 757 303 823
                </a>
              </li>
              <li>
                <a href="mailto:evliqlabs@gmail.com" className="text-sm text-lTextMuted hover:text-evliqMain flex items-center gap-2 transition">
                  {Icons.mail} evliqlabs@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-lBorder pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-lTextMuted">&copy; 2026 Evliq Labs. All rights reserved.</p>
          <p className="text-sm text-lTextMuted">Crafted with precision in Sri Lanka</p>
        </div>
      </div>
    </footer>
  )
}
