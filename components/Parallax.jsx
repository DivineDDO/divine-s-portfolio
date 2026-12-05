"use client";
// All the scroll-linked "depth" effects live here, so page.js stays readable.
// The idea behind parallax: things moving at different speeds while you scroll
// feel like they're at different distances from you.

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

// 0 when the element is just entering the bottom of the screen,
// 1 when it has just left the top.
function useElementProgress() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  return [ref, scrollYProgress];
}

// Drifts its children as you scroll. A bigger speed (in px) means more movement.
// Positive feels closer to you, negative feels further away.
export function Parallax({ children, speed = 40, className = "" }) {
  const [ref, progress] = useElementProgress();
  const y = useTransform(progress, [0, 1], [speed, -speed]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="parallax-layer h-full">
        {children}
      </motion.div>
    </div>
  );
}

// An image that slides inside its own frame, like looking through a window.
// It's made taller than the frame so the edges never show while it moves.
export function ParallaxImage({
  src,
  alt,
  sizes = "100vw",
  className = "",
  imageClassName = "object-cover",
  onError,
}) {
  const [ref, progress] = useElementProgress();
  const y = useTransform(progress, [0, 1], ["-5%", "5%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="parallax-layer absolute inset-x-0 -inset-y-[7%]">
        <Image src={src} alt={alt} fill sizes={sizes} className={imageClassName} onError={onError} />
      </motion.div>
    </div>
  );
}

// A giant line of text that slides sideways as you scroll up and down.
export function ScrollMarquee({ words, reverse = false, className = "" }) {
  const [ref, progress] = useElementProgress();
  const x = useTransform(progress, [0, 2.45], reverse ? ["-45%", "-5%"] : ["-5%", "-45%"]);
  const line = Array(4).fill(words).flat(); // repeated so the line never runs out

  return (
    <div ref={ref} aria-hidden="true" className={`overflow-hidden select-none ${className}`}>
      <motion.div style={{ x }} className="parallax-layer flex w-max items-center gap-8 whitespace-nowrap">
        {line.map((word, i) => (
          <span key={i} className="flex items-center gap-8">
            {word}
            <span className="inline-block h-2.5 w-2.5 rotate-45 bg-current opacity-50" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// Lights a sentence up one word at a time as you scroll through it.
export function ScrollRevealText({ text, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.35"],
  });
  const words = text.split(" ");

  return (
    <p ref={ref} className={`relative ${className}`}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {word}
        </Word>
      ))}
    </p>
  );
}

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className="reveal-word">
        {children}
      </motion.span>{" "}
    </>
  );
}

// The thin bar along the top showing how far down the page you are.
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[55] h-1 w-full origin-left bg-olive-soft"
    />
  );
}
