"use client"

import { useRef, useEffect, useState, useCallback } from "react"
import { motion, useScroll, useTransform, useInView, useSpring, useMotionValue } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import Link from "next/link"
import { Clock, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { tours } from "@/lib/data"
import { TextReveal } from "./text-reveal"
import { TiltCard } from "./tilt-card"

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface TourCardProps {
  tour: (typeof tours)[0]
  index: number
}

function TourCard({ tour, index }: TourCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, margin: "-50px" })

  // Image reveal clip-path
  const [imageRevealed, setImageRevealed] = useState(false)

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setImageRevealed(true), index * 100)
      return () => clearTimeout(timer)
    }
  }, [isInView, index])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
      animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 40, filter: "blur(8px)" }}
      transition={{
        type: "spring",
        stiffness: 80,
        damping: 20,
        delay: index * 0.12,
      }}
      className="flex-shrink-0 w-[340px] lg:w-[400px]"
    >
      <TiltCard className="h-[520px] lg:h-[580px] rounded-xl overflow-hidden cursor-pointer">
        <Link href={`/tours/${tour.id}`} className="block h-full group">
          {/* Background Image with Venetian Blind Wipe */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: imageRevealed ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              className="absolute inset-0"
            >
              <motion.div
                initial={{ scale: 1.08 }}
                animate={{ scale: imageRevealed ? 1 : 1.08 }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={tour.image}
                  alt={tour.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="400px"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />

          {/* Gold Hover Overlay */}
          <div className="absolute inset-0 bg-[#C9A84C]/0 group-hover:bg-[#C9A84C]/10 transition-colors duration-500" />

          {/* Duration Badge */}
          <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-[#0a0a0a]/70 backdrop-blur-sm px-3 py-1.5 rounded-full">
            <Clock className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span className="text-xs text-[#F5F0E8]">{tour.duration}</span>
          </div>

          {/* Difficulty Tag */}
          <div className="absolute top-4 right-4">
            <span
              className={`text-xs px-3 py-1.5 rounded-full ${
                tour.difficulty === "Easy"
                  ? "bg-emerald-500/20 text-emerald-400"
                  : tour.difficulty === "Moderate"
                  ? "bg-amber-500/20 text-amber-400"
                  : "bg-[#E05C3A]/20 text-[#E05C3A]"
              }`}
            >
              {tour.difficulty}
            </span>
          </div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 space-y-4">
            <h3 className="font-display italic text-2xl lg:text-3xl text-[#F5F0E8] leading-tight">
              {tour.name}
            </h3>
            <p className="text-sm text-[#F5F0E8]/70 line-clamp-2">{tour.description}</p>

            {/* Price & CTA */}
            <div className="flex items-center justify-between pt-2">
              <div>
                <span className="text-xs text-[#6B6560]">From</span>
                <p className="text-xl font-serif text-[#C9A84C]">${tour.price}</p>
              </div>
              <span className="flex items-center gap-2 bg-[#C9A84C] text-[#0a0a0a] px-5 py-2.5 rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                View Tour
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Border animation on hover */}
          <div className="absolute inset-0 border-2 border-[#C9A84C]/0 group-hover:border-[#C9A84C]/50 rounded-xl transition-colors duration-500" />
        </Link>
      </TiltCard>
    </motion.div>
  )
}

interface ToursProps {
  onBookTour?: (tourId: number) => void
}

export function Tours({ onBookTour }: ToursProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)

  // Momentum scroll values
  const scrollX = useMotionValue(0)
  const springScrollX = useSpring(scrollX, { stiffness: 100, damping: 30 })
  const [isDragging, setIsDragging] = useState(false)
  const dragStartX = useRef(0)
  const scrollStartX = useRef(0)
  const velocityX = useRef(0)
  const lastX = useRef(0)
  const lastTime = useRef(Date.now())

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Handle scroll progress update
  const updateScrollState = useCallback(() => {
    if (!scrollRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
    const maxScroll = scrollWidth - clientWidth
    setScrollProgress(maxScroll > 0 ? scrollLeft / maxScroll : 0)
    setCanScrollPrev(scrollLeft > 10)
    setCanScrollNext(scrollLeft < maxScroll - 10)
  }, [])

  useEffect(() => {
    const container = scrollRef.current
    if (!container) return
    container.addEventListener("scroll", updateScrollState)
    updateScrollState()
    return () => container.removeEventListener("scroll", updateScrollState)
  }, [updateScrollState])

  // Desktop GSAP horizontal scroll
  useEffect(() => {
    if (isMobile || !scrollRef.current || !triggerRef.current) return

    const scrollContainer = scrollRef.current
    const scrollWidth = scrollContainer.scrollWidth - scrollContainer.clientWidth

    const ctx = gsap.context(() => {
      gsap.to(scrollContainer, {
        scrollLeft: scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setScrollProgress(self.progress)
          },
        },
      })
    })

    return () => ctx.revert()
  }, [isMobile])

  // Manual scroll functions
  const scrollPrev = () => {
    if (!scrollRef.current) return
    const cardWidth = 416 // card width + gap
    scrollRef.current.scrollTo({
      left: scrollRef.current.scrollLeft - cardWidth,
      behavior: "smooth",
    })
  }

  const scrollNext = () => {
    if (!scrollRef.current) return
    const cardWidth = 416
    scrollRef.current.scrollTo({
      left: scrollRef.current.scrollLeft + cardWidth,
      behavior: "smooth",
    })
  }

  return (
    <section
      ref={sectionRef}
      id="tours"
      className="relative bg-[#111111] overflow-hidden"
    >
      {/* Desktop: Pinned Horizontal Scroll */}
      <div ref={triggerRef} className="hidden lg:block min-h-screen">
        <div className="sticky top-0 h-screen flex flex-col justify-center py-20">
          {/* Header */}
          <div className="px-8 mb-12 flex items-end justify-between">
            <div>
              <span className="text-sm text-[#C9A84C] tracking-widest uppercase mb-4 block">
                Discover
              </span>
              <h2 className="font-serif text-5xl xl:text-6xl text-[#F5F0E8]">
                <TextReveal>Curated Experiences</TextReveal>
              </h2>
            </div>

            {/* Navigation Arrows */}
            <div className="flex gap-3">
              <button
                onClick={scrollPrev}
                disabled={!canScrollPrev}
                className="p-3 rounded-full border border-[#222222] hover:border-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed group"
                aria-label="Previous tour"
              >
                <ChevronLeft className="w-5 h-5 text-[#F5F0E8] group-hover:text-[#C9A84C] transition-colors" />
              </button>
              <button
                onClick={scrollNext}
                disabled={!canScrollNext}
                className="p-3 rounded-full border border-[#222222] hover:border-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed group"
                aria-label="Next tour"
              >
                <ChevronRight className="w-5 h-5 text-[#F5F0E8] group-hover:text-[#C9A84C] transition-colors" />
              </button>
            </div>
          </div>

          {/* Horizontal Scroll Container */}
          <div
            ref={scrollRef}
            className="flex gap-6 px-8 overflow-x-auto hide-scrollbar cursor-grab active:cursor-grabbing"
            style={{ scrollBehavior: "auto" }}
          >
            {tours.map((tour, index) => (
              <TourCard key={tour.id} tour={tour} index={index} />
            ))}
            {/* Spacer at end */}
            <div className="flex-shrink-0 w-8" />
          </div>

          {/* Progress Bar */}
          <div className="px-8 mt-8">
            <div className="max-w-md mx-auto">
              <div className="h-[2px] bg-[#222222] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-[#C9A84C] origin-left"
                  style={{ scaleX: scrollProgress }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-[#6B6560]">
                <span>01</span>
                <span>{String(tours.length).padStart(2, "0")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: Vertical Scroll */}
      <div className="lg:hidden py-20 px-6">
        {/* Header */}
        <div className="mb-10">
          <span className="text-sm text-[#C9A84C] tracking-widest uppercase mb-4 block">
            Discover
          </span>
          <h2 className="font-serif text-4xl text-[#F5F0E8]">
            <TextReveal>Curated Experiences</TextReveal>
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="flex flex-col gap-6">
          {tours.map((tour, index) => (
            <TourCard key={tour.id} tour={tour} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
