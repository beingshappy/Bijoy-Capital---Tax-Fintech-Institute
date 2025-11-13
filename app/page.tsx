"use client"
import Header from "@/components/header"
import Hero from "@/components/hero"
import HiringPartners from "@/components/hiring-partners"
import Stats from "@/components/stats"
import WhoWeAre from "@/components/who-we-are"
import Features from "@/components/features"
import Curriculum from "@/components/curriculum"
import WhyChoose from "@/components/why-choose"
import Instructors from "@/components/instructors"
import Courses from "@/components/courses"
import Testimonials from "@/components/testimonials"
import Pricing from "@/components/pricing"
import CTA from "@/components/cta"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import FloatingActions from "@/components/floating-actions"

export default function Home() {
  return (
    <div className="min-h-screen bg-background dark:bg-slate-950">
      <Header />
      <Hero />
      <HiringPartners />
      <Stats />
      <WhoWeAre />
      <Features />
      <Curriculum />
      <WhyChoose />
      <Instructors />
      <Courses />
      <Testimonials />
      <Pricing />
      <CTA />
      <Contact />
      <Footer />
      <FloatingActions />
    </div>
  )
}
