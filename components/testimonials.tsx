"use client"

import { useRef, useCallback, useEffect, useState } from "react"
import { motion, useInView } from "framer-motion"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import { testimonials } from "@/lib/data"
import { TextReveal } from "./text-reveal"

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[0] }) {
  return (
    <div className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-3">
      <div className="h-full bg-[rgba(255,255,255,0.04)] backdrop-blur-sm border border-[#222222] rounded-xl p-8 hover:border-[#C9A84C]/30 transition-colors">
        {/* Stars */}
        <div className="flex gap-1 mb-6">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-[#C9A84C] text-[#C9A84C]" />
          ))}
        </div>

        {/* Quote */}
        <blockquote className="font-display italic text-lg text-[#F5F0E8]/90 leading-relaxed mb-6">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>

        {/* Author */}
        <div className="border-t border-[#222222] pt-6">
          <p className="font-medium text-[#F5F0E8]">{testimonial.name}</p>
          <p className="text-sm text-[#6B6560]">{testimonial.country}</p>
          <p className="text-xs text-[#C9A84C] mt-1">{testimonial.tour}</p>
        </div>
      </div>
    </div>
  )
}

export function Testimonials() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
  )

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on("select", onSelect)
  }, [emblaApi, onSelect])

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-32 bg-[#0a0a0a] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12"
        >
          <div>
            <span className="text-sm text-[#C9A84C] tracking-widest uppercase mb-4 block">
              Testimonials
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl text-[#F5F0E8]">
              <TextReveal>Travelers Love Us</TextReveal>
            </h2>
          </div>

          {/* Navigation */}
          <div className="flex gap-3 mt-8 lg:mt-0">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              className="p-3 rounded-full border border-[#222222] hover:border-[#C9A84C] hover:bg-[#C9A84C]/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 text-[#F5F0E8]" />
            </button>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              className="p-3 rounded-full border border-[#222222] hover:border-[#C9A84C] hover:bg-[#C9A84C]/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 text-[#F5F0E8]" />
            </button>
          </div>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="overflow-hidden"
          ref={emblaRef}
        >
          <div className="flex -mx-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
