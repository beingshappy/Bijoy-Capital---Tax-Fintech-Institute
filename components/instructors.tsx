import { StarIcon } from "./icons"

export default function Instructors() {
  const instructors = [
    {
      name: "Michael Chen",
      role: "Ex-Director, Goldman Sachs",
      experience: "15+ years in Capital Markets",
      tags: ["Securities Trading", "Portfolio Management", "Market Analysis"],
      image: "/professional-finance-man.jpg",
    },
    {
      name: "Priya Sharma",
      role: "Senior VP, HDFC Life Insurance",
      experience: "12+ years in Insurance",
      tags: ["Life Insurance", "Underwriting", "Product Development"],
      image: "/professional-finance-woman.jpg",
    },
    {
      name: "Rajesh Kumar",
      role: "VP Risk Management, ICICI Bank",
      experience: "14+ years in Banking",
      tags: ["Risk Management", "Credit Analysis", "Compliance"],
      image: "/professional-finance-expert.png",
    },
  ]

  return (
    <section id="instructors" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold dark:text-white">Learn from Industry Experts</h2>
          <p className="text-muted-foreground dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Your instructors are seasoned professionals bringing real-world experience directly to your learning
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {instructors.map((instructor, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-slate-700 rounded-xl border border-primary/10 dark:border-slate-600 overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-square bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 relative overflow-hidden">
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3 px-2 sm:px-3 py-0.5 sm:py-1 bg-primary/20 dark:bg-primary/30 text-primary dark:text-primary-foreground text-xs font-semibold rounded-full flex items-center space-x-1">
                  <StarIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  <span>Expert</span>
                </div>
                <img
                  src={instructor.image || "/placeholder.svg"}
                  alt={instructor.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 sm:p-6 space-y-2 sm:space-y-3">
                <div>
                  <h3 className="text-base sm:text-lg font-semibold dark:text-white">{instructor.name}</h3>
                  <p className="text-xs sm:text-sm font-medium text-primary dark:text-primary-foreground">
                    {instructor.role}
                  </p>
                  <p className="text-xs text-muted-foreground dark:text-slate-400">{instructor.experience}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {instructor.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-foreground rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
