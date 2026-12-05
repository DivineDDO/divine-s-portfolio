"use client"
// Soft cream dots drifting behind the hero text, just for atmosphere. Built with
// plain DOM elements and requestAnimationFrame since it's simple enough not to need a library.
import { useEffect, useRef } from "react"

export default function FloatingParticles() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    // Leave the dots out entirely for visitors who prefer less motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const particles = []
    const maxParticles = 26
    const rand = (min, max) => Math.random() * (max - min) + min

    for (let i = 0; i < maxParticles; i++) {
      const el = document.createElement("div")
      const size = rand(3, 9)
      el.style.cssText = `position:absolute;left:0;top:0;width:${size}px;height:${size}px;border-radius:50%;background:rgba(245,239,220,${rand(0.12, 0.38)})`
      container.appendChild(el)
      particles.push({
        el,
        x: rand(0, container.clientWidth),
        y: rand(0, container.clientHeight),
        dx: rand(-0.25, 0.25), // horizontal speed
        dy: rand(-0.25, 0.25), // vertical speed
      })
    }

    // Moves each particle a little every frame, wrapping it to the opposite
    // edge once it drifts off the hero so the effect just keeps looping.
    let animationFrame
    function animate() {
      const w = container.clientWidth
      const h = container.clientHeight
      particles.forEach((p) => {
        p.x = (p.x + p.dx + w) % w
        p.y = (p.y + p.dy + h) % h
        p.el.style.transform = `translate(${p.x}px, ${p.y}px)`
      })
      animationFrame = requestAnimationFrame(animate)
    }
    animate()

    // Stop the animation and remove the dots if this component ever unmounts.
    return () => {
      cancelAnimationFrame(animationFrame)
      particles.forEach((p) => p.el.remove())
    }
  }, [])

  return <div ref={containerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden" />
}
