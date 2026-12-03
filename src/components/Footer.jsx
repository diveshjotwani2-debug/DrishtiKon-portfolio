import { ArrowUpRight } from 'lucide-react'
import drishtikonLogo from '../assets/drishtikon-logo-cropped.png'
import { SITE_CONFIG } from '../data/siteConfig'
import InstagramIcon from './InstagramIcon'

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-[#F7F9FC] border-t border-[#E7EAF0] py-12">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#E7EAF0]">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-white border border-[#E7EAF0] px-3 py-2 shadow-xs shrink-0">
              <img
                src={drishtikonLogo}
                alt="DRISHTIKON official Retro TV logo"
                className="h-12 w-auto object-contain"
                width={53}
                height={48}
                loading="lazy"
              />
            </div>
            <div>
              <span className="font-bold tracking-[0.08em] text-[15px] text-[#111827] block">
                {SITE_CONFIG.brandName}
              </span>
              <p className="mt-1 text-[13px] text-[#667085]">
                {SITE_CONFIG.brandSubtitle}
              </p>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#155EEF] hover:underline"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>Instagram · {SITE_CONFIG.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(link.id)
                }}
                className="text-[13px] text-[#667085] hover:text-[#155EEF] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#667085] leading-relaxed">
          <p>
            Portfolio disclosure: Khatri Estates, Dream Nest, and Key Castle Properties campaigns presented here are hypothetical concept work. Dashboard metrics are illustrative sample data — not actual campaign results.
          </p>
          <p className="font-mono shrink-0">DRISHTIKON · Concept Portfolio</p>
        </div>
      </div>
    </footer>
  )
}
