export function Testimonials() {
  const quotes = [
    [""They operate like an in-house team—fast, proactive and detail-obsessed."", "VP Growth, SaaS"],
    [""The automation work paid for itself in a month."", "Head of Performance, DTC"],
    [""Security-first mindset gave IT and Legal confidence to scale."", "CISO, Fintech"]
  ];

  return (
    <section className="section container">
      <div className="card p-8">
        <h3 className="text-2xl font-bold">What partners say</h3>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {quotes.map(([q,a]) => (
            <blockquote key={q} className="p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-zinc-200">{q}</p>
              <cite className="mt-3 block text-sm text-zinc-400 not-italic">{a}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
