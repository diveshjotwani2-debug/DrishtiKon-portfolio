import { SITE_CONFIG } from '../data/siteConfig'

export default function AboutSection() {
  return (
    <section
      id="about"
      data-reveal
      className="py-20 sm:py-24 bg-[#F7F9FC] border-y border-[#E7EAF0]"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#155EEF]">
              {SITE_CONFIG.about.eyebrow}
            </p>
            <h2 className="mt-3 text-[28px] sm:text-[36px] font-semibold tracking-[-0.025em] leading-[1.15] text-[#111827]">
              {SITE_CONFIG.about.title}
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[17px] leading-[1.65] text-[#475467]">
              {SITE_CONFIG.about.lead}
            </p>

            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {SITE_CONFIG.about.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="apple-card rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <span
                      aria-hidden="true"
                      className="inline-block w-2 h-2 rounded-full bg-[#155EEF] mb-3"
                    />
                    <h3 className="text-[15px] font-semibold text-[#111827] tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-[#667085]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
