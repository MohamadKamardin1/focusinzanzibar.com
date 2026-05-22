"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence, useInView, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { 
  ChevronLeft, 
  Clock, 
  Users, 
  Globe, 
  MapPin, 
  Check, 
  X, 
  ChevronDown,
  Star,
  MessageCircle,
  Calendar,
  Minus,
  Plus,
  ArrowRight,
  Shield,
  CreditCard,
  CheckCircle
} from "lucide-react"
import { Tour } from "@/lib/data"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { TiltCard } from "@/components/tilt-card"
import { SectionWrapper, StaggerContainer, StaggerChild } from "@/components/section-wrapper"

interface TourDetailClientProps {
  tour: Tour
  relatedTours: Tour[]
}

// Tab definitions
const tabs = [
  { id: "overview", label: "Overview" },
  { id: "itinerary", label: "Itinerary" },
  { id: "gallery", label: "Gallery" },
  { id: "reviews", label: "Reviews" },
  { id: "map", label: "Map" },
  { id: "faq", label: "FAQ" },
]

// Meal icons
const mealIcons: Record<string, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
}

export function TourDetailClient({ tour, relatedTours }: TourDetailClientProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [travelers, setTravelers] = useState(2)
  const [selectedDate, setSelectedDate] = useState("")
  const [expandedDay, setExpandedDay] = useState<number | null>(1)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)
  const [isMobileBookingOpen, setIsMobileBookingOpen] = useState(false)
  
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const totalPrice = tour.price * travelers

  const adjustTravelers = (delta: number) => {
    setTravelers(Math.max(1, Math.min(20, travelers + delta)))
  }

  return (
    <>
      <Navigation />
      
      <main className="bg-[#0a0a0a] min-h-screen">
        {/* Hero Section */}
        <section ref={heroRef} className="relative h-[60vh] sm:h-[70vh] min-h-[400px] sm:min-h-[500px] overflow-hidden">
          <motion.div style={{ y: heroY }} className="absolute inset-0">
            <Image
              src={tour.image}
              alt={tour.name}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          </motion.div>
          
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
          
          {/* Content */}
          <motion.div 
            style={{ opacity: heroOpacity }}
            className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 md:p-8 lg:p-12"
          >
            <div className="max-w-4xl sm:max-w-5xl">
              {/* Breadcrumb */}
              <motion.nav
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-[#F5F0E8]/60 mb-3 sm:mb-4"
              >
                <Link href="/" className="hover:text-[#C9A84C] transition-colors">Home</Link>
                <span>/</span>
                <Link href="/#tours" className="hover:text-[#C9A84C] transition-colors">Tours</Link>
                <span>/</span>
                <span className="text-[#F5F0E8]">{tour.name}</span>
              </motion.nav>
              
              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#F5F0E8] leading-tight mb-4 sm:mb-6"
              >
                {tour.name}
              </motion.h1>
              
              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="text-base sm:text-lg text-[#F5F0E8]/80 max-w-2xl mb-6"
              >
                {tour.description}
              </motion.p>
              
              {/* Tags */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-2 sm:gap-3"
              >
                <span className="flex items-center gap-1 sm:gap-1.5 bg-[#0a0a0a]/60 backdrop-blur-sm px-2.5 sm:px-3 py-1.5 rounded-full text-xs sm:text-sm text-[#F5F0E8]">
                  <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]" />
                  <span className="truncate">{tour.duration}</span>
                </span>
                <span className={`px-2.5 sm:px-3 py-1.5 rounded-full text-xs sm:text-sm ${
                  tour.difficulty === "Easy"
                    ? "bg-emerald-500/20 text-emerald-400"
                    : tour.difficulty === "Moderate"
                    ? "bg-amber-500/20 text-amber-400"
                    : "bg-[#E05C3A]/20 text-[#E05C3A]"
                }`}>
                  {tour.difficulty}
                </span>
                <span className="flex items-center gap-1 sm:gap-1.5 bg-[#0a0a0a]/60 backdrop-blur-sm px-2.5 sm:px-3 py-1.5 rounded-full text-xs sm:text-sm text-[#F5F0E8]">
                  <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]" />
                  <span className="truncate">{tour.groupSize}</span>
                </span>
                <span className="flex items-center gap-1 sm:gap-1.5 bg-[#0a0a0a]/60 backdrop-blur-sm px-2.5 sm:px-3 py-1.5 rounded-full text-xs sm:text-sm text-[#F5F0E8]">
                  <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]" />
                  <span className="hidden sm:inline">{tour.languages.join(", ")}</span>
                  <span className="sm:hidden">{tour.languages[0]}</span>
                </span>
              </motion.div>
            </div>
          </motion.div>
          
          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronDown className="w-6 h-6 text-[#C9A84C]" />
            </motion.div>
          </motion.div>
        </section>

        {/* Main Content */}
        <section className="relative py-8 sm:py-10 md:py-12 lg:py-16 xl:py-20">
          <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
              {/* Left: Content */}
              <div className="lg:col-span-2">
                {/* Tabs */}
                <div className="sticky top-16 sm:top-20 z-30 bg-[#0a0a0a] border-b border-[#222222] mb-6 sm:mb-8 -mx-4 sm:-mx-6 px-4 sm:px-6 lg:mx-0 lg:px-0 overflow-x-auto hide-scrollbar">
                  <div className="flex gap-0.5 sm:gap-1 min-w-max">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                          activeTab === tab.id 
                            ? "text-[#C9A84C]" 
                            : "text-[#6B6560] hover:text-[#F5F0E8]"
                        }`}
                      >
                        {tab.label}
                        {activeTab === tab.id && (
                          <motion.div
                            layoutId="activeTab"
                            className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C9A84C]"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tab Content */}
                <AnimatePresence mode="wait">
                  {activeTab === "overview" && (
                    <motion.div
                      key="overview"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-10"
                    >
                      {/* Description */}
                      <div>
                        <h2 className="font-serif text-2xl text-[#F5F0E8] mb-4">About This Tour</h2>
                        <p className="text-[#F5F0E8]/80 leading-relaxed">{tour.longDescription}</p>
                      </div>

                      {/* Highlights */}
                      <div>
                        <h2 className="font-serif text-2xl text-[#F5F0E8] mb-4">Highlights</h2>
                        <StaggerContainer className="grid xs:grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4" staggerDelay={0.08}>
                          {tour.highlights.map((highlight, index) => (
                            <StaggerChild key={index}>
                              <div className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-4 bg-[#161616] rounded-lg border border-[#222222]">
                                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A84C] flex-shrink-0 mt-0.5" />
                                <span className="text-sm sm:text-base text-[#F5F0E8]/90">{highlight}</span>
                              </div>
                            </StaggerChild>
                          ))}
                        </StaggerContainer>
                      </div>

                      {/* Included / Excluded */}
                      <div className="grid xs:grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                        <div>
                          <h3 className="font-serif text-lg sm:text-xl text-[#F5F0E8] mb-3 sm:mb-4 flex items-center gap-2">
                            <Check className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
                            {"What's Included"}
                          </h3>
                          <ul className="space-y-2">
                            {tour.included.map((item, index) => (
                              <motion.li
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                viewport={{ once: true }}
                                className="flex items-start gap-1.5 sm:gap-2 text-sm sm:text-base text-[#F5F0E8]/80"
                              >
                                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 flex-shrink-0 mt-0.5 sm:mt-1" />
                                {item}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="font-serif text-lg sm:text-xl text-[#F5F0E8] mb-3 sm:mb-4 flex items-center gap-2">
                            <X className="w-4 h-4 sm:w-5 sm:h-5 text-[#6B6560]" />
                            Not Included
                          </h3>
                          <ul className="space-y-2">
                            {tour.excluded.map((item, index) => (
                              <motion.li
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                viewport={{ once: true }}
                                className="flex items-start gap-1.5 sm:gap-2 text-sm sm:text-base text-[#6B6560]"
                              >
                                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 mt-0.5 sm:mt-1" />
                                {item}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "itinerary" && (
                    <motion.div
                      key="itinerary"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-4"
                    >
                      <h2 className="font-serif text-2xl text-[#F5F0E8] mb-6">Day-by-Day Itinerary</h2>
                      {tour.itinerary.map((day) => (
                        <motion.div
                          key={day.day}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          className={`border rounded-xl overflow-hidden transition-colors ${
                            expandedDay === day.day 
                              ? "border-[#C9A84C]/50 bg-[#161616]" 
                              : "border-[#222222] bg-[#111111]"
                          }`}
                        >
                          <button
                            onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
                            className="w-full flex items-center justify-between p-5 text-left"
                          >
                            <div className="flex items-center gap-4">
                              <span className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-medium ${
                                expandedDay === day.day
                                  ? "bg-[#C9A84C] text-[#0a0a0a]"
                                  : "bg-[#222222] text-[#F5F0E8]"
                              }`}>
                                {day.day}
                              </span>
                              <div>
                                <h3 className="font-medium text-[#F5F0E8]">{day.title}</h3>
                                {day.accommodation && (
                                  <p className="text-sm text-[#6B6560]">
                                    <MapPin className="w-3 h-3 inline mr-1" />
                                    {day.accommodation}
                                  </p>
                                )}
                              </div>
                            </div>
                            <ChevronDown className={`w-5 h-5 text-[#6B6560] transition-transform ${
                              expandedDay === day.day ? "rotate-180" : ""
                            }`} />
                          </button>
                          
                          <AnimatePresence>
                            {expandedDay === day.day && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                              >
                                <div className="px-5 pb-5 pt-0">
                                  {/* Timeline */}
                                  <div className="relative pl-8 border-l border-[#222222] space-y-4">
                                    {day.items.map((item, index) => (
                                      <div key={index} className="relative">
                                        <div className="absolute -left-[25px] w-4 h-4 rounded-full bg-[#C9A84C]/20 border-2 border-[#C9A84C]" />
                                        <div className="space-y-1">
                                          <span className="text-sm text-[#C9A84C]">{item.time}</span>
                                          <h4 className="font-medium text-[#F5F0E8]">{item.activity}</h4>
                                          {item.description && (
                                            <p className="text-sm text-[#6B6560]">{item.description}</p>
                                          )}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                  
                                  {/* Meals */}
                                  {day.meals.length > 0 && (
                                    <div className="flex items-center gap-3 mt-6 pt-4 border-t border-[#222222]">
                                      <span className="text-sm text-[#6B6560]">Meals included:</span>
                                      <div className="flex gap-2">
                                        {day.meals.map((meal) => (
                                          <span
                                            key={meal}
                                            className="px-2 py-1 text-xs bg-[#222222] rounded-full text-[#F5F0E8] capitalize"
                                          >
                                            {mealIcons[meal] || meal}
                                          </span>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === "gallery" && (
                    <motion.div
                      key="gallery"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                    >
                      <h2 className="font-serif text-2xl text-[#F5F0E8] mb-6">Photo Gallery</h2>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {tour.gallery.map((image, index) => (
                          <motion.button
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            onClick={() => setLightboxImage(image)}
                            className="relative aspect-square rounded-lg overflow-hidden group"
                          >
                            <Image
                              src={image}
                              alt={`${tour.name} gallery ${index + 1}`}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-110"
                              sizes="(max-width: 768px) 50vw, 33vw"
                            />
                            <div className="absolute inset-0 bg-[#C9A84C]/0 group-hover:bg-[#C9A84C]/20 transition-colors" />
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "reviews" && (
                    <motion.div
                      key="reviews"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                    >
                      <h2 className="font-serif text-2xl text-[#F5F0E8] mb-6">Guest Reviews</h2>
                      {tour.reviews.length > 0 ? (
                        <div className="space-y-6">
                          {tour.reviews.map((review) => (
                            <motion.div
                              key={review.id}
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              className="p-6 bg-[#161616] rounded-xl border border-[#222222]"
                            >
                              <div className="flex items-start justify-between mb-4">
                                <div>
                                  <h4 className="font-medium text-[#F5F0E8]">{review.name}</h4>
                                  <p className="text-sm text-[#6B6560]">{review.country} · {review.date}</p>
                                </div>
                                <div className="flex gap-0.5">
                                  {Array.from({ length: review.rating }).map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-[#C9A84C] text-[#C9A84C]" />
                                  ))}
                                </div>
                              </div>
                              <p className="text-[#F5F0E8]/80">{review.comment}</p>
                            </motion.div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12 bg-[#161616] rounded-xl border border-[#222222]">
                          <p className="text-[#6B6560]">No reviews yet. Be the first to review this tour!</p>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {activeTab === "map" && (
                    <motion.div
                      key="map"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                    >
                      <h2 className="font-serif text-2xl text-[#F5F0E8] mb-6">Tour Location</h2>
                      {tour.mapEmbed ? (
                        <div className="aspect-video rounded-xl overflow-hidden border border-[#222222]">
                          <iframe
                            src={tour.mapEmbed}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title={`${tour.name} map`}
                          />
                        </div>
                      ) : (
                        <div className="aspect-video rounded-xl bg-[#161616] border border-[#222222] flex items-center justify-center">
                          <p className="text-[#6B6560]">Map coming soon</p>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {activeTab === "faq" && (
                    <motion.div
                      key="faq"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                    >
                      <h2 className="font-serif text-2xl text-[#F5F0E8] mb-6">Frequently Asked Questions</h2>
                      {tour.faqs.length > 0 ? (
                        <div className="space-y-4">
                          {tour.faqs.map((faq, index) => (
                            <TourFAQItem key={index} question={faq.question} answer={faq.answer} />
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12 bg-[#161616] rounded-xl border border-[#222222]">
                          <p className="text-[#6B6560]">No FAQs available for this tour. Contact us for questions!</p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right: Booking Sidebar (Desktop) */}
              <div className="hidden lg:block">
                <div className="sticky top-24">
                  <BookingSidebar
                    tour={tour}
                    travelers={travelers}
                    totalPrice={totalPrice}
                    selectedDate={selectedDate}
                    onDateChange={setSelectedDate}
                    onAdjustTravelers={adjustTravelers}
                  />
                </div>
              </div>
            </div>

            {/* Related Tours */}
            <SectionWrapper className="mt-20 pt-20 border-t border-[#222222]">
              <h2 className="font-serif text-3xl text-[#F5F0E8] mb-8">You Might Also Love</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedTours.map((relatedTour, index) => (
                  <RelatedTourCard key={relatedTour.id} tour={relatedTour} index={index} />
                ))}
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* Mobile Booking Button */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 p-3 sm:p-4 bg-[#0a0a0a]/95 backdrop-blur-sm border-t border-[#222222] z-50">
          <div className="flex items-center justify-between gap-2 sm:gap-4 max-w-md mx-auto w-full">
            <div className="min-w-0 flex-1">
              <p className="text-xs sm:text-sm text-[#6B6560]">From</p>
              <p className="text-lg sm:text-2xl font-serif text-[#C9A84C] truncate">${tour.price}</p>
            </div>
            <button
              onClick={() => setIsMobileBookingOpen(true)}
              className="flex-1 min-w-0 bg-[#C9A84C] text-[#0a0a0a] py-3 sm:py-4 px-3 sm:px-4 rounded-full font-medium text-xs sm:text-sm hover:bg-[#C9A84C]/90 transition-colors"
            >
              Book Now
            </button>
          </div>
        </div>

        {/* Mobile Bottom Sheet */}
        <AnimatePresence>
          {isMobileBookingOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 z-[60]"
                onClick={() => setIsMobileBookingOpen(false)}
              />
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed bottom-0 left-0 right-0 bg-[#111111] rounded-t-2xl sm:rounded-t-3xl z-[70] max-h-[90vh] sm:max-h-[85vh] overflow-auto bottom-sheet"
              >
                <div className="p-4 sm:p-6 max-w-2xl mx-auto w-full">
                  <div className="w-10 h-1 bg-[#333] rounded-full mx-auto mb-4 sm:mb-6" />
                  <BookingSidebar
                    tour={tour}
                    travelers={travelers}
                    totalPrice={totalPrice}
                    selectedDate={selectedDate}
                    onDateChange={setSelectedDate}
                    onAdjustTravelers={adjustTravelers}
                    onClose={() => setIsMobileBookingOpen(false)}
                  />
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Lightbox */}
        <AnimatePresence>
          {lightboxImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0a0a0a]/95 backdrop-blur-xl"
              onClick={() => setLightboxImage(null)}
            >
              <button
                className="absolute top-6 right-6 p-2 rounded-full border border-[#222222] hover:border-[#C9A84C]"
                onClick={() => setLightboxImage(null)}
              >
                <X className="w-6 h-6 text-[#F5F0E8]" />
              </button>
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="relative w-full max-w-4xl aspect-[4/3] rounded-lg overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={lightboxImage}
                  alt="Gallery image"
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      <div className="pb-20 lg:pb-0">
        <Footer />
      </div>
    </>
  )
}

// FAQ Item Component
function TourFAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border border-[#222222] rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-[#161616] transition-colors"
      >
        <span className="font-medium text-[#F5F0E8]">{question}</span>
        <ChevronDown className={`w-5 h-5 text-[#6B6560] transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <p className="px-4 pb-4 text-[#F5F0E8]/80">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Booking Sidebar Component
interface BookingSidebarProps {
  tour: Tour
  travelers: number
  totalPrice: number
  selectedDate: string
  onDateChange: (date: string) => void
  onAdjustTravelers: (delta: number) => void
  onClose?: () => void
}

function BookingSidebar({
  tour,
  travelers,
  totalPrice,
  selectedDate,
  onDateChange,
  onAdjustTravelers,
  onClose,
}: BookingSidebarProps) {
  return (
    <div className="bg-[#161616] rounded-xl sm:rounded-2xl border border-[#222222] p-4 sm:p-6 space-y-4 sm:space-y-6 max-w-full w-full">
      {/* Price */}
      <div>
        <p className="text-xs sm:text-sm text-[#6B6560]">From</p>
        <p className="text-2xl sm:text-3xl font-serif text-[#C9A84C]">${tour.price}</p>
        <p className="text-xs sm:text-sm text-[#6B6560]">per person</p>
      </div>

      {/* Date Picker */}
      <div>
        <label className="block text-xs sm:text-sm text-[#F5F0E8]/80 mb-2">
          <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline mr-2" />
          Select Date
        </label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => onDateChange(e.target.value)}
          min={new Date().toISOString().split("T")[0]}
          className="w-full bg-[#111111] border border-[#222222] rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C9A84C] max-w-full"
        />
      </div>

      {/* Travelers */}
      <div>
        <label className="block text-xs sm:text-sm text-[#F5F0E8]/80 mb-2">
          <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline mr-2" />
          Travelers
        </label>
        <div className="flex items-center justify-between bg-[#111111] border border-[#222222] rounded-lg px-3 sm:px-4 py-2.5 sm:py-3">
          <button
            onClick={() => onAdjustTravelers(-1)}
            className="p-1.5 sm:p-2 hover:bg-[#222222] rounded transition-colors"
          >
            <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#6B6560]" />
          </button>
          <span className="text-sm sm:text-base text-[#F5F0E8] font-medium">
            {travelers} {travelers === 1 ? "Guest" : "Guests"}
          </span>
          <button
            onClick={() => onAdjustTravelers(1)}
            className="p-1.5 sm:p-2 hover:bg-[#222222] rounded transition-colors"
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#6B6560]" />
          </button>
        </div>
      </div>

      {/* Total */}
      <div className="pt-3 sm:pt-4 border-t border-[#222222]">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <span className="text-sm sm:text-base text-[#F5F0E8]">Total Price</span>
          <span className="text-xl sm:text-2xl font-serif text-[#C9A84C]">${totalPrice}</span>
        </div>
        
        {/* TODO: Replace with → POST /api/bookings/ */}
        <Link
          href={`/#booking?tour=${tour.id}`}
          onClick={onClose}
          className="block w-full bg-[#C9A84C] text-[#0a0a0a] py-3 sm:py-4 px-3 sm:px-4 rounded-full font-medium text-center text-sm sm:text-base hover:bg-[#C9A84C]/90 transition-colors"
        >
          Book This Tour
        </Link>

        {/* WhatsApp */}
        <a
          href={`https://wa.me/255774222066?text=Hi%20Focus%20Zanzibar!%20I'm%20interested%20in%20${encodeURIComponent(tour.name)}%20for%20${travelers}%20guests.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full mt-2 sm:mt-3 border border-[#25D366] text-[#25D366] py-2.5 sm:py-3 px-3 sm:px-4 rounded-full font-medium text-xs sm:text-sm hover:bg-[#25D366]/10 transition-colors"
        >
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="truncate">WhatsApp Enquiry</span>
        </a>
      </div>

      {/* Trust Badges */}
      <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
        <div className="flex items-center gap-2 text-[#6B6560]">
          <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 flex-shrink-0" />
          <span className="text-xs sm:text-sm">Free Cancellation (30+ days)</span>
        </div>
        <div className="flex items-center gap-2 text-[#6B6560]">
          <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 flex-shrink-0" />
          <span className="text-xs sm:text-sm">Instant Confirmation</span>
        </div>
        <div className="flex items-center gap-2 text-[#6B6560]">
          <CreditCard className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 flex-shrink-0" />
          <span className="text-xs sm:text-sm">Secure Payment</span>
        </div>
      </div>
    </div>
  )
}

// Related Tour Card
function RelatedTourCard({ tour, index }: { tour: Tour; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <TiltCard className="h-[400px] rounded-xl overflow-hidden">
        <Link href={`/tours/${tour.slug || tour.id}`} className="block h-full group">
          <div className="absolute inset-0">
            <Image
              src={tour.image}
              alt={tour.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <h3 className="font-display italic text-xl text-[#F5F0E8] mb-2">{tour.name}</h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#6B6560]">{tour.duration}</span>
              <span className="text-lg font-serif text-[#C9A84C]">${tour.price}</span>
            </div>
          </div>
          <div className="absolute inset-0 border-2 border-[#C9A84C]/0 group-hover:border-[#C9A84C]/50 rounded-xl transition-colors duration-500" />
        </Link>
      </TiltCard>
    </motion.div>
  )
}
