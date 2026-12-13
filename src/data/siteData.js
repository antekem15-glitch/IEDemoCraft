export const COMPANY = {
  name: 'Liffey Thermal & Renewables Ltd [DEMO]',
  shortName: 'Liffey Thermal [DEMO]',
  tagline: 'Air-to-Water Heat Pumps, Solar PV & Home Heating Engineering across Leinster',
  jurisdiction: 'Republic of Ireland',
  demoBannerText:
    'DEMO WEBSITE: Liffey Thermal & Renewables Ltd is a fictional Irish renewable energy company created to demonstrate an Archetype C conversion architecture. All figures, reviews, CRO numbers, and staff profiles are [DEMO] placeholders.',
  croNumber: 'CRO 000000 [DEMO]',
  vatNumber: 'IE0000000X [DEMO]',
  registeredOffice: 'Unit 14, Naas Road Business Park, Dublin 12, D12 X555, Ireland [DEMO]',
  phoneGeneral: '+353 1 555 0194',
  phoneGeneralHref: 'tel:+35315550194',
  phoneEmergency: '+353 1 555 0199',
  phoneEmergencyHref: 'tel:+35315550199',
  emailGeneral: 'surveys@liffeythermal-demo.ie',
  emailPrivacy: 'privacy@liffeythermal-demo.ie',
  emailAccessibility: 'accessibility@liffeythermal-demo.ie',
  hours: 'Mon to Fri 08:00 to 18:00 · 24/7 Heating Breakdown Dispatch',
  callbackSla: 'Engineer callback within 2 working hours [DEMO SLA]',
  googleRatingDemo: '4.9 / 5',
  reviewCountDemo: '142 sample reviews [DEMO]',
  installCountDemo: '680+ Leinster installations [DEMO]',
  insuranceDemo: 'EUR 6.5M Public & Products Liability [DEMO]',
};

export const ACCREDITATIONS = [
  {
    code: 'SEAI-HP [DEMO]',
    title: 'SEAI Registered Heat Pump Installer',
    detail: 'Sample registration ID HP-00000 [DEMO] for Individual Grant applications.',
  },
  {
    code: 'F-GAS [DEMO]',
    title: 'EPA F-Gas Certified Company',
    detail: 'Certified handling for R290 and R32 monobloc heat pump commissioning [DEMO].',
  },
  {
    code: 'SAFE-EL [DEMO]',
    title: 'Safe Electric RECI Registered',
    detail: 'In-house electrical sign-off for heat pump supplies and Solar PV inverters [DEMO].',
  },
  {
    code: 'QQI-L6 [DEMO]',
    title: 'QQI Level 6 Plumbing & Heating',
    detail: 'Directly employed Leinster heating engineers, zero unvetted subcontracting [DEMO].',
  },
];

