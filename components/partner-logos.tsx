export default function PartnerLogos() {
  const partners = [
    { name: "HDFC Bank", logo: "HDFC" },
    { name: "ICICI Bank", logo: "ICICI" },
    { name: "Goldman Sachs", logo: "GS" },
    { name: "Axis Bank", logo: "AB" },
    { name: "EXIM Bank", logo: "EXIM" },
    { name: "NSE", logo: "NSE" },
  ]

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-muted/30 dark:bg-slate-900/50 border-b border-primary/10 dark:border-primary/5">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-sm font-semibold text-muted-foreground dark:text-slate-400 mb-8">
          TRUSTED BY LEADING INSTITUTIONS
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
          {partners.map((partner, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center h-16 bg-white dark:bg-slate-800 rounded-lg border border-primary/10 dark:border-primary/20 hover:border-primary/30 dark:hover:border-primary/40 transition-all duration-300 hover:shadow-md dark:hover:shadow-lg"
            >
              <span className="text-xs sm:text-sm font-semibold text-muted-foreground dark:text-slate-300 text-center px-2">
                {partner.logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
