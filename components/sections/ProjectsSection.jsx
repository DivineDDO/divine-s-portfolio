"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { FadeUp } from "@/components/ScrollReveal";

const projects = [
  {
    number: "01",
    title: "RGB Colour-Changing LED Lamp",
    type: "PERSONAL DESIGN PROJECT",
    period: "YEAR 10–11",
    description: "A self-directed exploration of lighting, geometry and atmosphere. The project brought together 3D modelling, material choices, electronics and hands-on assembly to create a functional object.",
    focus: "Design · CAD · Electronics · Prototyping",
    href: "https://1drv.ms/p/c/f5bd0da8c5428b6f/EbAq4qFF95ZKmnc7aFObCv4BjB_rHf3NJmEZID0bu7Ltag?e=h0poN3",
    artwork: "lamp",
  },
  {
    number: "02",
    title: "Transitional Chess",
    type: "GCSE DESIGN & TECHNOLOGY",
    period: "COURSEWORK",
    description: "A reimagined chess set that introduces an additional spatial layer to play. I explored how changing the physical arrangement of a familiar game could create new strategic possibilities.",
    focus: "Product Design · Spatial Thinking · Iteration",
    href: "https://1drv.ms/p/c/f5bd0da8c5428b6f/EdmV14zrVQNDo9OLi6NbbgkBsy614qP7DozEm5fwVdV7xA?e=33pYzf",
    artwork: "chess",
  },
];

function ProjectArtwork({ type }) {
  if (type === "lamp") {
    return (
      <div className="relative flex min-h-64 items-center justify-center overflow-hidden rounded-2xl bg-[#252a18]">
        <div className="absolute h-64 w-64 rounded-full bg-[#b8c58b]/20 blur-3xl" />
        <div className="relative flex h-52 w-44 flex-col items-center justify-end">
          <div className="h-28 w-2 rounded-full bg-[#e9dfc0] shadow-[0_0_35px_rgba(245,239,220,0.65)]" />
          <div className="mb-[-2px] h-14 w-40 rounded-t-[90px] bg-gradient-to-b from-[#fff4d4] to-[#9eaa76] shadow-[0_0_50px_rgba(228,222,177,0.35)]" />
          <div className="h-3 w-32 rounded-full bg-[#d8cfaa]" />
        </div>
        <span className="absolute bottom-5 left-5 text-[10px] uppercase tracking-[0.3em] text-white/50">Form study / 001</span>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-64 items-center justify-center overflow-hidden rounded-2xl bg-[#252a18]">
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(245,239,220,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(245,239,220,.12)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="relative grid grid-cols-3 gap-2 rotate-[-12deg]">
        <div className="h-16 w-16 border border-[#e9dfc0]/70 bg-[#8a9455]/80" />
        <div className="h-16 w-16 border border-[#e9dfc0]/70 bg-[#f5efdc]/90" />
        <div className="h-16 w-16 border border-[#e9dfc0]/70 bg-[#8a9455]/80" />
        <div className="h-16 w-16 border border-[#e9dfc0]/70 bg-[#f5efdc]/90" />
        <div className="h-16 w-16 border border-[#e9dfc0]/70 bg-[#8a9455]/80" />
        <div className="h-16 w-16 border border-[#e9dfc0]/70 bg-[#f5efdc]/90" />
      </div>
      <span className="absolute bottom-5 left-5 text-[10px] uppercase tracking-[0.3em] text-white/50">Spatial study / 002</span>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative bg-cream px-6 py-28 md:px-10 md:py-36">
      <SectionHeading number="02" title="Selected Projects" />
      <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-2">
        {projects.map((project, index) => (
          <FadeUp key={project.number} delay={index * 0.12}>
            <motion.article whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 220, damping: 22 }} className="flex h-full flex-col rounded-[2rem] border border-olive/15 bg-cream-light p-4 shadow-[0_20px_55px_rgba(59,66,32,0.10)] md:p-5">
              <ProjectArtwork type={project.artwork} />
              <div className="flex flex-1 flex-col px-2 pb-2 pt-7 md:px-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-olive">
                  <span>{project.type}</span><span>{project.period}</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-semibold leading-tight text-olive-night md:text-4xl">{project.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-olive-deep">{project.description}</p>
                <div className="mt-6 border-t border-olive/15 pt-4">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-olive">Focus areas</p>
                  <p className="mt-2 text-xs text-olive-deep">{project.focus}</p>
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-3 rounded-full bg-olive px-5 py-3 text-xs font-semibold text-cream transition-colors hover:bg-olive-night">
                    Explore project <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </motion.article>
          </FadeUp>
        ))}
      </div>
      <p className="mx-auto mt-12 max-w-6xl text-xs leading-6 text-olive/70">These are selected projects. More work and development experiments will be added as the portfolio grows.</p>
    </section>
  );
}
