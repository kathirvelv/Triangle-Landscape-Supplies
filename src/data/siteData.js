export const SITE_BRAND = {
  name: 'Triangle Landscape Supplies',
  shortName: 'Triangle Landscape',
  tagline: 'Raleigh • Durham • Garner • Apex',
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Locations', path: '/locations' },
  { label: 'Shop Bulk Materials', path: '/shop' },
  { label: 'Material Calculator', path: '/calculator' },
  { label: 'Contractor Hub', path: '/contractor-hub' },
];

export const HERO_COPY = {
  headline: 'Premium Bulk Landscape Supplies Direct to Your Door or Truck.',
  subhead:
    "The Triangle's first choice for premium mulch, stone, soil, sand, and gravel. Open to the public for retail pickup and local delivery, with dedicated wholesale tiers for licensed commercial contractors.",
  primaryCta: 'Shop Bulk Materials',
  secondaryCta: 'Calculate Yardage Needs',
};

export const SAFETY_NOTICES = [
  {
    id: 'check-in',
    badge: 'Check-In Required',
    icon: 'vest',
    title: 'Main Office Check-In',
    text: "Welcome! For everyone's safety, please check into the main office first to view our product display tables.",
  },
  {
    id: 'stay-in-vehicle',
    badge: 'Active Yard Zone',
    icon: 'vehicle',
    title: 'Remain Inside Vehicle',
    text: 'Heavy loading in progress. For your protection, all customers must remain inside their vehicles before, during, and after being loaded.',
  },
  {
    id: 'open-truck-only',
    badge: 'Open Bed & Trailer Policy',
    icon: 'truck',
    title: 'Loading Restrictions',
    text: 'We safely load open trucks and trailers using Bobcat loaders. For safety reasons, we do not load materials into enclosed SUV cargo areas or car trunks.',
  },
];

export const YARD_LOCATIONS = [
  {
    id: 'raleigh',
    name: 'Raleigh Yard',
    address: '3109 Gresham Lake Rd, Raleigh, NC 27615',
    phone: '919-872-3632',
    phoneHref: 'tel:9198723632',
    region: 'North Raleigh & Wake Forest',
    highlights: ['Full Mulch & Soil Stock', 'Decorative Boulders & Flagstone', 'Commercial Express Lane'],
    mapQuery: 'https://maps.google.com/?q=3109+Gresham+Lake+Rd,+Raleigh,+NC+27615',
  },
  {
    id: 'durham',
    name: 'Durham Yard',
    address: '2106 Sedwick Rd, Durham, NC 27713',
    phone: '919-460-4410',
    phoneHref: 'tel:9194604410',
    region: 'RTP, Durham & Chapel Hill',
    highlights: ['Engineered Garden Blends', 'Washed River & Pea Gravel', 'Bulk Pickup & Local Fleet'],
    mapQuery: 'https://maps.google.com/?q=2106+Sedwick+Rd,+Durham,+NC+27713',
  },
  {
    id: 'garner',
    name: 'Garner Yard',
    address: '6300 Cornwallis Rd, Garner, NC 27529',
    phone: '919-553-1118',
    phoneHref: 'tel:9195531118',
    region: 'Garner, Clayton & Johnston County',
    highlights: ['High-Volume Aggregate Bins', 'Screened Fill & Topsoil', 'Contractor Fleet Staging'],
    mapQuery: 'https://maps.google.com/?q=6300+Cornwallis+Rd,+Garner,+NC+27529',
  },
  {
    id: 'apex',
    name: 'Apex Yard',
    address: '2010 Lufkin Rd, Apex, NC 27539',
    phone: '919-362-1700',
    phoneHref: 'tel:9193621700',
    region: 'Apex, Cary & Holly Springs',
    highlights: ['Hardscape & Masonry Sand', 'Triple-Shredded Bark Mulch', 'Residential Delivery Hub'],
    mapQuery: 'https://maps.google.com/?q=2010+Lufkin+Rd,+Apex,+NC+27539',
  },
];

export const OPERATING_HOURS = [
  { day: 'Monday – Friday', hours: '7:00 AM – 4:30 PM', open: true },
  { day: 'Saturday', hours: 'Closed during Winter Season', open: false },
  { day: 'Sunday', hours: 'Closed', open: false },
];

