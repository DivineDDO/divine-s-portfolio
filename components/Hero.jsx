"use client";
// The opening screen. It's built from stacked layers of shapes that move at
// different speeds when you scroll, and shift slightly when you move the mouse.

import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import FloatingParticles from "./FloatingParticles";

// One depth layer.
// travel = how far it moves (px) while the hero scrolls away. Bigger = lags more.
// depth  = how strongly it reacts to the mouse.
function Layer({ progress, mouseX, mouseY, travel, depth, className, children }) {
  const scrollY = useTransform(progress, [0, 1], [0, travel]);
  const x = useTransform(mouseX, (v) => v * depth);
  const y = useTransform(mouseY, (v) => v * depth);

  return (
    <motion.div
      aria-hidden="true"
      style={{ y: scrollY }}
      className={`parallax-layer pointer-events-none absolute ${className}`}
    >
      <motion.div style={{ x, y }} className="parallax-layer h-full w-full">
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  // 0 at the very top of the page, 1 once the hero has scrolled out of view.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const ringTurn = useTransform(scrollYProgress, [0, 1], [0, 120]);

  // Mouse position from -0.5 to 0.5, smoothed with a spring so it glides.
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useSpring(rawX, { stiffness: 60, damping: 20 });
  const mouseY = useSpring(rawY, { stiffness: 60, damping: 20 });

  const handleMouseMove = (e) => {
    rawX.set(e.clientX / window.innerWidth - 0.5);
    rawY.set(e.clientY / window.innerHeight - 0.5);
  };

  const layer = { progress: scrollYProgress, mouseX, mouseY };

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative isolate flex min-h-svh w-full flex-col items-center justify-center overflow-hidden bg-olive-night px-6 pb-12 text-cream"
    >
      {/* Furthest back: grid, then a tall arch */}
      <Layer {...layer} travel={140} depth={10} className="-inset-10">
        <div className="drafting-grid h-full w-full" />
      </Layer>
      <Layer {...layer} travel={300} depth={20} className="bottom-0 left-[calc(50%-min(36vw,270px))] h-[80%] w-[min(72vw,540px)]">
        <div className="h-full w-full rounded-t-full bg-gradient-to-b from-olive to-olive-deep opacity-70" />
      </Layer>

      <FloatingParticles />

      {/* Middle: a dashed ring that turns, and a solid block */}
      <Layer {...layer} travel={180} depth={45} className="right-[-70px] top-[13%] h-60 w-60 md:right-[8%] md:h-80 md:w-80">
        <motion.div
          style={{ rotate: ringTurn }}
          className="parallax-layer relative h-full w-full rounded-full border border-dashed border-sage/60"
        >
          <span className="absolute -top-2 left-1/2 h-4 w-4 rounded-full bg-cream" />
          <span className="absolute inset-10 rounded-full border border-sage/30" />
        </motion.div>
      </Layer>
      <Layer {...layer} travel={90} depth={70} className="bottom-[12%] left-[-30px] h-32 w-32 md:left-[10%] md:h-44 md:w-44">
        <div className="h-full w-full rotate-12 rounded-3xl bg-olive-soft/50" />
      </Layer>

      {/* Closest: small cream shapes that rush upwards */}
      <Layer {...layer} travel={-260} depth={110} className="left-[12%] top-[20%] h-12 w-12 md:left-[20%]">
        <div className="h-full w-full rounded-full bg-cream/90" />
      </Layer>
      <Layer {...layer} travel={-180} depth={90} className="bottom-[22%] right-[14%] h-16 w-16">
        <div className="h-full w-full rotate-45 border-2 border-cream/70" />
      </Layer>

      {/* The name sits on top and sinks and fades as you scroll away */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="parallax-layer relative z-10 flex flex-col items-center text-center"
      >
        <h1 className="font-display text-[clamp(4rem,15vw,11rem)] font-semibold leading-[0.95] tracking-tight">
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="block"
          >
            Divine
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="block font-normal italic text-cream-deep"
          >
            Obienu
          </motion.span>
        </h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.6 }}
          className="mt-8 max-w-xl rounded-full border border-cream/25 bg-olive-night/50 px-6 py-3 text-xs uppercase leading-relaxed tracking-[0.25em] backdrop-blur-sm md:text-sm"
        >
          Design Engineer • Creator • Innovator
        </motion.h2>
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ opacity: cueOpacity }}
        className="absolute bottom-20 z-10 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-sage"
      >
        Scroll
        <motion.span
          animate={{ scaleY: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="block h-10 w-px origin-top bg-sage"
        />
      </motion.div>
    </section>
  );
}
