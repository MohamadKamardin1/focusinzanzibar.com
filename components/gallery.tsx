"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X, ZoomIn } from "lucide-react"
import { TextReveal } from "./text-reveal"

const galleryImages = [
  {
    src: "/images/Panorama-Zava-Nungwi-hotel-poselok-Nungvi-Yandex-Maps-6e6ffe0a8f96204b68ca636c096e6717.jpg",
    alt: "Nungwi beach panorama",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/images/Discover-the-Wonders-of-Ngorongoro-and-Serengeti-National-Park-Luxury-Magazine-60b2fd44a81fde84d77c0319d195eafd.jpg",
    alt: "Serengeti and Ngorongoro safari landscape",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/Kilimanjaro-Checklist-Help-Prepping-for-a-Climb-REI-Coop-Journal-Travel-tour-0d5cfbbb4d3ee8616d4b019948d4f538.jpg",
    alt: "Mount Kilimanjaro",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/Zanzibar-City-Stone-Town-Jozani-Forest-Spice-Farm-Tour-2026-f70b304c9e83df44af690304d6c238c8.jpg",
    alt: "Stone Town and Zanzibar cultural tour",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/images/2026-Zanzibar-Spice-tour-(with-Reviews)-44392e73a59e401f2153184884503601.jpg",
    alt: "Spice farm tour",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/Zanzibar-Prison-Island-Nakupenda-Stone-Town-with-Lunch-GetYourGuide-9bca86a05fd32ef0fa988beaf74f4cf3.jpeg",
    alt: "Prison Island and Nakupenda excursion",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/Nungwi-Dhow-Sunset-Cruise-from-Zanzibar-2026-Zanzibar-City-BOOK-NOW-ef745b7c083030e4db50747a61b7fbb3.jpg",
    alt: "Traditional dhow cruise in Nungwi",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/Maldives-newbie-in-great-need-of-advice-Page-2-ScubaBoard-675b789ec6351dd23fe4d1ad0e277c54.jpg",
    alt: "Underwater diving",
    span: "col-span-1 row-span-1",
  },
]

function GalleryItem({
  image,
  index,
  onClick,
}: {
  image: (typeof galleryImages)[0]
  index: number
  onClick: () => void
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative overflow-hidden rounded-lg cursor-pointer group ${image.span}`}
      onClick={onClick}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
        sizes="(max-width: 768px) 100vw, 400px"
      />
      
      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-[#C9A84C]/0 group-hover:bg-[#C9A84C]/20 transition-colors duration-500" />
      
      {/* Icon */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-12 h-12 rounded-full bg-[#0a0a0a]/70 backdrop-blur-sm flex items-center justify-center">
          <ZoomIn className="w-5 h-5 text-[#F5F0E8]" />
        </div>
      </div>
    </motion.div>
  )
}

function Lightbox({
  image,
  onClose,
}: {
  image: (typeof galleryImages)[0]
  onClose: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#0a0a0a]/95 backdrop-blur-xl" />

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2 rounded-full border border-[#222222] hover:border-[#C9A84C] transition-colors z-10"
        aria-label="Close lightbox"
      >
        <X className="w-6 h-6 text-[#F5F0E8]" />
      </button>

      {/* Image */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-5xl aspect-[4/3] rounded-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-contain"
          sizes="100vw"
          priority
        />
      </motion.div>
    </motion.div>
  )
}

export function Gallery() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[0] | null>(null)

  return (
    <>
      <section
        ref={sectionRef}
        id="gallery"
        className="py-24 lg:py-32 bg-[#111111]"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-sm text-[#C9A84C] tracking-widest uppercase mb-4 block">
              Gallery
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl text-[#F5F0E8]">
              <TextReveal>Moments from the Field</TextReveal>
            </h2>
          </motion.div>

          {/* Masonry Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px] lg:auto-rows-[220px]">
            {galleryImages.map((image, index) => (
              <GalleryItem
                key={index}
                image={image}
                index={index}
                onClick={() => setSelectedImage(image)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <Lightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
        )}
      </AnimatePresence>
    </>
  )
}
