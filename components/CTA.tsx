import Link from "next/link";
import { Button } from "./ui/Button";

export function CTA() {
  return (
    <section className="section container">
      <div className="card p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl font-bold">Ready to ship faster?</h3>
          <p className="mt-2 text-zinc-300">Book a strategy call and get a tailored plan in 48 hours.</p>
        </div>
        <Link href="#contact"><Button>Book a strategy call</Button></Link>
      </div>
    </section>
  )
}
