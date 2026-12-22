import type {
  AiAssistantConfig,
  CompanyInfo,
  FaqItem,
  FooterLinkItem,
  GalleryCategory,
  GalleryItem,
  LegalSection,
  NavLinkItem,
  PageMetaConfig,
  ProcessStepItem,
  QualityCommitment,
  QuoteFormLabels,
  ServiceItem,
  SocialLinkItem,
  TestimonialPlaceholder,
  WhyChooseCard,
} from "@/types";

export const companyInfo: CompanyInfo = {
  name: "Future Roofing Ltd",
  shortName: "Future Roofing",
  tagline: "Future proof your roof",
  footerSummary: "Professional roofing services in Cardiff, UK.",
  phoneDisplay: "+44 7347 597396",
  phoneHref: "tel:+447347597396",
  email: "tony@futureroofingltd.com",
  emailHref: "mailto:tony@futureroofingltd.com",
  location: "Cardiff, UK",
  region: "Cardiff, Wales, UK",
  openingHours: "Monday – Saturday: 8am – 6pm",
  openingHoursShort: "Mon–Sat, 8am–6pm",
  experienceYears: "10+ Years",
  logoSrc: "/images/future-roofing-logo.jpeg",
  logoAlt: "Future Roofing Ltd logo — Future proof your roof",
  copyrightText: "Copyright © 2026 Future Roofing Ltd. All Rights Reserved.",
  ownershipStatement: "100% local, family-owned roofing company serving Cardiff, Wales, UK.",
  serviceAreaLabel: "Cardiff",
};

export const navigationLinks: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Contact", href: "/contact" },
];

export const headerCtas = {
  callLabel: "Call Now",
  callMobilePrefix: "Call Now:",
  quoteLabel: "Get Free Quote",
  openMenuLabel: "Open navigation menu",
  closeMenuLabel: "Close navigation menu",
};

export const footerContent = {
  quickMenuHeading: "Quick Menu",
  quickMenuLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Gallery", href: "/gallery" },
    { label: "Review Us", href: "/#reviews" },
    { label: "Contact Us", href: "/contact" },
  ] satisfies FooterLinkItem[],
  servicesHeading: "Our Services",
  serviceAreasHeading: "Service Areas",
  serviceAreas: [{ label: "Cardiff", href: "/service-areas" }] satisfies FooterLinkItem[],
  contactHeading: "Contact Us",
  hoursPrefix: "Opening Hours:",
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ] satisfies FooterLinkItem[],
  socialLinks: [
    { id: "areas", label: "Cardiff Service Area", href: "/service-areas", icon: "globe" },
    { id: "phone", label: "Call Future Roofing Ltd", href: "tel:+447347597396", icon: "phone" },
    { id: "email", label: "Email Future Roofing Ltd", href: "mailto:tony@futureroofingltd.com", icon: "mail" },
  ] satisfies SocialLinkItem[],
};

export const siteMetadata = {
  baseUrl: "https://futureroofingltd.com",
  siteName: "Future Roofing Ltd",
  locale: "en_GB",
  home: {
    title: "Future Roofing Ltd | Cardiff's Top-Rated Roofers",
    description:
      "Future Roofing Ltd provides roof replacements, roof repairs, guttering, and fascias & soffits in Cardiff, UK. 10+ years of experience. Request a free quote today.",
  } satisfies PageMetaConfig,
  services: {
    title: "Our Roofing Services | Future Roofing Ltd — Cardiff",
    description:
      "Complete roofing, roof repairs, guttering, and fascia & soffit services across Cardiff, UK. Free consultations and transparent estimates from Future Roofing Ltd.",
  } satisfies PageMetaConfig,
  gallery: {
    title: "Project Gallery | Future Roofing Ltd — Cardiff",
    description:
      "Explore residential roof replacements, Welsh slate roofs, modern tiled roofing, ridge repairs, guttering, and roofline installations across Cardiff.",
  } satisfies PageMetaConfig,
  serviceAreas: {
    title: "Service Areas | Future Roofing Ltd — Serving Cardiff, UK",
    description:
      "Future Roofing Ltd is a local, family-owned roofing company serving Cardiff, Wales, UK with over 10 years of hands-on roofing experience.",
  } satisfies PageMetaConfig,
  contact: {
    title: "Contact Us | Future Roofing Ltd — Request a Free Quote",
    description:
      "Speak directly with Future Roofing Ltd in Cardiff on +44 7347 597396 or email tony@futureroofingltd.com to request a free roofing consultation and estimate.",
  } satisfies PageMetaConfig,
  privacyPolicy: {
    title: "Privacy Policy | Future Roofing Ltd — Cardiff",
    description:
      "Read how Future Roofing Ltd collects, uses, and handles enquiry information submitted via our website.",
  } satisfies PageMetaConfig,
  terms: {
    title: "Terms & Conditions | Future Roofing Ltd — Cardiff",
    description:
      "Review the consultation, proposal, scheduling, and contact terms for Future Roofing Ltd in Cardiff, UK.",
  } satisfies PageMetaConfig,
  notFound: {
    title: "Page Not Found | Future Roofing Ltd",
    description: "The page you requested could not be found.",
  } satisfies PageMetaConfig,
};

