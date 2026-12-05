import { FadeUp } from "@/components/ScrollReveal";
import ContactForm from "@/components/ContactForm";
import { Parallax } from "@/components/Parallax";

export default function ContactSection() {
  return (
    <section id="contact" className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-cream-deep px-6 py-28 md:px-10">
      <Parallax speed={120} className="pointer-events-none absolute -left-16 bottom-0 h-96 w-72">
        <div className="h-96 w-72 rounded-t-full bg-sage/60" />
      </Parallax>
      <Parallax speed={-80} className="pointer-events-none absolute -right-20 top-24 h-72 w-72">
        <div className="h-72 w-72 rounded-full border-[28px] border-olive/20" />
      </Parallax>
      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center">
        <FadeUp>
          <p className="text-xs uppercase tracking-[0.3em] text-olive">06 / Get in touch</p>
          <h2 className="mt-5 font-display text-5xl font-semibold leading-tight text-olive-night md:text-7xl">Have an idea?<span className="block font-normal italic text-olive">Let&apos;s make it real.</span></h2>
          <p className="mt-7 max-w-lg text-sm leading-7 text-olive-deep md:text-base">Whether it is a project, an opportunity or simply a conversation about design and engineering, I would be glad to hear from you.</p>
        </FadeUp>
        <FadeUp delay={0.12}><ContactForm /></FadeUp>
      </div>
    </section>
  );
}
