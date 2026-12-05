import { FadeUp } from "@/components/ScrollReveal";
import { ScrollMarquee } from "@/components/Parallax";

// A shared heading style. Each section can have a different layout without
// having to rebuild the heading treatment every time.
export default function SectionHeading({ number, title, light = false }) {
  const headingText = light ? "text-sage" : "text-olive";
  const underline = light ? "bg-sage" : "bg-olive";

  return (
    <div className="relative mx-auto mb-16 w-full max-w-6xl">
      <ScrollMarquee
        words={[title]}
        reverse
        className={"outline-word pointer-events-none absolute -top-16 left-1/2 w-screen -translate-x-1/2 font-display text-[7rem] font-bold leading-[1.3] md:-top-28 md:text-[11rem] md:leading-[1.3] " + (light ? "outline-word-light" : "")}
      />
      <FadeUp className="relative">
        <p className={"mb-2 text-xs uppercase tracking-[0.35em] " + headingText}>{number}</p>
        <h2 className="font-display text-5xl font-semibold tracking-tight md:text-6xl">{title}</h2>
        <div className={"mt-4 h-1 w-24 rounded-full " + underline} />
      </FadeUp>
    </div>
  );
}
