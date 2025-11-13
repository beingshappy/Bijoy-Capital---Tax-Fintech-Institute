import { MapPinIcon, PhoneIcon, MailIcon, SendIcon } from "./icons"

export default function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold dark:text-white">Get in Touch</h2>
          <p className="text-muted-foreground dark:text-slate-400 text-lg">
            Have questions? Our team will get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-4 sm:p-6 lg:p-8 rounded-xl border border-primary/10 dark:border-slate-700">
            <form className="space-y-3 sm:space-y-4">
              <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="px-3 sm:px-4 py-2.5 sm:py-3 border border-primary/20 dark:border-slate-600 rounded-lg focus:outline-none focus:border-primary transition-colors bg-white dark:bg-slate-700 dark:text-white text-sm"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="px-3 sm:px-4 py-2.5 sm:py-3 border border-primary/20 dark:border-slate-600 rounded-lg focus:outline-none focus:border-primary transition-colors bg-white dark:bg-slate-700 dark:text-white text-sm"
                />
              </div>
              <input
                type="tel"
                placeholder="Phone (optional)"
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-primary/20 dark:border-slate-600 rounded-lg focus:outline-none focus:border-primary transition-colors bg-white dark:bg-slate-700 dark:text-white text-sm"
              />
              <textarea
                placeholder="Your Message"
                rows={4}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-primary/20 dark:border-slate-600 rounded-lg focus:outline-none focus:border-primary transition-colors bg-white dark:bg-slate-700 dark:text-white resize-none text-sm"
              ></textarea>
              <button className="w-full px-4 sm:px-6 py-2.5 sm:py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-300 flex items-center justify-center space-x-2 text-sm">
                <span>Send Message</span>
                <SendIcon className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="bg-white dark:bg-slate-800 p-4 sm:p-6 lg:p-8 rounded-xl border border-primary/10 dark:border-slate-700 space-y-4 sm:space-y-6">
            <div>
              <h3 className="text-base sm:text-lg font-semibold dark:text-white mb-4">Contact Information</h3>
            </div>

            {[
              {
                icon: PhoneIcon,
                label: "Admissions Helpline",
                value: "+91 98765 43210",
                href: "tel:+919876543210",
              },
              {
                icon: MailIcon,
                label: "Email Support",
                value: "support@bijoyfintech.com",
                href: "mailto:support@bijoyfintech.com",
              },
              {
                icon: MapPinIcon,
                label: "Experience Centre",
                value: "3EHKB, 1st Floor, Kolkata - 700170",
              },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <a key={idx} href={item.href} className="flex gap-2 sm:gap-3 hover:opacity-80 transition-opacity">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0 mt-0.5 sm:mt-1" />
                  <div>
                    <p className="text-xs sm:text-sm text-muted-foreground dark:text-slate-400">{item.label}</p>
                    <p className="font-medium text-xs sm:text-sm text-foreground dark:text-white">{item.value}</p>
                  </div>
                </a>
              )
            })}

            <div className="pt-3 sm:pt-4 border-t border-primary/10 dark:border-slate-700">
              <p className="text-xs sm:text-sm text-muted-foreground dark:text-slate-400 mb-2 sm:mb-3">Follow Us</p>
              <div className="flex gap-2">
                {["facebook", "twitter", "linkedin", "youtube"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center text-primary hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors"
                  >
                    <span className="text-xs font-bold">{social[0].toUpperCase()}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