export const SERVICE_COUNTIES = [
  {
    id: 'dublin',
    name: 'County Dublin',
    prefixes: ['D01', 'D02', 'D03', 'D04', 'D05', 'D06', 'D6W', 'D07', 'D08', 'D09', 'D10', 'D11', 'D12', 'D13', 'D14', 'D15', 'D16', 'D17', 'D18', 'D20', 'D22', 'D24', 'A94', 'A96', 'K32', 'K34', 'K36', 'K45', 'K56', 'K67', 'K78'],
    hubDistance: 'Dublin 12 Main Depot',
    surveyLeadTime: 'Within 4 working days [DEMO]',
    emergencyResponse: 'Under 4 hours [DEMO]',
    sampleTowns: 'Dundrum, Malahide, Swords, Lucan, Blackrock, Clontarf, Tallaght',
    completedDemo: '340+ installs [DEMO]',
  },
  {
    id: 'wicklow',
    name: 'County Wicklow',
    prefixes: ['A98', 'A63', 'A67', 'Y14'],
    hubDistance: '35 min from Dublin 12 Depot',
    surveyLeadTime: 'Within 5 working days [DEMO]',
    emergencyResponse: 'Under 4 hours [DEMO]',
    sampleTowns: 'Bray, Greystones, Wicklow Town, Arklow, Blessington, Enniskerry',
    completedDemo: '118 installs [DEMO]',
  },
  {
    id: 'kildare',
    name: 'County Kildare',
    prefixes: ['W23', 'W91', 'R51', 'R56', 'R14'],
    hubDistance: '25 min via N7 Corridor',
    surveyLeadTime: 'Within 4 working days [DEMO]',
    emergencyResponse: 'Under 4 hours [DEMO]',
    sampleTowns: 'Naas, Maynooth, Celbridge, Newbridge, Leixlip, Sallins, Kildare Town',
    completedDemo: '112 installs [DEMO]',
  },
  {
    id: 'meath',
    name: 'County Meath',
    prefixes: ['C15', 'A83', 'A84', 'A85', 'A86'],
    hubDistance: '40 min via M3 Corridor',
    surveyLeadTime: 'Within 5 working days [DEMO]',
    emergencyResponse: 'Same-day priority [DEMO]',
    sampleTowns: 'Navan, Ashbourne, Dunboyne, Ratoath, Trim, Dunshaughlin',
    completedDemo: '74 installs [DEMO]',
  },
  {
    id: 'louth',
    name: 'County Louth',
    prefixes: ['A92', 'A91'],
    hubDistance: '50 min via M1 Corridor',
    surveyLeadTime: 'Within 6 working days [DEMO]',
    emergencyResponse: 'Same-day priority [DEMO]',
    sampleTowns: 'Drogheda, Dundalk, Ardee, Blackrock (Louth), Termonfeckin',
    completedDemo: '36 installs [DEMO]',
  },
];

export const SYSTEMS = [
  {
    id: 'air-to-water',
    badge: 'Core Retrofit',
    title: 'Air-to-Water Heat Pump Systems',
    priceFromDemo: 'From EUR 11,900 incl. 13.5% VAT [DEMO]',
    priceScopeDemo:
      'Indicative [DEMO] example: 8 kW R290 monobloc heat pump, 200 L cylinder, buffer vessel, weather-compensated controls, and 4 radiator upgrades after EUR 6,500 SEAI grant deduction where eligible.',
    summary:
      'Designed specifically for Irish 1970s to 2010s oil and gas homes. We calculate room-by-room heat loss before specifying output so the system runs quietly at low flow temperatures even at -7 C outside.',
    specs: [
      { label: 'SEAI Grant (House)', value: 'Up to EUR 6,500' },
      { label: 'Typical Output Range', value: '6 kW to 16 kW' },
      { label: 'Target Flow Temp', value: '35 C to 45 C' },
      { label: 'Acoustic Boundary Spec', value: '42 to 48 dB(A) [DEMO]' },
    ],
    deliverables: [
      'Full SEAI Technical Assessment & Heat Loss Indicator (HLI) calculation',
      'Room-by-room emitter check (existing radiators vs. aluminium low-temp upgrades)',
      'In-house plumbing, F-Gas, and Safe Electric commissioning sign-off',
      'Post-works BER registration and homeowner controls handover',
    ],
    offerId: 'offer_heat_pump_retrofit',
  },
  {
    id: 'solar-hybrid',
    badge: 'Load Shifting',
    title: 'Solar PV & Hybrid Battery Integration',
    priceFromDemo: 'From EUR 6,850 incl. 0% VAT (Domestic Solar PV) [DEMO]',
    priceScopeDemo:
      'Indicative [DEMO] example: 4.8 kWp 11-panel roof array, 5 kW hybrid inverter, hot-water diverter, and BER update after EUR 1,800 SEAI Solar PV grant where eligible.',
    summary:
      'Pair daytime solar generation and smart night-rate battery charging directly with your heat pump domestic hot water cycle to flatten winter electricity bills.',
    specs: [
      { label: 'SEAI Solar PV Grant', value: 'Up to EUR 1,800' },
      { label: 'Domestic Supply VAT', value: '0% VAT (Revenue IE)' },
      { label: 'Battery Storage Options', value: '5 kWh to 15 kWh' },
      { label: 'ESB Networks NC6', value: 'Filed in-house' },
    ],
    deliverables: [
      'Roof structural and shading yield simulation for your exact Eircode',
      'ESB Networks NC6 micro-generation export notification',
      'Smart tariff scheduling for EV, battery, and heat pump cylinder boost',
    ],
    offerId: 'offer_solar_hybrid',
  },
  {
    id: 'emitters-ufh',
    badge: 'Hydronic Upgrade',
    title: 'Underfloor Heating & Low-Temp Radiators',
    priceFromDemo: 'From EUR 3,400 incl. 13.5% VAT [DEMO]',
    priceScopeDemo:
      'Indicative [DEMO] example: 6 double-convector Type 22/33 radiators, thermostatic valves, magnetic filter, and full hydronic power-flush.',
    summary:
      'A heat pump is only as efficient as the heat emitters inside your rooms. Oversized emitters let your heat pump run at lower water temperatures for a higher seasonal COP.',
    specs: [
      { label: 'Design Delta-T', value: '5 K balanced flow' },
      { label: 'Pipework Audit', value: 'Primary 22mm/28mm check' },
      { label: 'Water Treatment', value: 'Inhibitor + magnetic filter' },
      { label: 'Warranty Cover', value: '10-year emitter [DEMO]' },
    ],
    deliverables: [
      'Full hydraulic balancing and thermal imaging check across all rooms',
      'Retrofitted low-profile underfloor loops for ground-floor extensions',
      'Quiet high-efficiency circulation pump replacement',
    ],
    offerId: 'offer_emitters_upgrade',
  },
  {
    id: 'servicing-breakdown',
    badge: '24/7 Cover',
    title: 'Annual Heat Pump Servicing & 24/7 Breakdown Dispatch',
    priceFromDemo: 'Annual service EUR 195 incl. 13.5% VAT [DEMO]',
    priceScopeDemo:
      'Indicative [DEMO] example: 22-point annual heat pump inspection, glycol concentration test, strainer clean, expansion vessel recharge, and controller curve audit.',
    summary:
      'No heating or hot water in winter? Call our Leinster breakdown line directly for rapid diagnostics on air-to-water heat pumps, cylinders, motorised valves, and hydronic controls.',
    specs: [
      { label: 'Emergency Line', value: '+353 1 555 0199' },
      { label: 'Dublin / Kildare / Wicklow', value: 'Target < 4 hrs [DEMO]' },
      { label: 'Van Stock Coverage', value: 'Pumps, valves, sensors' },
      { label: 'Service Logbook', value: 'Manufacturer warranty safe' },
    ],
    deliverables: [
      'Direct phone triage with a senior heating technician before van dispatch',
      'Transparent callout fee stated upfront before travel',
      'Full digital service certificate to protect manufacturer compressor warranties',
    ],
    offerId: 'offer_emergency_service',
  },
];