export const heroContent = {
  eyebrow: "Premier Contractor in Cardiff",
  headlineLeading: "Cardiff's Top-Rated",
  headlineAccent: "Roofers",
  subheading:
    "Welcome to Future Roofing Ltd, where expert roofing meets exceptional service across the UK. With 10+ years of hands-on experience, we craft durable, built-to-last roofs — and customer relationships that last for years.",
  primaryCtaLabel: "Get a Free Quote",
  primaryCtaHref: "/contact",
  secondaryCtaLabel: "Explore Our Services",
  secondaryCtaHref: "/services",
  backgroundImage: "/images/hero-slate-roof-twilight.png",
  backgroundImageAlt: "Newly finished dark slate pitched roof at twilight by Future Roofing Ltd",
  trustPoints: [
    { label: "10+ Years of Experience", icon: "award" as const },
    { label: "Local Roofing Experts", icon: "mapPin" as const },
    { label: "Quality Workmanship", icon: "wrench" as const },
  ],
};

export const homeSectionHeadings = {
  servicesEyebrow: "Our Services",
  servicesTitle: "Explore Our Services",
  servicesLinkLabel: "View Service",
  processEyebrow: "How We Work",
  processTitle: "Our Step-by-Step Process",
  galleryEyebrow: "Our Project Gallery",
  galleryTitle: "Get Inspired for Your Project",
  galleryCtaLabel: "View More of Our Work",
  galleryCtaHref: "/gallery",
  aboutEyebrow: "About Us",
  aboutTitle: "We Are Future Roofing Ltd",
  aboutCtaLabel: "Get Free Quote",
  aboutCtaHref: "/contact",
  whyEyebrow: "Why Choose Us",
  whyTitle: "Cardiff's Top-Rated Roofers",
  reviewsEyebrow: "Customer Reviews",
  reviewsTitle: "What Your Neighbours Have to Say",
  reviewsNotice:
    "Verified Cardiff customer reviews will be published here once supplied.",
  faqEyebrow: "Frequently Asked Questions",
  faqTitle: "Common Questions",
  ctaBannerTitle: "Let's Get Started!",
  ctaBannerText:
    "Don't let another day pass by with an inefficient or leaky roof. Let's create something built to last. Book a free estimate to secure your project!",
  ctaBannerButtonLabel: "Get a Free Quote",
  ctaBannerButtonHref: "/contact",
  ctaBannerImage: "/images/hero-slate-roof-twilight.png",
  ctaBannerImageAlt: "Dark slate roofing detail in Cardiff",
};

export const servicesPageContent = {
  eyebrow: "Cardiff Roofing Specialists",
  headlineLeading: "Our Roofing",
  headlineAccent: "Services",
  description:
    "With 10+ years of hands-on experience in Cardiff, Future Roofing Ltd provides complete roofing, guttering, fascia, and soffit solutions built to protect your property.",
  bannerImage: "/images/dormer-tiled-roof-replacement.png",
  bannerImageAlt: "Modern dormer residential property with completed tiled roof",
  primaryCtaLabel: "Get Free Quote",
  detailViewLabel: "Full Service Details",
  detailBackLabel: "Back to All Services",
  relatedHeading: "Other Services in Cardiff",
  quoteSectionTitle: "Request a Free Estimate",
  quoteSectionIntro:
    "Tell us about your roof project and postcode in Cardiff. We will arrange a free, no-obligation consultation and provide an itemised written proposal.",
  serviceFaqsHeading: "Service Questions",
};

