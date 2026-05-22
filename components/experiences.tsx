"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Waves, Leaf, Compass, Shield } from "lucide-react"
import { experiences } from "@/lib/data"
import { TextReveal } from "./text-reveal"

const iconMap = {
  Waves,
  Leaf,
  Compass,
  Shield,
}

interface ExperienceCardProps {
  experience: (typeof experiences)[0]
  index: number
}

function ExperienceCard({ experience, index }: ExperienceCardProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const Icon = iconMap[experience.icon as keyof typeof iconMap]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative p-8 rounded-xl bg-[rgba(255,255,255,0.04)] backdrop-blur-sm border border-[#222222] hover:border-[#C9A84C]/50 transition-all duration-500"
    >
      {/* Icon */}
      <div className="w-14 h-14 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center mb-6 group-hover:bg-[#C9A84C]/20 transition-colors">
        <Icon className="w-7 h-7 text-[#C9A84C]" />
      </div>

      {/* Content */}
      <h3 className="font-serif text-2xl text-[#F5F0E8] mb-3">{experience.title}</h3>
      <p className="text-[#6B6560] leading-relaxed">{experience.description}</p>

      {/* Hover accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C9A84C] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-xl" />
    </motion.div>
  )
}

export function Experiences() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section
      ref={sectionRef}
      id="experiences"
      className="py-24 lg:py-32 bg-[#0a0a0a]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm text-[#C9A84C] tracking-widest uppercase mb-4 block">
            Why Choose Us
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl text-[#F5F0E8]">
            <TextReveal>Exceptional Journeys</TextReveal>
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((experience, index) => (
            <ExperienceCard key={index} experience={experience} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