export const MATERIAL_CATEGORIES = [
  'All Materials',
  'Mulch',
  'Topsoil & Compost',
  'Decorative Stone',
  'Gravel & Sand',
];

export const PRODUCTS = [
  {
    id: 'triple-shred-hardwood',
    name: 'Triple-Shredded Hardwood Mulch',
    category: 'Mulch',
    calculatorType: 'Mulch',
    retailPrice: 38,
    wholesalePrice: 31,
    unit: 'cu yd',
    coverage: '100–160 sq ft at 2–3" depth',
    badge: 'Best Seller',
    description:
      'Aged, finely shredded dark oak and hickory bark that locks cleanly onto slopes and enriches beds.',
    swatch: '#3B281E',
    yardsAvailable: ['Raleigh Yard', 'Durham Yard', 'Garner Yard', 'Apex Yard'],
  },
  {
    id: 'dyed-black-mulch',
    name: 'Midnight Black Dyed Mulch',
    category: 'Mulch',
    calculatorType: 'Mulch',
    retailPrice: 42,
    wholesalePrice: 35,
    unit: 'cu yd',
    coverage: '100–160 sq ft at 2–3" depth',
    badge: 'Color-Fast',
    description:
      'Rich carbon-black pigment on clean virgin wood fiber for crisp, modern architectural contrast.',
    swatch: '#1F1E1D',
    yardsAvailable: ['Raleigh Yard', 'Durham Yard', 'Garner Yard', 'Apex Yard'],
  },
  {
    id: 'red-cedar-mulch',
    name: 'Aromatic Pine & Cedar Blend',
    category: 'Mulch',
    calculatorType: 'Mulch',
    retailPrice: 46,
    wholesalePrice: 38,
    unit: 'cu yd',
    coverage: '100–160 sq ft at 2–3" depth',
    badge: 'Natural Repellent',
    description:
      'Warm russet-toned bark blend with natural aromatic oils ideal for playgrounds and foundation beds.',
    swatch: '#7C4227',
    yardsAvailable: ['Raleigh Yard', 'Durham Yard', 'Apex Yard'],
  },
  {
    id: 'screened-topsoil',
    name: 'Screened Organic Topsoil',
    category: 'Topsoil & Compost',
    calculatorType: 'Topsoil',
    retailPrice: 44,
    wholesalePrice: 36,
    unit: 'cu yd',
    coverage: '80–160 sq ft at 2–4" depth',
    badge: 'Screened 3/8"',
    description:
      'Loamy Piedmont topsoil blended with aged leaf compost for rapid turf seeding and raised beds.',
    swatch: '#4A3B31',
    yardsAvailable: ['Raleigh Yard', 'Durham Yard', 'Garner Yard', 'Apex Yard'],
  },
  {
    id: 'garden-compost-mix',
    name: '50/50 Planting & Turf Blend',
    category: 'Topsoil & Compost',
    calculatorType: 'Topsoil',
    retailPrice: 52,
    wholesalePrice: 43,
    unit: 'cu yd',
    coverage: '80–160 sq ft at 2–4" depth',
    badge: 'Nutrient Dense',
    description:
      'Equal parts screened loam and humus-rich compost engineered for perennials, shrubs, and sod prep.',
    swatch: '#382C24',
    yardsAvailable: ['Raleigh Yard', 'Durham Yard', 'Apex Yard'],
  },
  {
    id: 'carolina-river-rock',
    name: 'Carolina River Rock (1"–3")',
    category: 'Decorative Stone',
    calculatorType: 'Decorative Stone',
    retailPrice: 78,
    wholesalePrice: 66,
    unit: 'cu yd',
    coverage: '80 sq ft at 4" depth',
    badge: 'Washed Stone',
    description:
      'Smooth, multi-toned river pebbles ideal for drainage swales, dry creek beds, and low-maintenance borders.',
    swatch: '#9B8F80',
    yardsAvailable: ['Raleigh Yard', 'Durham Yard', 'Garner Yard', 'Apex Yard'],
  },
  {
    id: 'pea-gravel',
    name: 'Washed Pea Gravel (3/8")',
    category: 'Decorative Stone',
    calculatorType: 'Decorative Stone',
    retailPrice: 68,
    wholesalePrice: 57,
    unit: 'cu yd',
    coverage: '80 sq ft at 4" depth',
    badge: 'Walkway Ready',
    description:
      'Rounded, barefoot-friendly natural tan and quartz gravel suited for courtyard paths and patios.',
    swatch: '#B9A78E',
    yardsAvailable: ['Raleigh Yard', 'Durham Yard', 'Garner Yard', 'Apex Yard'],
  },
  {
    id: 'crushed-granite-57',
    name: '#57 Crushed Granite Stone',
    category: 'Gravel & Sand',
    calculatorType: 'Gravel',
    retailPrice: 58,
    wholesalePrice: 48,
    unit: 'cu yd',
    coverage: '80 sq ft at 4" depth',
    badge: 'Structural Grade',
    description:
      'Angular 3/4" North Carolina granite aggregate for driveways, French drains, and retaining wall backfill.',
    swatch: '#7B8084',
    yardsAvailable: ['Raleigh Yard', 'Durham Yard', 'Garner Yard', 'Apex Yard'],
  },
  {
    id: 'abc-crush-run',
    name: 'ABC Crush & Run Base',
    category: 'Gravel & Sand',
    calculatorType: 'Gravel',
    retailPrice: 54,
    wholesalePrice: 45,
    unit: 'cu yd',
    coverage: '80 sq ft at 4" depth',
    badge: 'Compactable',
    description:
      'Graded stone and granite fines that compact into a rock-solid base beneath pavers, slabs, and drives.',
    swatch: '#8D8E8C',
    yardsAvailable: ['Raleigh Yard', 'Durham Yard', 'Garner Yard', 'Apex Yard'],
  },
  {
    id: 'masonry-sand',
    name: 'Washed Masonry & Paver Sand',
    category: 'Gravel & Sand',
    calculatorType: 'Gravel',
    retailPrice: 56,
    wholesalePrice: 47,
    unit: 'cu yd',
    coverage: '160–320 sq ft at 1–2" bedding',
    badge: 'Fine Screened',
    description:
      'Clean, sharp-grained sand for paver bedding, mortar mixing, leveling lawns, and patio joints.',
    swatch: '#D4C2A3',
    yardsAvailable: ['Raleigh Yard', 'Durham Yard', 'Garner Yard', 'Apex Yard'],
  },
];

