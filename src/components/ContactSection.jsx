import { useState } from 'react'
import { Copy, Check, ArrowRight, FileText, Shield, ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'
import { copyToClipboard } from '../utils/copyText'
import InstagramIcon from './InstagramIcon'

export default function ContactSection() {
  const [businessName, setBusinessName] = useState('')
  const [city, setCity] = useState('')
  const [propertyFocus, setPropertyFocus] = useState('Residential Plots & Apartments')
  const [campaignGoal, setCampaignGoal] = useState('Qualified Enquiries & Site Visits')
  const [notes, setNotes] = useState('')
  const [briefCopied, setBriefCopied] = useState(false)
  const [briefGenerated, setBriefGenerated] = useState(false)

  const compiledBrief = [
    'DRISHTIKON — Campaign Discovery Brief',
    `Business / Brand: ${businessName.trim() || '[Not specified]'}`,
    `Serviceable Market / City: ${city.trim() || '[Not specified]'}`,
    `Property Focus: ${propertyFocus}`,
    `Primary Objective: ${campaignGoal}`,
    `Notes / Priorities: ${notes.trim() || 'Share serviceable areas, inventory types, and sales follow-up workflow.'}`,
  ].join('\n')

  const handleSubmit = (e) => {
    e.preventDefault()
    setBriefGenerated(true)
  }

  const handleCopyBrief = async () => {
    const ok = await copyToClipboard(compiledBrief)
    if (ok) {
      setBriefCopied(true)
      setTimeout(() => setBriefCopied(false), 2400)
    }
  }

  return (
    <section id="contact" data-reveal className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#155EEF]">
                {SITE_CONFIG.contact.eyebrow}
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#111827]">
                {SITE_CONFIG.contact.headline}
              </h2>
              <p className="mt-4 text-[16px] text-[#667085] leading-relaxed">
                {SITE_CONFIG.contact.supporting}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] p-5 space-y-3">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#667085]">
                  Studio Contact Placeholder
                </span>
                <p className="mt-1 text-[14px] font-mono text-[#111827] break-all">
                  {SITE_CONFIG.contact.placeholderEmail}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E7EAF0]">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#667085]">
                  Practice Focus
                </span>
                <p className="mt-1 text-[14px] text-[#344054]">
                  {SITE_CONFIG.contact.placeholderLocation}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E7EAF0] flex items-start gap-2 text-[12px] text-[#667085]">
                <Shield className="w-4 h-4 text-[#155EEF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.disclosure}</span>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#E7EAF0] p-5 flex items-center justify-between gap-4 shadow-xs">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#EEF4FF] text-[#155EEF] flex items-center justify-center shrink-0">
                  <InstagramIcon className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#667085]">
                    Official Instagram
                  </p>
                  <p className="text-[14px] font-semibold text-[#111827]">
                    {SITE_CONFIG.instagramHandle}
                  </p>
                </div>
              </div>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#155EEF] hover:bg-[#0E4CD3] text-white text-[13px] font-medium transition-colors shrink-0"
              >
                <span>Visit Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Interactive Campaign Brief Builder */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="apple-card rounded-[24px] p-6 sm:p-8 bg-[#FAFBFD] space-y-5"
            >
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E7EAF0]">
                <div>
                  <h3 className="text-[19px] font-semibold text-[#111827]">
                    {SITE_CONFIG.contact.ctaLabel}
                  </h3>
                  <p className="text-[13px] text-[#667085]">
                    Draft a structured Meta Ads discovery brief locally and copy it when ready.
                  </p>
                </div>
                <FileText className="w-5 h-5 text-[#155EEF] shrink-0" aria-hidden="true" />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="brief-business"
                    className="block text-[13px] font-medium text-[#111827] mb-1.5"
                  >
                    Business or Brand Name
                  </label>
                  <input
                    id="brief-business"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Example Realty Group"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7EAF0] text-[14px] text-[#111827] placeholder:text-[#98A2B3] focus:border-[#155EEF]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-city"
                    className="block text-[13px] font-medium text-[#111827] mb-1.5"
                  >
                    Serviceable City / Micro-Markets
                  </label>
                  <input
                    id="brief-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Pune, Bhubaneswar"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7EAF0] text-[14px] text-[#111827] placeholder:text-[#98A2B3] focus:border-[#155EEF]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="brief-category"
                    className="block text-[13px] font-medium text-[#111827] mb-1.5"
                  >
                    Property Category Focus
                  </label>
                  <select
                    id="brief-category"
                    value={propertyFocus}
                    onChange={(e) => setPropertyFocus(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7EAF0] text-[14px] text-[#111827] focus:border-[#155EEF]"
                  >
                    <option value="Residential Plots & Apartments">
                      Residential Plots & Apartments
                    </option>
                    <option value="Residential & Commercial Discovery">
                      Residential & Commercial Discovery
                    </option>
                    <option value="Villas, Farmhouses, Plots & Apartments">
                      Villas, Farmhouses, Plots & Apartments
                    </option>
                    <option value="Single Project Launch">Single Project Launch</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="brief-goal"
                    className="block text-[13px] font-medium text-[#111827] mb-1.5"
                  >
                    Primary Campaign Objective
                  </label>
                  <select
                    id="brief-goal"
                    value={campaignGoal}
                    onChange={(e) => setCampaignGoal(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7EAF0] text-[14px] text-[#111827] focus:border-[#155EEF]"
                  >
                    <option value="Qualified Enquiries & Site Visits">
                      Qualified Enquiries & Site Visits
                    </option>
                    <option value="Category-Separated Lead Routing">
                      Category-Separated Lead Routing
                    </option>
                    <option value="Discovery Consultation Bookings">
                      Discovery Consultation Bookings
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="brief-notes"
                  className="block text-[13px] font-medium text-[#111827] mb-1.5"
                >
                  Campaign Context or Questions
                </label>
                <textarea
                  id="brief-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share serviceable areas, enquiry routing preferences, or creative considerations..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7EAF0] text-[14px] text-[#111827] placeholder:text-[#98A2B3] focus:border-[#155EEF]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#155EEF] hover:bg-[#0E4CD3] text-white text-[14px] font-medium transition-colors shadow-xs"
                >
                  <span>Prepare Campaign Brief</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white hover:bg-[#F7F9FC] border border-[#E7EAF0] text-[#111827] text-[13.5px] font-medium transition-colors"
                >
                  {briefCopied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                      <span>Brief copied to clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#155EEF]" aria-hidden="true" />
                      <span>Copy brief text</span>
                    </>
                  )}
                </button>
              </div>

              {briefGenerated && (
                <div
                  role="status"
                  className="rounded-2xl bg-white border border-[#155EEF]/30 p-4 space-y-2"
                >
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-[#155EEF]">
                    Structured Brief Preview (Local Only)
                  </p>
                  <pre className="text-[12.5px] font-mono text-[#344054] whitespace-pre-wrap leading-relaxed">
                    {compiledBrief}
                  </pre>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