export const services: ServiceItem[] = [
  {
    slug: "roof-replacements",
    indexLabel: "01 / Roof Replacements",
    eyebrow: "01 / Roof Replacements",
    title: "Roof Replacements",
    shortTitle: "Roof Replacements",
    shortDescription:
      "Full roof replacements using quality materials for a long-lasting, weatherproof finish.",
    fullDescription:
      "Full roof replacements using quality materials for a long-lasting, weatherproof finish. Whether your existing roof has reached the end of its lifespan or you are upgrading your property's appearance, we manage every stage from stripping and breathable felt installation to precision tiling or slating.",
    image: "/images/roof-replacement-semi-detached.png",
    imageAlt: "Completed modern grey interlocking tiled roof replacement on a semi-detached home",
    highlights: [
      "Durable slate and interlocking tile options",
      "Weatherproof breathable membrane & treated battens",
      "Transparent itemised estimates before work begins",
    ],
    secondaryContactType: "phone",
    detailHeroIntro:
      "We replace ageing, storm-worn, and leaking pitched roofs across Cardiff with durable slate or interlocking tile systems installed to last.",
    whenToCallHeading: "Signs Your Roof May Need Replacing",
    whenToCallItems: [
      "Recurring leaks appearing across multiple areas of the roof",
      "Widespread cracked, slipped, or eroding slates and tiles",
      "Perished felt underlay visible inside the loft space",
      "Sagging rooflines or weathered ridge and hip mortar",
    ],
    approachHeading: "What Our Full Replacement Covers",
    approachIntro:
      "Every roof replacement is planned clearly from the initial inspection through final tidy-up, with straightforward communication at each stage.",
    approachSteps: [
      {
        title: "Full Strip & Timber Inspection",
        description:
          "Existing tiles or slates, old felt, and worn battens are removed carefully so rafters and structural timbers can be inspected before installation.",
      },
      {
        title: "Breathable Membrane & Battens",
        description:
          "We fit a weatherproof breathable roofing membrane and treated timber battens to protect your home from moisture while supporting ventilation.",
      },
      {
        title: "Precision Slating or Tiling",
        description:
          "Your chosen slate or interlocking concrete/clay tiles are laid accurately, along with neatly finished ridges, hips, valleys, and lead flashing.",
      },
    ],
    materialsHeading: "Options Discussed During Consultation",
    materialsNote:
      "We assess your property style, roof pitch, and budget during your free Cardiff inspection before recommending materials.",
    materialsList: [
      "Natural Welsh-style slate finishes",
      "Modern interlocking concrete and clay tiles",
      "Breathable underlay membranes and treated battens",
      "Lead flashing around chimneys, dormers, and abutments",
      "Dry-fix or pointed ridge and hip systems",
    ],
    faqs: [
      {
        question: "How do I know if I need a repair or a full roof replacement?",
        answer:
          "During your free in-person consultation in Cardiff, we inspect the tiles, felt, flashing, and roof structure honestly. If a targeted repair will resolve the issue reliably, we will tell you — we only recommend replacement when it makes long-term sense.",
      },
      {
        question: "Do you provide an itemised quote before work begins?",
        answer:
          "Yes. Following our inspection, you receive a detailed written proposal outlining the scope of work, materials, and transparent costs so you know where every pound goes.",
      },
    ],
    seo: {
      title: "Roof Replacements in Cardiff | Future Roofing Ltd",
      description:
        "Full pitched roof replacements in Cardiff using durable slate and interlocking tiles, breathable membranes, and transparent itemised estimates.",
    },
  },
  {
    slug: "roof-repairs",
    indexLabel: "02 / Roof Repairs",
    eyebrow: "02 / Roof Repairs",
    title: "Roof Repairs in Cardiff",
    shortTitle: "Roof Repairs",
    shortDescription:
      "Fast, reliable repairs for leaks, broken tiles, damaged felt, and storm wear.",
    fullDescription:
      "Fast, reliable repairs for leaks, broken tiles, damaged felt, and storm wear. Small roofing issues can quickly lead to costly damp and timber damage if left untreated. We inspect the root cause thoroughly and carry out lasting repairs.",
    image: "/images/ridge-tile-lead-flashing-repair.png",
    imageAlt: "Close-up of clay tile roof ridge and stepped lead flashing repair beside brick chimney",
    highlights: [
      "Slipped, cracked, or missing tile & slate replacement",
      "Ridge tile repointing, lead flashing & valley repairs",
      "Storm damage & roof leak diagnostics",
    ],
    secondaryContactType: "email",
    detailHeroIntro:
      "Prompt, practical roof repairs across Cardiff to stop active leaks, replace damaged tiles or slates, and restore weatherproof leadwork.",
    whenToCallHeading: "Common Roof Issues We Repair",
    whenToCallItems: [
      "Water stains on ceilings, loft timbers, or upstairs walls",
      "Slipped, cracked, or missing slates and tiles after windy weather",
      "Loose ridge tiles or cracked mortar bedding along the roofline",
      "Lifted or split lead flashing around chimneys and roof junctions",
    ],
    approachHeading: "How We Handle Roof Repairs",
    approachIntro:
      "Instead of applying temporary patches, we trace where water is entering so the repair addresses the underlying cause.",
    approachSteps: [
      {
        title: "Root-Cause Leak Diagnosis",
        description:
          "We check tiles, valleys, chimney flashing, felt laps, and eaves to pinpoint the exact source of moisture ingress.",
      },
      {
        title: "Matched Tile & Slate Replacement",
        description:
          "Damaged slates or tiles are carefully replaced with closely matched units to maintain both weatherproofing and appearance.",
      },
      {
        title: "Flashing, Valley & Ridge Repairs",
        description:
          "Cracked mortar, slipped ridge tiles, and weathered leadwork are repaired cleanly to withstand heavy Welsh rainfall.",
      },
    ],
    materialsHeading: "Typical Repair Work Covered",
    materialsNote:
      "Every repair quote is explained clearly after checking the affected area at your Cardiff property.",
    materialsList: [
      "Single and multi-tile or slate replacements",
      "Ridge and hip tile repointing or re-bedding",
      "Stepped and apron lead flashing repairs",
      "Valley lining and abutment repairs",
      "Localized breathable felt and batten repairs",
    ],
    faqs: [
      {
        question: "Can you find a roof leak even if water appears away from the roof edge?",
        answer:
          "Yes. Rainwater frequently travels along rafters or felt before showing up indoors. We inspect the roof slope, chimney flashing, and valleys systematically to locate the true entry point.",
      },
      {
        question: "Is there a fee to inspect a leak and give a quote?",
        answer:
          "No. Our consultations and in-person estimates in Cardiff are free with a clear explanation of the recommended repair.",
      },
    ],
    seo: {
      title: "Roof Repairs in Cardiff | Future Roofing Ltd",
      description:
        "Fast, reliable roof repairs in Cardiff for leaks, slipped tiles, storm wear, ridge repointing, and lead flashing repairs. Free quotes.",
    },
  },
  {
    slug: "guttering",
    indexLabel: "03 / Guttering",
    eyebrow: "03 / Guttering",
    title: "Guttering in Cardiff",
    shortTitle: "Guttering",
    shortDescription:
      "Gutter installation, repair, and cleaning to stop leaks, overflow, and water damage.",
    fullDescription:
      "Gutter installation, repair, and cleaning to stop leaks, overflow, and water damage. Properly aligned, free-flowing gutters and downpipes protect your brickwork, foundations, and roofline from heavy Welsh rainfall.",
    image: "/images/guttering-downpipe-installation.png",
    imageAlt: "Modern anthracite grey uPVC guttering and downpipe installation on a brick property",
    highlights: [
      "Full uPVC gutter & downpipe installations",
      "Joint resealing, bracket realignment & leak repairs",
      "Thorough debris clearing & flow testing",
    ],
    secondaryContactType: "phone",
    detailHeroIntro:
      "Keep heavy Cardiff rainfall directed safely away from your walls and foundations with properly aligned guttering, downpipes, and maintenance.",
    whenToCallHeading: "Signs Your Guttering Needs Attention",
    whenToCallItems: [
      "Water overflowing over the front or back of the gutter during rain",
      "Dripping joints, cracked unions, or loose brackets pulling from the fascia",
      "Damp patches or green staining on exterior brickwork below the eaves",
      "Moss, leaves, or standing water slowing downpipe drainage",
    ],
    approachHeading: "Our Guttering Approach",
    approachIntro:
      "Good drainage depends on accurate falls, secure brackets, and clean seals at every corner and outlet.",
    approachSteps: [
      {
        title: "Full Drainage Inspection",
        description:
          "We check gutter alignment, bracket spacing, union seals, corners, and downpipes to identify leaks or sagging runs.",
      },
      {
        title: "Repair, Reseal or Replace",
        description:
          "Targeted repairs restore leaking joints and brackets, while weathered or mismatched runs can be replaced with new uPVC systems.",
      },
      {
        title: "Debris Clearing & Flow Test",
        description:
          "We clear blockages from gutters and outlets and check water flow so everything drains cleanly before we leave.",
      },
    ],
    materialsHeading: "Guttering Options & Services",
    materialsNote:
      "We help match gutter profiles and colours cleanly to your existing roofline and property exterior.",
    materialsList: [
      "Full uPVC gutter and downpipe replacements",
      "Half-round, square-line, and deep-flow profile options",
      "Joint seal replacement and corner/outlet repairs",
      "Bracket realignment to restore proper drainage fall",
      "Gutter debris clearing and outlet flushing",
    ],
    faqs: [
      {
        question: "Do you handle both minor gutter leaks and full replacements?",
        answer:
          "Yes. Whether a single leaking joint needs resealing or your whole roofline needs updated uPVC gutters and downpipes, we provide straightforward advice and a clear quote.",
      },
      {
        question: "Can guttering be updated alongside fascias and soffits?",
        answer:
          "Yes. Replacing gutters while installing new fascias and soffits ensures brackets fix into sound backing boards with a consistent finish across the roofline.",
      },
    ],
    seo: {
      title: "Guttering Installation & Repair in Cardiff | Future Roofing Ltd",
      description:
        "uPVC gutter installation, joint leak repairs, bracket realignment, and debris clearing across Cardiff, UK. Request a free quote.",
    },
  },
  {
    slug: "fascias-soffits",
    indexLabel: "04 / Fascias & Soffits",
    eyebrow: "04 / Fascias & Soffits",
    title: "Fascias & Soffits in Cardiff",
    shortTitle: "Fascias & Soffits",
    shortDescription:
      "Replace or repair fascias and soffits to protect your roofline and improve kerb appeal.",
    fullDescription:
      "Replace or repair fascias and soffits to protect your roofline and improve kerb appeal. Rotting timber eaves let moisture and pests into your roof space — our low-maintenance uPVC roofline installations keep your rafters dry and your exterior looking sharp.",
    image: "/images/fascias-soffits-upgrade.png",
    imageAlt: "Clean white uPVC fascia boards, vented soffits, and matching rainwater guttering",
    highlights: [
      "Full replacement of weathered timber fascia boards",
      "Vented soffits to support healthy roof ventilation",
      "Clean colour-matched finishes to suit your home",
    ],
    secondaryContactType: "email",
    detailHeroIntro:
      "Protect exposed rafter ends, support healthy loft airflow, and give your home's exterior a crisp, low-maintenance finish with uPVC fascias and soffits.",
    whenToCallHeading: "When to Upgrade Fascias & Soffits",
    whenToCallItems: [
      "Flaking paint, soft patches, or visible rot on timber fascia boards",
      "Gaps under the eaves allowing birds, squirrels, or insects into the loft",
      "Loose gutter brackets that no longer hold firmly to weathered wood",
      "Poor airflow or condensation concerns inside the roof space",
    ],
    approachHeading: "Thorough Roofline Protection",
    approachIntro:
      "We make sure what sits behind your new boards is sound and properly protected before finishing the visible roofline.",
    approachSteps: [
      {
        title: "Removal & Rafter Inspection",
        description:
          "We inspect existing roofline timber and rafter tails for rot or damp so sound fixings are prepared before new boards go up.",
      },
      {
        title: "Low-Maintenance uPVC Installation",
        description:
          "We install durable fascia boards and neatly jointed soffits with clean corner trims and dry edges for a sharp appearance.",
      },
      {
        title: "Roof Ventilation & Rainwater Alignment",
        description:
          "Vented soffits help maintain healthy air movement in the loft, and gutters are refitted accurately to drain smoothly.",
      },
    ],
    materialsHeading: "Roofline Upgrades Available",
    materialsNote:
      "Available finishes and ventilation options are discussed during your free Cardiff consultation.",
    materialsList: [
      "Full uPVC fascia board replacements",
      "Vented and solid soffit board installations",
      "Bargeboards, box ends, and matching corner trims",
      "Replacement of weathered timber eaves",
      "Coordinated colour-matched guttering integration",
    ],
    faqs: [
      {
        question: "Why do vented soffits matter?",
        answer:
          "Vented soffits allow fresh air to circulate under the roof covering, helping reduce trapped moisture and condensation inside your loft space over time.",
      },
      {
        question: "Will new uPVC fascias and soffits need regular repainting?",
        answer:
          "No. Quality uPVC roofline products are designed to be low-maintenance, needing only occasional washing to keep them looking tidy.",
      },
    ],
    seo: {
      title: "Fascias & Soffits in Cardiff | Future Roofing Ltd",
      description:
        "Durable, low-maintenance uPVC fascia and vented soffit replacements and repairs in Cardiff, UK. Protect your rafters and improve kerb appeal.",
    },
  },
];

