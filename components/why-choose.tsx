import { CheckCircleIcon } from "./icons"

export default function WhyChoose() {
  const reasons = [
    {
      title: "Industry-Vetted Curriculum",
      description: "Built with leaders from top banks and financial firms to ensure immediate job readiness",
    },
    {
      title: "Expert Instructors",
      description: "Learn from professionals with 15+ years of experience at Goldman Sachs, HDFC, ICICI",
    },
    {
      title: "Placement Assistance",
      description: "Dedicated career services, mock interviews, and direct referrals to hiring partners",
    },
    {
      title: "Hands-on Learning",
      description: "Real projects and simulations mirroring actual banking, insurance, and trading desks",
    },
    {
      title: "Alumni Network",
      description: "Access exclusive alumni council across 4 countries for lifetime networking",
    },
    {
      title: "Flexible Schedule",
      description: "Weekend batches and online sessions designed for working professionals and students",
    },
  ]

  return (
    <section
      id="why-choose"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/30 dark:from-background dark:to-slate-900/50"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground dark:text-white">Why Choose BCTFI?</h2>
          <p className="text-muted-foreground dark:text-slate-300 text-lg max-w-2xl mx-auto">
            Everything you need to succeed in banking, finance, and fintech
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {reasons.map((reason, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-6 lg:p-8 bg-card dark:bg-slate-800/50 rounded-xl border border-border dark:border-slate-700 hover:shadow-lg dark:hover:shadow-primary/10 transition-all duration-300"
            >
              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="w-5 h-5 sm:w-6 sm:h-6 text-primary dark:text-cyan-400 flex-shrink-0 mt-1">
                  <CheckCircleIcon />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2 text-foreground dark:text-white">
                    {reason.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground dark:text-slate-300">{reason.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
