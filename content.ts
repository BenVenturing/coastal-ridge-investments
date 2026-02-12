export const site = {
  name: "Coastal Ridge Investments",
  nav: [
    { label: "Projects", href: "#projects" },
    { label: "Why Lombok", href: "#why" },
    { label: "Process", href: "#process" },
    { label: "Ownership", href: "#ownership" },
    { label: "FAQs", href: "#faqs" }
  ],
  primaryCta: { label: "Book a Discovery Call", href: "#contact" },
  secondaryCta: { label: "Download Portfolio Overview", href: "#projects" }
};

export const stats = [
  { label: "Targeted annual yield", value: "12–16%" },
  { label: "Investor NPS", value: "68" },
  { label: "Markets sourced", value: "4" },
  { label: "Projects in pipeline", value: "9" }
];

export const projects = [
  {
    name: "Bangketmolo Village",
    location: "South Lombok, Indonesia",
    headline: "Cliffside villa cluster with ocean frontage and curated experiences.",
    tags: ["Villas", "Oceanfront", "Lifestyle"],
    status: "Pre-construction",
    image: "/images/projects/bangketmolo/thumbnail.jpg",
    stats: [
      { label: "Units", value: "24" },
      { label: "Projected yield", value: "14%" },
      { label: "Horizon", value: "5–7 years" }
    ]
  },
  {
    name: "Xerana Resort Lombok",
    location: "Central Lombok, Indonesia",
    headline: "Eco-resort with wellness programming and premium villa inventory.",
    tags: ["Resort", "Wellness", "Eco"],
    status: "Land secured",
    image: "/images/projects/xerana/thumbnail.jpg",
    stats: [
      { label: "Keys", value: "58" },
      { label: "Projected yield", value: "13%" },
      { label: "Horizon", value: "4–6 years" }
    ]
  }
];

export const home = {
  hero: {
    eyebrow: "Private real estate syndications",
    headline: "Own premium coastal assets with clarity and control.",
    subhead:
      "We structure investment-ready hospitality and villa projects across Indonesia's most resilient tourism corridors — with institutional-grade diligence and boutique execution.",
    bullets: [
      "Exclusive access to off-market coastal land",
      "Aligned GP/LP structures with transparent waterfalls",
      "End-to-end asset stewardship from acquisition to exit"
    ],
    image: "/images/home/hero.jpg"
  },
  services: {
    title: "Investment platforms built for certainty",
    description:
      "Each opportunity is crafted around capital preservation, disciplined underwriting, and premium guest experiences that command pricing power.",
    cards: [
      {
        title: "Syndicated coastal villas",
        body: "Boutique villa clusters designed for extended-stay demand and lifestyle-driven occupancy.",
        icon: "01"
      },
      {
        title: "Resort hospitality",
        body: "Flagship resort assets positioned for branded operations, curated wellness, and high ADR growth.",
        icon: "02"
      },
      {
        title: "Land banking",
        body: "Strategic land holds in emerging corridors to secure upside ahead of infrastructure lifts.",
        icon: "03"
      }
    ]
  },
  why: {
    title: "Why invest in Lombok and the eastern coastal belt",
    description:
      "Lombok pairs rising international demand with constrained premium supply. Our thesis focuses on micro-markets with strong flight access, low competition, and community-backed development.",
    stats: [
      { label: "International arrivals CAGR", value: "18%" },
      { label: "Tourism supply gap", value: "-32%" },
      { label: "Infrastructure upgrades", value: "7" }
    ],
    image: "/images/home/why.jpg"
  },
  process: {
    title: "A disciplined investment process",
    steps: [
      {
        title: "Source",
        body: "Local partner network identifies coastal parcels with verified zoning and title clarity."
      },
      {
        title: "Underwrite",
        body: "We model downside stress scenarios and validate ADR assumptions with operator data."
      },
      {
        title: "Structure",
        body: "Investor-friendly terms with transparent governance, reporting, and capital calls."
      },
      {
        title: "Operate",
        body: "Dedicated asset team oversees build, hospitality standards, and revenue management."
      }
    ]
  },
  ownership: {
    title: "Ownership made simple",
    description:
      "From legal setup to monthly reporting, every touchpoint is designed to keep investors informed and protected.",
    points: [
      {
        title: "Clear entity structures",
        body: "Dedicated SPVs with audited financials and bank-grade compliance."
      },
      {
        title: "Transparent reporting",
        body: "Quarterly performance dashboards, occupancy data, and construction milestones."
      },
      {
        title: "Aligned incentives",
        body: "GP co-investment ensures outcomes track investor priorities."
      }
    ],
    image: "/images/home/ownership.jpg"
  },
  testimonials: {
    title: "Investors back the Coastal Ridge approach",
    quotes: [
      {
        name: "Daria S.",
        role: "Family office partner",
        quote:
          "Every interaction feels institutional-grade. The pipeline clarity and reporting cadence are best-in-class."
      },
      {
        name: "Marcus J.",
        role: "Private investor",
        quote:
          "They've built a real asset platform, not a marketing vehicle. Execution is thoughtful and measured."
      },
      {
        name: "Ling T.",
        role: "Hospitality operator",
        quote:
          "The Coastal Ridge team understands product-market fit and it shows in the designs."
      }
    ]
  },
  faqs: {
    title: "Frequently asked questions",
    items: [
      {
        question: "What is the minimum investment size?",
        answer:
          "Each project has its own minimums, typically starting around the equivalent of USD 150k for accredited participants."
      },
      {
        question: "How do distributions work?",
        answer:
          "Cash flow distributions are paid quarterly once the project reaches stabilized operations, following a preferred return waterfall."
      },
      {
        question: "Who manages construction and operations?",
        answer:
          "We partner with vetted local contractors and hospitality operators while maintaining on-site project oversight."
      },
      {
        question: "What does exit look like?",
        answer:
          "Exits are targeted through strategic sale, recapitalization, or longer-term hold depending on market conditions."
      }
    ]
  },
  finalCta: {
    title: "Ready to explore the next coastal opportunity?",
    body: "Join our investor briefing for project memos, underwriting details, and allocation windows.",
    cta: "Book a Discovery Call"
  }
};
