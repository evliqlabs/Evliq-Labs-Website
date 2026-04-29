import { Footer } from "@/components/footer"
import { Icons } from "@/components/icons"
import { AnimateOnScroll, StaggerChildren } from "@/components/animate-on-scroll"
import { HeroDottedBackground } from "@/components/ui/hero-dotted-bg"
import { PortfolioSlider } from "@/components/ui/portfolio-slider"
import { HeroRotatingText } from "@/components/ui/hero-rotating-text"
import { StatsBar } from "@/components/ui/stats-bar"
import { Testimonials } from "@/components/ui/testimonials"
import { WhatsAppFloat } from "@/components/ui/whatsapp-float"
import { MarqueeTicker } from "@/components/ui/marquee-ticker"
import {
  Globe, Code, Smartphone, ShoppingCart, Rocket, Wrench,
  Layout, Zap, Shield, Cloud, Lock,
  Users,
  Monitor, Palette, Search, Server,
} from "lucide-react"

/* ─── DATA ─── */
const SERVICES = [
  { icon: Globe, title: "Business Websites", desc: "Professional, conversion-focused websites that establish trust and drive growth for your brand.", tags: ["Responsive", "SEO Ready", "Fast"] },
  { icon: Layout, title: "Landing Pages", desc: "High-converting landing pages designed to capture leads and maximize your marketing ROI.", tags: ["A/B Testing", "Analytics", "CRO"] },
  { icon: Code, title: "Custom Websites", desc: "Fully bespoke web solutions tailored to your exact specifications and business logic.", tags: ["Scalable", "API Ready", "Custom"] },
  { icon: Wrench, title: "Website Maintenance", desc: "Ongoing support, security updates, performance monitoring, and content management.", tags: ["24/7 Support", "Updates", "Backups"] },
  { icon: Rocket, title: "SaaS Platforms", desc: "End-to-end SaaS product development from MVP to scale with modern cloud architecture.", tags: ["Cloud", "Subscriptions", "Dashboard"] },
  { icon: Smartphone, title: "Mobile Applications", desc: "Native and cross-platform mobile apps for iOS and Android with seamless UX.", tags: ["iOS", "Android", "React Native"] },
  { icon: ShoppingCart, title: "E-Commerce", desc: "Full-featured online stores with secure payments, inventory, and order management.", tags: ["Payments", "Inventory", "Analytics"] },
  { icon: Search, title: "SEO & Performance", desc: "Technical SEO optimization, Core Web Vitals tuning, and speed enhancements.", tags: ["PageSpeed", "Schema", "Ranking"] },
]

const PROCESS = [
  { step: "01", title: "Discovery", desc: "We understand your goals, audience, and requirements through deep consultation.", icon: Search },
  { step: "02", title: "Design", desc: "Premium UI/UX design with wireframes, prototypes, and your brand identity.", icon: Palette },
  { step: "03", title: "Develop", desc: "Clean, scalable code built with modern frameworks and best practices.", icon: Code },
  { step: "04", title: "Deploy", desc: "Launch on blazing-fast cloud infrastructure with monitoring and support.", icon: Server },
]

const TECH = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Vercel", "AWS", "Stripe", "Firebase", "React Native", "Figma"]

const WHY_US = [
  { icon: Shield, title: "Premium Quality", desc: "Every pixel is crafted with attention to detail. We don't do generic — every project is unique." },
  { icon: Zap, title: "Lightning Performance", desc: "Sub-second load times with optimized code, CDN delivery, and modern frameworks." },
  { icon: Lock, title: "Enterprise Security", desc: "SSL, secure hosting, regular backups, and industry best practices for data protection." },
  { icon: Monitor, title: "Responsive Design", desc: "Pixel-perfect on every device — desktop, tablet, and mobile. No compromises." },
  { icon: Cloud, title: "Cloud Infrastructure", desc: "Deployed on world-class cloud platforms for 99.9% uptime and global performance." },
  { icon: Users, title: "Dedicated Support", desc: "Direct WhatsApp access to your project team. Real humans, real-time responses." },
]

