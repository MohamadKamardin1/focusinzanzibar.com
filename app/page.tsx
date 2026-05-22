"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Tours } from "@/components/tours"
import { Marquee } from "@/components/marquee"
import { Experiences } from "@/components/experiences"
import { BookingForm } from "@/components/booking-form"
import { Testimonials } from "@/components/testimonials"
import { Gallery } from "@/components/gallery"
import { Tanzania } from "@/components/tanzania"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"
import { CustomCursor } from "@/components/custom-cursor"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { BackToTop } from "@/components/back-to-top"

/**
 * Focus Zanzibar - Main Landing Page
 * 
 * API Integration Notes (Django Backend):
 * - Booking form → POST /api/bookings/ (include JWT auth header)
 * - Tours list → GET /api/tours/ (replace static data with API fetch using SWR)
 * - User accounts → /api/auth/login/ and /api/auth/register/
 * - Payment → /api/payments/initiate/ (Stripe or M-Pesa integration)
 * 
 * Environment Variables Required (.env.example):
 * - NEXT_PUBLIC_API_URL
 * - NEXT_PUBLIC_WHATSAPP_NUMBER
 * - NEXT_PUBLIC_GA_ID
 */

export default function Home() {
  const [selectedTourId, setSelectedTourId] = useState<number | null>(null)

  const handleBookTour = (tourId: number) => {
    setSelectedTourId(tourId)
    // Scroll to booking section
    const bookingSection = document.getElementById("booking")
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <main className="relative bg-[#0a0a0a] min-h-screen">
      {/* Custom Cursor - Desktop Only */}
      <CustomCursor />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Hero Section */}
      <Hero />
      
      {/* About Section */}
      <About />
      
      {/* Tours Section - Horizontal Scroll */}
      <Tours onBookTour={handleBookTour} />
      
      {/* Destinations Marquee */}
      <Marquee />
      
      {/* Why Choose Us / Experiences */}
      <Experiences />
      
      {/* Booking Form */}
      <BookingForm preselectedTourId={selectedTourId} />
      
      {/* Testimonials Carousel */}
      <Testimonials />
      
      {/* Photo Gallery */}
      <Gallery />
      
      {/* Tanzania Safari Section */}
      <Tanzania />
      
      {/* FAQ Section */}
      <FAQ />
      
      {/* Footer */}
      <Footer />
      
      {/* Floating Elements */}
      <WhatsAppButton />
      <BackToTop />
    </main>
  )
}