export const processSteps: ProcessStepItem[] = [
  {
    number: "01",
    title: "01. Contact Us",
    description:
      "Submit an estimate request form. We'll then give you a call to learn more about your project and schedule your in-person estimate and consultation.",
    icon: "phone",
  },
  {
    number: "02",
    title: "02. Free Consultation",
    description:
      "We start with a consultation and in-person estimate to understand your vision, assess the space, and discuss goals, preferences, and budget.",
    icon: "clipboard",
  },
  {
    number: "03",
    title: "03. Proposal & Deposit",
    description:
      "We present a detailed proposal that outlines everything. Pay your deposit, get scheduled, and we'll get prepared to provide you with top-notch services.",
    icon: "fileText",
  },
  {
    number: "04",
    title: "04. Installation",
    description:
      "Once approved, our skilled team brings the project to life, handling every aspect of installation with precision to ensure a beautiful, lasting result.",
    icon: "home",
  },
];

export const galleryPageContent = {
  eyebrow: "Our Project Gallery",
  headlineLeading: "Get Inspired for Your",
  headlineAccent: "Project",
  description:
    "Explore examples of residential roof replacements, slate roofs, modern tiled roofing, roof repairs, and roofline installations across Cardiff.",
  ctaButtonLabel: "Get a Free Quote for Your Project",
  ctaButtonHref: "/contact",
  emptyMessage: "No projects found in this category.",
  closeLightboxLabel: "Close image preview",
  previousImageLabel: "Previous image",
  nextImageLabel: "Next image",
  viewServiceLabel: "View Related Service",
  bannerImage: "/images/roof-replacement-semi-detached.png",
  bannerImageAlt: "Completed semi-detached home with crisp interlocking tiled roof in Cardiff",
};