export const PROJECTS = [
  {
    id: 'bray-wicklow-1986',
    title: '1986 Semi-Detached Oil Boiler Replacement',
    location: 'Bray, County Wicklow',
    countyId: 'wicklow',
    systemType: 'Air-to-Water Heat Pump',
    propertySummary: '138 m2 4-bed semi-detached, cavity pumped, attic topped up to 300mm [DEMO]',
    berBefore: 'D1',
    berAfter: 'A3',
    hliScore: '1.78 W/K m2 [DEMO]',
    unitInstalled: '9 kW R290 Monobloc + 210 L Cylinder [DEMO]',
    installDuration: '4 working days [DEMO]',
    grantApplied: 'EUR 6,500 SEAI Heat Pump Grant [DEMO]',
    beforeSlot: {
      code: '[BEFORE PHOTO: External oil boiler & 1,200 L kerosene tank, Bray, Co. Wicklow]',
      alt: 'Before installation photo placeholder showing legacy kerosene oil boiler and tank in Bray, County Wicklow',
    },
    afterSlot: {
      code: '[AFTER PHOTO: 9 kW R290 heat pump on anti-vibration plinth & insulated cylinder, Bray]',
      alt: 'After installation photo placeholder showing completed air-to-water heat pump outdoor unit in Bray, County Wicklow',
    },
    engineeringNote:
      'Replaced 22-year-old kerosene boiler and removed external oil tank. Upgraded 5 upstairs bedrooms to Type 22 radiators to hold a 42 C design flow temperature [DEMO].',
  },
  {
    id: 'naas-kildare-2004',
    title: '2004 Detached Home Heat Pump + 5.2 kWp Solar PV',
    location: 'Naas, County Kildare',
    countyId: 'kildare',
    systemType: 'Heat Pump + Solar PV',
    propertySummary: '192 m2 4-bed detached with existing ground-floor underfloor heating [DEMO]',
    berBefore: 'C2',
    berAfter: 'A2',
    hliScore: '1.52 W/K m2 [DEMO]',
    unitInstalled: '12 kW Air-to-Water + 5.2 kWp PV & 10 kWh Battery [DEMO]',
    installDuration: '5 working days [DEMO]',
    grantApplied: 'EUR 6,500 Heat Pump + EUR 1,800 Solar PV [DEMO]',
    beforeSlot: {
      code: '[BEFORE PHOTO: Utility room gas manifold & south-west roof prior to PV, Naas]',
      alt: 'Before installation photo placeholder showing gas boiler utility room in Naas, County Kildare',
    },
    afterSlot: {
      code: '[AFTER PHOTO: Hybrid inverter, 10 kWh battery wall & roof PV array, Naas]',
      alt: 'After installation photo placeholder showing hybrid battery wall and roof solar array in Naas, County Kildare',
    },
    engineeringNote:
      'Existing ground-floor manifolds flushed and rebalanced. Night-rate battery schedule now powers morning hot water reheats during winter months [DEMO].',
  },
  {
    id: 'malahide-dublin-1978',
    title: '1978 Coastal Dormer Retrofit & Low-Temp Emitters',
    location: 'Malahide, County Dublin',
    countyId: 'dublin',
    systemType: 'Air-to-Water Heat Pump',
    propertySummary: '164 m2 coastal dormer bungalow with marine-grade condenser coating [DEMO]',
    berBefore: 'D2',
    berAfter: 'B1',
    hliScore: '1.91 W/K m2 [DEMO]',
    unitInstalled: '11 kW Coastal-Spec Monobloc + 8 Low-Temp Radiators [DEMO]',
    installDuration: '5 working days [DEMO]',
    grantApplied: 'EUR 6,500 SEAI Heat Pump Grant [DEMO]',
    beforeSlot: {
      code: '[BEFORE PHOTO: Corroded coastal oil flue & single-panel radiators, Malahide]',
      alt: 'Before installation photo placeholder showing legacy coastal boiler flue in Malahide, County Dublin',
    },
    afterSlot: {
      code: '[AFTER PHOTO: Anti-corrosion heat pump plinth & balanced aluminium radiators, Malahide]',
      alt: 'After installation photo placeholder showing coastal-spec heat pump installation in Malahide, County Dublin',
    },
    engineeringNote:
      'Specified epoxy-coated evaporator fins due to proximity to Malahide Estuary. All primary runs upgraded to 28mm copper with closed-cell outdoor lagging [DEMO].',
  },
  {
    id: 'navan-meath-1999',
    title: '1999 Rural Bungalow Oil-to-Heat-Pump & Thermal Store',
    location: 'Navan, County Meath',
    countyId: 'meath',
    systemType: 'Heat Pump + Solar PV',
    propertySummary: '155 m2 detached rural bungalow switching off bulk kerosene deliveries [DEMO]',
    berBefore: 'C3',
    berAfter: 'A3',
    hliScore: '1.66 W/K m2 [DEMO]',
    unitInstalled: '10 kW R290 Monobloc + 4.4 kWp Solar PV [DEMO]',
    installDuration: '4 working days [DEMO]',
    grantApplied: 'EUR 6,500 Heat Pump + EUR 1,800 Solar PV [DEMO]',
    beforeSlot: {
      code: '[BEFORE PHOTO: Garage oil burner & uninsulated copper hot press, Navan]',
      alt: 'Before installation photo placeholder showing legacy garage oil burner in Navan, County Meath',
    },
    afterSlot: {
      code: '[AFTER PHOTO: Pre-plumbed 250 L heat pump cylinder & weather controls, Navan]',
      alt: 'After installation photo placeholder showing pre-plumbed thermal cylinder installation in Navan, County Meath',
    },
    engineeringNote:
      'Re-piped hot press into a clean wall-mounted plant arrangement with full acoustic isolation from adjacent bedrooms [DEMO].',
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'ciaran-doyle',
    name: 'Ciaran Doyle [DEMO]',
    role: 'Lead Heat Pump & Hydronics Engineer',
    qualification: 'QQI Level 6 Plumbing & Heating · EPA F-Gas Cat I [DEMO]',
    experience: '14 years Leinster residential heating [DEMO]',
    bio: 'Leads system sizing, hydraulic schematics, and final weather-compensation commissioning on every air-to-water retrofit across Dublin and Wicklow [DEMO].',
    slotLabel: '[PHOTO: Ciaran Doyle, Lead Heat Pump Engineer: real portrait pending written GDPR consent]',
    altText: 'Lead Heat Pump and Hydronics Engineer, QQI Level 6 and EPA F-Gas certified',
  },
  {
    id: 'aoife-gallagher',
    name: 'Aoife Gallagher [DEMO]',
    role: 'SEAI Technical Advisor & BER Assessor',
    qualification: 'BEng Energy Systems · SEAI Technical Advisor [DEMO]',
    experience: '9 years building physics & HLI audits [DEMO]',
    bio: 'Completes on-site Heat Loss Indicator (HLI) surveys, fabric upgrade reports, and post-works BER filings so SEAI grants clear without paperwork delays [DEMO].',
    slotLabel: '[PHOTO: Aoife Gallagher, SEAI Technical Advisor: real portrait pending written GDPR consent]',
    altText: 'SEAI Technical Advisor and BER Assessor, BEng Energy Systems',
  },
  {
    id: 'declan-byrne',
    name: 'Declan Byrne [DEMO]',
    role: 'Senior Electrical & Solar PV Lead',
    qualification: 'Safe Electric RECI Registered · QQI Level 6 Electrical [DEMO]',
    experience: '11 years domestic renewables & EV/battery integration [DEMO]',
    bio: 'Oversees dedicated heat pump sub-boards, hybrid PV inverter commissioning, and ESB Networks NC6 export notifications across Leinster [DEMO].',
    slotLabel: '[PHOTO: Declan Byrne, Senior Electrical and Solar PV Lead: real portrait pending written GDPR consent]',
    altText: 'Senior Electrical and Solar PV Lead, Safe Electric RECI Registered',
  },
  {
    id: 'niamh-kavanagh',
    name: 'Niamh Kavanagh [DEMO]',
    role: 'Grants Desk & Commissioning Coordinator',
    qualification: 'SEAI Home Energy Grant Administration [DEMO]',
    experience: '7 years residential retrofit operations [DEMO]',
    bio: 'Manages grant portal milestones, Eircode survey scheduling, and handover documentation packs for homeowners from initial call to grant payout [DEMO].',
    slotLabel: '[PHOTO: Niamh Kavanagh, Grants Desk Coordinator: real portrait pending written GDPR consent]',
    altText: 'Grants Desk and Commissioning Coordinator, SEAI Grant Administration',
  },
  {
    id: 'padraig-murphy',
    name: 'Padraig Murphy [DEMO]',
    role: '24/7 Heating Breakdown & Servicing Technician',
    qualification: 'EPA F-Gas Certified · Hydronic Fault Diagnostics [DEMO]',
    experience: '12 years fault-finding & annual servicing [DEMO]',
    bio: 'Operates our Dublin 12 rapid-response service van covering emergency heat pump lockouts, circulation pumps, motorised valves, and annual warranty services [DEMO].',
    slotLabel: '[PHOTO: Padraig Murphy, Breakdown Technician: real portrait pending written GDPR consent]',
    altText: '24/7 Heating Breakdown and Servicing Technician, EPA F-Gas Certified',
  },
  {
    id: 'tomas-walsh',
    name: 'Tomas Walsh [DEMO]',
    role: 'Installations & Hydronic Pipework Foreman',
    qualification: 'QQI Level 6 Plumbing · Low-Temp Emitter Specialist [DEMO]',
    experience: '10 years retrofit pipework & underfloor systems [DEMO]',
    bio: 'Supervises on-site radiator replacements, insulated primary runs, and clean utility plant-room handovers with minimal disruption to occupied homes [DEMO].',
    slotLabel: '[PHOTO: Tomas Walsh, Installations Foreman: real portrait pending written GDPR consent]',
    altText: 'Installations and Hydronic Pipework Foreman, QQI Level 6 Plumbing',
  },
];

