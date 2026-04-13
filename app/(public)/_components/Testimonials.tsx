"use client";
import { motion, Variants } from "framer-motion";

const testimonials = [
  {
    name: "Kasun Perera",
    role: "Gem Dealer, Ratnapura",
    quote: "Before Evliq Labs, I was tracking everything in a notebook. Now I have a proper system — stock, invoices, buyer history. I closed 2 international deals in the first week after launching my online catalogue.",
    initials: "KP",
    result: "2 export deals in week 1",
  },
  {
    name: "Nimasha Fernando",
    role: "Founder, DeliverNow, Colombo",
    quote: "They built our delivery app in less than 2 months. Our bookings went up 40% in the first month. The price was very reasonable and they trained our whole team after launch.",
    initials: "NF",
    result: "40% more bookings",
  },
  {
    name: "Amali Wijesinghe",
    role: "Jewelry Shop Owner, Kandy",
    quote: "I was worried it would be too expensive. But Evliq Labs gave me a fixed price, delivered on time, and the POS system has made billing so much faster. My staff loves it.",
    initials: "AW",
    result: "3× faster checkout",
  },
  {
    name: "Mohamed Farzan",
    role: "Gem Exporter, Beruwala",
    quote: "Foreign buyers now find me online. Evliq Labs built me a professional platform with photos and certificates. My business looks international now — and I am getting more inquiries than ever.",
    initials: "MF",
    result: "International buyers found online",
  },
];

export default function Testimonials() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section className="py-24 px-6 bg-evliqLightSurface">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <p className="text-evliqMain font-semibold uppercase tracking-widest text-sm mb-3">Client Stories</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-evliqLightText leading-tight mb-4">
            Real businesses. <span className="text-evliqMain">Real results.</span>
          </h2>
          <p className="text-evliqLightTextSecondary text-lg leading-relaxed">
            Don't take our word for it — here's what our clients say after working with Evliq Labs.
          </p>
        </div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={itemVariants}
              className="group flex flex-col p-8 bg-white rounded-2xl border border-evliqLightBorder hover:border-evliqMain/30 hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              {/* Result badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-evliqMain/10 border border-evliqMain/20 text-evliqMain text-xs font-semibold mb-5 self-start">
                <div className="w-1.5 h-1.5 rounded-full bg-evliqMain" />
                {t.result}
              </div>

              <div className="text-4xl text-evliqMain/15 font-serif leading-none mb-3 group-hover:text-evliqMain/25 transition-colors">"</div>
              <p className="text-evliqLightTextSecondary leading-relaxed text-sm flex-grow mb-6">{t.quote}</p>

              <div className="flex items-center gap-3 pt-5 border-t border-evliqLightBorder">
                <div className="w-10 h-10 rounded-full bg-evliqMain flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="text-evliqLightText font-semibold text-sm">{t.name}</p>
                  <p className="text-evliqLightTextSecondary text-xs">{t.role}</p>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-evliqMain group-hover:w-full transition-all duration-600 rounded-b-2xl" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
