"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export default function HiringPartners() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const partners = [
    { name: "BARE", logo: "/bare-bank-logo.jpg" },
    { name: "Fullerton India", logo: "/fullerton-india-logo.jpg" },
    { name: "Indiabulls", logo: "/indiabulls-logo.jpg" },
    { name: "IIFL", logo: "/iifl-logo.jpg" },
    { name: "TATA Capital", logo: "/tata-capital-logo.jpg" },
    { name: "Aditya Birla Capital", logo: "/aditya-birla-capital-logo.jpg" },
    { name: "ICICI Bank", logo: "/icici-bank-logo.jpg" },
    { name: "HDFC Bank", logo: "/hdfc-bank-logo.png" },
  ]

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const singleSetWidth = container.scrollWidth / 2

    const animate = () => {
      container.scrollLeft += 2

      if (container.scrollLeft >= singleSetWidth) {
        container.scrollLeft = 0
      }
    }

    const animationInterval = setInterval(animate, 30)
    return () => clearInterval(animationInterval)
  }, [])

  return (
    <section
      id="hiring-partners"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-background dark:bg-slate-900 border-b border-primary/10 dark:border-primary/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-3 sm:space-y-4 mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground dark:text-white">
            Our Hiring Partners
          </h2>
          <p className="text-muted-foreground dark:text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Trusted by India's leading banks, NBFCs, and financial institutions.
          </p>
        </div>

        <div className="relative group">
          <div
            ref={scrollContainerRef}
            className="flex overflow-hidden scroll-smooth"
            style={{ scrollBehavior: "auto" }}
          >
            {/* Duplicate partners for infinite scroll effect */}
            {[...partners, ...partners].map((partner, idx) => (
              <div key={idx} className="flex-shrink-0 w-32 sm:w-40 lg:w-48 mx-2 sm:mx-3">
                <div className="w-full h-20 sm:h-24 bg-white dark:bg-slate-800 rounded-lg border border-primary/10 dark:border-primary/20 hover:border-primary/30 dark:hover:border-primary/40 transition-all duration-300 flex items-center justify-center hover:shadow-lg dark:hover:shadow-lg dark:hover:shadow-primary/20 overflow-hidden">
                  <div className="relative w-full h-full flex items-center justify-center p-2 sm:p-4">
                    <Image
                      src={partner.logo || "/placeholder.svg"}
                      alt={partner.name}
                      width={100}
                      height={60}
                      className="max-w-full max-h-full object-contain dark:invert dark:opacity-80"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-r from-background dark:from-slate-900 to-transparent pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-l from-background dark:from-slate-900 to-transparent pointer-events-none"></div>
        </div>
      </div>
    </section>
  )
}
