"use client"

import { useState, useEffect } from "react"
import { PhoneIcon, MailIcon, WhatsappIcon, ChevronUpIcon } from "./icons"

export default function FloatingActions() {
  const [showScroll, setShowScroll] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 300)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <>
      {/* Left Side Contact Icons - Middle */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3">
        {/* Call */}
        <a
          href="tel:+919876543210"
          className="group relative w-12 h-12 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg shadow-md hover:shadow-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-200 flex items-center justify-center border border-slate-200 dark:border-slate-700"
          aria-label="Call Us"
          title="Call Us"
        >
          <PhoneIcon className="w-5 h-5" />
          <span className="absolute left-16 bg-slate-900 dark:bg-slate-950 text-white px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
            Call
          </span>
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative w-12 h-12 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg shadow-md hover:shadow-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-200 flex items-center justify-center border border-slate-200 dark:border-slate-700"
          aria-label="WhatsApp"
          title="Message on WhatsApp"
        >
          <WhatsappIcon className="w-5 h-5" />
          <span className="absolute left-16 bg-slate-900 dark:bg-slate-950 text-white px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
            WhatsApp
          </span>
        </a>

        {/* Email */}
        <a
          href="mailto:info@bijoycapital.com"
          className="group relative w-12 h-12 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg shadow-md hover:shadow-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-200 flex items-center justify-center border border-slate-200 dark:border-slate-700"
          aria-label="Email Us"
          title="Send Email"
        >
          <MailIcon className="w-5 h-5" />
          <span className="absolute left-16 bg-slate-900 dark:bg-slate-950 text-white px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
            Email
          </span>
        </a>
      </div>

      {/* Right Side Action Buttons - Bottom */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-3">
        {/* Scroll to Top Button */}
        {showScroll && (
          <button
            onClick={scrollToTop}
            className="group relative w-12 h-12 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg shadow-md hover:shadow-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-200 flex items-center justify-center border border-slate-200 dark:border-slate-700 hover:scale-110"
            aria-label="Scroll to Top"
            title="Back to Top"
          >
            <ChevronUpIcon className="w-6 h-6" />
            <span className="absolute right-16 bg-slate-900 dark:bg-slate-950 text-white px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
              Top
            </span>
          </button>
        )}

        {/* Enroll Now Button */}
        <button
          onClick={() => scrollToSection("pricing")}
          className="px-6 py-2.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-lg shadow-md border border-primary/20"
          aria-label="Enroll Now"
          title="Enroll Now"
        >
          Enroll Now
        </button>
      </div>
    </>
  )
}
