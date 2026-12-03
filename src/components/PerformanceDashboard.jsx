import { useMemo, useState } from 'react'
import { AlertCircle, Info } from 'lucide-react'
import { getDashboardDataset, formatInr, formatNumber } from '../utils/parseDashboardCsv'

const METRIC_DEFINITIONS = [
  { term: 'CTR', formula: 'Link clicks ÷ Impressions × 100' },
  { term: 'CPC', formula: 'Ad spend ÷ Link clicks' },
  { term: 'CPL', formula: 'Ad spend ÷ Leads' },
  { term: 'CPQL', formula: 'Ad spend ÷ Qualified leads' },
  { term: 'Qualified Lead Rate', formula: 'Qualified leads ÷ Leads × 100' },
]

export default function PerformanceDashboard() {
  const dataset = useMemo(() => getDashboardDataset(), [])
  const [selectedBrandId, setSelectedBrandId] = useState('all')
  const [chartMetric, setChartMetric] = useState('leadsVsQualified')
  const [hoveredBarId, setHoveredBarId] = useState(null)

  const activeBrand = useMemo(() => {
    if (selectedBrandId === 'all') return null
    return dataset.brands.find((b) => b.id === selectedBrandId) || null
  }, [dataset.brands, selectedBrandId])

  const kpiCards = useMemo(() => {
    if (!activeBrand) {
      const c = dataset.combined
      return [
        {
          label: 'Total Advertising Spend',
          value: formatInr(c.adSpendInr),
          sub: 'Combined 14-day test assumption',
        },
        {
          label: 'Impressions',
          value: formatNumber(c.impressions),
          sub: 'Combined impressions (not unique reach)',
        },
        {
          label: 'Clicks',
          value: formatNumber(c.linkClicks),
          sub: `${c.ctrPercent.toFixed(2)}% CTR · ${formatInr(c.cpcInr, 2)} avg CPC`,
        },
        {
          label: 'Leads',
          value: formatNumber(c.leads),
          sub: 'Enquiry submissions',
        },
        {
          label: 'Qualified Leads',
          value: formatNumber(c.qualifiedLeads),
          sub: `${c.qualifiedLeadRate.toFixed(2)}% qualified lead rate`,
        },
        {
          label: 'Cost Per Lead (Blended)',
          value: formatInr(c.blendedCplInr, 2),
          sub: 'Spend ÷ Leads',
        },
        {
          label: 'Cost Per Qualified Lead',
          value: formatInr(c.blendedCpqlInr, 2),
          sub: 'Spend ÷ Qualified leads',
        },
        {
          label: 'Site Visits Booked',
          value: formatNumber(c.siteVisitsBooked),
          sub: 'Booked, not necessarily attended',
        },
      ]
    }

    return [
      {
        label: 'Advertising Spend',
        value: formatInr(activeBrand.adSpendInr),
        sub: `${activeBrand.brand} · 14-day test window`,
      },
      {
        label: 'Impressions',
        value: formatNumber(activeBrand.impressions),
        sub: 'Impressions (not unique reach)',
      },
      {
        label: 'Link Clicks',
        value: formatNumber(activeBrand.linkClicks),
        sub: `${activeBrand.ctrPercent.toFixed(2)}% CTR · ${formatInr(activeBrand.cpcInr, 2)} CPC`,
      },
      {
        label: 'Leads',
        value: formatNumber(activeBrand.leads),
        sub: 'Enquiry submissions',
      },
      {
        label: 'Qualified Leads',
        value: formatNumber(activeBrand.qualifiedLeads),
        sub: `${activeBrand.qualifiedLeadRate.toFixed(2)}% of leads qualified`,
      },
      {
        label: 'Cost Per Lead (CPL)',
        value: formatInr(activeBrand.cplInr, 2),
        sub: 'Spend ÷ Leads',
      },
      {
        label: 'Cost Per Qualified Lead',
        value: formatInr(activeBrand.costPerQualifiedLeadInr, 2),
        sub: 'Spend ÷ Qualified leads',
      },
      {
        label: 'Site Visits Booked',
        value: formatNumber(activeBrand.siteVisitsBooked),
        sub: 'Booked, not necessarily attended',
      },
    ]
  }, [activeBrand, dataset.combined])

  const maxLeads = Math.max(...dataset.brands.map((b) => b.leads))
  const maxCpql = Math.max(...dataset.brands.map((b) => b.costPerQualifiedLeadInr))
  const maxVisits = Math.max(...dataset.brands.map((b) => b.siteVisitsBooked))

  return (
    <section id="performance" data-reveal className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#155EEF]">
              Combined Performance Dashboard
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#111827]">
              Campaign performance, measured through to booked visits.
            </h2>
            <p className="mt-3 text-[15px] text-[#667085]">
              {dataset.periodLabel} · Driven directly from <code className="font-mono text-[13px] bg-[#F7F9FC] px-1.5 py-0.5 rounded border border-[#E7EAF0]">illustrative_dashboard_data.csv</code>.
            </p>
          </div>

          {/* Interactive Brand Filter */}
          <div
            role="tablist"
            aria-label="Filter dashboard by brand"
            className="inline-flex flex-wrap p-1 rounded-full bg-[#F7F9FC] border border-[#E7EAF0]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedBrandId === 'all'}
              onClick={() => setSelectedBrandId('all')}
              className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                selectedBrandId === 'all'
                  ? 'bg-[#155EEF] text-white shadow-xs'
                  : 'text-[#667085] hover:text-[#111827]'
              }`}
            >
              All Brands
            </button>
            {dataset.brands.map((b) => {
              const selected = selectedBrandId === b.id
              return (
                <button
                  key={b.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedBrandId(b.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                    selected
                      ? 'bg-[#155EEF] text-white shadow-xs'
                      : 'text-[#667085] hover:text-[#111827]'
                  }`}
                >
                  {b.brand}
                </button>
              )
            })}
          </div>
        </div>

        {/* Prominent Persistent Disclosure */}
        <div
          role="note"
          className="rounded-2xl bg-[#FFF8E6] border border-[#F5DF9A] px-5 py-4 mb-8 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-[#B7791F] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-[13.5px] text-[#744210] leading-relaxed">
            <strong className="font-semibold text-[#111827]">{dataset.disclosure}</strong>{' '}
            {dataset.methodologyNote}
          </div>
        </div>

        {/* 8 KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {kpiCards.map((kpi) => (
            <div
              key={kpi.label}
              className="apple-card rounded-2xl p-5 flex flex-col justify-between"
            >
              <span className="text-[12px] font-medium text-[#667085]">{kpi.label}</span>
              <span className="mt-2 text-[26px] sm:text-[30px] font-semibold tracking-[-0.03em] text-[#111827] tabular-nums">
                {kpi.value}
              </span>
              <span className="mt-1.5 text-[11.5px] text-[#667085]">{kpi.sub}</span>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-12 gap-6 mb-8">
          {/* Chart 1: Interactive Brand Comparison Chart */}
          <div className="lg:col-span-7 apple-card rounded-[24px] p-6 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="text-[18px] font-semibold text-[#111827] tracking-tight">
                  Brand Comparison Chart
                </h3>
                <p className="text-[12.5px] text-[#667085]">
                  Hover or click any brand column to inspect exact figures.
                </p>
              </div>

              <div className="inline-flex p-1 rounded-full bg-[#F7F9FC] border border-[#E7EAF0] self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setChartMetric('leadsVsQualified')}
                  className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors ${
                    chartMetric === 'leadsVsQualified'
                      ? 'bg-white text-[#111827] shadow-xs'
                      : 'text-[#667085]'
                  }`}
                >
                  Leads & Qualified
                </button>
                <button
                  type="button"
                  onClick={() => setChartMetric('costEfficiency')}
                  className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors ${
                    chartMetric === 'costEfficiency'
                      ? 'bg-white text-[#111827] shadow-xs'
                      : 'text-[#667085]'
                  }`}
                >
                  CPL & CPQL
                </button>
                <button
                  type="button"
                  onClick={() => setChartMetric('visits')}
                  className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors ${
                    chartMetric === 'visits'
                      ? 'bg-white text-[#111827] shadow-xs'
                      : 'text-[#667085]'
                  }`}
                >
                  Visits Booked
                </button>
              </div>
            </div>

            {/* Chart Stage */}
            <div className="h-[250px] pt-6 pb-2 px-2 flex items-end justify-around gap-4 border-b border-[#E7EAF0]">
              {dataset.brands.map((brand) => {
                const isDimmed = selectedBrandId !== 'all' && selectedBrandId !== brand.id
                const isHovered = hoveredBarId === brand.id

                if (chartMetric === 'leadsVsQualified') {
                  const leadHeightPct = Math.round((brand.leads / maxLeads) * 100)
                  const qualHeightPct = Math.round((brand.qualifiedLeads / maxLeads) * 100)
                  return (
                    <div
                      key={brand.id}
                      onMouseEnter={() => setHoveredBarId(brand.id)}
                      onMouseLeave={() => setHoveredBarId(null)}
                      onClick={() =>
                        setSelectedBrandId((prev) => (prev === brand.id ? 'all' : brand.id))
                      }
                      className={`flex-1 flex flex-col items-center cursor-pointer transition-opacity ${
                        isDimmed ? 'opacity-35' : 'opacity-100'
                      }`}
                    >
                      <div className="w-full max-w-[120px] h-[185px] flex items-end justify-center gap-2 relative">
                        {isHovered && (
                          <div className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-[#111827] text-white text-[11px] font-mono shadow-md z-10">
                            {brand.leads} leads · {brand.qualifiedLeads} qual ({brand.qualifiedLeadRate.toFixed(1)}%)
                          </div>
                        )}
                        <div className="flex flex-col items-center flex-1 h-full justify-end">
                          <span className="text-[11px] font-mono text-[#667085] mb-1 tabular-nums">
                            {brand.leads}
                          </span>
                          <div
                            className="w-full rounded-t-lg bg-[#93B4FA] transition-all duration-300"
                            style={{ height: `${Math.max(leadHeightPct, 12)}%` }}
                          />
                        </div>
                        <div className="flex flex-col items-center flex-1 h-full justify-end">
                          <span className="text-[11px] font-mono font-semibold text-[#155EEF] mb-1 tabular-nums">
                            {brand.qualifiedLeads}
                          </span>
                          <div
                            className="w-full rounded-t-lg bg-[#155EEF] transition-all duration-300"
                            style={{ height: `${Math.max(qualHeightPct, 12)}%` }}
                          />
                        </div>
                      </div>
                      <span className="mt-3 text-[12.5px] font-medium text-[#111827] text-center">
                        {brand.brand}
                      </span>
                    </div>
                  )
                }

                if (chartMetric === 'costEfficiency') {
                  const cplPct = Math.round((brand.cplInr / maxCpql) * 100)
                  const cpqlPct = Math.round((brand.costPerQualifiedLeadInr / maxCpql) * 100)
                  return (
                    <div
                      key={brand.id}
                      onMouseEnter={() => setHoveredBarId(brand.id)}
                      onMouseLeave={() => setHoveredBarId(null)}
                      onClick={() =>
                        setSelectedBrandId((prev) => (prev === brand.id ? 'all' : brand.id))
                      }
                      className={`flex-1 flex flex-col items-center cursor-pointer transition-opacity ${
                        isDimmed ? 'opacity-35' : 'opacity-100'
                      }`}
                    >
                      <div className="w-full max-w-[120px] h-[185px] flex items-end justify-center gap-2 relative">
                        {isHovered && (
                          <div className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-[#111827] text-white text-[11px] font-mono shadow-md z-10">
                            CPL {formatInr(brand.cplInr, 0)} · CPQL {formatInr(brand.costPerQualifiedLeadInr, 0)}
                          </div>
                        )}
                        <div className="flex flex-col items-center flex-1 h-full justify-end">
                          <span className="text-[11px] font-mono text-[#667085] mb-1 tabular-nums">
                            ₹{Math.round(brand.cplInr)}
                          </span>
                          <div
                            className="w-full rounded-t-lg bg-[#FFC928] transition-all duration-300"
                            style={{ height: `${Math.max(cplPct, 12)}%` }}
                          />
                        </div>
                        <div className="flex flex-col items-center flex-1 h-full justify-end">
                          <span className="text-[11px] font-mono font-semibold text-[#155EEF] mb-1 tabular-nums">
                            ₹{Math.round(brand.costPerQualifiedLeadInr)}
                          </span>
                          <div
                            className="w-full rounded-t-lg bg-[#155EEF] transition-all duration-300"
                            style={{ height: `${Math.max(cpqlPct, 12)}%` }}
                          />
                        </div>
                      </div>
                      <span className="mt-3 text-[12.5px] font-medium text-[#111827] text-center">
                        {brand.brand}
                      </span>
                    </div>
                  )
                }

                const visitsPct = Math.round((brand.siteVisitsBooked / maxVisits) * 100)
                return (
                  <div
                    key={brand.id}
                    onMouseEnter={() => setHoveredBarId(brand.id)}
                    onMouseLeave={() => setHoveredBarId(null)}
                    onClick={() =>
                      setSelectedBrandId((prev) => (prev === brand.id ? 'all' : brand.id))
                    }
                    className={`flex-1 flex flex-col items-center cursor-pointer transition-opacity ${
                      isDimmed ? 'opacity-35' : 'opacity-100'
                    }`}
                  >
                    <div className="w-full max-w-[90px] h-[185px] flex items-end justify-center relative">
                      <div className="flex flex-col items-center w-full h-full justify-end">
                        <span className="text-[12px] font-mono font-semibold text-[#155EEF] mb-1 tabular-nums">
                          {brand.siteVisitsBooked} visits
                        </span>
                        <div
                          className="w-full rounded-t-xl bg-[#155EEF] transition-all duration-300"
                          style={{ height: `${Math.max(visitsPct, 14)}%` }}
                        />
                      </div>
                    </div>
                    <span className="mt-3 text-[12.5px] font-medium text-[#111827] text-center">
                      {brand.brand}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Legend */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#667085]">
              <div className="flex items-center gap-4">
                {chartMetric === 'leadsVsQualified' && (
                  <>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-xs bg-[#93B4FA]" /> Total Leads
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-xs bg-[#155EEF]" /> Qualified Leads
                    </span>
                  </>
                )}
                {chartMetric === 'costEfficiency' && (
                  <>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-xs bg-[#FFC928]" /> CPL (INR)
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-xs bg-[#155EEF]" /> Cost Per Qualified Lead (INR)
                    </span>
                  </>
                )}
                {chartMetric === 'visits' && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#155EEF]" /> Site Visits Booked
                  </span>
                )}
              </div>
              <span className="text-[11px] font-mono">Illustrative sample data</span>
            </div>
          </div>

          {/* Chart 2: Spend Allocation & Funnel Conversion Efficiency */}
          <div className="lg:col-span-5 apple-card rounded-[24px] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <h3 className="text-[18px] font-semibold text-[#111827] tracking-tight">
                Qualification & Visit Conversion
              </h3>
              <p className="mt-1 text-[12.5px] text-[#667085]">
                Comparison of qualified lead share and booked visits across all three hypothetical campaigns.
              </p>

              <div className="mt-6 space-y-5">
                {dataset.brands.map((brand) => {
                  const isDimmed = selectedBrandId !== 'all' && selectedBrandId !== brand.id
                  const visitShare = brand.qualifiedLeads > 0
                    ? (brand.siteVisitsBooked / brand.qualifiedLeads) * 100
                    : 0
                  return (
                    <div
                      key={brand.id}
                      className={`p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] transition-opacity ${
                        isDimmed ? 'opacity-40' : 'opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-semibold text-[#111827]">
                          {brand.brand}
                        </span>
                        <span className="text-[12px] font-mono text-[#155EEF] font-semibold tabular-nums">
                          {formatInr(brand.adSpendInr)} spend
                        </span>
                      </div>

                      <div className="mt-3 space-y-2">
                        <div>
                          <div className="flex justify-between text-[12px] text-[#475467] mb-1">
                            <span>Qualified Lead Rate ({brand.qualifiedLeads}/{brand.leads})</span>
                            <span className="font-mono tabular-nums">
                              {brand.qualifiedLeadRate.toFixed(2)}%
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-[#E7EAF0] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#155EEF]"
                              style={{ width: `${brand.qualifiedLeadRate}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-[12px] text-[#475467] mb-1">
                            <span>Booked Visits from Qualified ({brand.siteVisitsBooked}/{brand.qualifiedLeads})</span>
                            <span className="font-mono tabular-nums">{visitShare.toFixed(1)}%</span>
                          </div>
                          <div className="h-2 rounded-full bg-[#E7EAF0] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#FFC928]"
                              style={{ width: `${visitShare}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E7EAF0] flex items-start gap-2 text-[12px] text-[#667085]">
              <Info className="w-4 h-4 text-[#155EEF] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Site visits reflect bookings only; attendance, sales, and revenue are excluded because no live outcome data exists.
              </span>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="apple-card rounded-[24px] overflow-hidden mb-6">
          <div className="px-6 py-5 border-b border-[#E7EAF0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-[18px] font-semibold text-[#111827] tracking-tight">
                Brand Comparison Table
              </h3>
              <p className="text-[12.5px] text-[#667085]">
                Complete metric matrix sourced from <span className="font-mono">illustrative_dashboard_data.csv</span>.
              </p>
            </div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#926200] bg-[#FFF8E6] border border-[#F5DF9A] px-2.5 py-1 rounded-full self-start sm:self-auto">
              Sample figures only
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAFBFD] border-b border-[#E7EAF0] text-[12px] font-semibold text-[#667085]">
                  <th className="py-3.5 px-6">Metric</th>
                  {dataset.brands.map((b) => (
                    <th key={b.id} className="py-3.5 px-5 text-right whitespace-nowrap">
                      {b.brand}
                    </th>
                  ))}
                  <th className="py-3.5 px-6 text-right whitespace-nowrap text-[#155EEF]">
                    Combined
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EAF0] text-[13.5px] tabular-nums">
                <tr>
                  <td className="py-3.5 px-6 font-medium text-[#111827]">Ad spend</td>
                  {dataset.brands.map((b) => (
                    <td key={b.id} className="py-3.5 px-5 text-right text-[#475467]">
                      {formatInr(b.adSpendInr)}
                    </td>
                  ))}
                  <td className="py-3.5 px-6 text-right font-semibold text-[#111827]">
                    {formatInr(dataset.combined.adSpendInr)}
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-6 font-medium text-[#111827]">Impressions</td>
                  {dataset.brands.map((b) => (
                    <td key={b.id} className="py-3.5 px-5 text-right text-[#475467]">
                      {formatNumber(b.impressions)}
                    </td>
                  ))}
                  <td className="py-3.5 px-6 text-right font-semibold text-[#111827]">
                    {formatNumber(dataset.combined.impressions)}
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-6 font-medium text-[#111827]">Link clicks</td>
                  {dataset.brands.map((b) => (
                    <td key={b.id} className="py-3.5 px-5 text-right text-[#475467]">
                      {formatNumber(b.linkClicks)}
                    </td>
                  ))}
                  <td className="py-3.5 px-6 text-right font-semibold text-[#111827]">
                    {formatNumber(dataset.combined.linkClicks)}
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-6 font-medium text-[#111827]">CTR</td>
                  {dataset.brands.map((b) => (
                    <td key={b.id} className="py-3.5 px-5 text-right text-[#475467]">
                      {b.ctrPercent.toFixed(2)}%
                    </td>
                  ))}
                  <td className="py-3.5 px-6 text-right font-semibold text-[#111827]">
                    {dataset.combined.ctrPercent.toFixed(2)}%
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-6 font-medium text-[#111827]">CPC</td>
                  {dataset.brands.map((b) => (
                    <td key={b.id} className="py-3.5 px-5 text-right text-[#475467]">
                      {formatInr(b.cpcInr, 2)}
                    </td>
                  ))}
                  <td className="py-3.5 px-6 text-right font-semibold text-[#111827]">
                    {formatInr(dataset.combined.cpcInr, 2)}
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-6 font-medium text-[#111827]">Leads</td>
                  {dataset.brands.map((b) => (
                    <td key={b.id} className="py-3.5 px-5 text-right text-[#475467]">
                      {formatNumber(b.leads)}
                    </td>
                  ))}
                  <td className="py-3.5 px-6 text-right font-semibold text-[#111827]">
                    {formatNumber(dataset.combined.leads)}
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-6 font-medium text-[#111827]">CPL</td>
                  {dataset.brands.map((b) => (
                    <td key={b.id} className="py-3.5 px-5 text-right text-[#475467]">
                      {formatInr(b.cplInr, 2)}
                    </td>
                  ))}
                  <td className="py-3.5 px-6 text-right font-semibold text-[#111827]">
                    {formatInr(dataset.combined.blendedCplInr, 2)}
                  </td>
                </tr>
                <tr className="bg-[#F7F9FC]/60">
                  <td className="py-3.5 px-6 font-semibold text-[#111827]">Qualified leads</td>
                  {dataset.brands.map((b) => (
                    <td key={b.id} className="py-3.5 px-5 text-right font-semibold text-[#155EEF]">
                      {formatNumber(b.qualifiedLeads)}
                    </td>
                  ))}
                  <td className="py-3.5 px-6 text-right font-semibold text-[#155EEF]">
                    {formatNumber(dataset.combined.qualifiedLeads)}
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-6 font-medium text-[#111827]">
                    Cost per qualified lead
                  </td>
                  {dataset.brands.map((b) => (
                    <td key={b.id} className="py-3.5 px-5 text-right text-[#475467]">
                      {formatInr(b.costPerQualifiedLeadInr, 2)}
                    </td>
                  ))}
                  <td className="py-3.5 px-6 text-right font-semibold text-[#111827]">
                    {formatInr(dataset.combined.blendedCpqlInr, 2)}
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-6 font-medium text-[#111827]">Site visits booked</td>
                  {dataset.brands.map((b) => (
                    <td key={b.id} className="py-3.5 px-5 text-right text-[#475467]">
                      {formatNumber(b.siteVisitsBooked)}
                    </td>
                  ))}
                  <td className="py-3.5 px-6 text-right font-semibold text-[#111827]">
                    {formatNumber(dataset.combined.siteVisitsBooked)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Metric Definitions Footnote */}
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] p-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-[#667085]">
          <span className="font-semibold text-[#111827]">Calculation rules:</span>
          {METRIC_DEFINITIONS.map((def) => (
            <span key={def.term}>
              <strong className="text-[#344054]">{def.term}</strong> = {def.formula}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
