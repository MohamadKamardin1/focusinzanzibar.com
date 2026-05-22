"use client"

import { destinations } from "@/lib/data"

export function Marquee() {
  const marqueeText = destinations.join(" · ") + " · "

  return (
    <section className="py-8 bg-[#0a0a0a] border-y border-[#222222] overflow-hidden">
      <div className="relative flex">
        {/* First marquee */}
        <div className="animate-marquee flex whitespace-nowrap">
          <span className="font-serif italic text-4xl lg:text-5xl xl:text-6xl text-[#C9A84C] mx-4">
            {marqueeText}
          </span>
          <span className="font-serif italic text-4xl lg:text-5xl xl:text-6xl text-[#C9A84C] mx-4">
            {marqueeText}
          </span>
        </div>
        
        {/* Duplicate for seamless loop */}
        <div className="animate-marquee flex whitespace-nowrap" aria-hidden="true">
          <span className="font-serif italic text-4xl lg:text-5xl xl:text-6xl text-[#C9A84C] mx-4">
            {marqueeText}
          </span>
          <span className="font-serif italic text-4xl lg:text-5xl xl:text-6xl text-[#C9A84C] mx-4">
            {marqueeText}
          </span>
        </div>
      </div>
    </section>
  )
}