export const galleryCategories: GalleryCategory[] = [
  { id: "all", label: "All Projects" },
  { id: "roof-replacements", label: "Roof Replacements" },
  { id: "roof-repairs", label: "Roof Repairs" },
  { id: "guttering-roofline", label: "Guttering & Roofline" },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "interlocking-tiled-replacement",
    title: "Interlocking Tiled Roof Replacement",
    cardTitle: "Residential Roof Replacement",
    category: "roof-replacements",
    categoryLabel: "Roof Replacements",
    location: "Cardiff, UK",
    description:
      "Complete pitched roof replacement featuring crisp grey interlocking tiles, neatly finished hip and ridge lines, and fresh rainwater drainage.",
    image: "/images/roof-replacement-semi-detached.png",
    imageAlt: "Semi-detached home featuring a completed dark grey interlocking tiled roof replacement",
    relatedServiceSlug: "roof-replacements",
  },
  {
    id: "traditional-welsh-slate",
    title: "Traditional Welsh Slate Roof",
    cardTitle: "Natural Slate Roof",
    category: "roof-replacements",
    categoryLabel: "Slate Roofs",
    location: "Cardiff, UK",
    description:
      "Classic stone bay-front property fitted with clean dark slate roofing, detailing across the bay turret and chimney stack.",
    image: "/images/welsh-slate-roof-cardiff.png",
    imageAlt: "Traditional stone bay-fronted home in Cardiff with natural slate roof and turret",
    relatedServiceSlug: "roof-replacements",
  },
  {
    id: "dormer-pitched-tile",
    title: "Dormer & Pitched Tile Installation",
    cardTitle: "Modern Tiled Roofing",
    category: "roof-replacements",
    categoryLabel: "Modern Tiled Roofing",
    location: "Cardiff, UK",
    description:
      "Large detached property finished with uniform charcoal tiles, coordinated dormer roof slopes, and weatherproof perimeter flashing.",
    image: "/images/dormer-tiled-roof-replacement.png",
    imageAlt: "Detached family house with modern pitched charcoal tiles and matching dormer roofs",
    relatedServiceSlug: "roof-replacements",
  },
  {
    id: "ridge-tile-lead-flashing",
    title: "Ridge Tile & Lead Flashing Repair",
    cardTitle: "Ridge & Flashing Roof Repair",
    category: "roof-repairs",
    categoryLabel: "Roof Repairs",
    location: "Cardiff, UK",
    description:
      "Careful stepped lead flashing around a brick chimney stack combined with neatly repointed hip ridge tiles on a plain clay tile roof.",
    image: "/images/ridge-tile-lead-flashing-repair.png",
    imageAlt: "Close-up of clay tile roof hip, mortar ridge tiles, and stepped lead flashing against chimney",
    relatedServiceSlug: "roof-repairs",
  },
  {
    id: "guttering-downpipe-install",
    title: "Guttering & Downpipe Installation",
    cardTitle: "Guttering Installation",
    category: "guttering-roofline",
    categoryLabel: "Guttering",
    location: "Cardiff, UK",
    description:
      "Clean anthracite grey uPVC guttering and offset downpipe assembly aligned precisely along a tiled gable extension.",
    image: "/images/guttering-downpipe-installation.png",
    imageAlt: "Anthracite grey uPVC guttering, brackets, and downpipe mounted neatly along a brick gable",
    relatedServiceSlug: "guttering",
  },
  {
    id: "vented-soffits-fascia-upgrade",
    title: "Vented Soffits & Fascia Upgrade",
    cardTitle: "Fascias & Soffits Upgrade",
    category: "guttering-roofline",
    categoryLabel: "Fascias & Soffits",
    location: "Cardiff, UK",
    description:
      "Full white uPVC fascia board and vented soffit installation paired with colour-matched square-line guttering to protect the eaves.",
    image: "/images/fascias-soffits-upgrade.png",
    imageAlt: "Crisp white uPVC fascia boards, vented soffit panel, and matching square-line guttering",
    relatedServiceSlug: "fascias-soffits",
  },
];

