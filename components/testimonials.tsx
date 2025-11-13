import { StarIcon } from "./icons"

export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "This program completely transformed my understanding of banking and finance. Within 3 months of completing, I secured an offer from a Tier-1 bank.",
      author: "Anya Desai",
      role: "Banking Analyst at HDFC Bank",
      rating: 5,
    },
    {
      quote:
        "The mentorship from CXOs was invaluable. They shared real experiences and practical insights that no textbook could provide.",
      author: "Vivek Singh",
      role: "Relationship Manager at ICICI Bank",
      rating: 5,
    },
    {
      quote:
        "I was working in IT and wanted to transition to finance. This institute gave me the perfect launchpad to make that change.",
      author: "Shreya Patel",
      role: "Senior Associate, Goldman Sachs",
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold dark:text-white">Success Stories</h2>
          <p className="text-muted-foreground dark:text-slate-300 text-lg">
            What our learners say about the BCTFI experience
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-6 lg:p-8 bg-card dark:bg-slate-800 rounded-xl border border-border dark:border-slate-700 hover:shadow-lg dark:hover:shadow-primary/10 transition-all duration-300"
            >
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <div key={i} className="text-amber-400 w-4 h-4 sm:w-5 sm:h-5">
                    <StarIcon />
                  </div>
                ))}
              </div>
              <p className="text-foreground dark:text-slate-200 leading-relaxed italic mt-3 sm:mt-4 text-sm sm:text-base">
                "{testimonial.quote}"
              </p>
              <div className="border-t border-border dark:border-slate-700 pt-3 sm:pt-4 mt-3 sm:mt-4">
                <p className="font-semibold text-xs sm:text-sm dark:text-white">{testimonial.author}</p>
                <p className="text-xs text-muted-foreground dark:text-slate-400">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
