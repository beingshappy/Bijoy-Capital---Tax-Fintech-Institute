import { ArrowRightIcon } from "./icons"

export default function CTA() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 dark:from-primary/10 dark:via-secondary/10 dark:to-primary/10 border-y border-primary/10 dark:border-slate-700">
      <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
        <div className="space-y-3 sm:space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-pretty dark:text-white">
            Ready to Transform Your Career?
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground dark:text-slate-400 max-w-2xl mx-auto">
            Join thousands of professionals who have successfully transitioned to high-paying careers in banking and
            financial services. Your success story starts here.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-lg flex items-center justify-center space-x-2 group text-sm sm:text-base">
            <span>Enroll Today</span>
            <ArrowRightIcon className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 border-2 border-primary text-primary dark:text-primary-foreground dark:border-primary font-semibold rounded-lg hover:bg-primary/5 dark:hover:bg-primary/10 transition-all duration-300 text-sm sm:text-base">
            Download Curriculum
          </button>
        </div>
      </div>
    </section>
  )
}