export const aboutContent = {
  image: "/images/roofer-craftsmanship-slate.png",
  imageAlt: "Skilled roofer working along a natural slate roof ridge with safety harness",
  paragraphs: [
    "Future Roofing is a trusted local roofing company serving Cardiff with over 10 years of hands-on experience delivering high-quality workmanship.",
    "We specialise in roof replacements and roof repairs, as well as guttering, fascias and soffits — covering everything needed to keep your property protected from the elements.",
    "We take pride in offering a reliable, straightforward service from the first visit to the final finish, with clear communication and a focus on long-lasting results.",
    "Whether you need a small repair or a full new roof, Future Roofing is here to help.",
  ],
};

export const whyChooseCards: WhyChooseCard[] = [
  {
    indexLabel: "01. Years of Experience",
    title: "10+ Years of Experience",
    description:
      "Future Roofing Ltd is a family-owned company serving Cardiff, with specialised roofing solutions for over 10 years.",
    icon: "history",
  },
  {
    indexLabel: "02. Local Expertise",
    title: "Local Expertise You Can Trust",
    description:
      "100% local. Our team has taken on projects of various sizes and complexity due to our collective experience. This expertise provides the knowledge and skills needed to deliver successful projects.",
    icon: "mapPin",
  },
  {
    indexLabel: "03. Customer Satisfaction",
    title: "Customer Satisfaction",
    description:
      "We prioritise customer satisfaction by ensuring exceptional service, quality craftsmanship, and responsive support. Our goal is to exceed expectations and deliver results.",
    icon: "thumbsUp",
  },
];

export const qualityCommitments: QualityCommitment[] = [
  {
    title: "Finest Quality",
    description:
      "For us, quality is a commitment rather than just a trendy phrase. We spare no effort in our pursuit of quality, from choosing premium materials to using precise processes.",
    icon: "gem",
  },
  {
    title: "Transparent Pricing",
    description:
      "We support truthful work and fair pricing. Our thorough estimates give you a comprehensive breakdown of expenses so you know exactly where every pound goes.",
    icon: "receipt",
  },
  {
    title: "Timely Completion",
    description:
      "In construction especially, time is of the essence. Your project will stay on track and be finished on time thanks to our effective methods and committed personnel.",
    icon: "clock",
  },
];

export const testimonialPlaceholders: TestimonialPlaceholder[] = [
  {
    id: "review-placeholder-1",
    message:
      "Genuine Cardiff roof replacement customer review will be published here once supplied.",
    authorLabel: "Cardiff Homeowner",
    categoryLabel: "Review Pending — Roof Replacement",
  },
  {
    id: "review-placeholder-2",
    message:
      "Genuine Cardiff roof repair customer review will be published here once supplied.",
    authorLabel: "Cardiff Homeowner",
    categoryLabel: "Review Pending — Roof Repairs",
  },
  {
    id: "review-placeholder-3",
    message:
      "Genuine Cardiff guttering, fascias & soffits customer review will be published here once supplied.",
    authorLabel: "Cardiff Homeowner",
    categoryLabel: "Review Pending — Guttering & Roofline",
  },
];

export const faqs: FaqItem[] = [
  {
    id: "references",
    question: "Can you provide references from past clients?",
    answer:
      "Yes. During your consultation in Cardiff, we are happy to discuss recent local projects and share relevant examples of our workmanship.",
  },
  {
    id: "difference",
    question: "What sets you apart from other contractors in the area?",
    answer:
      "Future Roofing Ltd is a family-owned Cardiff company with 10+ years of hands-on experience, transparent itemised quotes, and a reliable, straightforward service from start to finish.",
  },
  {
    id: "services-offered",
    question: "What types of services do you offer?",
    answer:
      "We specialise in full roof replacements, roof repairs, guttering installation and cleaning, and fascias & soffits across Cardiff.",
  },
  {
    id: "consultation-fee",
    question: "Is there a fee for a consultation or estimate/quote?",
    answer:
      "No — our consultations and in-person estimates are completely free with a transparent breakdown of costs.",
  },
];

export const serviceAreasPageContent = {
  eyebrow: "Primary Service Area",
  headlineLeading: "Serving",
  headlineAccent: "Cardiff",
  description:
    "Future Roofing Ltd is a 100% local, family-owned roofing company serving Cardiff, Wales, UK, with over 10 years of hands-on roofing experience.",
  sectionEyebrow: "Cardiff, UK",
  sectionTitle: "Your Local Cardiff Roofing Specialists",
  sectionDescription:
    "From traditional Welsh slate roofs to modern interlocking tiles, leaking roof repairs, guttering, and fascias & soffits, we understand the weather challenges Cardiff properties face year-round.",
  availableServicesHeading: "Services Available in Cardiff",
  primaryCtaLabel: "Get a Free Quote",
  primaryCtaHref: "/contact",
  images: [
    {
      src: "/images/welsh-slate-roof-cardiff.png",
      alt: "Traditional Cardiff stone property with natural slate roof",
    },
    {
      src: "/images/roofer-craftsmanship-slate.png",
      alt: "Roofing specialist repairing ridge slates on a residential roof",
    },
  ],
  hoursHeading: "Local Operating Hours",
  hoursDescription:
    "We carry out consultations, estimates, and roofing installations in Cardiff during our standard operating hours: Monday – Saturday, 8am – 6pm.",
  quotePromptHeading: "Need a Roofer in Cardiff?",
  quotePromptText:
    "Share your Cardiff postcode and project details to request a free, no-obligation in-person inspection.",
  bannerImage: "/images/welsh-slate-roof-cardiff.png",
  bannerImageAlt: "Traditional Cardiff stone property street scene with natural Welsh slate roof",
};

