export default function WhoWeAre() {
  const stats = [
    { number: "15+", label: "Years of Industry Experience" },
    { number: "50K+", label: "Professionals Trained" },
    { number: "250+", label: "Corporate Partners" },
    { number: "10K+", label: "Successfully Placed" },
  ]

  return (
    <section id="who-we-are" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-3 sm:space-y-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight dark:text-white">
                Who We Are?
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground dark:text-slate-300 leading-relaxed">
                Bijoy Capital Tax & Fintech Institute (BCTFI) is a premier institution dedicated to transforming careers
                in banking, financial services, and fintech. Founded with a vision to bridge the gap between academia
                and industry, we've become a trusted name in professional financial education.
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-semibold dark:text-white">Our Mission</h3>
              <p className="text-sm sm:text-base text-muted-foreground dark:text-slate-300">
                To empower professionals with industry-relevant knowledge, practical skills, and mentorship from top
                finance leaders, ensuring they achieve career excellence and contribute meaningfully to the financial
                ecosystem.
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-semibold dark:text-white">Why We Started</h3>
              <p className="text-sm sm:text-base text-muted-foreground dark:text-slate-300">
                We recognized that traditional education often falls short of industry demands. Our founders, with
                decades of experience at Goldman Sachs, HDFC, and ICICI, created BCTFI to deliver authentic, job-ready
                training aligned with real banking and fintech operations.
              </p>
            </div>
          </div>

          {/* Right Stats */}
          <div className="relative h-80 sm:h-96 lg:h-full lg:min-h-96 rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 dark:from-primary/10 dark:to-secondary/10 rounded-2xl blur-3xl"></div>
            <div className="relative bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-slate-800 dark:to-slate-800/50 rounded-2xl border border-primary/20 dark:border-slate-700 p-6 sm:p-8 h-full flex flex-col justify-between">
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="text-center space-y-1.5 sm:space-y-2 p-3 sm:p-4 bg-white/50 dark:bg-slate-700/50 rounded-lg hover:bg-white/80 dark:hover:bg-slate-600/80 transition-colors"
                  >
                    <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary dark:text-primary-foreground">
                      {stat.number}
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground dark:text-slate-300 font-medium line-clamp-2">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="text-center space-y-2 p-3 sm:p-4 bg-primary dark:bg-primary text-primary-foreground rounded-lg">
                <p className="text-xs sm:text-sm font-medium">Trusted by India's Top Institutions</p>
                <p className="text-xs opacity-90">Join our growing community of finance professionals</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
