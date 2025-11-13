import { TrendingUpIcon, UsersIcon, AwardIcon, CheckCircleIcon } from "./icons"

export default function Stats() {
  const stats = [
    { icon: UsersIcon, label: "Global Students", value: "50K+" },
    { icon: AwardIcon, label: "Placement Success", value: "90%" },
    { icon: TrendingUpIcon, label: "Corporate Partners", value: "250+" },
    { icon: CheckCircleIcon, label: "Placements Secured", value: "10K+" },
  ]

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div key={idx} className="text-center space-y-3">
                <div className="opacity-80 flex justify-center">
                  <Icon />
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-bold">{stat.value}</div>
                  <p className="text-sm opacity-90">{stat.label}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
