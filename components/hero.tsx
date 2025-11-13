"use client"

import { ArrowRightIcon, CheckCircleIcon, PlayIcon } from "./icons"
import { useState, useEffect } from "react"

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0)

  const slides = [
    {
      title: "Build Your Future in Finance & Banking",
      subtitle:
        "Join 50K+ professionals transforming their careers with hands-on training from industry leaders. 90% placement success rate.",
      highlights: [
        "Live mentorship from Tier-1 finance leaders",
        "Real-world projects mirroring banking desks",
        "Placement support with 250+ partners",
      ],
    },
    {
      title: "Master Investment Banking & Capital Markets",
      subtitle:
        "Learn from Goldman Sachs, Morgan Stanley, and ICICI professionals. Get direct exposure to live trading floors and M&A deals.",
      highlights: [
        "Advanced trading strategies and market analysis",
        "Corporate finance and valuation techniques",
        "Direct placement with top investment banks",
      ],
    },
    {
      title: "Excel in Risk Management & Compliance",
      subtitle:
        "Become an expert in financial risk, regulatory frameworks, and Basel III standards. Build a 6-figure career in risk management.",
      highlights: [
        "Advanced risk modeling and stress testing",
        "Compliance and regulatory expertise",
        "Placements at global financial institutions",
      ],
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <section
      id="hero"
      className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-muted/20 to-background dark:from-slate-950 dark:via-slate-900/50 dark:to-slate-950"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content - Scrollable */}
          <div className="space-y-4 sm:space-y-6 lg:space-y-8 min-h-64 sm:min-h-80 lg:min-h-96 flex flex-col justify-between">
            <div className="inline-block w-fit">
              <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/10 dark:bg-primary/20 text-primary rounded-full text-xs sm:text-sm font-semibold flex items-center space-x-2">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                <span className="truncate sm:truncate">Admissions Open - Limited Seats</span>
              </span>
            </div>

            <div className="space-y-3 sm:space-y-4 min-h-32 sm:min-h-40">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight sm:leading-snug lg:leading-tight text-pretty transition-all duration-500">
                {slides[activeSlide].title.split(" in ")[0]} in{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {slides[activeSlide].title.split(" in ")[1]}
                </span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-muted-foreground dark:text-slate-300 max-w-xl transition-all duration-500 line-clamp-3 sm:line-clamp-none">
                {slides[activeSlide].subtitle}
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-2 sm:space-y-3">
              {slides[activeSlide].highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start space-x-2 sm:space-x-3 transition-all duration-500">
                  <div className="text-primary flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5">
                    <CheckCircleIcon />
                  </div>
                  <span className="text-xs sm:text-sm lg:text-base text-foreground dark:text-slate-100">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
              <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 dark:bg-primary dark:hover:bg-primary/80 transition-all duration-300 hover:shadow-lg flex items-center justify-center space-x-2 group text-sm sm:text-base">
                <span>Start Your Journey</span>
                <div className="group-hover:translate-x-1 transition-transform">
                  <ArrowRightIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </button>
              <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 border-2 border-primary/20 dark:border-primary/30 text-primary font-semibold rounded-lg hover:bg-primary/5 dark:hover:bg-primary/10 transition-all duration-300 flex items-center justify-center space-x-2 text-sm sm:text-base">
                <div className="text-primary w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center">
                  <PlayIcon />
                </div>
                <span>Watch Demo</span>
              </button>
            </div>

            <div className="flex gap-1.5 sm:gap-2 items-center pt-2 sm:pt-4">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                    idx === activeSlide
                      ? "bg-primary w-6 sm:w-8"
                      : "bg-primary/30 dark:bg-primary/20 w-1.5 sm:w-2 hover:bg-primary/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-64 sm:h-80 lg:h-full lg:min-h-96 hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 dark:from-primary/10 dark:to-secondary/10 rounded-2xl blur-3xl"></div>
            <div className="relative bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-slate-800/50 dark:to-slate-900/50 rounded-2xl border border-primary/20 dark:border-primary/10 overflow-hidden h-full flex items-center justify-center">
              <div className="text-center space-y-6">
                <div className="w-20 h-20 mx-auto bg-primary/20 dark:bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <PlayIcon />
                </div>
                <p className="text-muted-foreground dark:text-slate-300 font-medium text-sm sm:text-base">
                  See what successful learners achieve
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
