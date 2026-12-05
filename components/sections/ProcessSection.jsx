import SectionHeading from "./SectionHeading";
import { FadeUp } from "@/components/ScrollReveal";
import { Parallax, ParallaxImage } from "@/components/Parallax";

const stages = [
  { number: "01", title: "Understand", description: "Research the problem, identify the user and define what the design needs to achieve." },
  { number: "02", title: "Explore", description: "Sketch alternatives, model forms and test different ways of approaching the brief." },
  { number: "03", title: "Realise", description: "Prototype, evaluate what works and refine the design into something tangible." },
];

export default function ProcessSection() {
  return (
    <section id="process" aria-labelledby="process-title" className="relative overflow-hidden bg-olive-night px-6 py-28 text-cream md:px-10 md:py-36">
      <div className="absolute inset-0 opacity-25">
        <ParallaxImage src="/images/blender/skatepark.png" alt="" className="absolute inset-0 h-full w-full" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-olive-night/90 via-olive-night/80 to-olive-night/95" />
      <div className="relative z-10">
        <SectionHeading number="03" title="How I Work" light />
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Parallax speed={35}>
            <FadeUp>
              <p className="font-display text-4xl leading-tight md:text-6xl">From an early idea to something you can <span className="italic text-sage">hold.</span></p>
              <p className="mt-8 max-w-lg text-sm leading-7 text-cream/75 md:text-base">I enjoy the process of turning abstract ideas into physical outcomes. Each stage gives me a chance to question assumptions, learn a new technique and make the next iteration stronger.</p>
            </FadeUp>
          </Parallax>
          <div className="border-t border-cream/20">
            {stages.map((stage, index) => (
              <FadeUp key={stage.number} delay={index * 0.1}>
                <div className="grid grid-cols-[54px_1fr] gap-4 border-b border-cream/20 py-6 md:grid-cols-[70px_1fr] md:py-8">
                  <span className="pt-1 text-xs tracking-[0.2em] text-sage">{stage.number}</span>
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl">{stage.title}</h3>
                    <p className="mt-2 max-w-lg text-sm leading-6 text-cream/70">{stage.description}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
