"use client";

import { footerData } from "@/lib/data";

export default function Footer({ onEnquireClick }) {
  return (
    <footer className="bg-surface-dark text-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      {/* CTA Band */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold mb-2">
                Ready to Transform Your Team?
              </h3>
              <p className="text-blue-200/70">
                Speak with our enterprise advisor today.
              </p>
            </div>
            <button
              onClick={onEnquireClick}
              className="px-8 py-4 bg-white text-primary-dark text-base font-bold rounded-xl hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap"
            >
              Get Started →
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <span className="text-2xl font-extrabold tracking-tight">
                accredian
              </span>
              <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-blue-200/60 mt-0.5">
                credentials that matter
              </p>
            </div>
            <p className="text-blue-200/60 leading-relaxed mb-6 max-w-sm">
              {footerData.tagline}
            </p>

            {/* Contact */}
            <div className="space-y-2">
              <a
                href={`mailto:${footerData.contact.email}`}
                className="flex items-center gap-3 text-blue-200/60 hover:text-white transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>
                <span className="text-sm">{footerData.contact.email}</span>
              </a>
              <a
                href={`tel:${footerData.contact.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-blue-200/60 hover:text-white transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                </svg>
                <span className="text-sm">{footerData.contact.phone}</span>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerData.links).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-white/80">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-blue-200/50 hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social links & copyright */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-blue-200/40">{footerData.copyright}</p>

          <div className="flex gap-3">
            {footerData.social.map((platform) => (
              <a
                key={platform}
                href="#"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                aria-label={platform}
              >
                <span className="text-xs font-bold text-blue-200/60">
                  {platform.charAt(0)}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
