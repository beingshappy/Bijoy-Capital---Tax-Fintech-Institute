import { BookOpenIcon, ZapIcon, TrendingUpIcon, BriefcaseIcon } from "./icons"

export default function Curriculum() {
  const weeks = [
    {
      icon: BookOpenIcon,
      phase: "Phase 1",
      title: "Banking Fundamentals",
      duration: "Weeks 1–3",
      topics: [
        "Introduction to Banking System",
        "Types of Banks & Institutions",
        "Core Banking Operations",
        "Regulations & Compliance",
        "Digital Banking Landscape",
      ],
    },
    {
      icon: ZapIcon,
      phase: "Phase 2",
      title: "Financial Services",
      duration: "Weeks 4–6",
      topics: [
        "Credit & Underwriting Basics",
        "KYC/AML & Risk Management",
        "Service Workflows",
        "Payments & Remittances",
        "Real Case Studies",
      ],
    },
    {
      icon: TrendingUpIcon,
      phase: "Phase 3",
      title: "Markets & Insurance",
      duration: "Weeks 7–9",
      topics: [
        "Market Structure & Dynamics",
        "Investment Products",
        "FinTech & Open Banking",
        "Data Analytics for Finance",
        "Mini Projects & Simulations",
      ],
    },
    {
      icon: BriefcaseIcon,
      phase: "Phase 4",
      title: "Industry Applications",
      duration: "Weeks 10–12",
      topics: [
        "Interview Preparation",
        "Resume & LinkedIn Optimization",
        "Mock Assessments",
        "Industry Capstone Project",
        "Career Launch Support",
      ],
    },
  ]

  return (
    <section id="curriculum" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold dark:text-white">12-Week Transformation Program</h2>
          <p className="text-muted-foreground dark:text-slate-300 text-lg max-w-2xl mx-auto">
            Structured curriculum designed to take you from fundamentals to job-ready professional
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {weeks.map((week, idx) => {
            const Icon = week.icon
            return (
              <div key={idx} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                <div className="relative p-4 sm:p-6 lg:p-8 bg-card dark:bg-slate-800 rounded-2xl border border-primary/10 dark:border-slate-700 hover:border-primary/30 dark:hover:border-primary/50 transition-all duration-300">
                  <div className="flex items-start sm:items-center space-x-2 sm:space-x-3 mb-3 sm:mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-primary">{week.phase}</span>
                      <p className="text-xs sm:text-sm text-muted-foreground dark:text-slate-400">{week.duration}</p>
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold dark:text-white mb-3 sm:mb-4">{week.title}</h3>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {week.topics.map((topic, i) => (
                      <li key={i} className="flex items-start space-x-2 sm:space-x-3">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary flex-shrink-0 mt-1.5"></span>
                        <span className="text-xs sm:text-sm text-foreground dark:text-slate-200">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
