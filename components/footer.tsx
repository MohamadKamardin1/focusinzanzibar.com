"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Link from "next/link"
import { Instagram, Facebook, MessageCircle, Star, Mail, MapPin, Phone } from "lucide-react"

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com/focuszanzibar", label: "Instagram" },
  { icon: Facebook, href: "https://facebook.com/focuszanzibar", label: "Facebook" },
  { icon: MessageCircle, href: "https://wa.me/255774222066", label: "WhatsApp" },
  { icon: Star, href: "https://tripadvisor.com/focuszanzibar", label: "TripAdvisor" },
]

const quickLinks = [
  { href: "#tours", label: "Tours" },
  { href: "#about", label: "About" },
  { href: "#booking", label: "Book Now" },
  { href: "#gallery", label: "Gallery" },
  { href: "#", label: "Contact" },
]

export function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <footer
      ref={ref}
      className="bg-[#080808] pt-20 pb-8 border-t border-[#222222]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-12 border-b border-[#222222]"
        >
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="font-serif text-3xl text-[#F5F0E8]">FOCUS</span>
              <span className="block text-xs tracking-[0.3em] text-[#C9A84C] uppercase">
                Zanzibar Tours & Safaris
              </span>
            </Link>
            <p className="text-[#6B6560] text-sm leading-relaxed mb-6">
              Handcrafted tours across Zanzibar & Tanzania — built for those who seek more.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-[#222222] flex items-center justify-center hover:border-[#C9A84C] hover:bg-[#C9A84C]/10 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 text-[#6B6560] hover:text-[#C9A84C]" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg text-[#F5F0E8] mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#6B6560] hover:text-[#C9A84C] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg text-[#F5F0E8] mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C9A84C] mt-1 flex-shrink-0" />
                <span className="text-[#6B6560] text-sm">
                  Nungwi Beach Road<br />
                  Nungwi, Zanzibar<br />
                  Tanzania
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C9A84C] flex-shrink-0" />
                <a
                  href="tel:+255655225226"
                  className="text-[#6B6560] hover:text-[#C9A84C] transition-colors text-sm"
                >
                  +255655225226 / +255774222066
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C9A84C] flex-shrink-0" />
                <a
                  href="mailto:focusinzanzibar@icloud.com"
                  className="text-[#6B6560] hover:text-[#C9A84C] transition-colors text-sm"
                >
                  focusinzanzibar@icloud.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter / WhatsApp CTA */}
          <div>
            <h4 className="font-serif text-lg text-[#F5F0E8] mb-6">Get in Touch</h4>
            <p className="text-[#6B6560] text-sm mb-4">
              Have questions? Our team is available 7 days a week.
            </p>
            <a
              href="https://wa.me/255774222066?text=Hi%20Focus%20Zanzibar%2C%20I'd%20like%20to%20inquire%20about%20your%20tours!"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#25D366]/90 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Bottom Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-[#6B6560]">
            &copy; {new Date().getFullYear()} Focus Zanzibar · All Rights Reserved · focuszanzibar.com
          </p>
          <p className="text-xs text-[#6B6560]">
            Designed for adventure. Built with love in Zanzibar.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
