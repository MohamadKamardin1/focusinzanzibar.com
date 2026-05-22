"use client"

import { useState, useLayoutEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Phone } from "lucide-react"
import Link from "next/link"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "#tours", label: "Tours" },
  { href: "#about", label: "About" },
  { href: "#experiences", label: "Experiences" },
  { href: "#gallery", label: "Gallery" },
  { href: "#booking", label: "Book Now" },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useLayoutEffect(() => {
    setIsMounted(true)
    setIsScrolled(window.scrollY > 80)
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isMounted && isScrolled
            ? "bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-[#C9A84C]/30"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex flex-col">
              <span className="font-serif text-2xl lg:text-3xl tracking-wide text-[#F5F0E8]">
                FOCUS
              </span>
              <span className="text-[10px] tracking-[0.3em] text-[#C9A84C] uppercase">
                Zanzibar Tours
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#F5F0E8]/80 hover:text-[#C9A84C] transition-colors duration-300 tracking-wide"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="https://wa.me/255774222066?text=Hi%20Focus%20Zanzibar%2C%20I'd%20like%20to%20inquire%20about%20your%20tours!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#C9A84C] text-[#0a0a0a] px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#C9A84C]/90 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Contact Us
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-[#F5F0E8]"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#0a0a0a]/95 backdrop-blur-xl"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-[#111111] border-l border-[#222222]"
            >
              <div className="flex flex-col h-full p-8">
                <div className="flex justify-between items-center mb-12">
                  <span className="font-serif text-2xl text-[#F5F0E8]">Menu</span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-[#F5F0E8]"
                    aria-label="Close menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex flex-col gap-6">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-2xl font-serif text-[#F5F0E8] hover:text-[#C9A84C] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-auto">
                  <a
                    href="https://wa.me/255774222066?text=Hi%20Focus%20Zanzibar%2C%20I'd%20like%20to%20inquire%20about%20your%20tours!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-[#C9A84C] text-[#0a0a0a] px-6 py-4 rounded-full font-medium"
                  >
                    <Phone className="w-5 h-5" />
                    WhatsApp Us
                  </a>
                  <p className="text-center text-sm text-[#6B6560] mt-4">
                    Est. 2016 · Nungwi, Zanzibar
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
