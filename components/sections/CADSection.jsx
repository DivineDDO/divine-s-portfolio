"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { blenderProjects } from "@/app/data";
import { FadeUp } from "@/components/ScrollReveal";
import SectionHeading from "./SectionHeading";

function ProjectDialog({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={project.title}>
      <button type="button" aria-label="Close project preview" className="absolute inset-0 cursor-default bg-olive-night/90 backdrop-blur-sm" onClick={onClose} />
      <motion.div initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="relative z-10 flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-cream text-olive-night shadow-2xl">
        <div className="relative min-h-[40vh] flex-1 bg-olive-night">
          <Image src={project.thumbnail} alt={project.title} fill sizes="(max-width: 768px) 100vw, 900px" className="object-contain" />
        </div>
        <div className="flex items-start justify-between gap-6 p-5 md:p-7">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-olive">CAD / 3D work</p>
            <h3 className="mt-2 font-display text-2xl font-semibold md:text-3xl">{project.title}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-olive-deep">{project.description}</p>
          </div>
          <button type="button" onClick={onClose} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-olive/10 text-xl transition-colors hover:bg-olive/20" aria-label="Close">×</button>
        </div>
      </motion.div>
    </div>
  );
}

export default function CADSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="CAD" className="relative bg-olive-deep px-6 py-28 text-cream md:px-10 md:py-36">
      <SectionHeading number="04" title="CAD & Digital Making" light />
      <div className="mx-auto mb-12 grid max-w-6xl gap-6 md:grid-cols-[1fr_1.2fr] md:items-end">
        <FadeUp><p className="font-display text-3xl leading-tight md:text-4xl">Exploring form through digital tools.</p></FadeUp>
        <FadeUp delay={0.1}><p className="max-w-2xl text-sm leading-7 text-cream/75">A growing collection of modelling exercises and digital experiments. Select a project to inspect the render and read a little about the work behind it.</p></FadeUp>
      </div>
      <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2">
        {blenderProjects.map((project, index) => (
          <FadeUp key={project.id} delay={(index % 2) * 0.1}>
            <motion.button type="button" onClick={() => setSelectedProject(project)} whileHover={{ y: -5 }} className="group w-full overflow-hidden rounded-3xl border border-cream/15 bg-olive-night/35 p-3 text-left">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-olive-night">
                <Image src={project.thumbnail} alt={project.title} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/30 bg-black/30 text-lg text-white backdrop-blur">↗</span>
              </div>
              <div className="px-2 pb-2 pt-5">
                <p className="text-[10px] uppercase tracking-[0.22em] text-sage">0{index + 1} / Blender</p>
                <h3 className="mt-2 font-display text-2xl">{project.title}</h3>
                <p className="mt-2 max-w-md text-xs leading-6 text-cream/65">{project.description}</p>
              </div>
            </motion.button>
          </FadeUp>
        ))}
      </div>
      {selectedProject && <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
