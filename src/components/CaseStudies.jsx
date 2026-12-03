import { useState } from 'react'
import {
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  ExternalLink,
  AlertTriangle,
  ShieldAlert,
  Sparkles,
  ArrowRight,
} from 'lucide-react'
import { CAMPAIGNS } from '../data/campaignsData'
import { copyToClipboard } from '../utils/copyText'

export default function CaseStudies({
  expandedIds,
  onToggleExpand,
  onExpandOnly,
  onInspectCreatives,
}) {
  const [copiedId, setCopiedId] = useState(null)

  const handleCopyAdCopy = async (campaign) => {
    const text = [
      `${campaign.brand} — ${campaign.campaignTitle} (Hypothetical Concept)`,
      `Primary text: ${campaign.adCopy.primaryText}`,
      `Headline: ${campaign.adCopy.headline}`,
      `Description: ${campaign.adCopy.description}`,
      `CTA: ${campaign.adCopy.cta}`,
    ].join('\n')

    const ok = await copyToClipboard(text)
    if (ok) {
      setCopiedId(campaign.id)
      setTimeout(() => setCopiedId((prev) => (prev === campaign.id ? null : prev)), 2200)
    }
  }

  return (
    <section
      id="case-studies"
      data-reveal
      className="py-20 sm:py-28 bg-[#F7F9FC] border-y border-[#E7EAF0]"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#155EEF]">
              Detailed Campaign Case Studies
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#111827]">
              Full strategic architecture for each brand.
            </h2>
            <p className="mt-3 text-[15px] text-[#667085] leading-relaxed">
              Expand any case study to review the complete strategy, ad copy, Meta campaign structure, lead qualification fields, and measurement plan.
            </p>
          </div>

          {/* Quick brand switcher */}
          <div
            role="group"
            aria-label="Jump to case study"
            className="flex flex-wrap items-center gap-2"
          >
            {CAMPAIGNS.map((c) => {
              const isOpen = expandedIds.includes(c.id)
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onExpandOnly(c.id)}
                  className={`px-3.5 py-2 rounded-full text-[13px] font-medium border transition-colors ${
                    isOpen
                      ? 'bg-[#155EEF] text-white border-[#155EEF]'
                      : 'bg-white text-[#111827] border-[#E7EAF0] hover:border-[#155EEF]/50'
                  }`}
                >
                  {c.order} · {c.brand}
                </button>
              )
            })}
          </div>
        </div>

        <div className="space-y-6">
          {CAMPAIGNS.map((campaign) => {
            const isExpanded = expandedIds.includes(campaign.id)
            const panelId = `case-study-panel-${campaign.id}`
            return (
              <article
                key={campaign.id}
                id={`case-${campaign.id}`}
                className="apple-card rounded-[24px] overflow-hidden"
              >
                {/* Accordion Header */}
                <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 bg-white">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#155EEF]">
                        Concept {campaign.order}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFF8E6] border border-[#F5DF9A] text-[#926200] text-[11px] font-semibold">
                        {campaign.statusBadge}
                      </span>
                      <span className="text-[12px] text-[#667085]">{campaign.location}</span>
                    </div>

                    <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-tight text-[#111827]">
                      {campaign.brand} — <span className="text-[#155EEF]">{campaign.campaignTitle}</span>
                    </h3>
                    <p className="text-[14px] text-[#667085]">{campaign.focus}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleExpand(campaign.id)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13.5px] font-medium border transition-colors ${
                        isExpanded
                          ? 'bg-[#111827] text-white border-[#111827]'
                          : 'bg-[#F7F9FC] text-[#111827] border-[#E7EAF0] hover:bg-[#EEF4FF] hover:text-[#155EEF] hover:border-[#155EEF]/30'
                      }`}
                    >
                      <span>{isExpanded ? 'Collapse details' : 'Expand case study'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Body */}
                {isExpanded && (
                  <div
                    id={panelId}
                    className="border-t border-[#E7EAF0] bg-[#FAFBFD] p-6 sm:p-8 space-y-8"
                  >
                    {/* Explicit Concept Disclosure */}
                    <div className="rounded-2xl bg-[#FFF8E6] border border-[#F5DF9A] p-4 flex items-start gap-3">
                      <AlertTriangle
                        className="w-4 h-4 text-[#B7791F] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="text-[13px] text-[#744210] leading-relaxed">
                        <strong className="font-semibold">Hypothetical Portfolio Concept:</strong> This is a speculative campaign strategy created by DRISHTIKON for portfolio demonstration. It is not a live campaign, does not imply client engagement, and does not report actual performance.
                      </div>
                    </div>

                    {/* 1 & 2: Brand Context & Business Challenge */}
                    <div className="grid lg:grid-cols-2 gap-6">
                      <div className="bg-white rounded-2xl border border-[#E7EAF0] p-6 space-y-3">
                        <h4 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#155EEF]">
                          01 · Brand Context & Scenario
                        </h4>
                        <p className="text-[14px] leading-relaxed text-[#344054]">
                          {campaign.brandContext}
                        </p>
                        <p className="text-[14px] leading-relaxed text-[#475467] pt-2 border-t border-[#E7EAF0]">
                          <strong className="text-[#111827]">Scenario: </strong>
                          {campaign.scenario}
                        </p>
                        <div className="pt-2 text-[12.5px] text-[#667085] flex flex-wrap items-center gap-3">
                          {campaign.websiteUrl ? (
                            <a
                              href={campaign.websiteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[#155EEF] hover:underline font-medium"
                            >
                              <span>Reference URL inspected</span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="font-medium text-[#475467]">
                              Reference note: No confirmed standalone public URL supplied for Dream Nest
                            </span>
                          )}
                        </div>
                        <p className="text-[12px] text-[#667085] leading-relaxed">
                          {campaign.websiteNote}
                        </p>
                      </div>

                      <div className="bg-white rounded-2xl border border-[#E7EAF0] p-6 space-y-4">
                        <div>
                          <h4 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#155EEF]">
                            02 · Business Challenge
                          </h4>
                          <p className="mt-2.5 text-[14px] leading-relaxed text-[#344054]">
                            {campaign.businessChallenge}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#E7EAF0]">
                          <h4 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#155EEF]">
                            03 · Campaign Objective
                          </h4>
                          <dl className="mt-3 space-y-2 text-[13.5px]">
                            <div className="flex flex-col sm:flex-row sm:gap-2">
                              <dt className="font-semibold text-[#111827] min-w-[130px]">Primary:</dt>
                              <dd className="text-[#475467]">{campaign.objective.primary}</dd>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:gap-2">
                              <dt className="font-semibold text-[#111827] min-w-[130px]">Secondary:</dt>
                              <dd className="text-[#475467]">{campaign.objective.secondary}</dd>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:gap-2">
                              <dt className="font-semibold text-[#111827] min-w-[130px]">Conversion event:</dt>
                              <dd className="text-[#475467]">{campaign.objective.conversionEvent}</dd>
                            </div>
                          </dl>
                        </div>
                      </div>
                    </div>

                    {/* 4 & 5: Audience & Geography + Offer & Positioning */}
                    <div className="grid lg:grid-cols-2 gap-6">
                      <div className="bg-white rounded-2xl border border-[#E7EAF0] p-6 space-y-3">
                        <h4 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#155EEF]">
                          04 · Audience & Geography
                        </h4>
                        <p className="text-[14px] text-[#344054]">
                          <strong className="text-[#111827]">Geography: </strong>
                          {campaign.audienceAndGeography.geography}
                        </p>
                        <div>
                          <p className="text-[13px] font-semibold text-[#111827] mb-1.5">
                            Intent Segments & Paths:
                          </p>
                          <ul className="list-disc pl-5 space-y-1 text-[13.5px] text-[#475467]">
                            {campaign.audienceAndGeography.intentGroups.map((group) => (
                              <li key={group}>{group}</li>
                            ))}
                          </ul>
                        </div>
                        <p className="text-[13.5px] text-[#475467]">
                          <strong className="text-[#111827]">Routing: </strong>
                          {campaign.audienceAndGeography.pathNote}
                        </p>
                        <div className="mt-2 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0] p-3 text-[12.5px] text-[#475467] flex items-start gap-2">
                          <ShieldAlert className="w-4 h-4 text-[#155EEF] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{campaign.audienceAndGeography.complianceCaveat}</span>
                        </div>
                      </div>

                      <div className="bg-white rounded-2xl border border-[#E7EAF0] p-6 space-y-4">
                        <div>
                          <h4 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#155EEF]">
                            05 · Offer & Positioning
                          </h4>
                          <p className="mt-2.5 text-[14px] text-[#111827] font-medium leading-relaxed">
                            “{campaign.offerAndPositioning.offer}”
                          </p>
                          <p className="mt-2 text-[13.5px] text-[#475467]">
                            <strong className="text-[#111827]">Positioning: </strong>
                            {campaign.offerAndPositioning.positioning}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#E7EAF0]">
                          <h4 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#155EEF]">
                            06 · Creative Direction
                          </h4>
                          <ul className="mt-2.5 space-y-2 text-[13.5px] text-[#475467]">
                            {campaign.creativeDirection.map((item) => (
                              <li key={item} className="leading-relaxed">
                                • {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* 7 & 8: Ad Copy + Proposed Meta Structure */}
                    <div className="grid lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E7EAF0] p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <h4 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#155EEF]">
                              07 · Advertisement Copy
                            </h4>
                            <button
                              type="button"
                              onClick={() => handleCopyAdCopy(campaign)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F7F9FC] hover:bg-[#EEF4FF] border border-[#E7EAF0] text-[12px] font-medium text-[#111827] hover:text-[#155EEF] transition-colors"
                            >
                              {copiedId === campaign.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Copy ad copy</span>
                                </>
                              )}
                            </button>
                          </div>

                          <div className="rounded-xl bg-[#F7F9FC] border border-[#E7EAF0] p-4 space-y-3 text-[13.5px]">
                            <div>
                              <span className="block text-[11px] font-mono uppercase text-[#667085]">
                                Primary Text
                              </span>
                              <p className="mt-1 text-[#111827] leading-relaxed">
                                {campaign.adCopy.primaryText}
                              </p>
                            </div>
                            <div className="pt-2.5 border-t border-[#E7EAF0]">
                              <span className="block text-[11px] font-mono uppercase text-[#667085]">
                                Headline
                              </span>
                              <p className="mt-0.5 font-semibold text-[#111827]">
                                {campaign.adCopy.headline}
                              </p>
                            </div>
                            <div className="pt-2.5 border-t border-[#E7EAF0]">
                              <span className="block text-[11px] font-mono uppercase text-[#667085]">
                                Description
                              </span>
                              <p className="mt-0.5 text-[#475467]">{campaign.adCopy.description}</p>
                            </div>
                            <div className="pt-2.5 border-t border-[#E7EAF0]">
                              <span className="block text-[11px] font-mono uppercase text-[#667085]">
                                CTA
                              </span>
                              <p className="mt-0.5 font-medium text-[#155EEF]">
                                {campaign.adCopy.cta}
                              </p>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onInspectCreatives(campaign.id)}
                          className="mt-4 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#EEF4FF] hover:bg-[#155EEF] text-[#155EEF] hover:text-white text-[13px] font-medium transition-colors"
                        >
                          <Sparkles className="w-4 h-4" aria-hidden="true" />
                          <span>Inspect {campaign.brand} creative mockups & storyboards</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E7EAF0] p-6">
                        <h4 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#155EEF] mb-4">
                          08 · Proposed Meta Ads Structure
                        </h4>
                        <div className="divide-y divide-[#E7EAF0] border border-[#E7EAF0] rounded-xl overflow-hidden">
                          {campaign.metaStructure.map((row) => (
                            <div
                              key={row.label}
                              className="px-4 py-3 bg-white flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 text-[13.5px]"
                            >
                              <span className="font-semibold text-[#111827] sm:min-w-[180px] shrink-0">
                                {row.label}
                              </span>
                              <span className="text-[#475467]">{row.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* 9, 10, 11: Qualification, Measurement, Risks */}
                    <div className="grid lg:grid-cols-3 gap-6">
                      <div className="bg-white rounded-2xl border border-[#E7EAF0] p-6 space-y-3">
                        <h4 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#155EEF]">
                          09 · Lead Qualification & Follow-up
                        </h4>
                        <ul className="space-y-1.5 text-[13px] text-[#344054]">
                          {campaign.leadQualification.fields.map((field) => (
                            <li key={field}>• {field}</li>
                          ))}
                        </ul>
                        <p className="text-[12.5px] text-[#667085] pt-2 border-t border-[#E7EAF0]">
                          {campaign.leadQualification.formGuidance}
                        </p>
                        <p className="text-[13px] text-[#475467]">
                          <strong className="text-[#111827]">Follow-up: </strong>
                          {campaign.leadQualification.followUpProcess}
                        </p>
                      </div>

                      <div className="bg-white rounded-2xl border border-[#E7EAF0] p-6 space-y-3">
                        <h4 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#155EEF]">
                          10 · Measurement Strategy
                        </h4>
                        <p className="text-[13.5px] leading-relaxed text-[#344054]">
                          {campaign.measurement}
                        </p>
                      </div>

                      <div className="bg-white rounded-2xl border border-[#E7EAF0] p-6 space-y-3">
                        <h4 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#155EEF]">
                          11 · Risks & Truthfulness Guardrails
                        </h4>
                        <ul className="space-y-2 text-[13px] text-[#475467]">
                          {campaign.risksAndTruthfulness.map((rule) => (
                            <li key={rule} className="leading-relaxed">
                              • {rule}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
