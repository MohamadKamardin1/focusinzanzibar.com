"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion"
import { ChevronDown, MessageCircle } from "lucide-react"
import Link from "next/link"

const heroImages = [
  "/images/Kilimanjaro-Checklist-Help-Prepping-for-a-Climb-REI-Coop-Journal-Travel-tour-0d5cfbbb4d3ee8616d4b019948d4f538.jpg",
  "/images/Kilimanjaro-National-Park-(Official-GANP-Page)-18c491d436ea615bebc0d50dabd33ac6.jpg",
  "/images/3-Days-in-Zanzibar-for-First-Timers-Zanzibar-Itineraries-Viatorcom-9368b6823bc426dd08e30bdc3d5f5a71.jpg",
  "/images/Zanzibar-Prison-Island-Nakupenda-Stone-Town-with-Lunch-GetYourGuide-9bca86a05fd32ef0fa988beaf74f4cf3.jpeg",
  "/images/Maldives-newbie-in-great-need-of-advice-Page-2-ScubaBoard-675b789ec6351dd23fe4d1ad0e277c54.jpg",
  "/images/Zanzibar-Prison-Island-Giant-Tortoise-Encounter-GetYourGuide-68835cbd54624701c96fd4d5816d66de.jpg",
  "/images/2026-Private-Full-Day-Tour-to-Kilimanjaro-National-Park-(with-Reviews)-00b2008019cce1830b233e06000b7f65.jpg",
  "/images/Zanzibar-City-Stone-Town-Jozani-Forest-Spice-Farm-Tour-2026-f70b304c9e83df44af690304d6c238c8.jpg",
]

// Cinematic entry animation for each word
function AnimatedWord({ word, index }: { word: string; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <span className="inline-block overflow-hidden mr-[0.3em]">
      <motion.span
        ref={ref}
        initial={{ y: 60, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: 60, opacity: 0 }}
        transition={{
          duration: 0.9,
          delay: 0.6 + index * 0.08, // Staggered 80ms apart
          ease: [0.16, 1, 0.3, 1], // Cubic bezier for cinematic feel
        }}
        className="inline-block"
      >
        {word}
      </motion.span>
    </span>
  )
}

