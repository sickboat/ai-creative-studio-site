export function CaseStudies() {
  const cases = [
    {
      title: "Fintech: 6x ad ROAS via creative automation",
      desc: "Generated 400+ on-brand variants across 7 markets; weekly learnings rolled into playbooks.",
    },
    {
      title: "SaaS: Design system + web refresh in 5 weeks",
      desc: "Unified tokens, components and marketing site; improved lighthouse to 95+/A11y AA.",
    },
    {
      title: "Retail: Gen video for seasonal campaigns",
      desc: "Concept-to-cutdowns in 10 days; 32% lift in thumb-stop rate vs. prior period.",
    },
  ];

  return (
    <section id="work" className="section container">
      <h2 className="text-3xl sm:text-4xl font-extrabold">Selected work</h2>
      <p className="mt-3 text-zinc-300">Outcomes across SaaS, finance, retail and media.</p>
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {cases.map((c) => (
          <article key={c.title} className="card p-6">
            <div className="aspect-video rounded-xl bg-white/5 border border-white/10" />
            <div className="mt-4 font-semibold">{c.title}</div>
            <p className="mt-1 text-sm text-zinc-400">{c.desc}</p>
            <button className="mt-4 underline text-brand">Read case study</button>
          </article>
        ))}
      </div>
    </section>
  )
}
