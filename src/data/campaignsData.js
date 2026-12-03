export const CAMPAIGNS = [
  {
    id: 'khatri-estates',
    order: '01',
    brand: 'Khatri Estates',
    campaignTitle: 'The Right Plot. The Right Move.',
    location: 'Bhubaneswar',
    focus: 'Residential plots and 3 BHK property enquiries',
    campaignType: 'Location & Property-Type Segmented Lead Generation',
    objectiveSummary: 'Generate relevant residential plot and 3 BHK property enquiries across confirmed Bhubaneswar areas.',
    statusBadge: 'Hypothetical Campaign Concept',
    websiteUrl: 'https://diveshjotwani2-debug.github.io/Khatri-Estates-/',
    websiteNote:
      'Reference website inspected: Bhubaneswar broker agency highlighting residential plots and 3 BHK flats in Phulnakhara, IRC Village/Nayapalli, Sundarpada, and Satyanagar. All listing details and availability require business verification before public advertising.',
    brandContext:
      'Khatri Estates is presented on its website as a Bhubaneswar broker agency helping buyers and sellers. The website highlights residential plots and 3 BHK flats, with visible featured examples in Phulnakhara, IRC Village/Nayapalli, Sundarpada and Satyanagar. The page includes example prices; verify all listing details and availability with the business before using them in public advertising.',
    scenario:
      'The agency wants to attract people actively exploring residential plots or 3 BHK apartments in Bhubaneswar. The campaign positions Khatri Estates as a property-guidance partner that helps people clarify requirements and compare relevant options.',
    businessChallenge:
      'Property enquiries can be vague or poorly matched. People may enquire without a clear location preference, budget range, property type or purchase timeline. The campaign should improve the relevance of enquiries, not simply maximise cheap lead volume.',
    objective: {
      primary: 'Generate relevant property enquiries.',
      secondary: 'Encourage property consultations and site visits.',
      conversionEvent: 'Completed lead form or qualified website enquiry.',
    },
    audienceAndGeography: {
      geography: 'Bhubaneswar and only the serviceable areas confirmed by the business.',
      intentGroups: ['Residential plot exploration', '3 BHK apartment exploration'],
      pathNote: 'Use separate creative paths for plots and apartments.',
      complianceCaveat:
        "Housing advertising must follow Meta's applicable Special Ad Category rules and local legal requirements. Do not use discriminatory exclusions or prohibited demographic targeting.",
    },
    offerAndPositioning: {
      offer: 'Share your property requirements and receive relevant options from Khatri Estates.',
      positioning: 'Trusted, clear property guidance for buyers and sellers.',
    },
    creativeDirection: [
      'Static A — Plot: "Your future begins with the right plot." Visual: a verified plot/site photograph, location label only after verification, simple CTA.',
      'Static B — Apartment: "More space. More comfort. A better address." Visual: verified 3 BHK interior or exterior; avoid unverified amenity or price claims.',
      'Carousel — Compare your options: 5 frames guiding prospects from intent to area/budget checklist and Khatri Estates enquiry CTA.',
      'Video — From search to site visit: 15–20 seconds, vertical 9:16 with verified property/location shots and clear property-type labels.',
    ],
    adCopy: {
      primaryText:
        'Finding the right property is about more than choosing a location. Share your preferred area, property type and budget with Khatri Estates, and explore options that fit your requirements.',
      headline: 'Find a Property That Fits Your Plans',
      description: 'Explore property opportunities in Bhubaneswar.',
      cta: 'Learn More / Contact Us (select the CTA that matches the destination)',
    },
    metaStructure: [
      { label: 'Campaign', value: 'Leads — Property Enquiries' },
      {
        label: 'Conversion location',
        value: 'Website lead form or Meta Instant Form, selected after checking the website journey and tracking',
      },
      {
        label: 'Ad paths',
        value: 'Plot enquiry and 3 BHK enquiry, separated where budget and data volume permit',
      },
      { label: 'Ads', value: 'Two static concepts, one carousel, one vertical video' },
      { label: 'Optimisation', value: 'Qualified leads and cost per qualified lead, not CPL alone' },
      {
        label: 'Test budget assumption',
        value: '₹1,000/day × 14 days = ₹14,000 (planning assumption only, not a forecast)',
      },
    ],
    leadQualification: {
      fields: [
        'Name',
        'Phone / Email',
        'Property type (Residential plot / 3 BHK)',
        'Preferred serviceable area',
        'Approximate budget band',
        'Purchase timeline',
        'Consent to be contacted',
      ],
      formGuidance: 'Keep the form proportionate and privacy-conscious.',
      followUpProcess:
        'Sales team: contact promptly, confirm requirements, share verified details, record follow-up status and site visit outcome.',
    },
    measurement:
      'Track spend, reach, impressions, link clicks, CTR, CPC, leads, CPL, qualified leads, cost per qualified lead, contact rate, site visits booked and attended. Add CRM/offline conversion feedback where available.',
    risksAndTruthfulness: [
      'Verify property ownership/authority, location, price, availability, specifications and legal disclosures before publishing.',
      'Do not promise appreciation, guaranteed returns, approvals or possession dates unless verified and legally cleared.',
      'All visuals must represent the actual advertised property or be labelled as illustrative.',
      'This is a hypothetical strategy, not a client result.',
    ],
    creatives: {
      staticAds: [
        {
          id: 'khatri-static-plot',
          label: 'Static 01 — Plot',
          eyebrow: 'PLOT DISCOVERY',
          headline: 'Your future begins with the right plot.',
          support: 'Explore residential plot options in Bhubaneswar.',
          cta: 'Share your requirements',
          visualDirection:
            'Use a real, verified site image. Do not use an unrelated luxury-home photograph as if it were the plot.',
          svgPath: `${import.meta.env.BASE_URL}assets/svgs/khatri_plot.svg`,
          accentColor: '#155EEF',
          inkColor: '#102A56',
          motif: 'plot',
        },
        {
          id: 'khatri-static-3bhk',
          label: 'Static 02 — 3 BHK',
          eyebrow: 'APARTMENT DISCOVERY',
          headline: 'More space. More comfort. A better address.',
          support: 'Explore 3 BHK property options in Bhubaneswar.',
          cta: 'Enquire now',
          visualDirection: 'Use the relevant actual property photograph and identify the property accurately.',
          svgPath: `${import.meta.env.BASE_URL}assets/svgs/khatri_apartment.svg`,
          accentColor: '#155EEF',
          inkColor: '#102A56',
          motif: 'apartment',
        },
      ],
      carousel: {
        title: 'Carousel — Compare your options (5 frames)',
        frames: [
          {
            frame: 1,
            headline: 'What are you looking for?',
            caption: 'Brand-led opener introducing guided property discovery with Khatri Estates.',
            tag: 'Opener',
          },
          {
            frame: 2,
            headline: 'A residential plot?',
            caption: 'Verified plot/site visual in confirmed Bhubaneswar corridors.',
            tag: 'Residential Plots',
          },
          {
            frame: 3,
            headline: 'A 3 BHK apartment?',
            caption: 'Verified 3 BHK apartment visual tailored for family living.',
            tag: '3 BHK Flats',
          },
          {
            frame: 4,
            headline: 'Your area. Your budget. Your priorities.',
            caption: 'Simple requirement checklist to filter mismatched enquiries early.',
            tag: 'Qualification Checklist',
          },
          {
            frame: 5,
            headline: "Let's find the right option.",
            caption: 'Khatri Estates brand lock-up + direct enquiry CTA.',
            tag: 'Enquiry CTA',
          },
        ],
      },
      video: {
        title: 'Video Storyboard — From search to site visit',
        duration: '15–20 seconds',
        aspect: '9:16 Vertical',
        productionNote: 'Use only licensed/owned footage. No fabricated drone footage presented as a real listing.',
        scenes: [
          {
            time: '0–3s',
            role: 'Hook',
            onScreenText: 'Still searching for the right property?',
            visualNote: 'Fast but calm opening shot establishing Bhubaneswar property search context.',
          },
          {
            time: '3–7s',
            role: 'Plot Path',
            onScreenText: 'Residential Plots · Verified Locations',
            visualNote: 'Verified plot/property footage with clear text label for property type.',
          },
          {
            time: '7–12s',
            role: 'Apartment Path',
            onScreenText: 'Compare options that fit your requirements.',
            visualNote: 'Second verified property/location showcase (3 BHK apartment).',
          },
          {
            time: '12–16s',
            role: 'Brand Lock-up',
            onScreenText: 'Khatri Estates | Bhubaneswar',
            visualNote: 'Clean brand identity card reinforcing trusted guidance.',
          },
          {
            time: '16–20s',
            role: 'Close / CTA',
            onScreenText: "Tell us what you're looking for.",
            visualNote: 'Direct Enquire CTA aligned with lead form preferences.',
          },
        ],
      },
    },
  },
  {
    id: 'dream-nest',
    order: '02',
    brand: 'Dream Nest',
    campaignTitle: 'Find Your Space in Pune.',
    location: 'Pune',
    focus: 'Residential and commercial property discovery',
    campaignType: 'Split-Category Residential & Commercial Lead Generation',
    objectiveSummary: 'Generate and track residential and commercial property enquiries separately in Pune.',
    statusBadge: 'Hypothetical Campaign Concept',
    websiteUrl: null,
    websiteNote:
      'Distinct Pune demo brand ("More Than Properties. A Place to Belong."). Source caveat: the Shopify URL supplied in the handoff currently displays Key Castle Properties, not Dream Nest, so Key Castle content is kept strictly separate.',
    brandContext:
      'Dream Nest Real Estate and Properties was developed as a Pune-focused demo brand. The earlier concept uses the tagline "More Than Properties. A Place to Belong." and a royal-blue/white visual direction. The project concepts previously explored include Skyline Residences, The Green Villas, Riverdale Heights and West End Business Hub. Treat these as fictional portfolio concepts unless the owner verifies otherwise.',
    scenario:
      'Dream Nest wants to help people in Pune discover residential homes and commercial spaces. The campaign separates residential and commercial intent rather than mixing both in one ad journey.',
    businessChallenge:
      'A home seeker and a business owner have different requirements. A generic property ad may attract the wrong enquiry type. Dream Nest needs clear category-led discovery and a relevant follow-up experience.',
    objective: {
      primary: 'Generate residential and commercial property enquiries, tracked separately.',
      secondary: 'Encourage project exploration and property viewings.',
      conversionEvent: 'Residential or commercial enquiry form submission.',
    },
    audienceAndGeography: {
      geography: 'Pune and only confirmed serviceable areas.',
      intentGroups: [
        'Residential intent: people exploring a home, apartment or villa',
        'Commercial intent: people exploring office or business premises',
      ],
      pathNote: 'Split campaigns/ad paths by property category.',
      complianceCaveat:
        "Follow Meta's applicable Housing Special Ad Category rules. Do not use prohibited demographic or discriminatory targeting.",
    },
    offerAndPositioning: {
      offer: 'Tell Dream Nest what kind of space you need and explore relevant options.',
      positioning: 'A more organised, guided way to discover residential and commercial spaces in Pune.',
    },
    creativeDirection: [
      'Static A — Residential: "Your next chapter starts here." Show an authentic/approved residential visual with royal-blue/white identity.',
      'Static B — Commercial: "Give your business the right space." Show an authentic/approved modern office/commercial visual with clean grid and strong typography.',
      'Carousel — Two kinds of space: 5 frames guiding prospects from "Every space has a purpose" through residential vs. commercial categories.',
      'Video — What space are you looking for?: 15–20 seconds, vertical. Opens with residential, transitions to commercial, then two clear category tiles and Dream Nest reveal.',
    ],
    adCopy: {
      primaryText:
        'Looking for a home or a space for your next business move? Explore residential and commercial property opportunities in Pune with Dream Nest. Tell us what you need, and start with the right category.',
      headline: 'Find Your Space in Pune',
      description: 'Explore property options that match your requirements.',
      cta: 'Learn More',
    },
    metaStructure: [
      { label: 'Campaign A', value: 'Residential property enquiries' },
      { label: 'Campaign B', value: 'Commercial property enquiries' },
      { label: 'Conversion location', value: 'Relevant category landing page or Instant Form' },
      { label: 'Creative sets', value: 'Residential and commercial remain separate' },
      { label: 'Optimisation', value: 'Cost per qualified enquiry by category' },
      {
        label: 'Test budget assumption',
        value: '₹1,200/day × 14 days = ₹16,800 total, split between the two campaigns (not a forecast)',
      },
    ],
    leadQualification: {
      fields: [
        'Residential form: Preferred configuration/property type, preferred area, budget band, purchase timeline',
        'Commercial form: Type of space, preferred area, approximate area requirement, budget band, intended use, timeline',
      ],
      formGuidance: 'Collect only information needed to respond.',
      followUpProcess:
        'Route residential vs. commercial enquiries to separate category follow-up workflows and track calls connected and viewings booked.',
    },
    measurement:
      'Track each category separately: spend, impressions, clicks, CTR, CPC, leads, CPL, qualified leads, cost per qualified lead, calls connected, viewings booked and attended.',
    risksAndTruthfulness: [
      'The named project concepts (Skyline Residences, The Green Villas, Riverdale Heights, West End Business Hub) are fictional unless verified.',
      'Do not invent property prices, addresses, amenities, approvals, builder names or availability.',
      'Do not display old Dream Nest contact details without reconfirming they are current and authorised.',
      'Label all concept visuals and projected figures as illustrative.',
    ],
    creatives: {
      staticAds: [
        {
          id: 'dreamnest-static-residential',
          label: 'Static 01 — Residential',
          eyebrow: 'PROPERTY DISCOVERY · RESIDENTIAL',
          headline: 'Your next chapter starts here.',
          support: 'Explore residential property options in Pune.',
          cta: 'Explore homes',
          visualDirection:
            'Calm, aspirational residential architecture; royal-blue/white identity; keep project facts editable and verified.',
          svgPath: `${import.meta.env.BASE_URL}assets/svgs/dreamnest_discovery.svg`,
          accentColor: '#1749B8',
          inkColor: '#11264A',
          motif: 'residential',
        },
        {
          id: 'dreamnest-static-commercial',
          label: 'Static 02 — Commercial',
          eyebrow: 'TWO-CATEGORY CAMPAIGN · COMMERCIAL',
          headline: 'Give your business the right space.',
          support: 'Explore commercial property opportunities in Pune.',
          cta: 'Explore spaces',
          visualDirection: 'Modern office/commercial building, clean grid, strong typography.',
          svgPath: `${import.meta.env.BASE_URL}assets/svgs/dreamnest_categories.svg`,
          accentColor: '#1749B8',
          inkColor: '#11264A',
          motif: 'commercial',
        },
      ],
      carousel: {
        title: 'Carousel — Two kinds of space (5 frames)',
        frames: [
          {
            frame: 1,
            headline: 'Every space has a purpose.',
            caption: 'Brand introduction establishing purposeful property discovery in Pune.',
            tag: 'Brand Intro',
          },
          {
            frame: 2,
            headline: 'Looking for a home?',
            caption: 'Residential category spotlight for home buyers.',
            tag: 'Residential',
          },
          {
            frame: 3,
            headline: 'Exploring an apartment or villa?',
            caption: 'Curated residential configurations matched to lifestyle requirements.',
            tag: 'Apartments & Villas',
          },
          {
            frame: 4,
            headline: 'Need a space for business?',
            caption: 'Dedicated commercial category path for offices and business hubs.',
            tag: 'Commercial',
          },
          {
            frame: 5,
            headline: 'Find your space in Pune.',
            caption: 'Dream Nest enquiry CTA routing to the selected category.',
            tag: 'Enquiry CTA',
          },
        ],
      },
      video: {
        title: 'Video Storyboard — What space are you looking for?',
        duration: '15–20 seconds',
        aspect: '9:16 Vertical',
        productionNote: 'Use actual approved media or clearly illustrative concept imagery.',
        scenes: [
          {
            time: '0–3s',
            role: 'Hook',
            onScreenText: 'What kind of space are you looking for?',
            visualNote: 'Clean architectural split-frame opener posing the core category question.',
          },
          {
            time: '3–7s',
            role: 'Residential',
            onScreenText: 'Residential',
            visualNote: 'Calm residential architecture footage paired with clear Residential label.',
          },
          {
            time: '7–11s',
            role: 'Commercial',
            onScreenText: 'Commercial',
            visualNote: 'Modern commercial building footage paired with clear Commercial label.',
          },
          {
            time: '11–15s',
            role: 'Category Split',
            onScreenText: 'A place to live / A place to work',
            visualNote: 'Two clean category tiles highlighting separated buyer journeys.',
          },
          {
            time: '15–20s',
            role: 'Brand Reveal',
            onScreenText: 'Dream Nest · Find Your Space in Pune',
            visualNote: 'Dream Nest logo lock-up and category discovery CTA.',
          },
        ],
      },
    },
  },
  {
    id: 'key-castle',
    order: '03',
    brand: 'Key Castle Properties',
    campaignTitle: 'Find a Place That Feels Like Yours.',
    location: 'Pune & surrounding markets',
    focus: 'Personalised discovery of villas, bungalows, farmhouses, plots and apartments',
    campaignType: 'Consultative Multi-Category Discovery',
    objectiveSummary:
      'Attract exploratory buyers to share preferences for personalised discovery consultations and viewings.',
    statusBadge: 'Hypothetical Campaign Concept',
    websiteUrl: 'https://n1u0zt-yq.myshopify.com/',
    websiteNote:
      'Reference website inspected: Pune & surrounding-markets property discovery/advisory covering villas/bungalows, farmhouses/second homes, plots, and premium apartments. The site explicitly states featured entries are demo entries with concept imagery.',
    brandContext:
      'The supplied Key Castle Properties website describes a Pune and surrounding-markets property discovery/advisory business. It highlights homes, villas, bungalows, farmhouses, plots and apartments, with personalised discovery, thoughtful exploration and clear communication. The site explicitly states that featured entries are demo entries and not real listings.',
    scenario:
      'Key Castle wants to attract people who are still exploring what type of property best suits their needs. Rather than pushing one listing, the campaign invites them to describe their preferences and begin a guided discovery conversation.',
    businessChallenge:
      'People may not know which property category or location to choose. A conventional listing ad may be too narrow. Key Castle can differentiate through a discovery-first enquiry process.',
    objective: {
      primary: 'Generate personalised property discovery enquiries.',
      secondary: 'Book discovery consultations and relevant property viewings.',
      conversionEvent: 'Completed enquiry with property preference details.',
    },
    audienceAndGeography: {
      geography: 'Pune and surrounding areas actually served by Key Castle.',
      intentGroups: [
        'Villas & bungalows',
        'Farmhouses & second homes',
        'Residential plots',
        'Premium apartments',
      ],
      pathNote: 'Use separate creative themes by property category where practical.',
      complianceCaveat:
        "Housing ads must follow Meta's applicable Special Ad Category restrictions and local law.",
    },
    offerAndPositioning: {
      offer: 'Tell us what you are looking for and explore suitable options with personalised guidance.',
      positioning: 'Listen first, explain clearly, compare thoughtfully; not a hard-sell listing feed.',
    },
    creativeDirection: [
      'Static A — Lifestyle: "Not just a property. Your kind of place." Illustrative lifestyle image, clearly marked concept if not an actual listing.',
      'Static B — Category discovery: "Villa, farmhouse, plot or apartment?" Four-tile property category composition with consistent imagery.',
      'Carousel — Your kind of place: 5 frames spanning lifestyle opener, villas & bungalows, farmhouses & second homes, residential plots, and premium apartments + CTA.',
      'Video — What does your ideal place look like?: 15–20 seconds vertical showcasing four property styles, transitioning to a simple preference form and Key Castle close.',
    ],
    adCopy: {
      primaryText:
        'A villa with open spaces? A peaceful farmhouse? A premium apartment or a residential plot? Your property search should begin with what matters to you. Tell Key Castle Properties what you are looking for and explore options with personalised guidance.',
      headline: 'Your Search. Your Preferences. Your Space.',
      description: 'Begin your personalised property search.',
      cta: 'Contact Us',
    },
    metaStructure: [
      { label: 'Campaign', value: 'Leads — Property Discovery' },
      { label: 'Conversion location', value: 'Website enquiry form or Instant Form' },
      { label: 'Ad themes', value: 'Lifestyle-led, category-led and consultation-led' },
      { label: 'Ad sets', value: 'Permitted serviceable geography and creative tests' },
      { label: 'Optimisation', value: 'Qualified discovery enquiries and consultation bookings' },
      {
        label: 'Test budget assumption',
        value: '₹1,000/day × 14 days = ₹14,000 (planning assumption only, not a forecast)',
      },
    ],
    leadQualification: {
      fields: [
        'Name',
        'Contact',
        'Property type(s)',
        'Preferred location',
        'Budget band',
        'Intended use',
        'Purchase timeline',
        'Message',
      ],
      formGuidance: 'Ask only what the team needs to recommend next steps.',
      followUpProcess:
        'Advisory team reviews preference profile, conducts a personalised discovery call, and curates relevant property viewings.',
    },
    measurement:
      'Track lead volume and quality, cost per qualified lead, response time, consultations booked, property viewings booked/attended and eventual outcomes if the sales team records them.',
    risksAndTruthfulness: [
      'The current site marks its listings as demo entries and its imagery as concept imagery. Keep that disclosure.',
      'Do not invent addresses, prices, inventory, amenities or availability.',
      'Do not imply that concept images depict a specific Key Castle property.',
    ],
    creatives: {
      staticAds: [
        {
          id: 'keycastle-static-lifestyle',
          label: 'Static 01 — Lifestyle',
          eyebrow: 'LIFESTYLE-LED DISCOVERY',
          headline: 'Not just a property. Your kind of place.',
          support: 'Explore homes, villas, plots and more with personalised guidance.',
          cta: "Tell us what you're looking for",
          visualDirection:
            'One premium lifestyle/property image; label it as concept imagery if it is not an actual listing.',
          svgPath: `${import.meta.env.BASE_URL}assets/svgs/keycastle_lifestyle.svg`,
          accentColor: '#1C4B80',
          inkColor: '#172B45',
          motif: 'lifestyle',
        },
        {
          id: 'keycastle-static-categories',
          label: 'Static 02 — Category Discovery',
          eyebrow: 'CATEGORY DISCOVERY',
          headline: 'Villa, farmhouse, plot or apartment?',
          support: 'Start with the kind of place that feels right.',
          cta: 'Explore options',
          visualDirection: 'Four clean category panels, consistent photography and clear labels.',
          svgPath: `${import.meta.env.BASE_URL}assets/svgs/keycastle_categories.svg`,
          accentColor: '#1C4B80',
          inkColor: '#172B45',
          motif: 'four-grid',
        },
      ],
      carousel: {
        title: 'Carousel — Your kind of place (5 frames)',
        frames: [
          {
            frame: 1,
            headline: 'What does your ideal place look like?',
            caption: 'Lifestyle-led opening inviting buyers to start from personal priorities.',
            tag: 'Lifestyle Opener',
          },
          {
            frame: 2,
            headline: 'Villas & bungalows',
            caption: 'Category imagery highlighting spacious independent living.',
            tag: 'Villas & Bungalows',
          },
          {
            frame: 3,
            headline: 'Farmhouses & second homes',
            caption: 'Category imagery for weekend retreats and open landscapes.',
            tag: 'Farmhouses',
          },
          {
            frame: 4,
            headline: 'Residential plots & premium apartments',
            caption: 'Category imagery for land-first builders and apartment seekers.',
            tag: 'Plots & Apartments',
          },
          {
            frame: 5,
            headline: "Tell us what you're looking for.",
            caption: 'Key Castle Properties enquiry CTA for personalised guidance.',
            tag: 'Enquiry CTA',
          },
        ],
      },
      video: {
        title: 'Video Storyboard — What does your ideal place look like?',
        duration: '15–20 seconds',
        aspect: '9:16 Vertical',
        productionNote: 'Use concept-image disclosure where applicable.',
        scenes: [
          {
            time: '0–3s',
            role: 'Hook',
            onScreenText: 'What does your ideal place look like?',
            visualNote: 'Reflective architectural opening introducing discovery-first framing.',
          },
          {
            time: '3–6s',
            role: 'Category 1',
            onScreenText: 'Villas & Bungalows',
            visualNote: 'Villa/bungalow concept visual with clean label.',
          },
          {
            time: '6–9s',
            role: 'Category 2',
            onScreenText: 'Farmhouses & Second Homes',
            visualNote: 'Farmhouse/second-home concept visual with calm pacing.',
          },
          {
            time: '9–12s',
            role: 'Category 3',
            onScreenText: 'Residential Plots',
            visualNote: 'Plot visual highlighting flexibility and future build potential.',
          },
          {
            time: '12–15s',
            role: 'Category 4',
            onScreenText: 'Premium Apartments',
            visualNote: 'Premium apartment visual showcasing modern urban convenience.',
          },
          {
            time: '15–20s',
            role: 'Close / CTA',
            onScreenText: 'Key Castle Properties · Your search. Your preferences. Your space.',
            visualNote: 'Preference prompt transition into Key Castle logo and Contact Us CTA.',
          },
        ],
      },
    },
  },
]
