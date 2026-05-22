"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { MessageCircle, Check, Minus, Plus, ChevronDown, Loader2 } from "lucide-react"
import { tours } from "@/lib/data"
import { TextReveal } from "./text-reveal"

const bookingSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  countryCode: z.string().min(1, "Please select a country code"),
  tourId: z.string().min(1, "Please select a tour"),
  travelDate: z.string().min(1, "Please select a travel date"),
  travelers: z.number().min(1).max(20),
  specialRequests: z.string().optional(),
  hearAboutUs: z.string().optional(),
})

type BookingFormData = z.infer<typeof bookingSchema>

const countryCodes = [
  { code: "+255", country: "Tanzania" },
  { code: "+1", country: "USA" },
  { code: "+44", country: "UK" },
  { code: "+49", country: "Germany" },
  { code: "+33", country: "France" },
  { code: "+39", country: "Italy" },
  { code: "+31", country: "Netherlands" },
  { code: "+61", country: "Australia" },
  { code: "+65", country: "Singapore" },
  { code: "+971", country: "UAE" },
]

const hearAboutUsOptions = [
  "Google Search",
  "TripAdvisor",
  "Instagram",
  "Facebook",
  "Friend Recommendation",
  "Travel Blog",
  "Other",
]

interface BookingFormProps {
  preselectedTourId?: number | null
}

