import { ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'

export default function ApproachSection() {
  const { steps, leadVsQualified } = SITE_CONFIG.approach

  return (
    <section
      id="approach"
      data-reveal
      className="py-20 sm:py-28 bg-[#F7F9FC] border-y border-[#E7EAF0]"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#155EEF]">
            {SITE_CONFIG.approach.eyebrow}
          </p>
          <h2 className="mt-3 text-[32px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#111827]">
            {SITE_CONFIG.approach.title}
          </h2>
          <p className="mt-3 text-[15px] text-[#667085] leading-relaxed">
            {SITE_CONFIG.approach.subtitle}
          </p>
        </div>

        {/* Five-step operating method */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
          {steps.map((step, idx) => (
            <div
              key={step.number}
              className="apple-card rounded-[22px] p-5 flex flex-col justify-between relative"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#EEF4FF] text-[#155EEF] font-mono text-[12px] font-semibold">
                    {step.number}
                  </span>
                  {idx < steps.length - 1 && (
                    <ArrowRight
                      className="hidden lg:block w-4 h-4 text-[#CBD5E1]"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="text-[16px] font-semibold text-[#111827] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#667085]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Distinction: Raw Leads vs Qualified Leads */}
        <div className="apple-card rounded-[24px] p-6 sm:p-8 bg-white">
          <div className="mb-6">
            <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#155EEF] font-semibold">
              Core Operating Principle
            </span>
            <h3 className="mt-1 text-[22px] font-semibold text-[#111827] tracking-tight">
              Why we separate raw leads from qualified enquiries
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#FAFBFD] border border-[#E7EAF0] p-6">
              <div className="flex items-center gap-2 text-[#B7791F]">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="text-[12px] font-semibold uppercase tracking-wider">
                  Volume Trap
                </span>
              </div>
              <h4 className="mt-2 text-[18px] font-semibold text-[#111827]">
                {leadVsQualified.rawLead.label}
              </h4>
              <p className="mt-2 text-[14px] text-[#475467]">
                {leadVsQualified.rawLead.summary}
              </p>
              <p className="mt-3 pt-3 border-t border-[#E7EAF0] text-[13.5px] text-[#667085] leading-relaxed">
                {leadVsQualified.rawLead.risk}
              </p>
            </div>

            <div className="rounded-2xl bg-[#EEF4FF]/60 border border-[#155EEF]/25 p-6">
              <div className="flex items-center gap-2 text-[#155EEF]">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="text-[12px] font-semibold uppercase tracking-wider">
                  DRISHTIKON Standard
                </span>
              </div>
              <h4 className="mt-2 text-[18px] font-semibold text-[#111827]">
                {leadVsQualified.qualifiedLead.label}
              </h4>
              <p className="mt-2 text-[14px] text-[#344054]">
                {leadVsQualified.qualifiedLead.summary}
              </p>
              <p className="mt-3 pt-3 border-t border-[#155EEF]/15 text-[13.5px] text-[#1E3A8A] leading-relaxed">
                {leadVsQualified.qualifiedLead.benefit}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
