"use client";

// PAGE COMPOSITION
// The page file now describes the order of the sections. Each section has its
// own component, so its layout and behaviour can be developed independently.

import { useRef } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { AppleScrollSection, FadeUp } from "@/components/ScrollReveal";
import { Parallax, ScrollMarquee, ScrollProgressBar } from "@/components/Parallax";
import SectionHeading from "@/components/sections/SectionHeading";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ProcessSection from "@/components/sections/ProcessSection";
import CADSection from "@/components/sections/CADSection";
import MusicSection from "@/components/sections/MusicSection";
import ContactSection from "@/components/sections/ContactSection";

function AboutSection({ sectionRef }) {
  // This is intentionally the original About section: its text, layout,
  // typography, colours and parallax treatment are being preserved.
  return (
    <section id="about" ref={sectionRef} className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-olive px-6 py-32 text-cream md:px-10">
      <AppleScrollSection sectionRef={sectionRef} className="w-full">
        <SectionHeading number="01" title="About" light />
        <div className="mx-auto grid w-full max-w-6xl gap-14 md:grid-cols-[1fr_1.4fr]">
          <Parallax speed={60}>
            <p className="font-display text-5xl italic leading-tight text-cream md:text-7xl">Telling my story.</p>
          </Parallax>
          <FadeUp delay={0.15} className="space-y-5 text-lg leading-relaxed">
            <p>I&apos;m Divine Obienu, an aspiring Design Engineer who is always curious about how things work and how to make them better. I like taking an idea from a sketch to a 3D model, and then into a real-world prototype.</p>
            <p>Outside of engineering, I love to spend time making music, learning about different cultures/thought processes of people and in some occasions animals. In my music, I&apos;m mainly writing things that are about faith, however a common theme you&apos;d find in my lyrics isn&apos;t me dishing a line about &quot;find Christ&quot; but rather it&apos;s more about telling my story and experiences I&apos;ve had. Which all in all is what everything I do is about. Telling my story.</p>
            <p>This portfolio showcases skills I&apos;ve spent my time developing; however, it is nowhere near complete yet. There is still so much more I want to learn and create, and I hope to share that journey with you.</p>
          </FadeUp>
        </div>
      </AppleScrollSection>
    </section>
  );
}

export default function Home() {
  const aboutRef = useRef(null);

  return (
    <main className="relative w-full overflow-x-clip">
      <ScrollProgressBar />
      <Navbar />
      <Hero />

      <div className="relative z-10 -mt-10 rounded-t-[2.5rem] bg-cream md:rounded-t-[2.5rem]">
        <div className="pt-12">
          <ScrollMarquee words={["Design Engineering", "3D Modelling", "Prototyping", "Music", "Expression"]} className="py-2 font-display text-4xl italic leading-normal text-olive md:text-6xl md:leading-normal" />
        </div>
        <AboutSection sectionRef={aboutRef} />
        <ProjectsSection />
      </div>

      <ProcessSection />
      <CADSection />
      <MusicSection />
      <ContactSection />

      <footer className="bg-olive-night px-6 pb-24 pt-14 text-center text-cream">
        <p className="font-display text-3xl italic">Divine Obienu</p>
        <p className="mt-2 text-xs uppercase tracking-[0.3em] text-sage">Design Engineer · Creator · Innovator</p>
        <p className="mt-5 text-[10px] text-cream/45">Designed and built by Divine Obienu</p>
      </footer>
    </main>
  );
}
