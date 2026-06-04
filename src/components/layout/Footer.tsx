import Link from "next/link";
import { siteConfig } from "@/config/site";
import { currentYear } from "@/lib/utils/date";

const quickLinks = [
  { label: "About Us",      href: "/about" },
  { label: "Sermons",       href: "/sermons" },
  { label: "Events",        href: "/events" },
  { label: "Prayer Wall",   href: "/prayer" },
  { label: "Give Online",   href: "/give" },
  { label: "Member Portal", href: "/auth/login" },
];

export default function Footer() {
  const year = currentYear();

  return (
    /* Footer always uses the dark navy background so colours stay consistent */
    <footer className="bg-[#050d1a] text-white/70 border-t border-white/5">
      <div className="container-app py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-900 font-black text-sm">
                ✝
              </div>
              <div>
                <div className="text-white font-bold">CAC</div>
                <div className="text-white/40 text-[10px] uppercase tracking-widest">Christ Apostolic Church</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/50">
              {siteConfig.description}
            </p>
            <div className="flex gap-3 mt-5">
              {Object.entries(siteConfig.socialLinks).map(([platform, url]) => url ? (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full bg-white/8 hover:bg-gold-500/20 hover:text-gold-300 flex items-center justify-center transition-all text-xs font-bold uppercase"
                >
                  {platform[0].toUpperCase()}
                </a>
              ) : null)}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wide">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/50 hover:text-gold-300 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Times */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wide">Service Times</h4>
            <ul className="space-y-2.5">
              {siteConfig.serviceTimes.map(t => (
                <li key={t} className="text-sm text-white/50 flex items-start gap-2">
                  <span className="text-gold-500 mt-0.5">•</span> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wide">Contact Us</h4>
            <div className="space-y-3 text-sm text-white/50">
              <p className="flex gap-2">
                <span>📍</span>
                <span>{siteConfig.churchAddress}</span>
              </p>
              <p className="flex gap-2">
                <span>📞</span>
                <a href={`tel:${siteConfig.contactPhone}`} className="hover:text-gold-300 transition-colors">
                  {siteConfig.contactPhone}
                </a>
              </p>
              <p className="flex gap-2">
                <span>✉️</span>
                <a href={`mailto:${siteConfig.contactEmail}`} className="hover:text-gold-300 transition-colors">
                  {siteConfig.contactEmail}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            © {year} Christ Apostolic Church. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Built with faith &amp; technology 🙏
          </p>
        </div>
      </div>
    </footer>
  );
}