export function BookingForm({ preselectedTourId }: BookingFormProps) {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [travelers, setTravelers] = useState(1)

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      countryCode: "+255",
      travelers: 1,
      tourId: preselectedTourId?.toString() || "",
    },
  })

  // Update tourId when preselectedTourId changes
  if (preselectedTourId && preselectedTourId.toString() !== register("tourId").name) {
    setValue("tourId", preselectedTourId.toString())
  }

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true)
    // Simulate API call: POST /api/bookings/ (with JWT auth header placeholder)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    console.log("Booking submitted:", data)
    setIsSubmitting(false)
    setIsSuccess(true)
    setTimeout(() => {
      setIsSuccess(false)
      reset()
      setTravelers(1)
    }, 3000)
  }

  const adjustTravelers = (delta: number) => {
    const newValue = Math.max(1, Math.min(20, travelers + delta))
    setTravelers(newValue)
    setValue("travelers", newValue)
  }

  const inputClasses =
    "w-full bg-[#161616] border border-[#222222] rounded-lg px-4 py-3.5 text-[#F5F0E8] placeholder:text-[#6B6560] focus:outline-none focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C]/50 transition-colors"
  const selectClasses =
    "w-full bg-[#161616] border border-[#222222] rounded-lg px-4 py-3.5 text-[#F5F0E8] focus:outline-none focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C]/50 transition-colors appearance-none cursor-pointer"
  const labelClasses = "block text-sm text-[#F5F0E8]/80 mb-2"
  const errorClasses = "text-xs text-[#E05C3A] mt-1"

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="py-24 lg:py-32 bg-[#111111]"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-sm text-[#C9A84C] tracking-widest uppercase mb-4 block">
            Start Your Journey
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl text-[#F5F0E8]">
            <TextReveal>Reserve Your Experience</TextReveal>
          </h2>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-[#161616] rounded-2xl p-12 border border-[#C9A84C]/30 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="w-20 h-20 rounded-full bg-[#C9A84C]/20 flex items-center justify-center mx-auto mb-6"
                >
                  <Check className="w-10 h-10 text-[#C9A84C]" />
                </motion.div>
                <h3 className="font-serif text-3xl text-[#F5F0E8] mb-3">
                  Booking Request Sent!
                </h3>
                <p className="text-[#6B6560]">
                  Our team will contact you within 1 hour to confirm your
                  reservation.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                className="bg-[#161616] rounded-2xl p-8 lg:p-10 border border-[#222222] space-y-6"
              >
                {/* Name & Email Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClasses}>Full Name</label>
                    <input
                      {...register("fullName")}
                      type="text"
                      placeholder="John Doe"
                      className={inputClasses}
                    />
                    {errors.fullName && (
                      <p className={errorClasses}>{errors.fullName.message}</p>
                    )}
                  </div>
                  <div>
                    <label className={labelClasses}>Email Address</label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="john@example.com"
                      className={inputClasses}
                    />
                    {errors.email && (
                      <p className={errorClasses}>{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Phone Row */}
                <div>
                  <label className={labelClasses}>Phone Number</label>
                  <div className="flex gap-3">
                    <div className="relative w-32">
                      <select {...register("countryCode")} className={selectClasses}>
                        {countryCodes.map((cc) => (
                          <option key={cc.code} value={cc.code}>
                            {cc.code}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6560] pointer-events-none" />
                    </div>
                    <input
                      {...register("phone")}
                      type="tel"
                      placeholder="712 345 678"
                      className={`${inputClasses} flex-1`}
                    />
                  </div>
                  {errors.phone && (
                    <p className={errorClasses}>{errors.phone.message}</p>
                  )}
                </div>

                {/* Tour Selection */}
                <div>
                  <label className={labelClasses}>Select Tour</label>
                  <div className="relative">
                    <select {...register("tourId")} className={selectClasses}>
                      <option value="">Choose a tour...</option>
                      {tours.map((tour) => (
                        <option key={tour.id} value={tour.id}>
                          {tour.name} — ${tour.price}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6560] pointer-events-none" />
                  </div>
                  {errors.tourId && (
                    <p className={errorClasses}>{errors.tourId.message}</p>
                  )}
                </div>

                {/* Date & Travelers Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClasses}>Travel Date</label>
                    <input
                      {...register("travelDate")}
                      type="date"
                      className={inputClasses}
                      min={new Date().toISOString().split("T")[0]}
                    />
                    {errors.travelDate && (
                      <p className={errorClasses}>{errors.travelDate.message}</p>
                    )}
                  </div>
                  <div>
                    <label className={labelClasses}>Number of Travelers</label>
                    <div className="flex items-center gap-4 bg-[#161616] border border-[#222222] rounded-lg px-4 py-2.5">
                      <button
                        type="button"
                        onClick={() => adjustTravelers(-1)}
                        className="p-1.5 rounded-md hover:bg-[#222222] transition-colors"
                        aria-label="Decrease travelers"
                      >
                        <Minus className="w-4 h-4 text-[#6B6560]" />
                      </button>
                      <span className="flex-1 text-center text-[#F5F0E8] font-medium">
                        {travelers} {travelers === 1 ? "Traveler" : "Travelers"}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustTravelers(1)}
                        className="p-1.5 rounded-md hover:bg-[#222222] transition-colors"
                        aria-label="Increase travelers"
                      >
                        <Plus className="w-4 h-4 text-[#6B6560]" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <label className={labelClasses}>Special Requests (Optional)</label>
                  <textarea
                    {...register("specialRequests")}
                    rows={3}
                    placeholder="Any dietary requirements, accessibility needs, or special occasions..."
                    className={`${inputClasses} resize-none`}
                  />
                </div>

                {/* How did you hear about us */}
                <div>
                  <label className={labelClasses}>How did you hear about us?</label>
                  <div className="relative">
                    <select {...register("hearAboutUs")} className={selectClasses}>
                      <option value="">Select an option...</option>
                      {hearAboutUsOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6560] pointer-events-none" />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#C9A84C] text-[#0a0a0a] py-4 rounded-full font-medium text-lg hover:bg-[#C9A84C]/90 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Booking Request"
                  )}
                </button>

                {/* Note */}
                <p className="text-center text-xs text-[#6B6560]">
                  Our team responds within 1 hour · Available 7 days a week
                </p>
              </motion.form>
            )}
          </AnimatePresence>

          {/* WhatsApp Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 text-center"
          >
            <p className="text-[#6B6560] mb-4">Prefer WhatsApp?</p>
              <a
                href="https://wa.me/255774222066?text=Hi%20Focus%20Zanzibar%2C%20I'd%20like%20to%20book%20a%20tour!"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-medium hover:bg-[#25D366]/90 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Chat with us instantly
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
