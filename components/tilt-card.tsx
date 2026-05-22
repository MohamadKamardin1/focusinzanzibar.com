"use client"

import { ReactNode, useRef, useState } from "react"
import { motion, useSpring, useMotionValue, useTransform } from "framer-motion"

interface TiltCardProps {
  children: ReactNode
  className?: string
  tiltAmount?: number // Max degrees of tilt
  scaleOnHover?: number
  glareEnabled?: boolean
}

export function TiltCard({
  children,
  className = "",
  tiltAmount = 8,
  scaleOnHover = 1.02,
  glareEnabled = true,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  // Motion values for tilt
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)

  // Spring physics for smooth animation
  const springRotateX = useSpring(rotateX, { stiffness: 200, damping: 30 })
  const springRotateY = useSpring(rotateY, { stiffness: 200, damping: 30 })

  // Glare effect position
  const glareX = useTransform(rotateY, [-tiltAmount, tiltAmount], [0, 100])
  const glareY = useTransform(rotateX, [tiltAmount, -tiltAmount], [0, 100])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    // Calculate rotation based on mouse position
    const mouseX = e.clientX - centerX
    const mouseY = e.clientY - centerY

    // Normalize to -1 to 1
    const normalizedX = mouseX / (rect.width / 2)
    const normalizedY = mouseY / (rect.height / 2)

    // Apply tilt (inverted Y for natural feel)
    rotateX.set(-normalizedY * tiltAmount)
    rotateY.set(normalizedX * tiltAmount)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      animate={{ scale: isHovered ? scaleOnHover : 1 }}
      transition={{ scale: { duration: 0.3, ease: "easeOut" } }}
      className={`relative ${className}`}
    >
      {/* Card content with slight depth offset */}
      <motion.div
        style={{ transform: "translateZ(20px)" }}
        className="relative w-full h-full"
      >
        {children}
      </motion.div>

      {/* Glare overlay */}
      {glareEnabled && (
        <motion.div
          className="absolute inset-0 pointer-events-none rounded-xl overflow-hidden"
          style={{
            opacity: isHovered ? 0.15 : 0,
            background: `radial-gradient(circle at ${glareX.get()}% ${glareY.get()}%, rgba(255,255,255,0.4) 0%, transparent 60%)`,
          }}
        />
      )}
    </motion.div>
  )
}
