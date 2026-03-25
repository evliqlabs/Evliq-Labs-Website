export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28 bg-[#090D0B] text-white relative">
      
      <div className="text-xs border border-green-500/20 px-4 py-1 rounded-full text-evliqMain mb-6 font-mono">
        $ Fork the future — v2.0 now live
      </div>

      <h1 className="font-mono text-5xl md:text-7xl font-bold">
        <span className="text-evliqMain">ev</span>liq_labs
      </h1>

      <p className="text-evliqMain opacity-70 font-mono mt-2">
        $ Fork the future
      </p>

      <p className="max-w-xl text-gray-400 mt-6">
        We build the software that powers your business — from sleek web apps and mobile platforms
        to enterprise systems that scale.
      </p>

      <div className="flex gap-4 mt-8">
        <a className="bg-evliqMain text-black px-6 py-3 rounded font-mono">
          Explore Services
        </a>
        <a className="border border-white/20 px-6 py-3 rounded text-gray-400 hover:border-evliqMain hover:text-evliqMain font-mono">
          Book a Call →
        </a>
      </div>
    </section>
  );
}