"use client"
// The nav bar at the top of the site. On desktop it hides itself once you scroll
// down a bit, then comes back if you move the mouse near the top of the screen
// or scroll back to the top. An olive pill slides smoothly between the links as
// you hover or as the active section changes.
import { Link } from "react-scroll"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"

// The five links in the nav, each with the section id it jumps to.
const navItems = [
   { name: "About", id: "about" }, 
  { name: "Projects", id: "projects" },
  { name: "Process", id: "process" },
  { name: "CAD", id: "CAD" },
  { name: "Music", id: "music" },
  { name: "Contact", id: "contact" },
]

export default function Navbar() {
  const [active, setActive] = useState(null)   // which section is in view right now
  const [hovered, setHovered] = useState(null) // which link the mouse is over

  const [hidden, setHidden] = useState(false)
  const SCROLL_THRESHOLD = 130   // px (scroll past this -> hide)
  const HOTSPOT = 70             // px from top to reveal when pointer moves there

  // Decide whether the navbar should start hidden, based on how far down the
  // page already is. Mobile always starts visible since there's no mouse to hover with.
  useEffect(() => {
    if (typeof window === "undefined") return

    const isMobile = window.innerWidth < 768
    if (isMobile) {
      // 📱 mobile: navbar should always be visible
      setHidden(false)
    } else {
      setHidden(window.scrollY > SCROLL_THRESHOLD)
    }
  }, [])

  // Wires up the listeners for the show/hide behaviour: scroll position, mouse
  // movement, and taps near the top edge on touch devices.
  useEffect(() => {
    if (typeof window === "undefined") return

    const isMobile = window.innerWidth < 768
    if (isMobile) {
      // 📱 mobile: skip scroll + pointer behaviour entirely
      return
    }

    let ticking = false // stops us handling scroll more than once per frame

    function onScroll() {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(() => {
          const y = window.scrollY || window.pageYOffset
          setHidden(y > SCROLL_THRESHOLD)
          ticking = false
        })
      }
    }

    // Moving the mouse into the top strip always brings the navbar back,
    // even past the scroll threshold.
    function onPointerMove(e) {
      const y = e.clientY ?? -1
      if (y >= 0 && y <= HOTSPOT) {
        setHidden(false)
        return
      }
      if (window.scrollY > SCROLL_THRESHOLD) setHidden(true)
      else setHidden(false)
    }

    function onTouchStart(e) {
      const t = e.touches && e.touches[0]
      if (t && t.clientY <= HOTSPOT) {
        setHidden(false)
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("touchstart", onTouchStart, { passive: true })

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("touchstart", onTouchStart)
    }
  }, [])

  // The pill sits behind whichever link is hovered, otherwise the active one.
  const highlighted = hovered ?? active

  return (
    <motion.nav
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, opacity: hidden ? 0 : 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      className="fixed inset-x-3 top-3 z-50 mx-auto flex max-w-4xl items-center justify-between rounded-full border border-olive/20 bg-cream/90 py-2 pl-4 pr-1.5 md:pl-5 md:pr-2 text-olive-night shadow-[0_10px_30px_rgba(38,43,20,0.2)] backdrop-blur-lg"
      onPointerEnter={() => setHidden(false)}
    >
      <a href="/" className="mr-2 whitespace-nowrap font-display text-base font-semibold md:text-xl">
        Divine<span className="text-olive-soft">.</span>
      </a>

      {/* Nav items container – scrollable on mobile */}
      <div
        className="
          flex text-xs md:gap-1 md:text-sm
          overflow-x-auto overflow-y-hidden whitespace-nowrap
          [-webkit-overflow-scrolling:touch]
          scrollbar-hide
        "
        onMouseLeave={() => setHovered(null)}
      >
        {navItems.map((item) => (
          <div key={item.id} className="relative cursor-pointer" onMouseEnter={() => setHovered(item.id)}>
            {/* react-scroll's Link smooth-scrolls to the matching section id,
                and spy watches scroll position to mark the right link active
                without needing a click. */}
            <Link
              to={item.id}
              smooth={true}
              spy={true}
              duration={800}
              onSetActive={() => setActive(item.id)}
              onSetInactive={() => setActive((current) => (current === item.id ? null : current))}
              className={`relative block rounded-full px-2 py-1.5 font-medium transition-colors duration-300 md:px-4 ${
                highlighted === item.id ? "text-cream" : "text-olive-deep"
              }`}
            >
              {/* Sharing one layoutId lets the pill slide from link to link */}
              {highlighted === item.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-olive"
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                />
              )}
              <span className="relative z-10">{item.name}</span>
            </Link>
          </div>
        ))}
      </div>
    </motion.nav>
  )
}