export const CALCULATOR_COPY = {
  title: 'Material Volume Estimator',
  subhead:
    'Not sure how much bulk material your project requires? Enter your layout details below to instantly calculate the exact cubic yards needed.',
  steps: {
    material: 'Step 1: Select Material Type',
    length: 'Step 2: Enter Project Length (Feet)',
    width: 'Step 3: Enter Project Width (Feet)',
    depth: 'Step 4: Enter Desired Depth (Inches — Recommended: 2-3" for mulch, 4" for stone paths)',
    cta: 'Calculate Required Volume',
  },
  materialOptions: [
    { value: 'Mulch', label: 'Mulch', recommendedDepth: 3, weightPerYardLbs: 800 },
    { value: 'Topsoil', label: 'Topsoil', recommendedDepth: 3, weightPerYardLbs: 2000 },
    { value: 'Decorative Stone', label: 'Decorative Stone', recommendedDepth: 4, weightPerYardLbs: 2700 },
    { value: 'Gravel', label: 'Gravel', recommendedDepth: 4, weightPerYardLbs: 2800 },
  ],
};

export const CONTRACTOR_COPY = {
  headline: 'Licensed Landscapers & Commercial Contractors',
  subhead:
    'Streamline your supply logistics with wholesale bulk pricing, prioritised loading, and automated digital invoicing.',
  applicationText:
    'To apply for our Wholesale Buyers List and unlock bulk discount pricing across our four regional yards, please submit your company details below or call your nearest service yard coordinator. Requires verified business license or tax ID registration documentation.',
  benefits: [
    {
      title: 'Wholesale Bulk Pricing',
      description:
        'Immediate tier discounts across mulch, soil, decorative stone, sand, and aggregate at all four regional yards.',
    },
    {
      title: 'Prioritised Express Loading',
      description:
        'Dedicated commercial staging lanes and rapid Bobcat loading get your crews back on the jobsite faster.',
    },
    {
      title: 'Automated Digital Invoicing',
      description:
        'Consolidated job-coded statements, net-term eligibility, and instant email receipts for seamless accounting.',
    },
  ],
};
