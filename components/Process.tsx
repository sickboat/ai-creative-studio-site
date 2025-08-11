export function Process() {
  const steps = [
    ["Discovery", "We define goals, constraints, data sources and success metrics."],
    ["Design Sprint", "Rapid concepts turn into approved creative directions and test plans."],
    ["Build & Automate", "We ship the first assets, connect pipelines and QA with brand/IT."],
    ["Experiment & Scale", "Move from one-offs to playbooks: variants, channels and markets."],
  ];

  return (
    <section id="process" className="section container">
      <h2 className="text-3xl sm:text-4xl font-extrabold">How we work</h2>
      <p className="mt-3 text-zinc-300">Fast feedback loops, clear ownership, measurable results.</p>
      <div className="mt-10 grid md:grid-cols-4 gap-6">
        {steps.map(([title, desc], i) => (
          <div key={title} className="card p-6 relative">
            <div className="text-5xl font-black text-brand/30">{i+1}</div>
            <div className="mt-4">
              <div className="font-semibold">{title}</div>
              <p className="mt-1 text-sm text-zinc-400">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
