import { CheckCircleIcon, ArrowRightIcon } from "./icons"

export default function Pricing() {
  const plans = [
    {
      name: "Basic",
      description: "Perfect for getting started",
      price: "₹29,999",
      period: "One-time",
      features: [
        "Complete BFSI Curriculum",
        "Live Online Sessions",
        "Recorded Lectures Access",
        "Basic Career Support",
        "Community Access",
        "Certificate of Completion",
      ],
      highlighted: false,
    },
    {
      name: "Professional",
      description: "Most popular choice",
      price: "₹79,999",
      period: "One-time",
      features: [
        "Everything in Basic",
        "One-on-One Mentoring",
        "Interview Preparation",
        "Resume Building",
        "Job Placement Assistance",
        "Industry Project Access",
        "6 Months Extended Support",
      ],
      highlighted: true,
    },
    {
      name: "Enterprise",
      description: "Premium experience",
      price: "₹1,49,999",
      period: "One-time",
      features: [
        "Everything in Professional",
        "Personalized Career Path",
        "Direct Industry Connections",
        "Premium Job Opportunities",
        "Lifetime Course Updates",
        "Alumni Network Access",
        "1 Year Extended Support",
      ],
      highlighted: false,
    },
  ]

  return (
    <section id="pricing" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold dark:text-white">Flexible Pricing Plans</h2>
          <p className="text-muted-foreground dark:text-slate-300 text-lg max-w-2xl mx-auto">
            Choose the plan that fits your goals. All plans include lifetime access to materials.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl transition-all duration-300 ${
                plan.highlighted
                  ? "lg:scale-105 bg-primary dark:bg-primary text-primary-foreground border-2 border-primary dark:border-primary shadow-2xl"
                  : "bg-card dark:bg-slate-800 text-foreground dark:text-white border border-primary/10 dark:border-slate-700"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 px-3 sm:px-4 py-0.5 sm:py-1 bg-secondary dark:bg-secondary text-secondary-foreground text-xs sm:text-sm font-semibold rounded-full whitespace-nowrap">
                  Most Popular
                </div>
              )}

              <div className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold">{plan.name}</h3>
                  <p
                    className={`text-xs sm:text-sm ${plan.highlighted ? "opacity-90" : "text-muted-foreground dark:text-slate-400"}`}
                  >
                    {plan.description}
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl sm:text-4xl font-bold">{plan.price}</span>
                    <span
                      className={`text-xs sm:text-sm ${plan.highlighted ? "opacity-90" : "text-muted-foreground dark:text-slate-400"}`}
                    >
                      {plan.period}
                    </span>
                  </div>
                </div>

                <button
                  className={`w-full py-2.5 sm:py-3 px-4 sm:px-6 font-semibold rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 group text-sm sm:text-base ${
                    plan.highlighted
                      ? "bg-secondary dark:bg-secondary text-secondary-foreground hover:bg-secondary/90 dark:hover:bg-secondary/90"
                      : "bg-primary dark:bg-primary text-primary-foreground hover:bg-primary/90 dark:hover:bg-primary/90"
                  }`}
                >
                  <span>Get Started</span>
                  <ArrowRightIcon className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <ul className="space-y-2 sm:space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-2 sm:space-x-3">
                      <CheckCircleIcon
                        className={`w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-0.5 ${plan.highlighted ? "opacity-80" : "text-primary dark:text-primary-foreground"}`}
                      />
                      <span className="text-xs sm:text-sm dark:text-slate-200">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
