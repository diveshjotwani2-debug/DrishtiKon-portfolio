export const FUNNEL_STAGES = [
  {
    id: 'awareness',
    step: '01',
    name: 'Awareness',
    shortDesc: 'Meta Ads · Facebook & Instagram · Impressions & video views',
    widthClass: 'w-full',
    colorHex: '#155EEF',
    whatHappens:
      'Prospective buyers within confirmed serviceable geographies encounter category-specific static, carousel, or 9:16 vertical video concepts inside Housing-compliant Meta placements.',
    brandMapping: [
      'Khatri Estates: Separate hooks for residential plots vs. 3 BHK flats in Bhubaneswar.',
      'Dream Nest: Split residential home-seeker and commercial business-space impressions in Pune.',
      'Key Castle Properties: Lifestyle-led and four-category discovery impressions across Pune & nearby markets.',
    ],
    trackedSignals: ['Impressions', 'Video hook retention (0–3s)', 'Housing Special Ad Category compliance'],
  },
  {
    id: 'interest',
    step: '02',
    name: 'Interest',
    shortDesc: 'Creative engagement · Property exploration · Landing-page visits',
    widthClass: 'w-[92%]',
    colorHex: '#2469E8',
    whatHappens:
      'Interested prospects swipe through 5-frame carousels, watch category comparisons, and click through to the relevant property discovery landing page or Instant Form intro.',
    brandMapping: [
      'Khatri Estates: Swiping between plot vs. 3 BHK frames and reviewing preferred Bhubaneswar corridors.',
      'Dream Nest: Choosing between "A place to live" and "A place to work" category journeys.',
      'Key Castle Properties: Self-selecting across villas, farmhouses, plots, and premium apartments.',
    ],
    trackedSignals: ['Link clicks', 'CTR %', 'CPC (INR)', 'Carousel swipe engagement'],
  },
  {
    id: 'lead-generation',
    step: '03',
    name: 'Lead Generation',
    shortDesc: 'Website form or Instant Form · Capture enquiry & preferences',
    widthClass: 'w-[84%]',
    colorHex: '#3978ED',
    whatHappens:
      'Prospects submit a proportionate enquiry form designed to capture intent without unnecessary friction—balancing completion rate with meaningful buyer context.',
    brandMapping: [
      'Khatri Estates: Name, phone/email, plot vs. 3 BHK, serviceable area, budget band, timeline.',
      'Dream Nest: Separate residential and commercial enquiry fields tailored to each use case.',
      'Key Castle Properties: Property type(s), preferred area, budget band, intended use, and message.',
    ],
    trackedSignals: ['Leads', 'Cost Per Lead (CPL)', 'Form completion consent'],
  },
  {
    id: 'qualification',
    step: '04',
    name: 'Qualification',
    shortDesc: 'Property type · Location · Budget band · Buying timeline',
    widthClass: 'w-[76%]',
    colorHex: '#5088F0',
    whatHappens:
      'Enquiries are screened against serviceable locations, realistic budget alignment, and purchase timeline so sales teams prioritise genuine prospects over vague clicks.',
    brandMapping: [
      'Khatri Estates: Confirming Bhubaneswar serviceable micro-market and plot vs. 3 BHK readiness.',
      'Dream Nest: Validating residential configuration vs. commercial sq. ft. and intended business use.',
      'Key Castle Properties: Clarifying lifestyle priorities before recommending specific options.',
    ],
    trackedSignals: ['Qualified leads', 'Cost per qualified lead (CPQL)', 'Qualified lead rate %'],
  },
  {
    id: 'sales-followup',
    step: '05',
    name: 'Sales Follow-up',
    shortDesc: 'Phone · WhatsApp · Consultation · CRM status',
    widthClass: 'w-[68%]',
    colorHex: '#6B9AF2',
    whatHappens:
      'The sales or advisory team responds promptly via phone or WhatsApp, verifies preferences, shares only accurate/cleared property details, and logs CRM outcomes back to Meta.',
    brandMapping: [
      'Khatri Estates: Prompt advisor callback sharing verified area & property options.',
      'Dream Nest: Category-specific follow-up for residential vs. commercial inquiries.',
      'Key Castle Properties: Discovery-first consultation ("listen first, compare thoughtfully").',
    ],
    trackedSignals: ['Response time', 'Calls connected', 'Consultations booked', 'CRM status'],
  },
  {
    id: 'property-visit',
    step: '06',
    name: 'Property Visit',
    shortDesc: 'Site visit / viewing · Track booked viewings & next steps',
    widthClass: 'w-[60%]',
    colorHex: '#155EEF',
    whatHappens:
      'Qualified prospects progress from consultation to a scheduled site visit or property viewing—completing the feedback loop from Meta ad spend to real-world buyer intent.',
    brandMapping: [
      'Khatri Estates: Scheduled Bhubaneswar plot inspection or 3 BHK apartment walkthrough.',
      'Dream Nest: Booked residential viewing or commercial premises walkthrough in Pune.',
      'Key Castle Properties: Curated viewing itinerary across shortlisted property styles.',
    ],
    trackedSignals: ['Site visits booked', 'Visit attendance tracking (when recorded)', 'Offline CRM feedback'],
  },
]
