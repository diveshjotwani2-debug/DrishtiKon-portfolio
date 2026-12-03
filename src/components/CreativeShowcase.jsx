import { useState, useEffect } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Image as ImageIcon,
  Layers,
  Film,
  Eye,
  Code2,
} from 'lucide-react'
import { CAMPAIGNS } from '../data/campaignsData'
import conceptPropertyImg from '../assets/concept-property.jpg'
import conceptPlotImg from '../assets/concept-plot.jpg'
import conceptCommercialImg from '../assets/concept-commercial.jpg'
import heroArchitectureImg from '../assets/hero-architecture.jpg'

function getMotifImage(motif) {
  switch (motif) {
    case 'plot':
      return conceptPlotImg
    case 'commercial':
      return conceptCommercialImg
    case 'lifestyle':
      return heroArchitectureImg
    default:
      return conceptPropertyImg
  }
}

export default function CreativeShowcase({ activeBrandId, onChangeBrand }) {
  const [formatTab, setFormatTab] = useState('all')
  const [svgModalMode, setSvgModalMode] = useState({})
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [activeSceneIndex, setActiveSceneIndex] = useState(0)
  const [isPlayingStoryboard, setIsPlayingStoryboard] = useState(false)

  const campaign = CAMPAIGNS.find((c) => c.id === activeBrandId) || CAMPAIGNS[0]
  const carouselFrames = campaign.creatives.carousel.frames
  const videoScenes = campaign.creatives.video.scenes

  // Reset frame/scene indices when switching brands
  useEffect(() => {
    setCarouselIndex(0)
    setActiveSceneIndex(0)
    setIsPlayingStoryboard(false)
  }, [activeBrandId])

  // Optional gentle storyboard auto-advance when user clicks Play
  useEffect(() => {
    if (!isPlayingStoryboard) return undefined
    const timer = setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % videoScenes.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [isPlayingStoryboard, videoScenes.length])

  const toggleSvgPreview = (adId) => {
    setSvgModalMode((prev) => ({ ...prev, [adId]: !prev[adId] }))
  }

  const handlePrevSlide = () => {
    setCarouselIndex((prev) => (prev - 1 + carouselFrames.length) % carouselFrames.length)
  }

  const handleNextSlide = () => {
    setCarouselIndex((prev) => (prev + 1) % carouselFrames.length)
  }

  return (
    <section id="creative" data-reveal className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#155EEF]">
              Creative Showcase
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#111827]">
              Static concepts, interactive carousels, and 9:16 storyboards.
            </h2>
            <p className="mt-3 text-[15px] text-[#667085] leading-relaxed">
              Every visual below is a speculative creative concept and production storyboard—never presented as a live client advertisement or finished video export.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Brand switcher */}
            <div
              role="tablist"
              aria-label="Select brand creative showcase"
              className="inline-flex p-1 rounded-full bg-[#F7F9FC] border border-[#E7EAF0]"
            >
              {CAMPAIGNS.map((item) => {
                const selected = item.id === campaign.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => onChangeBrand(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                      selected
                        ? 'bg-[#155EEF] text-white shadow-xs'
                        : 'text-[#667085] hover:text-[#111827]'
                    }`}
                  >
                    {item.brand}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Format filter pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E7EAF0]">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter creative formats">
            {[
              { id: 'all', label: 'All Formats', icon: Eye },
              { id: 'static', label: 'Static Ads (2)', icon: ImageIcon },
              { id: 'carousel', label: 'Carousel (5 Frames)', icon: Layers },
              { id: 'video', label: 'Video Storyboard (9:16)', icon: Film },
            ].map((tab) => {
              const Icon = tab.icon
              const active = formatTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFormatTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-medium border transition-colors ${
                    active
                      ? 'bg-[#111827] text-white border-[#111827]'
                      : 'bg-white text-[#475467] border-[#E7EAF0] hover:bg-[#F7F9FC]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>

          <span className="px-3 py-1 rounded-full bg-[#FFF8E6] border border-[#F5DF9A] text-[#926200] text-[11.5px] font-medium">
            Concept mockups & storyboards · Not live property listings
          </span>
        </div>

        <div className="space-y-14">
          {/* 1. STATIC ADVERTISEMENTS */}
          {(formatTab === 'all' || formatTab === 'static') && (
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <h3 className="text-[20px] font-semibold text-[#111827] tracking-tight">
                  Static Advertisements — {campaign.brand}
                </h3>
                <span className="text-[12.5px] font-mono text-[#667085]">1080 × 1350 (4:5 Feed Concept)</span>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {campaign.creatives.staticAds.map((ad) => {
                  const showRawSvg = Boolean(svgModalMode[ad.id])
                  return (
                    <div
                      key={ad.id}
                      className="apple-card rounded-[24px] overflow-hidden flex flex-col"
                    >
                      {/* Card top bar */}
                      <div className="px-5 py-3.5 bg-[#F7F9FC] border-b border-[#E7EAF0] flex items-center justify-between gap-3">
                        <span className="text-[13px] font-semibold text-[#111827]">
                          {ad.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleSvgPreview(ad.id)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#E7EAF0] text-[12px] font-medium text-[#475467] hover:text-[#155EEF] transition-colors"
                        >
                          <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{showRawSvg ? 'Concept card view' : 'View supplied SVG'}</span>
                        </button>
                      </div>

                      {/* Artwork stage */}
                      <div className="p-6 bg-[#FAFBFD] flex-1 flex items-center justify-center">
                        {showRawSvg ? (
                          <div className="w-full max-w-[360px] rounded-2xl overflow-hidden border border-[#E7EAF0] bg-white shadow-sm">
                            <img
                              src={ad.svgPath}
                              alt={`${campaign.brand} ${ad.label} supplied SVG mockup`}
                              className="w-full h-auto block"
                              loading="lazy"
                            />
                          </div>
                        ) : (
                          <div className="w-full max-w-[380px] aspect-[4/5] rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] p-6 flex flex-col justify-between shadow-sm relative overflow-hidden">
                            {/* Subtle brand header */}
                            <div>
                              <p
                                className="text-[11px] font-bold tracking-[0.18em] uppercase"
                                style={{ color: ad.inkColor }}
                              >
                                {campaign.brand}
                              </p>
                              <p
                                className="mt-1 text-[10px] font-semibold tracking-[0.16em] uppercase"
                                style={{ color: ad.accentColor }}
                              >
                                {ad.eyebrow}
                              </p>
                            </div>

                            {/* Visual window */}
                            <div className="my-4 rounded-xl overflow-hidden border border-[#E7EAF0] bg-white h-40 relative">
                              {ad.motif === 'four-grid' ? (
                                <div className="grid grid-cols-2 grid-rows-2 gap-1 h-full p-1 bg-white">
                                  <div className="relative overflow-hidden rounded-md">
                                    <img
                                      src={heroArchitectureImg}
                                      alt="Villas & Bungalows concept"
                                      className="w-full h-full object-cover"
                                    />
                                    <span className="absolute bottom-1 left-1.5 px-1.5 py-0.5 rounded bg-white/90 text-[9px] font-semibold text-[#111827]">
                                      Villas
                                    </span>
                                  </div>
                                  <div className="relative overflow-hidden rounded-md">
                                    <img
                                      src={conceptPlotImg}
                                      alt="Farmhouses & Second Homes concept"
                                      className="w-full h-full object-cover"
                                    />
                                    <span className="absolute bottom-1 left-1.5 px-1.5 py-0.5 rounded bg-white/90 text-[9px] font-semibold text-[#111827]">
                                      Farmhouses
                                    </span>
                                  </div>
                                  <div className="relative overflow-hidden rounded-md">
                                    <img
                                      src={conceptPlotImg}
                                      alt="Residential Plots concept"
                                      className="w-full h-full object-cover"
                                    />
                                    <span className="absolute bottom-1 left-1.5 px-1.5 py-0.5 rounded bg-white/90 text-[9px] font-semibold text-[#111827]">
                                      Plots
                                    </span>
                                  </div>
                                  <div className="relative overflow-hidden rounded-md">
                                    <img
                                      src={conceptPropertyImg}
                                      alt="Premium Apartments concept"
                                      className="w-full h-full object-cover"
                                    />
                                    <span className="absolute bottom-1 left-1.5 px-1.5 py-0.5 rounded bg-white/90 text-[9px] font-semibold text-[#111827]">
                                      Apartments
                                    </span>
                                  </div>
                                </div>
                              ) : (
                                <img
                                  src={getMotifImage(ad.motif)}
                                  alt={`${ad.label} illustrative architectural concept`}
                                  className="w-full h-full object-cover"
                                  loading="lazy"
                                />
                              )}
                            </div>

                            {/* Copy & CTA */}
                            <div>
                              <h4
                                className="text-[22px] font-bold leading-[1.15] tracking-tight"
                                style={{ color: ad.inkColor }}
                              >
                                {ad.headline}
                              </h4>
                              <p className="mt-2 text-[12.5px] text-[#526079] leading-snug">
                                {ad.support}
                              </p>
                              <div className="mt-4 flex items-center justify-between gap-2">
                                <span
                                  className="inline-flex items-center px-4 py-2 rounded-full text-white text-[11px] font-bold uppercase tracking-wider"
                                  style={{ backgroundColor: ad.accentColor }}
                                >
                                  {ad.cta}
                                </span>
                              </div>
                              <p className="mt-3 text-[9.5px] font-mono uppercase tracking-wider text-[#667085]">
                                CONCEPT CREATIVE · NOT A LIVE PROPERTY LISTING
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Visual production note */}
                      <div className="px-5 py-4 bg-white border-t border-[#E7EAF0] text-[13px] text-[#475467]">
                        <strong className="text-[#111827]">Visual direction: </strong>
                        {ad.visualDirection}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* 2. INTERACTIVE CAROUSEL ADVERTISEMENT */}
          {(formatTab === 'all' || formatTab === 'carousel') && (
            <div className="apple-card rounded-[24px] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#155EEF] font-semibold">
                    Interactive Carousel Concept
                  </span>
                  <h3 className="mt-1 text-[20px] font-semibold text-[#111827]">
                    {campaign.creatives.carousel.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous carousel frame"
                    className="w-9 h-9 rounded-full border border-[#E7EAF0] bg-white hover:bg-[#F7F9FC] flex items-center justify-center text-[#111827]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-3 py-1 rounded-full bg-[#F7F9FC] border border-[#E7EAF0] font-mono text-[12px] text-[#111827] tabular-nums">
                    {carouselIndex + 1} / {carouselFrames.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next carousel frame"
                    className="w-9 h-9 rounded-full border border-[#E7EAF0] bg-white hover:bg-[#F7F9FC] flex items-center justify-center text-[#111827]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Active slide preview + filmstrip */}
              <div className="grid lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] p-6 aspect-square flex flex-col justify-between shadow-inner">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#155EEF]">
                        {campaign.brand}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E7EAF0] text-[11px] font-mono text-[#475467]">
                        Frame 0{carouselFrames[carouselIndex].frame}
                      </span>
                    </div>

                    <div className="my-4 rounded-xl overflow-hidden border border-[#E7EAF0] bg-white h-44 relative">
                      <img
                        src={
                          carouselIndex === 3 && campaign.id === 'dream-nest'
                            ? conceptCommercialImg
                            : carouselIndex === 1 && campaign.id === 'khatri-estates'
                            ? conceptPlotImg
                            : carouselIndex === 0
                            ? heroArchitectureImg
                            : conceptPropertyImg
                        }
                        alt={`${campaign.brand} carousel frame ${carouselIndex + 1} concept visual`}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 text-[11px] font-semibold text-[#111827]">
                        {carouselFrames[carouselIndex].tag}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-[22px] font-semibold text-[#111827] leading-snug">
                        {carouselFrames[carouselIndex].headline}
                      </h4>
                      <p className="mt-1.5 text-[13.5px] text-[#475467]">
                        {carouselFrames[carouselIndex].caption}
                      </p>
                      <p className="mt-3 text-[10px] font-mono uppercase text-[#667085]">
                        CONCEPT STORYBOARD FRAME · NOT AN EXPORTED AD
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-2.5">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#667085] mb-2">
                    Select any slide to inspect
                  </p>
                  {carouselFrames.map((frame, idx) => {
                    const active = idx === carouselIndex
                    return (
                      <button
                        key={frame.frame}
                        type="button"
                        onClick={() => setCarouselIndex(idx)}
                        className={`w-full text-left p-4 rounded-2xl border transition-colors flex items-start justify-between gap-4 ${
                          active
                            ? 'bg-[#EEF4FF] border-[#155EEF] text-[#111827]'
                            : 'bg-white border-[#E7EAF0] hover:bg-[#F7F9FC] text-[#475467]'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`w-7 h-7 rounded-lg font-mono text-[12px] font-semibold flex items-center justify-center shrink-0 ${
                              active
                                ? 'bg-[#155EEF] text-white'
                                : 'bg-[#F7F9FC] text-[#667085] border border-[#E7EAF0]'
                            }`}
                          >
                            0{frame.frame}
                          </span>
                          <div>
                            <p className="text-[14.5px] font-semibold text-[#111827]">
                              {frame.headline}
                            </p>
                            <p className="mt-0.5 text-[13px] text-[#667085]">{frame.caption}</p>
                          </div>
                        </div>
                        <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white border border-[#E7EAF0] text-[#475467] shrink-0">
                          {frame.tag}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 3. VIDEO STORYBOARD & TIMELINE */}
          {(formatTab === 'all' || formatTab === 'video') && (
            <div className="apple-card rounded-[24px] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#155EEF] font-semibold">
                    Video Concept & Timeline Storyboard
                  </span>
                  <h3 className="mt-1 text-[20px] font-semibold text-[#111827]">
                    {campaign.creatives.video.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#667085]">
                    {campaign.creatives.video.duration} · {campaign.creatives.video.aspect} ·{' '}
                    {campaign.creatives.video.productionNote}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPlayingStoryboard((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#155EEF] hover:bg-[#0E4CD3] text-white text-[13px] font-medium transition-colors self-start sm:self-auto"
                >
                  {isPlayingStoryboard ? (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pause storyboard preview</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Preview storyboard sequence</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* 9:16 Vertical Phone Storyboard Frame */}
                <div className="lg:col-span-4 flex justify-center">
                  <div className="w-full max-w-[270px] aspect-[9/16] rounded-[32px] border-[6px] border-[#111827] bg-[#F7F9FC] p-4 flex flex-col justify-between relative overflow-hidden shadow-lg">
                    {/* Top progress bars */}
                    <div className="relative z-10 space-y-2">
                      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${videoScenes.length}, minmax(0, 1fr))` }}>
                        {videoScenes.map((scene, idx) => (
                          <button
                            key={scene.time}
                            type="button"
                            aria-label={`Jump to scene ${idx + 1} (${scene.time})`}
                            onClick={() => {
                              setIsPlayingStoryboard(false)
                              setActiveSceneIndex(idx)
                            }}
                            className={`h-1.5 rounded-full transition-colors ${
                              idx <= activeSceneIndex ? 'bg-[#155EEF]' : 'bg-[#D0D8E8]'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-mono text-[#111827]">
                        <span className="font-semibold">{campaign.brand}</span>
                        <span>{videoScenes[activeSceneIndex].time}</span>
                      </div>
                    </div>

                    {/* Visual backdrop */}
                    <div className="my-3 flex-1 rounded-2xl overflow-hidden border border-[#E7EAF0] bg-white relative">
                      <img
                        src={
                          activeSceneIndex === 2 && campaign.id === 'dream-nest'
                            ? conceptCommercialImg
                            : activeSceneIndex === 1 && campaign.id === 'khatri-estates'
                            ? conceptPlotImg
                            : heroArchitectureImg
                        }
                        alt={`Storyboard frame ${activeSceneIndex + 1} concept`}
                        className="w-full h-full object-cover opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/80 via-[#111827]/20 to-transparent flex flex-col justify-end p-4 text-white">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#FFC928]">
                          {videoScenes[activeSceneIndex].role}
                        </span>
                        <p className="mt-1 text-[16px] font-semibold leading-snug">
                          “{videoScenes[activeSceneIndex].onScreenText}”
                        </p>
                      </div>
                    </div>

                    <div className="text-center">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-white border border-[#E7EAF0] text-[9.5px] font-mono text-[#475467]">
                        STORYBOARD CONCEPT · NO MP4 FILE
                      </span>
                    </div>
                  </div>
                </div>

                {/* Timeline & individual scene descriptions */}
                <div className="lg:col-span-8 space-y-3">
                  <div className="flex items-center justify-between text-[12px] font-mono text-[#667085] mb-1">
                    <span>TIMELINE BREAKDOWN</span>
                    <span>CLICK ANY SCENE TO INSPECT</span>
                  </div>

                  {videoScenes.map((scene, idx) => {
                    const active = idx === activeSceneIndex
                    return (
                      <button
                        key={scene.time}
                        type="button"
                        onClick={() => {
                          setIsPlayingStoryboard(false)
                          setActiveSceneIndex(idx)
                        }}
                        className={`w-full text-left p-4 rounded-2xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                          active
                            ? 'bg-[#EEF4FF] border-[#155EEF]'
                            : 'bg-white border-[#E7EAF0] hover:bg-[#F7F9FC]'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`px-2.5 py-1 rounded-lg font-mono text-[12px] font-semibold shrink-0 ${
                              active
                                ? 'bg-[#155EEF] text-white'
                                : 'bg-[#F7F9FC] text-[#111827] border border-[#E7EAF0]'
                            }`}
                          >
                            {scene.time}
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#155EEF]">
                                {scene.role}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[14.5px] font-semibold text-[#111827]">
                              On-screen: “{scene.onScreenText}”
                            </p>
                            <p className="mt-1 text-[13px] text-[#475467]">{scene.visualNote}</p>
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
