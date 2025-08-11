export function Services() {
  const items = [
    {
      title: "AI Strategy & Governance",
      desc: "Use-cases, risk controls and ROI models that align with legal, IT and brand.",
      bullets: ["Policy & prompt governance", "Security reviews & vendor selection", "Measurement & ROI"],
    },
    {
      title: "Design at Scale",
      desc: "Design systems, brand kits and multi-market toolkits for repeatable quality.",
      bullets: ["Design tokens & UI kits", "Template & component libraries", "Brand QA & localization"],
    },
    {
      title: "Generative Content",
      desc: "Ads, landing pages, video explainers and socials—human-crafted, AI-accelerated.",
      bullets: ["Motion & video production", "Image generation & editing", "Copy & SEO content"],
    },
    {
      title: "Content Automation",
      desc: "Programmatic pipelines that turn datasets into content safely and fast.",
      bullets: ["ETL & enrichment", "Approval workflows", "A/B testing & CRO"],
    },
  ]

  return (
    <section id="services" className="section container">
      <h2 className="text-3xl sm:text-4xl font-extrabold">Services that ship outcomes</h2>
      <p className="mt-3 text-zinc-300">Plug in a senior cross-functional team for strategy, production and iteration.</p>
      <div className="mt-10 grid md:grid-cols-2 gap-6">
        {items.map((it) => (
          <div key={it.title} className="card p-6">
            <div className="text-xl font-semibold">{it.title}</div>
            <p className="mt-2 text-zinc-300">{it.desc}</p>
            <ul className="mt-4 space-y-2 text-sm text-zinc-400 list-disc list-inside">
              {it.bullets.map(b => <li key={b}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
