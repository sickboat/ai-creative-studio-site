import { Hero } from "@/components/Hero";
import { LogosMarquee } from "@/components/LogosMarquee";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { CaseStudies } from "@/components/CaseStudies";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { ContactForm } from "@/components/ContactForm";

export default function Page() {
  return (
    <>
      <Hero />
      <LogosMarquee />
      <Services />
      <Process />
      <CaseStudies />
      <Testimonials />
      <FAQ />
      <CTA />
      <section className="section container">
        <ContactForm />
      </section>
    </>
  );
}
