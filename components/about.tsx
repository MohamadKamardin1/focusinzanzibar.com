"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useScroll, useTransform, useInView, useSpring } from "framer-motion"
import Image from "next/image"
import { TextReveal } from "./text-reveal"
import { SectionWrapper, StaggerContainer, StaggerChild } from "./section-wrapper"

export function About() {
  const sectionRef = useRef(null)
  const imageRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const isImageInView = useInView(imageRef, { once: true, margin: "-10%" })
  const [imageRevealed, setImageRevealed] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  // Parallax for floating text
  const floatingY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"])
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.08])

  // Trigger image reveal
  useEffect(() => {
    if (isImageInView) {
      const timer = setTimeout(() => setImageRevealed(true), 100)
      return () => clearTimeout(timer)
    }
  }, [isImageInView])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 lg:py-32 bg-[#0a0a0a] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image with Venetian Blind Wipe */}
          <SectionWrapper delay={0}>
            <div
              ref={imageRef}
              className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden rounded-lg"
            >
              {/* Clip-path reveal animation */}
              <motion.div
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: imageRevealed ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-0"
              >
                <motion.div
                  style={{ scale: imageScale }}
                  className="absolute inset-0"
                >
                  <motion.div
                    initial={{ scale: 1.08 }}
                    animate={{ scale: imageRevealed ? 1 : 1.08 }}
                    transition={{ duration: 0.9, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src="/images/Panorama-Zava-Nungwi-hotel-poselok-Nungvi-Yandex-Maps-6e6ffe0a8f96204b68ca636c096e6717.jpg"
                      alt="Nungwi beach panorama in Zanzibar"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
              
              {/* Accent Line */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: imageRevealed ? 80 : 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute bottom-6 right-6 h-[2px] bg-[#C9A84C]"
              />
            </div>
          </SectionWrapper>

          {/* Content */}
          <StaggerContainer className="space-y-8" staggerDelay={0.12}>
            <StaggerChild>
              <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl text-[#F5F0E8] leading-tight mb-6">
                <TextReveal>Born in Zanzibar. Built for Explorers.</TextReveal>
              </h2>
            </StaggerChild>

            <div className="space-y-6 text-[#F5F0E8]/80 text-lg leading-relaxed">
              <StaggerChild>
                <p>
                  Focus Zanzibar was born from a simple belief: that travel should transform you. Founded by a collective of local guides who grew up on these shores, we craft experiences that go beyond the typical tourist trail.
                </p>
              </StaggerChild>

              <StaggerChild>
                <p>
                  Our team knows every hidden beach, every secret spice garden, every local legend. We&apos;ve guided mountaineers to Kilimanjaro&apos;s summit, tracked lions across the Serengeti, and sailed dhows through countless sunsets. This isn&apos;t just our job — it&apos;s our home.
                </p>
              </StaggerChild>

              <StaggerChild>
                <p>
                  Every tour is handcrafted, every experience personal. We work with small groups, support local communities, and tread lightly on the land that has given us everything.
                </p>
              </StaggerChild>
            </div>

            <StaggerChild>
              {/* Floating label with counter-scroll */}
              <motion.div
                style={{ y: floatingY }}
                className="flex items-center gap-4 pt-4"
              >
                <div className="w-12 h-[1px] bg-[#C9A84C]" />
                <span className="text-sm text-[#C9A84C] tracking-widest uppercase">
                  Est. 2016 · Nungwi, Zanzibar
                </span>
              </motion.div>
            </StaggerChild>
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}
