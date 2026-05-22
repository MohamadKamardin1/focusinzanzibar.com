"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"
import { faqs } from "@/lib/data"
import { TextReveal } from "./text-reveal"

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0]
  index: number
  isOpen: boolean
  onToggle: () => void
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="border-b border-[#222222]"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-6 text-left group"
        aria-expanded={isOpen}
      >
        <span className="font-serif text-lg lg:text-xl text-[#F5F0E8] pr-8 group-hover:text-[#C9A84C] transition-colors">
          {faq.question}
        </span>
        <span className="flex-shrink-0 w-8 h-8 rounded-full border border-[#222222] flex items-center justify-center group-hover:border-[#C9A84C] transition-colors">
          {isOpen ? (
            <Minus className="w-4 h-4 text-[#C9A84C]" />
          ) : (
            <Plus className="w-4 h-4 text-[#6B6560] group-hover:text-[#C9A84C] transition-colors" />
          )}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-[#6B6560] leading-relaxed pr-12">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function FAQ() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-32 bg-[#0a0a0a]"
    >
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-sm text-[#C9A84C] tracking-widest uppercase mb-4 block">
            FAQ
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl text-[#F5F0E8]">
            <TextReveal>Common Questions</TextReveal>
          </h2>
        </motion.div>

        {/* FAQ Items */}
        <div className="divide-y divide-[#222222] border-t border-[#222222]">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => toggleFAQ(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