/* ─── PAGE ─── */
export default function Home() {
  return (
    <main className="relative overflow-x-hidden">

      {/* ═══ HERO — dark branded ═══ */}
      <section className="relative overflow-hidden bg-evliqBackground" style={{ minHeight: "92vh" }}>
        <HeroDottedBackground />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-15 blur-[120px] bg-evliqMain pointer-events-none" />

        {/* Content — vertically centered with padding to avoid header overlap */}
        <div className="relative z-10 w-full max-w-5xl mx-auto text-center px-4 sm:px-6 pt-36 pb-24 space-y-8">
          <div className="flex justify-center animate-fade-in">
            {/* Gradient border wrapper */}
            <span
              className="relative inline-flex rounded-full p-px"
              style={{
                background: "linear-gradient(135deg, rgba(61,190,108,0.7) 0%, rgba(61,190,108,0.15) 50%, rgba(61,190,108,0.5) 100%)",
              }}
            >
              <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-evliqBackground/90 backdrop-blur-sm">
                <span className="relative flex items-center justify-center w-1.5 h-1.5">
                  <span className="absolute w-3 h-3 rounded-full bg-evliqMain opacity-30 animate-ping" />
                  <span className="w-1.5 h-1.5 rounded-full bg-evliqMain" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-evliqMain/90">
                  Software Company
                </span>
              </span>
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.15] animate-fade-in" style={{ animationDelay: "0.15s" }}>
            <span className="block text-evliqTextPrimary">We Design &amp; Build</span>
            <span className="block my-1"><HeroRotatingText /></span>
            <span className="block text-evliqTextPrimary">That Grow Your Business</span>
          </h1>

          <p className="text-base sm:text-lg text-evliqTextSecondary max-w-xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: "0.35s" }}>
            From idea to launch in days — not months. We craft fast, beautiful digital products that your customers love and that turn visitors into buyers.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 animate-fade-up" style={{ animationDelay: "0.5s" }}>
            <a
              href="https://wa.me/94757303823?text=Hi%20Evliq%20Labs%2C%20I%20want%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm text-white overflow-hidden transition-all duration-300 hover:scale-[1.03]"
              style={{ background: "linear-gradient(135deg, #3dbe6c 0%, #2da058 100%)", boxShadow: "0 0 28px rgba(61,190,108,0.35), 0 4px 12px rgba(61,190,108,0.2)" }}
            >
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-200 rounded-xl" />
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white flex-shrink-0"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Start a Project
            </a>

            <a
              href="#portfolio"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm border transition-all duration-300 hover:scale-[1.03]"
              style={{ borderColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.85)", background: "rgba(255,255,255,0.05)", backdropFilter: "blur(8px)" }}
            >
              View Our Work
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </a>
          </div>
        </div>{/* end hero content */}

        {/* ══════════════════════════════════════════════
            PREMIUM JUNCTION — Flat seam + glow
        ══════════════════════════════════════════════ */}

        {/* Layer 1 — Hero bottom vignette */}
        <div
          aria-hidden
          className="absolute bottom-0 left-0 right-0 pointer-events-none z-10"
          style={{
            height: "320px",
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(10,15,13,0.75) 55%, rgba(10,15,13,0.97) 82%, #0a0f0d 100%)",
          }}
        />

        {/* Layer 2 — Premium flat-curve SVG seam */}
        <div
          aria-hidden
          className="absolute bottom-0 left-0 right-0 pointer-events-none z-20"
          style={{ lineHeight: 0 }}
        >
          <svg
            viewBox="0 0 1440 44"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="w-full"
            style={{ display: "block", height: "44px" }}
          >
            <defs>
              {/* Tight glow filter for the seam line */}
              <filter id="seam-glow" x="-5%" y="-600%" width="110%" height="1300%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              {/* Horizontal gradient: transparent → bright → transparent */}
              <linearGradient id="seam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#3dbe6c" stopOpacity="0"   />
                <stop offset="22%"  stopColor="#3dbe6c" stopOpacity="0.55" />
                <stop offset="50%"  stopColor="#7effc0" stopOpacity="1"   />
                <stop offset="78%"  stopColor="#3dbe6c" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#3dbe6c" stopOpacity="0"   />
              </linearGradient>
              {/* Soft radial halo at the apex */}
              <radialGradient id="apex-halo" cx="50%" cy="0%" r="55%">
                <stop offset="0%"   stopColor="#3dbe6c" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#3dbe6c" stopOpacity="0"    />
              </radialGradient>
            </defs>

            {/* Dark section fill — matches stats bar below */}
            <path
              d="M0,44 L0,40 Q360,30 720,28 Q1080,30 1440,40 L1440,44 Z"
              fill="#0a0f0d"
            />

            {/* Soft radial halo behind the seam at center */}
            <ellipse cx="720" cy="28" rx="380" ry="80" fill="url(#apex-halo)" />

            {/* The glowing seam line — hair-thin, center-bright */}
            <path
              d="M0,40 Q360,30 720,28 Q1080,30 1440,40"
              fill="none"
              stroke="url(#seam-grad)"
              strokeWidth="1"
              filter="url(#seam-glow)"
              className="junction-seam"
            />
          </svg>
        </div>
      </section>

      {/* ════════════════════════════════
          LIGHT SECTIONS START HERE
      ════════════════════════════════ */}
      <div className="relative z-10">

        {/* ═══ STATS BAR — dark bridge ═══ */}
        <StatsBar />

        {/* ═══ MARQUEE TICKER ═══ */}
        <MarqueeTicker />

        {/* ═══ SERVICES ═══ */}
        <section id="services" className="py-16 px-4 sm:px-6 lg:px-8 bg-lBg border-b border-lBorder">
          <div className="max-w-7xl mx-auto">
            <AnimateOnScroll className="text-center mb-16 space-y-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-evliqMain bg-evliqMain/10 border border-evliqMain/20 rounded-full">What We Build</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-lText">Our Services</h2>
              <p className="text-lTextMuted max-w-2xl mx-auto">End-to-end digital solutions from websites to full-scale SaaS platforms. Every project is built with premium quality.</p>
            </AnimateOnScroll>

            <StaggerChildren className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.map((s) => (
                <div key={s.title} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-evliqMain/8 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
                  <div className="relative bg-white border border-lBorder group-hover:border-evliqMain/40 rounded-2xl p-6 h-full transition-all hover:-translate-y-1 shadow-sm hover:shadow-md">
                    <div className="w-12 h-12 rounded-xl bg-evliqMain/10 flex items-center justify-center text-evliqMain mb-4 group-hover:bg-evliqMain/20 transition">
                      <s.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-lText mb-2">{s.title}</h3>
                    <p className="text-sm text-lTextMuted mb-4 leading-relaxed">{s.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {s.tags.map((t) => (
                        <span key={t} className="text-[10px] px-2 py-1 rounded-full bg-lSurface text-lTextMuted border border-lBorder group-hover:border-evliqMain/20 group-hover:text-evliqMain transition">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* ═══ PROCESS ═══ */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-lBgAlt border-b border-lBorder">
          <div className="max-w-6xl mx-auto">
            <AnimateOnScroll className="text-center mb-16 space-y-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-evliqMain bg-evliqMain/10 border border-evliqMain/20 rounded-full">How We Work</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-lText">Our Process</h2>
              <p className="text-lTextMuted max-w-xl mx-auto">From first call to final launch — a proven workflow that delivers results.</p>
            </AnimateOnScroll>

            <StaggerChildren className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROCESS.map((p, i) => (
                <div key={p.step} className="relative group">
                  {i < PROCESS.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-[calc(100%+0.5rem)] w-[calc(100%-2rem)] h-px bg-gradient-to-r from-evliqMain/40 to-lBorder" />
                  )}
                  <div className="bg-white border border-lBorder group-hover:border-evliqMain/40 rounded-2xl p-6 text-center transition-all hover:-translate-y-1 shadow-sm hover:shadow-md">
                    <div className="w-14 h-14 rounded-full bg-evliqMain/10 flex items-center justify-center text-evliqMain mx-auto mb-4 group-hover:bg-evliqMain/20 transition">
                      <p.icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono text-evliqMain">{p.step}</span>
                    <h3 className="text-lg font-bold text-lText mt-1 mb-2">{p.title}</h3>
                    <p className="text-sm text-lTextMuted leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* ═══ PORTFOLIO ═══ */}
        <section id="portfolio" className="bg-lBg border-b border-lBorder">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
            <AnimateOnScroll className="text-center mb-10 space-y-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-evliqMain bg-evliqMain/10 border border-evliqMain/20 rounded-full">Our Work</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-lText">Featured Projects</h2>
              <p className="text-lTextMuted max-w-xl mx-auto">Real projects delivering real results for businesses across industries.</p>
            </AnimateOnScroll>
          </div>
          {/* Full-bleed slider — no horizontal padding */}
          <AnimateOnScroll>
            <PortfolioSlider />
          </AnimateOnScroll>
          <div className="pb-16" />
        </section>

        {/* ═══ TECH STACK ═══ */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-lBgAlt border-b border-lBorder">
          <div className="max-w-4xl mx-auto text-center">
            <AnimateOnScroll>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-evliqMain bg-evliqMain/10 border border-evliqMain/20 rounded-full mb-4">Our Stack</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-lText mb-8">Built With Modern Technology</h2>
            </AnimateOnScroll>
            <StaggerChildren className="flex flex-wrap justify-center gap-3">
              {TECH.map((t) => (
                <span key={t} className="px-4 py-2 bg-white border border-lBorder hover:border-evliqMain/40 rounded-lg text-sm text-lTextMuted hover:text-evliqMain transition-all cursor-default shadow-sm">{t}</span>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* ═══ WHY US ═══ */}
        <section id="why-us" className="py-24 px-4 sm:px-6 lg:px-8 bg-lBg border-b border-lBorder">
          <div className="max-w-6xl mx-auto">
            <AnimateOnScroll className="text-center mb-16 space-y-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-evliqMain bg-evliqMain/10 border border-evliqMain/20 rounded-full">Why Evliq Labs</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-lText">Why Choose Us</h2>
            </AnimateOnScroll>

            <StaggerChildren className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_US.map((item) => (
                <div key={item.title} className="group bg-white border border-lBorder hover:border-evliqMain/40 rounded-2xl p-6 transition-all hover:-translate-y-1 shadow-sm hover:shadow-md">
                  <div className="w-12 h-12 rounded-xl bg-evliqMain/10 flex items-center justify-center text-evliqMain mb-4 group-hover:bg-evliqMain/20 transition">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-lText mb-2">{item.title}</h3>
                  <p className="text-sm text-lTextMuted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* ═══ TESTIMONIALS ═══ */}
        <Testimonials />

        {/* ═══ CONTACT CTA ═══ */}
        <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-lBgAlt">
          <div className="max-w-4xl mx-auto">
            <AnimateOnScroll>
              <div className="bg-white border border-lBorder rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-lg">
                {/* Subtle green glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-evliqMain/8 blur-[100px] rounded-full pointer-events-none" />
                <div className="relative z-10 space-y-6">
                  <h2 className="text-3xl sm:text-4xl font-bold text-lText">
                    Ready to Build Something <span className="text-evliqMain">Amazing?</span>
                  </h2>
                  <p className="text-lTextMuted max-w-xl mx-auto">
                    Let&apos;s discuss your project. Free consultation — no obligations. We&apos;ll analyze your needs and provide a custom quote.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                    <a href="https://wa.me/94757303823" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-evliqMain hover:bg-evliqMainHover text-white font-bold rounded-xl shadow-lg shadow-evliqMain/25 hover:shadow-evliqMain/40 transition-all">
                      {Icons.whatsapp} WhatsApp: +94 757 303 823
                    </a>
                    <a href="mailto:evliqlabs@gmail.com" className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-lBorder text-lText font-bold rounded-xl hover:border-evliqMain/40 hover:bg-lSurface transition-all">
                      {Icons.mail} evliqlabs@gmail.com
                    </a>
                  </div>
                  <div className="flex justify-center gap-4 pt-4">
                    <a href="https://www.instagram.com/evliqlabs/" target="_blank" rel="noopener noreferrer" className="p-3 bg-lSurface hover:bg-evliqMain/10 text-lTextMuted hover:text-evliqMain rounded-xl border border-lBorder transition-all">{Icons.instagram}</a>
                    <a href="https://www.tiktok.com/@evliqlabs" target="_blank" rel="noopener noreferrer" className="p-3 bg-lSurface hover:bg-evliqMain/10 text-lTextMuted hover:text-evliqMain rounded-xl border border-lBorder transition-all">{Icons.tiktok}</a>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </section>

      </div>{/* end light wrapper */}

      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
