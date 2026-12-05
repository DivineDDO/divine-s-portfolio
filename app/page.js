"use client";
// Runs in the browser instead of on the server, since it needs to react to scrolling, hovering and clicks.

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import { FadeUp, AppleScrollSection } from "@/components/ScrollReveal";
import {
  Parallax,
  ParallaxImage,
  ScrollMarquee,
  ScrollRevealText,
  ScrollProgressBar,
} from "@/components/Parallax";
import { blenderProjects } from "./data";

// The two featured projects. To add another, copy a block and change the details.
const featuredProjects = [
  {
    title: "LED Lamp",
    label: "Personal Project • Year 10–11",
    art: "lamp",
    speed: 25,
    href: "https://1drv.ms/p/c/f5bd0da8c5428b6f/EbAq4qFF95ZKmnc7aFObCv4BjB_rHf3NJmEZID0bu7Ltag?e=h0poN3",
    description:
      "My first design project, built outside of any coursework. A minimalist LED lamp that prioritises clean form, controlled light spill and user comfort — exploring how simple geometry, surface treatment and colour temperature can shape the mood of a space.",
  },
  {
    title: "Transitional Chess",
    label: "GCSE Design & Technology Project",
    art: "chess",
    speed: 70,
    href: "https://1drv.ms/p/c/f5bd0da8c5428b6f/EdmV14zrVQNDo9OLi6NbbgkBsy614qP7DozEm5fwVdV7xA?e=33pYzf",
    description:
      'Created for the "Educational Games and Toys" unit of my GCSE coursework, this reimagined chess set transitions between different "dimensions" of play, exploring how an added spatial layer can increase strategic depth and encourage more abstract thinking about movement and position.',
  },
];

// Section title with a number, plus a giant outlined copy of the word sliding behind it.
function SectionHeading({ number, title, light = false }) {
  return (
    <div className="relative mx-auto mb-12 w-full max-w-6xl">
      <ScrollMarquee
        words={[title]}
        reverse
        className={`outline-word ${light ? "outline-word-light" : ""} pointer-events-none absolute -top-16 left-1/2 w-screen -translate-x-1/2 font-display text-[7rem] font-bold leading-[1.3] md:-top-28 md:text-[11rem] md:leading-[1.3]`}
      />
      <FadeUp className="relative">
        <p className={`mb-2 text-xs uppercase tracking-[0.35em] ${light ? "text-sage" : "text-olive"}`}>
          {number}
        </p>
        <h2 className="font-display text-5xl font-semibold tracking-tight md:text-6xl">{title}</h2>
        <div className={`mt-4 h-1 w-24 rounded-full ${light ? "bg-sage" : "bg-olive"}`} />
      </FadeUp>
    </div>
  );
}

// Simple shape artwork for each featured project card.
function ProjectArt({ type }) {
  return (
    <div aria-hidden="true" className="relative h-52 w-full overflow-hidden rounded-3xl bg-olive-deep">
      {type === "lamp" ? (
        <>
          <Parallax speed={22} className="absolute left-1/2 top-3 h-44 w-44 -translate-x-1/2">
            <div className="h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(252,248,236,0.9),rgba(233,223,192,0.25)_45%,transparent_70%)]" />
          </Parallax>
          <div className="absolute bottom-0 left-1/2 h-24 w-1.5 -translate-x-1/2 bg-cream" />
          <div className="absolute bottom-20 left-1/2 h-12 w-28 -translate-x-1/2 rounded-t-full bg-cream" />
        </>
      ) : (
        <Parallax speed={30} className="absolute -inset-10">
          <div className="h-72 w-full rotate-12 scale-125 bg-[repeating-conic-gradient(#e9dfc0_0_25%,#5c6630_0_50%)] bg-[length:72px_72px] opacity-80" />
        </Parallax>
      )}
    </div>
  );
}

