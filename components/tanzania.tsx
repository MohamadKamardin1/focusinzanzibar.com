"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import Image from "next/image"
import { ArrowRight, Mountain, Binoculars, Tent } from "lucide-react"
import Link from "next/link"
import { TextReveal } from "./text-reveal"

const tanzaniaHighlights = [
  {
    icon: Mountain,
    title: "Kilimanjaro Summit",
    description: "Conquer Africa's highest peak on our expert-led 7-day expedition.",
    image: "https://images.unsplash.com/photo-1621414050946-1b936a78491f?w=400&q=80",
  },
  {
    icon: Binoculars,
    title: "Serengeti Migration",
    description: "Witness millions of wildebeest crossing the endless plains.",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=400&q=80",
  },
  {
    icon: Tent,
    title: "Ngorongoro Crater",
    description: "Descend into the world's largest intact volcanic caldera.",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&q=80",
  },
]

function HighlightCard({
  highlight,
  index,
}: {
  highlight: (typeof tanzaniaHighlights)[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const Icon = highlight.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 60 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 60 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group flex gap-4 p-4 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[#222222] hover:border-[#C9A84C]/50 transition-colors cursor-pointer"
    >
      {/* Image */}
      <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
        <Image
          src={highlight.image}
          alt={highlight.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="80px"
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <Icon className="w-4 h-4 text-[#C9A84C]" />
          <h4 className="font-serif text-lg text-[#F5F0E8]">{highlight.title}</h4>
        </div>
        <p className="text-sm text-[#6B6560] line-clamp-2">{highlight.description}</p>
      </div>

      {/* Arrow */}
      <ArrowRight className="w-5 h-5 text-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 self-center" />
    </motion.div>
  )
}

export function Tanzania() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 -z-10"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-[#0a0a0a]/90" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <div>
              <span className="text-sm text-[#E05C3A] tracking-widest uppercase mb-4 block">
                Beyond the Island
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl text-[#F5F0E8] leading-tight mb-6">
                <TextReveal>Tanzania Awaits</TextReveal>
              </h2>
            </div>

            <div className="space-y-6 text-[#F5F0E8]/80 text-lg leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.4 }}
              >
                While Zanzibar offers paradise beaches and rich culture, mainland Tanzania delivers raw, untamed adventure. From the snow-capped summit of Kilimanjaro to the endless Serengeti, we guide you through some of Earth&apos;s most spectacular landscapes.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.5 }}
              >
                Our mainland expeditions combine with Zanzibar beach stays for the ultimate African journey. Trek, safari, then unwind — the way it&apos;s meant to be done.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.6 }}
            >
              <Link
                href="#tours"
                className="inline-flex items-center gap-2 bg-[#E05C3A] text-white px-6 py-3 rounded-full font-medium hover:bg-[#E05C3A]/90 transition-colors"
              >
                Explore Safari Tours
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Highlights */}
          <div className="space-y-4">
            {tanzaniaHighlights.map((highlight, index) => (
              <HighlightCard key={index} highlight={highlight} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
