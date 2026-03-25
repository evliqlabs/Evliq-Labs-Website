export default function Process() {
  return (
    <section id="process" className="py-20 bg-[#111815] text-center text-white">
      <h2 className="text-3xl font-mono mb-10">How we work</h2>

      <div className="grid md:grid-cols-4 gap-6 px-6">
        {["Discovery", "Architecture", "Build", "Launch"].map((step, i) => (
          <div key={i}>
            <div className="w-12 h-12 mx-auto rounded-full border border-green-500 flex items-center justify-center text-evliqMain font-mono mb-4">
              0{i + 1}
            </div>
            <h3 className="font-mono">{step}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}