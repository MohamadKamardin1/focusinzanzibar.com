"use client"

import { useRef } from "react"
import { motion, useInView, useSpring, useTransform } from "framer-motion"
import Image from "next/image"

interface ImageRevealProps {
  src: string
  alt: string
  className?: string
  fill?: boolean
  width?: number
  height?: number
  priority?: boolean
  sizes?: string
}

// Venetian blind wipe reveal effect
export function ImageReveal({
  src,
  alt,
  className = "",
  fill = false,
  width,
  height,
  priority = false,
  sizes,
}: ImageRevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })

  // Clip-path animation
  const clipProgress = useSpring(isInView ? 0 : 100, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001,
  })

  // Scale animation after reveal
  const scale = useSpring(isInView ? 1 : 1.08, {
    stiffness: 50,
    damping: 20,
    delay: 0.3,
  })

  const clipPath = useTransform(clipProgress, (value) => `inset(0 ${value}% 0 0)`)

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        style={{
          clipPath,
          scale,
        }}
        transition={{
          clipPath: {
            duration: 0.9,
            ease: [0.76, 0, 0.24, 1],
          },
        }}
        className="relative w-full h-full"
      >
        {fill ? (
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            sizes={sizes}
            priority={priority}
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="object-cover"
            sizes={sizes}
            priority={priority}
          />
        )}
      </motion.div>
    </div>
  )
}