export const contactPageContent = {
  eyebrow: "Contact Future Roofing Ltd",
  headlineLeading: "Request Your Free",
  headlineAccent: "Quote",
  description:
    "Speak directly with our Cardiff roofing team or submit your project details below for a free, no-obligation consultation and estimate.",
  cardTitle: "Future Roofing Ltd",
  cardSubtitle: "Serving homeowners across Cardiff, UK",
  callButtonPrefix: "Call",
  emailLabel: "Email",
  locationLabel: "Location & Service Area",
  hoursLabel: "Opening Hours",
  bannerImage: "/images/ridge-tile-lead-flashing-repair.png",
  bannerImageAlt: "Close-up of pitched tiled roofline, ridge tiles, and lead chimney flashing",
};

export const quoteFormLabels: QuoteFormLabels = {
  eyebrow: "Free Estimate",
  heading: "Get a Free Quote",
  subheading:
    "Complete the form below and our team will call you back to discuss your project and arrange a free in-person estimate.",
  fullNameLabel: "Full Name",
  fullNamePlaceholder: "John Smith",
  phoneLabel: "Phone",
  phonePlaceholder: "+44XXXXXXXXXX",
  emailLabel: "Email",
  emailPlaceholder: "Email",
  postcodeLabel: "Postcode",
  postcodePlaceholder: "CF10 1AA",
  serviceLabel: "Service Required",
  servicePlaceholder: "Select a roofing service (optional)",
  descriptionLabel: "Describe Your Project",
  descriptionPlaceholder:
    "Tell us about your roof replacement, repair, guttering, or fascia & soffit requirements...",
  consentText:
    "I agree to terms & conditions provided by the company. By providing my phone number, I agree to receive text messages from the business.",
  submitLabel: "Send",
  submittingLabel: "Sending...",
  privacyNote:
    "Your enquiry is sent directly to Future Roofing Ltd. We do not confirm appointments automatically — our team will call you to arrange a suitable time.",
  successTitle: "Quote Request Received",
  successEmailSentMessage:
    "Thank you. Your enquiry has been sent to our Cardiff team at tony@futureroofingltd.com. We will call you to discuss your project and arrange your free consultation.",
  successEmailPendingMessage:
    "Your request passed validation and was recorded as an enquiry preview, but email delivery is currently awaiting server configuration (RESEND_API_KEY). Please also call +44 7347 597396 or email tony@futureroofingltd.com directly.",
  successResetLabel: "Submit Another Enquiry",
  errorTitle: "Could Not Submit Request",
  genericErrorMessage:
    "Something went wrong while submitting your request. Please try again or call +44 7347 597396 directly.",
  validationMessages: {
    fullNameRequired: "Please enter your full name.",
    phoneRequired: "Please enter your phone number.",
    phoneInvalid: "Please enter a valid UK or international phone number.",
    emailRequired: "Please enter your email address.",
    emailInvalid: "Please enter a valid email address.",
    postcodeRequired: "Please enter your postcode.",
    postcodeInvalid: "Please enter a valid UK postcode.",
    descriptionRequired: "Please describe your roofing project (at least 10 characters).",
    consentRequired: "Please confirm agreement to the terms and SMS contact consent.",
  },
};

export const aiAssistantConfig: AiAssistantConfig = {
  cardTitle: "Roofing AI Assistant",
  cardSubtitle: "Instant estimates & inspections",
  badgeText: "Chat & Voice",
  floatingButtonLabel: "AI Assistant",
  closeLabel: "Close AI Assistant",
  chatTabLabel: "Chat",
  voiceTabLabel: "Voice",
  welcomeMessage:
    "Hi! Ask about roof replacements, repairs, guttering, or arrange a free Cardiff roof inspection.",
  suggestedPrompts: [
    "Roof Repair",
    "Get a Quote",
    "Book Inspection",
    "Our Services",
  ],
  inputPlaceholder: "Type your message...",
  sendLabel: "Send message",
  orCallLabel: "Or speak directly with us",
  callButtonLabel: "Call Now",
  voiceHeading: "Speak With Our Roofing Assistant",
  voiceDescription:
    "Use your microphone to ask about roofing services or provide your contact details for an inspection request.",
  voiceStartLabel: "Start Speaking",
  voiceStopLabel: "Stop Listening",
  voiceListeningLabel: "Listening...",
  voiceProcessingLabel: "Sending to assistant...",
  voiceSpeakRepliesLabel: "Read replies aloud",
  voiceUnsupportedNote:
    "Live speech recognition is not supported in this browser. You can record a short voice message instead and send it straight to our assistant.",
  voiceRecordStartLabel: "Record Voice Message",
  voiceRecordStopLabel: "Stop & Send Audio",
  voiceFallbackHint: "Tip: Allow microphone access when prompted by your browser.",
  leadSubmittedTitle: "Inspection Request Submitted",
  leadDisclaimer:
    "Note: This submits an inspection request only. Future Roofing Ltd will call or email you to confirm an appointment date and time.",
  disclaimerShort: "AI assistant — requests are confirmed by our team by phone.",
  resetChatLabel: "New Chat",
  errorMessage:
    "The AI assistant could not respond right now. Please try again or call +44 7347 597396.",
  microphoneDeniedError:
    "Microphone access was blocked. Please enable microphone permission or use the Chat tab instead.",
};

