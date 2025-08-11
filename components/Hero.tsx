"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "./ui/Button";

export function Hero() {
  return (
    <section className="section container">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Your AI creative team, <span className="text-brand">on demand</span>.
          </motion.h1>
          <motion.p
            className="mt-6 text-lg text-zinc-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            We design, automate and scale content with human taste and machine speed—without compromising security, brand or compliance.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Link href="#contact"><Button>Book a strategy call</Button></Link>
            <Link href="#work" className="px-4 py-2 rounded-xl border border-white/10 hover:bg-white/5">See our work</Link>
          </motion.div>
          <p className="mt-6 text-sm text-zinc-400">Typical turnaround: 24–72 hours • SLA-backed • Enterprise-ready</p>
        </div>
        <motion.div
          className="card p-6"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-2 gap-4">
            {[
              ["Design Systems", "Scalable tokens, components & docs."],
              ["Gen Video & Motion", "From concept to cutdowns in days."],
              ["Content Automation", "Pipelines for blogs, ads, email & SEO."],
              ["Experimentation", "Rapid variant testing & CRO."],
            ].map(([title, desc], i) => (
              <div key={i} className="p-4 rounded-xl border border-white/10 bg-white/5">
                <div className="font-semibold">{title}</div>
                <p className="mt-1 text-sm text-zinc-400">{desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
