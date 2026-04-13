"use client";

const siteLinks = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Why Us", href: "#why" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "GitHub", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Twitter / X", href: "#" },
  { label: "WhatsApp", href: "https://wa.me/94757303823" },
];

export default function Footer() {
  return (
    <footer className="bg-evliqBackground border-t border-white/8 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-14">
          {/* Brand */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-evliqTextPrimary mb-4">
              <span className="text-evliqMain">Evliq</span> Labs
            </h2>
            <p className="text-evliqTextSecondary max-w-sm mb-6 leading-relaxed text-sm">
              We build scalable, high-performance software platforms engineered for growth — for businesses across Sri Lanka and beyond.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-evliqSurface border border-white/8 text-xs text-evliqTextPrimary">
              <span className="w-2 h-2 rounded-full bg-evliqMain animate-pulse shadow-[0_0_6px_#3dbe6c]" />
              All systems operational
            </div>
            <div className="mt-4 flex flex-col gap-1.5 text-xs text-evliqTextSecondary">
              <a href="mailto:evliqlabs@gmail.com" className="hover:text-evliqMain transition-colors">evliqlabs@gmail.com</a>
              <a href="https://wa.me/94757303823" target="_blank" rel="noopener noreferrer" className="hover:text-evliqMain transition-colors">+94 75 730 3823 (WhatsApp)</a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h3 className="text-evliqTextPrimary font-semibold mb-5 text-sm">Navigate</h3>
            <ul className="space-y-3">
              {siteLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-evliqTextSecondary hover:text-evliqMain transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-evliqTextPrimary font-semibold mb-5 text-sm">Connect</h3>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-evliqTextSecondary hover:text-evliqMain transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/8 text-xs text-evliqTextSecondary gap-4">
          <p>© {new Date().getFullYear()} Evliq Labs. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-evliqTextPrimary transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-evliqTextPrimary transition-colors cursor-pointer">Terms of Service</span>
          </div>
          <p className="text-evliqMain/50 hidden md:block">Built in Sri Lanka 🇱🇰</p>
        </div>
      </div>
    </footer>
  );
}
