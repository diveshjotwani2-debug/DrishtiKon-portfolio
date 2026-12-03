import { ArrowUpRight, MapPin, Layers } from 'lucide-react'
import { CAMPAIGNS } from '../data/campaignsData'
import conceptPropertyImg from '../assets/concept-property.jpg'

export default function WorkGrid({ selectedBrandId, onSelectCaseStudy }) {
  return (
    <section id="work" data-reveal className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#155EEF]">
              Selected Campaign Concepts
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#111827]">
              Three distinct real estate strategies, kept completely separate.
            </h2>
          </div>
          <p className="text-[13.5px] text-[#667085] max-w-sm leading-relaxed">
            Each concept below is a speculative Meta Ads portfolio case study built around the brand&apos;s distinct property focus and market reality.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {CAMPAIGNS.map((campaign) => {
            const isSelected = selectedBrandId === campaign.id
            return (
              <article
                key={campaign.id}
                className={`apple-card apple-card-hover rounded-[24px] overflow-hidden flex flex-col ${
                  isSelected ? 'ring-2 ring-[#155EEF]/25 border-[#155EEF]' : ''
                }`}
              >
                {/* Top visual header */}
                <div className="relative h-48 bg-[#F7F9FC] border-b border-[#E7EAF0] overflow-hidden">
                  <img
                    src={conceptPropertyImg}
                    alt={`${campaign.brand} — illustrative architectural concept preview`}
                    className="w-full h-full object-cover opacity-85"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/75 via-[#111827]/20 to-transparent" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#111827] text-[11px] font-semibold tracking-tight shadow-xs">
                      Concept {campaign.order}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#FFC928] text-[#111827] text-[11px] font-semibold tracking-tight">
                      Hypothetical concept
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-white/80">
                      {campaign.brand}
                    </p>
                    <h3 className="mt-0.5 text-[19px] font-semibold leading-snug tracking-tight">
                      {campaign.campaignTitle}
                    </h3>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-[12.5px] text-[#667085]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#155EEF]" aria-hidden="true" />
                        {campaign.location}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#155EEF]" aria-hidden="true" />
                        {campaign.campaignType.split(' ')[0]}
                      </span>
                    </div>

                    <p className="mt-4 text-[14.5px] font-medium text-[#111827] leading-snug">
                      {campaign.focus}
                    </p>

                    <p className="mt-2.5 text-[13.5px] text-[#667085] leading-relaxed">
                      <span className="font-semibold text-[#344054]">Objective: </span>
                      {campaign.objectiveSummary}
                    </p>

                    <div className="mt-4 pt-4 border-t border-[#E7EAF0] text-[12px] text-[#667085]">
                      <span className="font-medium text-[#344054]">Campaign Type:</span>{' '}
                      {campaign.campaignType}
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onSelectCaseStudy(campaign.id)}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#F7F9FC] hover:bg-[#155EEF] text-[#111827] hover:text-white border border-[#E7EAF0] hover:border-[#155EEF] text-[13.5px] font-medium transition-colors group"
                    >
                      <span>Read full case study</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
