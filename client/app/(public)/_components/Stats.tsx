const stats = [
  { num: "120+", label: "Projects Shipped" },
  { num: "98%", label: "Client Retention" },
  { num: "40+", label: "Enterprise Clients" },
  { num: "6yrs", label: "In the Industry" },
];

export default function Stats() {
  return (
    <section className="grid md:grid-cols-4 text-center border-y border-white/10 bg-[#111815]">
      {stats.map((s, i) => (
        <div key={i} className="py-10 border-r last:border-none border-white/10">
          <h2 className="text-3xl font-mono text-evliqMain">{s.num}</h2>
          <p className="text-sm text-gray-400 mt-2">{s.label}</p>
        </div>
      ))}
    </section>
  );
}