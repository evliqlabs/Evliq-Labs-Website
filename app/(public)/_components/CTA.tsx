"use client";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section id="contact" className="py-24 px-6 bg-evliqBackground relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-[300px] bg-evliqMain/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-evliqMain/10 border border-evliqMain/20 text-evliqMain text-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-evliqMain animate-pulse" />
            Free consultation — takes only 15 minutes
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-evliqTextPrimary mb-4 leading-tight">
            Ready to Get More Customers <br />
            <span className="text-evliqMain">and Grow Your Business?</span>
          </h2>

          <p className="text-evliqTextSecondary text-lg mb-4 leading-relaxed max-w-xl mx-auto">
            Join 15+ businesses in Sri Lanka that already use Evliq Labs to run smarter and sell more.
          </p>

          <p className="text-evliqMain text-sm font-semibold mb-10">
            No upfront payment · Fixed price · Delivered on time · We train your team
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <motion.a href="mailto:evliqlabs@gmail.com"
              whileHover={{ scale: 1.03, boxShadow: "0px 0px 20px rgba(61,190,108,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="bg-evliqMain text-evliqBackground px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-evliqMainHover transition-colors">
              Get a Free Demo
            </motion.a>

            <motion.a href="https://wa.me/94757303823?text=Hi%20Evliq%20Labs%2C%20I%27d%20like%20to%20discuss%20my%20business."
              target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              className="bg-[#25D366] text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-[#1fb855] transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Message on WhatsApp
            </motion.a>
          </div>

          <p className="text-sm text-evliqTextSecondary">
            Or email us at{" "}
            <a href="mailto:evliqlabs@gmail.com" className="text-evliqTextPrimary hover:text-evliqMain transition-colors underline underline-offset-4">
              evliqlabs@gmail.com
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
