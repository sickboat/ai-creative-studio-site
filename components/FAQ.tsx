export function FAQ() {
  const items = [
    ["How are you different from an agency?", "We combine senior creatives with engineers and data folks to ship assets and systems. That means faster cycles and measurable outcomes."],
    ["What about brand safety and compliance?", "We implement governance, human-in-the-loop QA and vendor security reviews. Nothing goes live without approvals."],
    ["Do you replace internal teams?", "No. We augment them, unblocking bandwidth and building playbooks your team can run."],
    ["Which models/tools do you use?", "We are model-agnostic and choose tools that fit your security, cost and quality constraints."],
  ];

  return (
    <section id="faq" className="section container">
      <h2 className="text-3xl sm:text-4xl font-extrabold">FAQ</h2>
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        {items.map(([q,a]) => (
          <div key={q} className="card p-6">
            <div className="font-semibold">{q}</div>
            <p className="mt-2 text-sm text-zinc-400">{a}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
