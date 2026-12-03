import rawCsv from '../data/illustrative_dashboard_data.csv?raw'

/**
 * Parses the single-source-of-truth CSV from 04_Shared_Assets/illustrative_dashboard_data.csv
 * and derives combined totals matching dashboard_notes.md calculation rules.
 */
export function getDashboardDataset() {
  const lines = rawCsv
    .trim()
    .split(/\r?\n/)
    .filter(Boolean)

  const [, ...rows] = lines

  const brands = rows.map((line) => {
    const [
      brand,
      adSpendInr,
      impressions,
      linkClicks,
      ctrPercent,
      cpcInr,
      leads,
      cplInr,
      qualifiedLeads,
      costPerQualifiedLeadInr,
      siteVisitsBooked,
    ] = line.split(',').map((cell) => cell.trim())

    const spend = Number(adSpendInr)
    const imp = Number(impressions)
    const clicks = Number(linkClicks)
    const leadCount = Number(leads)
    const qualifiedCount = Number(qualifiedLeads)
    const visits = Number(siteVisitsBooked)

    return {
      id: brand.toLowerCase().replace(/\s+/g, '-'),
      brand,
      adSpendInr: spend,
      impressions: imp,
      linkClicks: clicks,
      ctrPercent: Number(ctrPercent),
      cpcInr: Number(cpcInr),
      leads: leadCount,
      cplInr: Number(cplInr),
      qualifiedLeads: qualifiedCount,
      costPerQualifiedLeadInr: Number(costPerQualifiedLeadInr),
      siteVisitsBooked: visits,
      qualifiedLeadRate: leadCount > 0 ? (qualifiedCount / leadCount) * 100 : 0,
    }
  })

  const totals = brands.reduce(
    (acc, item) => ({
      adSpendInr: acc.adSpendInr + item.adSpendInr,
      impressions: acc.impressions + item.impressions,
      linkClicks: acc.linkClicks + item.linkClicks,
      leads: acc.leads + item.leads,
      qualifiedLeads: acc.qualifiedLeads + item.qualifiedLeads,
      siteVisitsBooked: acc.siteVisitsBooked + item.siteVisitsBooked,
    }),
    {
      adSpendInr: 0,
      impressions: 0,
      linkClicks: 0,
      leads: 0,
      qualifiedLeads: 0,
      siteVisitsBooked: 0,
    },
  )

  const combined = {
    ...totals,
    ctrPercent: totals.impressions > 0 ? (totals.linkClicks / totals.impressions) * 100 : 0,
    cpcInr: totals.linkClicks > 0 ? totals.adSpendInr / totals.linkClicks : 0,
    blendedCplInr: totals.leads > 0 ? totals.adSpendInr / totals.leads : 0,
    blendedCpqlInr: totals.qualifiedLeads > 0 ? totals.adSpendInr / totals.qualifiedLeads : 0,
    qualifiedLeadRate: totals.leads > 0 ? (totals.qualifiedLeads / totals.leads) * 100 : 0,
  }

  return {
    periodLabel: 'Hypothetical 14-day test window',
    disclosure: 'Illustrative sample data — not actual campaign results.',
    methodologyNote:
      'Entirely illustrative sample data for portfolio demonstration. Not actual campaign delivery, client results, or performance forecasts. Impressions are not unique reach. Site visits are booked, not necessarily attended. No sales, revenue, or ROAS figures are claimed.',
    brands,
    combined,
  }
}

export function formatInr(value, decimals = 0) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-IN').format(value)
}
