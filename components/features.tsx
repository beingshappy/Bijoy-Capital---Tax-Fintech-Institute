import { ZapIcon, BookOpenIcon, UsersIcon, BriefcaseIcon, ClockIcon, LaptopIcon } from "./icons"

export default function Features() {
  const features = [
    {
      icon: ZapIcon,
      title: "Live Online Sessions",
      description: "Engage with industry experts through interactive weekly masterclasses",
    },
    {
      icon: BookOpenIcon,
      title: "Comprehensive Curriculum",
      description: "Cover all BFSI aspects with hands-on projects and real case studies",
    },
    {
      icon: UsersIcon,
      title: "Personalized Mentoring",
      description: "Get one-on-one guidance from finance professionals and CXOs",
    },
    {
      icon: BriefcaseIcon,
      title: "Industry Certification",
      description: "Earn a verified BCTFI certificate recognized across the industry",
    },
    {
      icon: ClockIcon,
      title: "Flexible Learning",
      description: "Weekend batches and online sessions designed for working professionals",
    },
    {
      icon: LaptopIcon,
      title: "Lifetime Access",
      description: "Access course materials forever with regular updates and refreshes",
    },
  ]

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground dark:text-white">What Makes Us Different</h2>
          <p className="text-muted-foreground dark:text-slate-300 text-lg max-w-2xl mx-auto">
            Premium learning experiences combining academic rigor with real-world industry applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="group p-6 sm:p-8 bg-white dark:bg-slate-800 rounded-xl border border-primary/10 dark:border-primary/20 hover:border-primary/30 dark:hover:border-primary/40 hover:shadow-lg dark:hover:shadow-lg dark:hover:shadow-primary/10 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center group-hover:bg-primary/20 dark:group-hover:bg-primary/30 transition-colors mb-4 text-primary">
                  <Icon />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground dark:text-white">{feature.title}</h3>
                <p className="text-muted-foreground dark:text-slate-300">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
