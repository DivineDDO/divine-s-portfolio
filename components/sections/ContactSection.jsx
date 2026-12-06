import { FadeUp } from "@/components/ScrollReveal";
import ContactForm from "@/components/ContactForm";
import { Parallax } from "@/components/Parallax";

// Public contact links. Keeping these together makes them easy to update later.
const CONTACT_LINKS = {
  linkedin: "https://www.linkedin.com/in/divine-obienu-982a45289",
  email: "Divineobienu@gmail.com",
};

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
          <h2 className="mt-5 font-display text-5xl font-semibold leading-tight text-olive-night md:text-7xl">
            Have an idea?
            <span className="block font-normal italic text-olive">Let&apos;s make it real.</span>
          </h2>
          <p className="mt-7 max-w-lg text-sm leading-7 text-olive-deep md:text-base">
            Whether it is a project, an opportunity or simply a conversation about design and engineering, I would be glad to hear from you.
          </p>

          {/* Direct contact options sit beside the form, so visitors can choose
              whether to send a message here or contact me through another channel. */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={CONTACT_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Divine Obienu on LinkedIn (opens in a new tab)"
              className="inline-flex min-h-12 items-center gap-3 rounded-full bg-olive px-6 py-3 text-sm font-semibold text-cream shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-olive-night focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 18V9.7H5.58V18h2.76ZM6.96 8.57a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2ZM18.42 18v-4.55c0-2.44-1.3-3.58-3.04-3.58-1.4 0-2.03.77-2.38 1.31V9.7h-2.76V18H13v-4.1c0-1.08.2-2.12 1.54-2.12 1.32 0 1.34 1.23 1.34 2.19V18h2.54Z" />
              </svg>
              Connect on LinkedIn
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href={"mailto:" + CONTACT_LINKS.email}
              className="inline-flex min-h-12 items-center gap-3 rounded-full border border-olive/35 bg-cream-light/70 px-6 py-3 text-sm font-semibold text-olive-night transition duration-200 hover:-translate-y-0.5 hover:border-olive hover:bg-cream-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              Email Me
            </a>
          </div>

          <p className="mt-4 text-xs text-olive/75">{CONTACT_LINKS.email}</p>
        </FadeUp>

        <FadeUp delay={0.12}>
          <ContactForm />
        </FadeUp>
      </div>
    </section>
  );
}
