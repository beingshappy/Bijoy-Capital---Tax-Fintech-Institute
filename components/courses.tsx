import { ArrowRightIcon } from "./icons"

export default function Courses() {
  const courses = [
    {
      title: "Retail Banking Essentials",
      description: "Master customer onboarding, branch operations, and digital banking journeys",
      image: "/retail-banking-office.jpg",
    },
    {
      title: "Credit & Underwriting",
      description: "Learn risk assessment frameworks, policy design, and portfolio monitoring",
      image: "/credit-risk-analysis.jpg",
    },
    {
      title: "Insurance Advisory",
      description: "Build expertise across life, health, and general insurance solutions",
      image: "/insurance-office.jpg",
    },
    {
      title: "Wealth Management",
      description: "Deliver holistic investment planning with portfolios tailored to client needs",
      image: "/wealth-management-concept.png",
    },
    {
      title: "Capital Markets & Trading",
      description: "Experience live market simulations and trading desk workflows",
      image: "/trading-desk-finance.jpg",
    },
    {
      title: "FinTech & Digital Banking",
      description: "Understand emerging tech, open banking, and digital product design",
      image: "/fintech-digital-technology.jpg",
    },
    {
      title: "Compliance & Regulatory",
      description: "Navigate RBI, SEBI, and IRDAI frameworks alongside global risk standards",
      image: "/compliance-regulatory.jpg",
    },
    {
      title: "Corporate Banking",
      description: "Develop deal structuring, cash management, and trade finance expertise",
      image: "/corporate-banking-treasury.jpg",
    },
  ]

  return (
    <section id="courses" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold dark:text-white">Our Course Offerings</h2>
          <p className="text-muted-foreground dark:text-slate-300 text-lg max-w-2xl mx-auto">
            Specialized tracks across the BFSI ecosystem designed for career transformation
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {courses.map((course, idx) => (
            <div
              key={idx}
              className="group bg-card dark:bg-slate-800 rounded-lg border border-primary/10 dark:border-slate-700 overflow-hidden hover:shadow-lg dark:hover:shadow-primary/5 transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-video bg-muted dark:bg-slate-700 overflow-hidden">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
                <h3 className="font-semibold text-sm sm:text-base line-clamp-2 dark:text-white">{course.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground dark:text-slate-400 line-clamp-2">
                  {course.description}
                </p>
                <button className="text-primary dark:text-primary-foreground text-xs sm:text-sm font-semibold flex items-center space-x-1 group/btn hover:space-x-2 transition-all">
                  <span>Learn More</span>
                  <ArrowRightIcon className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