export const REVIEWS_DEMO = [
  {
    id: 'rev-1',
    initials: 'SM',
    author: 'Sean M. [DEMO]',
    location: 'Bray, Co. Wicklow',
    project: '9 kW Air-to-Water Retrofit [DEMO]',
    rating: '5.0 / 5 [DEMO]',
    quote:
      'Every room-by-room radiator calculation was shown on paper before we paid a deposit. The crew removed our old oil tank, left the utility tidy, and handled the SEAI paperwork start to finish. [DEMO SAMPLE REVIEW]',
  },
  {
    id: 'rev-2',
    initials: 'OC',
    author: 'Orla C. [DEMO]',
    location: 'Naas, Co. Kildare',
    project: 'Heat Pump + 5.2 kWp Solar PV [DEMO]',
    rating: '5.0 / 5 [DEMO]',
    quote:
      'Clear fixed quote with zero surprise extras. Having the plumber and Safe Electric electrician from the same in-house team saved at least two weeks on our schedule. [DEMO SAMPLE REVIEW]',
  },
  {
    id: 'rev-3',
    initials: 'DK',
    author: 'David K. [DEMO]',
    location: 'Dundrum, Dublin 14',
    project: 'Winter Breakdown Callout [DEMO]',
    rating: '5.0 / 5 [DEMO]',
    quote:
      'Our existing heat pump threw a flow fault on a frosty Sunday morning. Phone triage narrowed the issue immediately and Padraig replaced the failed diverter valve that afternoon. [DEMO SAMPLE REVIEW]',
  },
];

