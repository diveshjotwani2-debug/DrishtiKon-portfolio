import { useState } from 'react'
import { ArrowDown, Eye, FileImage } from 'lucide-react'
import { FUNNEL_STAGES } from '../data/funnelData'

export default function FunnelSection() {
  const [selectedStageId, setSelectedStageId] = useState(FUNNEL_STAGES[0].id)
  const [showOriginalSvg, setShowOriginalSvg] = useState(false)

  const selectedStage =
    FUNNEL_STAGES.find((stage) => stage.id === selectedStageId) || FUNNEL_STAGES[0]

  return (
    <section
      id="funnel"
      data-reveal
      className="py-20 sm:py-28 bg-[#F7F9FC] border-y border-[#E7EAF0]"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#155EEF]">
              Shared Campaign Funnel
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#111827]">
              The Real Estate Enquiry Journey.
            </h2>
            <p className="mt-3 text-[15px] text-[#667085] leading-relaxed">
              One shared 6-stage funnel connecting Khatri Estates, Dream Nest, and Key Castle Properties—built to measure lead quality and booked property visits, not just low-cost form submissions.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowOriginalSvg((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E7EAF0] hover:border-[#155EEF]/40 text-[13px] font-medium text-[#111827] transition-colors self-start lg:self-auto"
          >
            {showOriginalSvg ? (
              <>
                <Eye className="w-4 h-4 text-[#155EEF]" aria-hidden="true" />
                <span>Interactive Funnel View</span>
              </>
            ) : (
              <>
                <FileImage className="w-4 h-4 text-[#155EEF]" aria-hidden="true" />
                <span>Inspect Supplied Funnel SVG</span>
              </>
            )}
          </button>
        </div>

        {showOriginalSvg ? (
          <div className="apple-card rounded-[24px] p-6 sm:p-8 flex justify-center bg-white">
            <img
              src={`${import.meta.env.BASE_URL}assets/svgs/campaign_funnel.svg`}
              alt="Supplied shared campaign funnel SVG diagram"
              className="w-full max-w-[680px] h-auto rounded-2xl border border-[#E7EAF0]"
            />
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Interactive tapering funnel stages */}
            <div className="lg:col-span-7 flex flex-col items-center">
              {FUNNEL_STAGES.map((stage, index) => {
                const isSelected = stage.id === selectedStageId
                return (
                  <div key={stage.id} className="w-full flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => setSelectedStageId(stage.id)}
                      onMouseEnter={() => setSelectedStageId(stage.id)}
                      aria-pressed={isSelected}
                      className={`${stage.widthClass} rounded-[20px] px-5 sm:px-7 py-4 sm:py-5 text-left transition-all duration-200 border ${
                        isSelected
                          ? 'ring-4 ring-[#155EEF]/15 border-white shadow-[0_12px_30px_rgba(21,94,239,0.22)] scale-[1.01]'
                          : 'border-white/20 opacity-92 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: stage.colorHex }}
                    >
                      <div className="flex items-center justify-between gap-3 text-white">
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/80">
                            {stage.step} · {stage.name}
                          </span>
                          <p className="mt-1 text-[13.5px] sm:text-[14.5px] text-white/95 font-medium">
                            {stage.shortDesc}
                          </p>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 ${
                            isSelected
                              ? 'bg-white text-[#155EEF]'
                              : 'bg-white/15 text-white'
                          }`}
                        >
                          {isSelected ? 'Inspecting' : 'Inspect'}
                        </span>
                      </div>
                    </button>

                    {index < FUNNEL_STAGES.length - 1 && (
                      <div className="py-1.5 text-[#94A3B8]" aria-hidden="true">
                        <ArrowDown className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Right: Stage inspector panel */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="apple-card rounded-[24px] p-6 sm:p-7 bg-white">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E7EAF0]">
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#155EEF]">
                      Stage {selectedStage.step} of 06
                    </span>
                    <h3 className="mt-1 text-[24px] font-semibold text-[#111827] tracking-tight">
                      {selectedStage.name}
                    </h3>
                  </div>
                  <span
                    className="w-3.5 h-3.5 rounded-full shrink-0"
                    style={{ backgroundColor: selectedStage.colorHex }}
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-5 space-y-5">
                  <div>
                    <h4 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#667085]">
                      What happens at this stage
                    </h4>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#344054]">
                      {selectedStage.whatHappens}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#667085]">
                      How the three concepts apply it
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-[13.5px] text-[#475467]">
                      {selectedStage.brandMapping.map((item) => (
                        <li
                          key={item}
                          className="p-3 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0] leading-relaxed"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#667085]">
                      Signals & Metrics Tracked
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {selectedStage.trackedSignals.map((sig) => (
                        <span
                          key={sig}
                          className="px-3 py-1 rounded-full bg-[#EEF4FF] text-[#155EEF] text-[12px] font-medium"
                        >
                          {sig}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
