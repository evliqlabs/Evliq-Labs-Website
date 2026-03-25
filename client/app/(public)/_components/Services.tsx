const services = [
  {
    title: "Web Development",
    desc: "Full-stack apps, SaaS, dashboards and scalable platforms.",
    tags: ["React", "Next.js", "Node.js"],
  },
  {
    title: "Mobile Applications",
    desc: "Cross-platform apps with high performance.",
    tags: ["React Native", "Flutter"],
  },
  {
    title: "Cloud & DevOps",
    desc: "CI/CD pipelines and scalable infrastructure.",
    tags: ["AWS", "Docker"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-6  ">
      <p className="text-evliqMain font-mono uppercase font-medium text-2xl">{"//"} Services</p>
      <h2 className="text-3xl font-mono my-6 text-evliqWhite">
        Everything your business needs to ship.
      </h2>
      <p>From MVP enterprise - we cover the full stack. Every service is engineered for performance, scale, measurable ROI.</p>

      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div key={i} className="p-6 bg-[#090D0B] border border-white/10 rounded-lg">
            <h3 className="font-mono text-lg mb-2 text-white">{s.title}</h3>
            <p className="text-gray-400 text-sm">{s.desc}</p>

            <div className="flex gap-2 mt-4 flex-wrap">
              {s.tags.map((tag, i) => (
                <span key={i} className="text-xs border border-green-500/20 px-2 py-1 text-evliqMain rounded">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}