export const FAQS = [
  {
    question: 'Does my Irish home qualify for the EUR 6,500 SEAI Heat Pump System Grant?',
    answer:
      'Under SEAI Individual Grant rules, homes built and occupied before 2021 can qualify provided an independent SEAI Technical Advisor confirms a Heat Loss Indicator (HLI) of 2.0 W/K m2 or lower (or up to 2.3 W/K m2 with approved secondary measures). We arrange the Technical Assessment upfront so you know your exact eligibility before ordering hardware.',
  },
  {
    question: 'Will I need to rip up floors or replace every radiator in the house?',
    answer:
      'No. Underfloor heating is helpful, not mandatory. In most 1980s to 2010s Irish homes, we keep existing pipework where sizing permits and upgrade only the specific rooms whose radiators cannot emit enough heat at 40 C to 45 C flow temperatures.',
  },
  {
    question: 'How well does an air-to-water heat pump work during Irish winter cold snaps?',
    answer:
      'Modern R290 and R32 monobloc heat pumps are engineered to deliver full design heating output down to -7 C and operate down to -20 C ambient temperatures. Correct sizing via a room-by-room heat loss calculation is what keeps rooms warm without relying on expensive backup immersion heaters.',
  },
  {
    question: 'Do I need planning permission for an outdoor heat pump unit in Ireland?',
    answer:
      'Most domestic air-to-water installations are planning-exempt in Ireland provided noise at the nearest neighbouring boundary stays within 43 dB(A) and standard setback rules are met. We measure acoustic placement during the on-site survey.',
  },
  {
    question: 'How long does an installation take and how long is heating switched off?',
    answer:
      'A typical retrofit takes 4 to 5 working days. Your existing heating and hot water normally remain offline for only 1 to 2 days during changeover, and our crew schedules work to minimise disruption.',
  },
  {
    question: 'What happens if my heating breaks down after installation or on an existing unit?',
    answer:
      'Call our direct Leinster breakdown line (+353 1 555 0199 [DEMO]). You speak with a heating engineer for immediate fault-code triage, followed by priority van dispatch across Dublin, Wicklow, Kildare, Meath, and Louth.',
  },
];

export function resolveCountyFromEircode(rawEircode) {
  const cleaned = String(rawEircode || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
  if (cleaned.length < 3) {
    return null;
  }
  const prefix = cleaned.slice(0, 3);
  return SERVICE_COUNTIES.find((county) => county.prefixes.includes(prefix)) || null;
}
