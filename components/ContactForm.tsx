"use client";

import { useState } from "react";

export function ContactForm() {
  const [state, setState] = useState<{ ok?: boolean; message?: string; loading?: boolean }>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState({ loading: true });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(fd.entries()))
      });
      const data = await res.json();
      setState({ ok: res.ok, message: data.message });
      if (res.ok) (e.target as HTMLFormElement).reset();
    } catch (err: any) {
      setState({ ok: false, message: err?.message || "Something went wrong" });
    }
  }

  return (
    <div id="contact" className="card p-6 w-full">
      <h3 className="text-xl font-semibold">Tell us about your goals</h3>
      <form onSubmit={onSubmit} className="mt-4 grid md:grid-cols-2 gap-4">
        <input name="company" placeholder="Company" className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3" required />
        <input name="name" placeholder="Your name" className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3" required />
        <input name="email" type="email" placeholder="Work email" className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 md:col-span-2" required />
        <input type="text" name="website" placeholder="Company website" className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 md:col-span-2"/>
        <textarea name="message" placeholder="What are you looking to achieve?" className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 md:col-span-2" rows={5} required />
        {/* honeypot */}
        <input name="company_website" className="hidden" tabIndex={-1} aria-hidden="true" />
        <button className="md:col-span-2 inline-flex items-center justify-center rounded-xl bg-brand px-4 py-3 text-white font-semibold hover:bg-brand-light focus:outline-none focus:ring-2 focus:ring-brand-light/50 active:scale-[0.98] transition">
          {state.loading ? "Sending..." : "Submit"}
        </button>
        {state.message && (
          <p className={`md:col-span-2 text-sm ${state.ok ? "text-emerald-400" : "text-red-400"}`}>
            {state.message}
          </p>
        )}
      </form>
    </div>
  )
}
