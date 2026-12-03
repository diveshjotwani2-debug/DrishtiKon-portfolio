import { useState, useEffect } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import drishtikonLogo from '../assets/drishtikon-logo-cropped.png'
import { SITE_CONFIG } from '../data/siteConfig'
import InstagramIcon from './InstagramIcon'

export default function Header({ activeSection, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleLinkClick = (e, id) => {
    e.preventDefault()
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <header
      className={`sticky top-0 z-50 glass-nav transition-colors duration-200 ${
        scrolled ? 'border-b border-[#E7EAF0]' : 'border-b border-transparent'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          className="inline-flex items-center gap-2.5 text-[#111827] font-semibold tracking-tight text-[15px] focus-visible:rounded-md shrink-0"
        >
          <img
            src={drishtikonLogo}
            alt="DRISHTIKON official Retro TV logo"
            className="h-9 w-auto object-contain mix-blend-multiply"
            width={40}
            height={36}
          />
          <span className="tracking-[0.08em] font-bold text-[14px]">
            {SITE_CONFIG.brandName}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {SITE_CONFIG.navLinks.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EEF4FF] text-[#155EEF]'
                    : 'text-[#667085] hover:text-[#111827] hover:bg-[#F7F9FC]'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="DRISHTIKON on Instagram"
            title={`Instagram (${SITE_CONFIG.instagramHandle})`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E7EAF0] bg-white text-[#475467] hover:text-[#155EEF] hover:border-[#155EEF]/40 transition-colors"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#155EEF] hover:bg-[#0E4CD3] text-white text-[13px] font-medium transition-colors shadow-xs"
          >
            <span>Discuss a Campaign</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E7EAF0] bg-white text-[#111827] hover:bg-[#F7F9FC]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#E7EAF0] bg-white/98 backdrop-blur-xl px-5 py-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {SITE_CONFIG.navLinks.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EEF4FF] text-[#155EEF]'
                      : 'text-[#111827] hover:bg-[#F7F9FC]'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#111827] hover:bg-[#F7F9FC]"
            >
              <InstagramIcon className="w-4 h-4 text-[#155EEF]" />
              <span>Instagram ({SITE_CONFIG.instagramHandle})</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#155EEF] text-white text-sm font-medium"
            >
              <span>Discuss a Campaign</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
