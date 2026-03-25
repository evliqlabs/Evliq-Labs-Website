export default function Why() {
  return (
    <section id="why" className="py-20 px-6 text-white">
      <h2 className="text-3xl font-mono mb-10">Why evliq_labs</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {["Business-first", "Full-cycle", "Transparent", "Post-launch"].map((item, i) => (
          <div key={i} className="p-6 border border-white/10 rounded-lg">
            <h3 className="font-mono">{item}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}