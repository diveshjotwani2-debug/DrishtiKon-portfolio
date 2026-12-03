import { ArrowRight, Compass, ShieldCheck } from 'lucide-react'
import heroArchitecture from '../assets/hero-architecture.jpg'
import { SITE_CONFIG } from '../data/siteConfig'

export default function Hero({ onNavigate }) {
  return (
    <section id="top" className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 bg-white">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F9FC] border border-[#E7EAF0] text-[11px] font-semibold tracking-[0.1em] uppercase text-[#155EEF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#155EEF]" aria-hidden="true" />
            <span>{SITE_CONFIG.hero.eyebrow}</span>
          </div>

          <h1 className="mt-6 text-[40px] sm:text-[56px] lg:text-[64px] font-semibold tracking-[-0.035em] leading-[1.06] text-[#111827]">
            {SITE_CONFIG.hero.headline}
          </h1>

          <p className="mt-6 text-[17px] sm:text-[19px] leading-[1.6] text-[#667085] max-w-2xl">
            {SITE_CONFIG.hero.supportingCopy}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('work')
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#155EEF] hover:bg-[#0E4CD3] text-white text-[15px] font-medium transition-colors shadow-sm"
            >
              <span>{SITE_CONFIG.hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#approach"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('approach')
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F7F9FC] hover:bg-[#EEF2F7] border border-[#E7EAF0] text-[#111827] text-[15px] font-medium transition-colors"
            >
              <Compass className="w-4 h-4 text-[#155EEF]" aria-hidden="true" />
              <span>{SITE_CONFIG.hero.secondaryCta}</span>
            </a>
          </div>
        </div>

        {/* Architectural visual frame */}
        <div className="mt-12 sm:mt-14 relative rounded-[28px] overflow-hidden border border-[#E7EAF0] bg-[#F7F9FC] shadow-[0_20px_60px_rgba(17,24,39,0.06)]">
          <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
            <img
              src={heroArchitecture}
              alt="Minimalist contemporary architectural residence beside a calm reflection pool — illustrative architectural concept visual"
              className="w-full h-full object-cover object-center"
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="bg-white/92 backdrop-blur-md border-t border-[#E7EAF0] px-5 sm:px-7 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-start sm:items-center gap-2.5 text-[13px] text-[#475467]">
              <ShieldCheck className="w-4 h-4 text-[#155EEF] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <span>{SITE_CONFIG.hero.statusNote}</span>
            </div>
            <div className="flex items-center gap-4 text-[12px] font-mono text-[#667085] shrink-0">
              <span>3 CONCEPTS</span>
              <span aria-hidden="true">·</span>
              <span>6-STAGE FUNNEL</span>
              <span aria-hidden="true">·</span>
              <span>META HOUSING COMPLIANT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