// Floating gold particles with improved physics
function FloatingParticle({ delay, x, size }: { delay: number; x: number; size: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{
        opacity: [0, 0.6, 0.3, 0.6, 0],
        y: [100, 50, 0, -50, -100],
        x: [x, x + 20, x - 10, x + 15, x],
      }}
      transition={{
        duration: 12,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
      className="absolute rounded-full bg-[#C9A84C]"
      style={{
        width: size,
        height: size,
        left: `${x}%`,
        bottom: 0,
      }}
    />
  )
}

// Counter with spring physics and overshoot
function CounterStat({ value, suffix, label, delay, className = "" }: { value: number; suffix: string; label: string; delay: number; className?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [displayValue, setDisplayValue] = useState(0)

  // Spring animation for number counting with overshoot
  const springValue = useSpring(0, {
    stiffness: 50,
    damping: 15, // Lower damping creates overshoot
    restDelta: 0.01,
  })

  useEffect(() => {
    if (isInView) {
      springValue.set(value)
    }
  }, [isInView, springValue, value])

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplayValue(Math.round(latest * 10) / 10)
    })
    return unsubscribe
  }, [springValue])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay }}
      className={`text-center ${className}`}
    >
      <div className="flex items-baseline justify-center gap-1">
        <span className="text-2xl lg:text-3xl font-serif text-[#C9A84C]">
          {value % 1 === 0 ? Math.round(displayValue) : displayValue.toFixed(1)}
        </span>
        <span className="text-xl lg:text-2xl font-serif text-[#C9A84C]">{suffix}</span>
      </div>
      <p className="text-xs lg:text-sm text-[#6B6560] mt-1">{label}</p>
    </motion.div>
  )
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [viewportHeight, setViewportHeight] = useState('100vh')
  const [isMobile, setIsMobile] = useState(false)
  const [heroImage, setHeroImage] = useState(heroImages[0])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  // Parallax transforms
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"])
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.7, 0.92])

  // Hero image scale animation: starts at 1.15, eases to 1.0 on load
  const imageScale = useSpring(1.15, {
    stiffness: 30,
    damping: 20,
    restDelta: 0.001,
  })

  useEffect(() => {
    // Trigger the cinematic zoom-in after a brief delay
    const timer = setTimeout(() => {
      imageScale.set(1.0)
      setIsLoaded(true)
    }, 100)
    return () => clearTimeout(timer)
  }, [imageScale])

  useEffect(() => {
    // Rotate to the next high-resolution hero image every full page refresh.
    const storageKey = "focus-zanzibar-hero-image-index"
    const lastRaw = window.localStorage.getItem(storageKey)
    const lastIndex = lastRaw ? Number.parseInt(lastRaw, 10) : -1
    const safeLastIndex = Number.isNaN(lastIndex) ? -1 : lastIndex
    const nextIndex = (safeLastIndex + 1) % heroImages.length

    window.localStorage.setItem(storageKey, String(nextIndex))
    setHeroImage(heroImages[nextIndex])
  }, [])

  // Dynamic viewport height detection for mobile devices
  useEffect(() => {
    const updateViewportHeight = () => {
      const isMobileDevice = window.innerWidth < 768
      setIsMobile(isMobileDevice)
      
      if (isMobileDevice) {
        // Use actual viewport height on mobile to account for browser UI
        const vh = window.innerHeight * 0.01
        document.documentElement.style.setProperty('--vh', `${vh}px`)
        setViewportHeight('calc(var(--vh, 1vh) * 100)')
      } else {
        // Use 100vh on desktop
        setViewportHeight('100vh')
      }
    }

    updateViewportHeight()
    
    // Update on resize and orientation change
    window.addEventListener('resize', updateViewportHeight)
    window.addEventListener('orientationchange', updateViewportHeight)
    
    return () => {
      window.removeEventListener('resize', updateViewportHeight)
      window.removeEventListener('orientationchange', updateViewportHeight)
    }
  }, [])

  const title = "Where the Ocean Meets the Spice"
  const words = title.split(" ")

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden"
      style={{ height: viewportHeight, minHeight: isMobile ? '600px' : '700px' }}
    >
      {/* Background Image with Cinematic Zoom Entry + Ken Burns */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 -top-20"
      >
        <motion.div
          style={{ scale: imageScale }}
          className="absolute inset-0"
        >
          <div
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat ${isLoaded ? "animate-kenburns" : ""}`}
            style={{
              backgroundImage: `url('${heroImage}')`,
            }}
          />
        </motion.div>
      </motion.div>

      {/* Dark Gradient Overlay */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-[#0a0a0a]/70 to-[#0a0a0a]"
      />

      {/* Floating Gold Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingParticle delay={0} x={10} size={4} />
        <FloatingParticle delay={2} x={25} size={3} />
        <FloatingParticle delay={4} x={40} size={5} />
        <FloatingParticle delay={1} x={55} size={3} />
        <FloatingParticle delay={3} x={70} size={4} />
        <FloatingParticle delay={5} x={85} size={3} />
        <FloatingParticle delay={2.5} x={95} size={4} />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center px-4 sm:px-6">
        <motion.div
          style={{ y: textY }}
          className="text-center max-w-5xl mx-auto"
        >
          {/* Main Headline with word-by-word reveal */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl text-[#F5F0E8] leading-[1.1] mb-4 sm:mb-6 tracking-tight">
            {words.map((word, index) => (
              <AnimatedWord key={index} word={word} index={index} />
            ))}
          </h1>

          {/* Subtext with blur entry */}
          <motion.p
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.9,
              delay: 1.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-base sm:text-lg lg:text-xl text-[#F5F0E8]/80 max-w-2xl mx-auto mb-6 sm:mb-10 font-light px-2"
          >
            Handcrafted tours across Zanzibar & Tanzania — built for those who seek more.
          </motion.p>

          {/* CTA Buttons with spring entry */}
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.9,
              delay: 1.4,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4"
          >
            <Link
              href="#tours"
              className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-[#C9A84C] text-[#0a0a0a] font-medium rounded-full overflow-hidden transition-transform hover:scale-105 text-sm sm:text-base"
            >
              <span className="relative z-10">Explore Tours</span>
              <div className="absolute inset-0 bg-[#F5F0E8] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </Link>
            <a
              href="https://wa.me/255774222066?text=Hi%20Focus%20Zanzibar%2C%20I'd%20like%20to%20book%20a%20tour!"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border border-[#F5F0E8]/30 text-[#F5F0E8] rounded-full hover:bg-[#F5F0E8]/10 transition-colors text-sm sm:text-base"
            >
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
              WhatsApp Us
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
          className="absolute bottom-24 sm:bottom-32 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-[#6B6560] tracking-widest uppercase px-2 text-center">
            Scroll to discover
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5 text-[#C9A84C]" />
          </motion.div>
        </motion.div>

        {/* Stats Strip with spring counters */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="absolute bottom-0 left-0 right-0 bg-[#0a0a0a]/80 backdrop-blur-sm border-t border-[#222222]"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex items-center justify-center gap-4 sm:gap-6 lg:gap-16">
            <CounterStat value={500} suffix="+" label="Happy Travelers" delay={1.8} />
            <div className="w-px h-8 sm:h-10 bg-[#222222]" />
            <CounterStat value={8} suffix="" label="Years Experience" delay={2.0} />
            <div className="w-px h-8 sm:h-10 bg-[#222222] hidden sm:block" />
            <CounterStat value={4.9} suffix="" label="Rating" delay={2.2} className="hidden sm:block" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
