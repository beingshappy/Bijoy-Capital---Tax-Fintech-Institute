import { FacebookIcon, TwitterIcon, LinkedinIcon, YouTubeIcon, WhatsappIcon } from "./icons"

export default function Footer() {
  return (
    <footer className="bg-foreground dark:bg-muted/5 text-primary-foreground dark:text-foreground border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">B</span>
              </div>
              <div>
                <p className="font-bold text-xs sm:text-sm text-foreground dark:text-foreground">Bijoy Capital</p>
                <p className="text-xs opacity-75">Tax & Fintech Institute</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm opacity-75">
              Transforming careers in banking, finance, and fintech since 2020.
            </p>

            <div className="pt-3 sm:pt-4 border-t border-primary-foreground/10 dark:border-border">
              <p className="font-semibold text-xs sm:text-sm mb-2 sm:mb-3">Follow Us</p>
              <div className="flex gap-2">
                {[
                  { icon: FacebookIcon, href: "#", label: "Facebook" },
                  { icon: TwitterIcon, href: "#", label: "Twitter" },
                  { icon: LinkedinIcon, href: "#", label: "LinkedIn" },
                  { icon: YouTubeIcon, href: "#", label: "YouTube" },
                  { icon: WhatsappIcon, href: "#", label: "WhatsApp" },
                ].map((social, idx) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={idx}
                      href={social.href}
                      className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/20 hover:bg-primary/40 rounded-lg flex items-center justify-center transition-colors text-primary-foreground hover:text-white"
                      aria-label={social.label}
                    >
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          {[
            {
              title: "Programs",
              links: ["Banking Fundamentals", "Financial Services", "Insurance & Markets", "Industry Applications"],
            },
            {
              title: "Company",
              links: ["About Us", "Career with us", "Blog", "Press"],
            },
            {
              title: "Legal",
              links: ["Privacy Policy", "Terms of Use", "Contact", "Report an Issue"],
            },
          ].map((section, idx) => (
            <div key={idx} className="space-y-3 sm:space-y-4">
              <h4 className="font-semibold text-sm sm:text-base">{section.title}</h4>
              <ul className="space-y-1.5 sm:space-y-2">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-xs sm:text-sm opacity-75 hover:opacity-100 transition-opacity">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-primary-foreground/10 dark:border-border pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-xs sm:text-sm opacity-75">
              © 2025 Bijoy Capital Tax & Fintech Institute. All rights reserved.
            </p>
            <div className="flex gap-3 sm:gap-4">
              {["Privacy", "Terms", "Cookies"].map((item) => (
                <a key={item} href="#" className="text-xs sm:text-sm opacity-75 hover:opacity-100 transition-opacity">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