// One card in the CAD grid. Clicking it opens the full-size popup further down.
// Just hovering, without clicking, zooms it in slightly after 1.5 seconds.
function ProjectCard({ proj, onOpen }) {
  const [previewing, setPreviewing] = useState(false);
  const [imageSrc, setImageSrc] = useState(proj.thumbnail || "/images/placeholder-project.svg");
  const timerRef = useRef(null); // the pending 1.5s timer, so we can cancel it if the mouse leaves early

  const handleMouseEnter = () => {
    timerRef.current = setTimeout(() => setPreviewing(true), 1500);
  };
  const handleMouseLeave = () => {
    clearTimeout(timerRef.current);
    setPreviewing(false);
  };

  // Clear the timer if the card gets removed from the page while it's still running.
  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <motion.button
      type="button"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onOpen(proj.id)}
      whileHover={{ y: -8 }}
      className="block w-full cursor-pointer rounded-[2rem] bg-cream p-3 text-left text-olive-night shadow-[0_24px_50px_rgba(0,0,0,0.3)]"
    >
      <motion.div
        animate={{ scale: previewing ? 1.04 : 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <ParallaxImage
          src={imageSrc}
          alt={proj.title}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="aspect-[3/2] w-full rounded-3xl bg-olive-night"
          onError={() => setImageSrc("/images/placeholder-project.svg")}
        />
      </motion.div>

      <div className="px-3 pb-3 pt-4">
        <h3 className="font-display text-2xl font-semibold">{proj.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-olive-deep">{proj.description}</p>
      </div>
    </motion.button>
  );
}

// The full-size popup. Image on top, caption underneath, so long captions never cover the picture.
function ProjectPopup({ project, onClose }) {
  // Pressing Escape closes it too.
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center px-5" role="dialog" aria-modal="true" aria-label={project.title}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-olive-night/85 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative flex max-h-[85vh] w-full max-w-3xl flex-col overflow-y-auto rounded-3xl bg-cream text-olive-night shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-cream text-olive-night transition-colors hover:bg-sage"
        >
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        <div className="relative h-[50vh] w-full shrink-0 bg-olive-night md:h-[62vh]">
          <Image src={project.thumbnail || "/images/placeholder-project.svg"} alt={project.title} fill className="object-contain" sizes="100vw" />
        </div>
        <div className="shrink-0 p-5">
          <h4 className="font-display text-xl font-semibold">{project.title}</h4>
          <p className="mt-1 text-sm text-olive-deep">{project.description}</p>
        </div>
      </motion.div>
    </div>
  );
}

