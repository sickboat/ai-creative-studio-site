export function LogosMarquee() {
  return (
    <section className="py-12 border-y border-white/10 bg-neutral-900/40">
      <div className="container">
        <p className="text-center text-sm uppercase tracking-widest text-zinc-400">Trusted by growth teams</p>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 opacity-80">
          {["Acme", "Lumina", "Zenith", "Nimbus", "Atlas", "Quanta"].map((name) => (
            <div key={name} className="h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400">{name}</div>
          ))}
        </div>
      </div>
    </section>
  )
}
