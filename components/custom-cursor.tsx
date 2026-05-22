"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [hoverText, setHoverText] = useState("")
  const [isMounted, setIsMounted] = useState(false)
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springConfig = { damping: 25, stiffness: 700 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    setIsMounted(true)
    
    // Only show on desktop
    const isMobile = window.matchMedia("(max-width: 1024px)").matches
    if (isMobile) return

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }

    const handleMouseEnter = () => setIsVisible(true)
    const handleMouseLeave = () => setIsVisible(false)

    const handleHoverStart = (e: Event) => {
      const target = e.target as HTMLElement
      const cursorText = target.dataset.cursor || "Explore →"
      setHoverText(cursorText)
      setIsHovering(true)
    }

    const handleHoverEnd = () => {
      setIsHovering(false)
      setHoverText("")
    }

    document.addEventListener("mousemove", moveCursor)
    document.addEventListener("mouseenter", handleMouseEnter)
    document.addEventListener("mouseleave", handleMouseLeave)

    // Add hover listeners to interactive elements
    const interactiveElements = document.querySelectorAll(
      "a, button, [data-cursor]"
    )
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleHoverStart)
      el.addEventListener("mouseleave", handleHoverEnd)
    })

    return () => {
      document.removeEventListener("mousemove", moveCursor)
      document.removeEventListener("mouseenter", handleMouseEnter)
      document.removeEventListener("mouseleave", handleMouseLeave)
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleHoverStart)
        el.removeEventListener("mouseleave", handleHoverEnd)
      })
    }
  }, [cursorX, cursorY])

  // Don't render on mobile or before mount
  if (!isMounted || (typeof window !== "undefined" && window.matchMedia("(max-width: 1024px)").matches)) {
    return null
  }

  return (
    <>
      {/* Main cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference hidden lg:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      >
        <motion.div
          animate={{
            width: isHovering ? 80 : 12,
            height: isHovering ? 80 : 12,
            x: isHovering ? -40 : -6,
            y: isHovering ? -40 : -6,
          }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="rounded-full bg-[#C9A84C] flex items-center justify-center"
        >
          <motion.span
            animate={{ opacity: isHovering ? 1 : 0, scale: isHovering ? 1 : 0.5 }}
            className="text-[10px] font-medium text-[#0a0a0a] whitespace-nowrap"
          >
            {hoverText}
          </motion.span>
        </motion.div>
      </motion.div>

      {/* Hide default cursor on desktop */}
      <style jsx global>{`
        @media (min-width: 1024px) {
          * {
            cursor: none !important;
          }
        }
      `}</style>
    </>
  )
}