export default function Home() {
  // Which CAD project is open in the popup right now. Null means nothing is open.
  const [expandedProject, setExpandedProject] = useState(null);
  const activeProject = blenderProjects.find((p) => p.id === expandedProject);

  // Refs for the sections that use the fade-and-scale scroll effect.
  const projectsRef = useRef(null);
  const musicRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  // The record in the Music section spins as the section scrolls past.
  const { scrollYProgress: musicProgress } = useScroll({
    target: musicRef,
    offset: ["start end", "end start"],
  });
  const recordTurn = useTransform(musicProgress, [0, 1], [0, 720]);

  return (
    <main className="relative w-full overflow-x-clip">
      <ScrollProgressBar />
      <Navbar />
      <Hero />

      {/* A cream "sheet" that slides up over the hero */}
      <div className="relative z-10 -mt-10 rounded-t-[2.5rem] bg-cream md:rounded-t-[2.5rem]">
        <div className="pt-12">
          <ScrollMarquee
            words={["Design Engineering", "3D Modelling", "Prototyping", "Music", "Expression"]}
            className="py-2 font-display text-4xl italic leading-normal text-olive md:text-6xl md:leading-normal"
          />
        </div>
      {/* About */}
            <section id="about" ref={aboutRef} className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-olive px-6 py-32 text-cream md:px-10">
              <AppleScrollSection sectionRef={aboutRef} className="w-full">
                <SectionHeading number="01" title="About" light />
                <div className="mx-auto grid w-full max-w-6xl gap-14 md:grid-cols-[1fr_1.4fr]">
                  <Parallax speed={60}>
                    <p className="font-display text-5xl italic leading-tight text-cream-deep md:text-7xl">Telling my story.</p>
                  </Parallax>
                  <FadeUp delay={0.15} className="space-y-5 text-lg leading-relaxed">
                    <p>I'm Divine Obienu, an aspiring Design Engineer who is always curious about how things work and how to make them better. I like taking an idea from a sketch to a 3D model, and then into a real-world prototype.</p>
                    <p>Outside of engineering, I love to spend time making music, learning about different cultures/thought processes of people and in some occasions animals. In my music, I'm mainly writing things that are about faith, however a common theme you'd find in my lyrics isn't me dishing a line about &quot;find Christ&quot; but rather it's more about telling my story and experiences I've had. Which all in all is what everything I do is about. Telling my story.</p>
                    <p>This portfolio showcases skills I've spent my time developing; however, it is nowhere near complete yet. There is still so much more I want to learn and create, and I hope to share that journey with you.</p>
                  </FadeUp>
                </div>
              </AppleScrollSection>
            </section>
        {/* Projects */}
        <section id="projects" ref={projectsRef} className="relative flex min-h-screen flex-col justify-center px-6 py-32 md:px-10">
          <AppleScrollSection sectionRef={projectsRef} className="w-full">
            <SectionHeading number="02" title="Projects" />

            <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
              {featuredProjects.map((project, index) => (
                // The second card starts lower and moves faster than the first.
                <Parallax key={project.title} speed={project.speed} className={index === 1 ? "md:mt-24" : ""}>
                  <motion.a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -10 }}
                    transition={{ type: "spring", stiffness: 220, damping: 18 }}
                    className="group flex h-full flex-col rounded-[2rem] border border-olive/20 bg-cream-light p-4 shadow-[0_20px_50px_rgba(59,66,32,0.14)]"
                  >
                    <ProjectArt type={project.art} />
                    <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-olive">{project.label}</p>
                      <h3 className="mt-2 font-display text-3xl font-semibold">{project.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-olive-deep">{project.description}</p>
                      <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-olive px-5 py-2.5 text-sm font-medium text-cream transition-colors group-hover:bg-olive-night">
                        View Presentation <span aria-hidden="true">↗</span>
                      </span>
                    </div>
                  </motion.a>
                </Parallax>
              ))}
            </div>

            <p className="mx-auto mt-20 w-fit rounded-full border border-olive/30 px-4 py-2 text-xs text-olive">
              New projects coming soon...
            </p>
          </AppleScrollSection>
        </section>
      </div>

      {/* Full-width image band: the picture and the words move at different speeds */}
      <section aria-label="My process" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-olive-night px-6 py-32 text-cream">
        <ParallaxImage src="/images/blender/skatepark.png" alt="" className="absolute! inset-0" />
        {/* Tints the grey render olive */}
        <div className="absolute inset-0 bg-olive mix-blend-color" />
        <div className="absolute inset-0 bg-gradient-to-b from-olive-night/70 via-olive-night/45 to-olive-night/80" />
        <Parallax speed={100} className="z-10 w-full max-w-4xl text-center">
          <ScrollRevealText
            text="I like taking an idea from a sketch to a 3D model, and then into a real-world prototype."
            className="font-display text-3xl leading-snug md:text-6xl md:leading-tight"
          />
          <p className="mt-10 text-xs uppercase tracking-[0.35em] text-sage">Sketch → Model → Prototype</p>
        </Parallax>
      </section>

      {/* CAD Skills: one card per project in app/data.js. Click a card to see it full size. */}
      <section id="CAD" className="relative bg-olive-deep px-6 py-32 text-cream md:px-10">
        <SectionHeading number="03" title="CAD Skills" light />
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-8 pb-16 md:grid-cols-2 md:gap-x-10">
          {blenderProjects.map((proj, index) => (
            // The two columns drift at different speeds.
            <Parallax key={proj.id} speed={index % 2 === 0 ? 15 : 55} className={index % 2 === 1 ? "md:translate-y-16" : ""}>
              <FadeUp delay={(index % 2) * 0.12}>
                <ProjectCard proj={proj} onOpen={setExpandedProject} />
              </FadeUp>
            </Parallax>
          ))}
        </div>
      </section>
      {activeProject && <ProjectPopup project={activeProject} onClose={() => setExpandedProject(null)} />}

      {/* Music */}
      <section id="music" ref={musicRef} className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-cream px-6 py-32 md:px-10">
        <AppleScrollSection sectionRef={musicRef} className="w-full">
          <SectionHeading number="04" title="Music" />
          <div className="mx-auto grid w-full max-w-6xl items-center gap-16 md:grid-cols-2">
            <FadeUp delay={0.15}>
              <p className="text-lg leading-relaxed text-olive-deep">
                Music is where I tell the stories behind everything I learn, or overcome. I create Christian rap that blends faith, honesty, and reflection which is the same mindset I try to bring into my engineering work. It’s another way I communicate: not just through visuals or design, but through rhythm, lyricism, and testimony.
              </p>
            </FadeUp>
            <Parallax speed={80} className="mx-auto w-full max-w-sm">
              <div aria-hidden="true" className="relative aspect-square w-full">
                <motion.div style={{ rotate: recordTurn }} className="parallax-layer vinyl absolute inset-0 rounded-full shadow-[0_30px_60px_rgba(38,43,20,0.35)]">
                  <div className="absolute inset-[33%] flex items-start justify-center rounded-full bg-cream-deep pt-4">
                    <span className="font-display text-sm italic text-olive-deep">Divinity</span>
                  </div>
                  <div className="absolute inset-[48.5%] rounded-full bg-olive-night" />
                </motion.div>
                {/* The light reflection stays still while the record turns under it */}
                <div className="vinyl-shine absolute inset-0 rounded-full" />
              </div>
            </Parallax>
          </div>
        </AppleScrollSection>
      </section>

      

      {/* Contact */}
      <section id="contact" ref={contactRef} className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-cream-deep px-6 py-28">
        <Parallax speed={120} className="pointer-events-none absolute -left-16 bottom-0 h-96 w-72">
          <div className="h-96 w-72 rounded-t-full bg-sage/60" />
        </Parallax>
        <Parallax speed={-80} className="pointer-events-none absolute -right-20 top-24 h-72 w-72">
          <div className="h-72 w-72 rounded-full border-[28px] border-olive/20" />
        </Parallax>
        <AppleScrollSection sectionRef={contactRef} className="relative z-10 w-full">
          <FadeUp>
            <ContactForm />
          </FadeUp>
        </AppleScrollSection>
      </section>

      <footer className="bg-olive-night px-6 pb-24 pt-14 text-center text-cream">
        <p className="font-display text-3xl italic">Divine Obienu</p>
        <p className="mt-2 text-xs uppercase tracking-[0.3em] text-sage">Design Engineer • Creator • Innovator</p>
      </footer>
    </main>
  );
}