export const privacyPolicyContent = {
  eyebrow: "Legal Information",
  title: "Privacy Policy",
  lastUpdatedLabel: "Review Status: Template awaiting legal review before live publication.",
  sections: [
    {
      heading: "1. Information We Collect",
      paragraphs: [
        "When you submit a quote request or speak with our AI assistant on the Future Roofing Ltd website, we may collect your full name, phone number, email address, postcode, selected roofing service, project description, and any preferred inspection details you choose to share.",
      ],
    },
    {
      heading: "2. How We Use Your Information",
      paragraphs: [
        "Future Roofing Ltd uses the information you provide solely to respond to your roofing enquiry, arrange free in-person consultations and estimates in Cardiff, UK, and communicate with you about your requested project.",
        "If you tick the SMS consent checkbox on our quote form, we may also contact you by text message regarding your enquiry.",
      ],
    },
    {
      heading: "3. Data Retention & Third-Party Processors",
      paragraphs: [
        "Enquiry submissions are processed server-side and may be transmitted via our email notification provider (Resend) to tony@futureroofingltd.com. Optional lead records may be stored in our database when configured. AI chat and voice messages are processed through the Gemini API to answer questions and forward completed inspection requests.",
      ],
      reviewNote:
        "[Review Required] Add your official company registration number, registered office address, ICO registration details (if applicable), and exact data retention timeframe before final publication.",
    },
    {
      heading: "4. Your Rights & Contact",
      paragraphs: [
        "Under UK GDPR, you have the right to request access to, correction of, or deletion of personal information we hold about you.",
        "For privacy enquiries, contact Future Roofing Ltd at tony@futureroofingltd.com or +44 7347 597396.",
      ],
    },
  ] satisfies LegalSection[],
};

export const termsContent = {
  eyebrow: "Legal Information",
  title: "Terms & Conditions",
  lastUpdatedLabel: "Review Status: Template awaiting legal review before live publication.",
  sections: [
    {
      heading: "1. Consultations & Proposals",
      paragraphs: [
        "Initial consultations and in-person estimates provided by Future Roofing Ltd are free of charge. Following assessment, we provide a detailed written proposal outlining the scope of work and associated costs.",
        "Submitting a quote form or speaking with our AI assistant submits an enquiry or inspection request only and does not constitute a confirmed appointment booking until our team confirms directly.",
      ],
    },
    {
      heading: "2. Scheduling & Deposits",
      paragraphs: [
        "Once a proposal is approved and the agreed deposit is paid, your project is scheduled within our operating hours (Monday – Saturday, 8am – 6pm) in Cardiff, UK.",
      ],
      reviewNote:
        "[Review Required] Confirm deposit percentages, cancellation/cooling-off rights under UK consumer regulations, workmanship warranty terms, and official company registration details before final publication.",
    },
    {
      heading: "3. Website & AI Assistant Information",
      paragraphs: [
        "Website descriptions and AI assistant responses provide general guidance about Future Roofing Ltd's services in Cardiff. Final scope, pricing, and timelines are always confirmed in your written proposal after an in-person inspection.",
      ],
    },
    {
      heading: "4. Contact",
      paragraphs: [
        "For questions regarding these terms, contact Future Roofing Ltd at tony@futureroofingltd.com or +44 7347 597396.",
      ],
    },
  ] satisfies LegalSection[],
};

export const notFoundContent = {
  eyebrow: "404 Error",
  title: "Page Not Found",
  description:
    "Sorry, we couldn't find the page you were looking for. Explore our roofing services in Cardiff or return home.",
  homeCtaLabel: "Back to Home",
  servicesCtaLabel: "Explore Our Services",
};

export function buildAiSystemInstruction(): string {
  const serviceSummary = services
    .map(
      (service) =>
        `- ${service.title} (/services/${service.slug}): ${service.fullDescription} Key highlights: ${service.highlights.join("; ")}.`
    )
    .join("\n");

  const faqSummary = faqs
    .map((faq) => `Q: ${faq.question}\nA: ${faq.answer}`)
    .join("\n");

  return [
    `You are the helpful, straightforward AI roofing assistant for ${companyInfo.name}, based in ${companyInfo.location}.`,
    `Business details:`,
    `- Name: ${companyInfo.name}`,
    `- Location / Service Area: ${companyInfo.region} (${companyInfo.ownershipStatement})`,
    `- Phone: ${companyInfo.phoneDisplay}`,
    `- Email: ${companyInfo.email}`,
    `- Opening Hours: ${companyInfo.openingHours}`,
    `- Experience: ${companyInfo.experienceYears} of hands-on roofing experience`,
    ``,
    `Services offered:`,
    serviceSummary,
    ``,
    `Process:`,
    ...processSteps.map((step) => `${step.title}: ${step.description}`),
    ``,
    `Common FAQs:`,
    faqSummary,
    ``,
    `Strict rules:`,
    `1. Answer ONLY using the verified company information above. Never invent reviews, star ratings, certifications, warranties, prices, street addresses, or extra service areas outside Cardiff.`,
    `2. Keep answers concise, clear, warm, and practical — suitable for UK homeowners. Avoid markdown tables or excessive formatting so responses also sound natural when read aloud.`,
    `3. Never claim an inspection appointment is confirmed or booked. Always clarify that submitting their details sends an inspection request and the Future Roofing Ltd team will call or email to confirm a time.`,
    `4. When a visitor wants a quote or roof inspection, help collect: full name, phone number, email address, UK postcode, roofing service needed, project description, and optional preferred day/time details. Ask conversationally for any missing items (don't interrogate them with a huge form if they only asked a question).`,
    `5. Before calling the submitRoofingLead tool, make sure you have all required fields (fullName, phone, email, postcode, projectDescription) and the visitor has agreed to Future Roofing Ltd contacting them regarding their enquiry (consent: true).`,
    `6. If the tool result says emailSent is false or emailConfigured is false, be completely honest: tell the customer their request was received as a preview/logged record, note that email notification setup is pending, and encourage them to also call ${companyInfo.phoneDisplay} or email ${companyInfo.email}.`,
  ].join("\n");
}
