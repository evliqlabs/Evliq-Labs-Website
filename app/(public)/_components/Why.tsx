"use client";
import { motion, Variants } from "framer-motion";

const reasons = [
  {
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" /></svg>,
    title: "We focus on your results, not just delivery",
    desc: "Every decision we make is tied to one thing — getting you more customers and more revenue. We measure success by your business growth, not just by launching a website.",
  },
  {
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    title: "Fixed price — the quote we give is what you pay",
    desc: "No hidden charges. No extra bills halfway through. The price we quote before we start is the price you pay at the end. Simple as that.",
  },
  {
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    title: "On-time delivery — or you get a discount",
    desc: "We commit to a deadline before we start. If we miss it, you automatically get a discount. We've never had to give one — but the promise keeps us accountable.",
  },
  {
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" /></svg>,
    title: "We train your team — and stay after launch",
    desc: "We don't just hand over the software and disappear. We train your staff, answer questions, and provide support for months after launch. You're never left on your own.",
  },
];

export default function Why() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="why" className="py-24 px-6 bg-evliqLight">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <p className="text-evliqMain font-semibold uppercase tracking-widest text-sm mb-3">Why Evliq Labs</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-evliqLightText leading-tight mb-4">
            We Put Our Reputation <span className="text-evliqMain">on the Line</span>
          </h2>
          <p className="text-evliqLightTextSecondary text-lg leading-relaxed">
            Any developer can promise results. Here's what actually makes us different — and why our clients keep referring us.
          </p>
        </div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-2 gap-6">
          {reasons.map((item, i) => (
            <motion.div key={i} variants={itemVariants}
              className="group p-8 bg-evliqLightSurface rounded-2xl border border-evliqLightBorder hover:border-evliqMain/40 hover:shadow-md transition-all duration-300 relative overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-white border border-evliqLightBorder flex items-center justify-center text-evliqMain mb-5 group-hover:bg-evliqMain group-hover:text-white group-hover:border-evliqMain transition-all duration-300 shadow-sm">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-evliqLightText mb-3 group-hover:text-evliqMain transition-colors">{item.title}</h3>
              <p className="text-evliqLightTextSecondary leading-relaxed">{item.desc}</p>
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-evliqMain group-hover:w-full transition-all duration-600 ease-out" />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA mid-page */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 p-8 bg-evliqLightSurface rounded-2xl border border-evliqLightBorder flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-evliqLightText font-bold text-xl mb-1">Your competitors are already online. Don't let them win.</p>
            <p className="text-evliqLightTextSecondary text-sm">Every day without a digital system is a day you're leaving money on the table.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a href="#contact" className="bg-evliqMain text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-evliqMainHover transition-colors text-center">
              Start Your Website Today
            </a>
            <a href="https://wa.me/94757303823" target="_blank" rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#1fb855] transition-colors text-center">
              WhatsApp Us Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
