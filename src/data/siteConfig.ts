export const siteConfig = {
  companyName: "Red Machineries & Press Tools",
  shortName: "Red Machineries",
  tagline: "Precision Special Purpose Machines, Hydraulic Systems & Press Tools",
  establishedYear: 2014,
  description:
    "Custom-engineered Special Purpose Machines (SPMs), hydraulic presses, testing rigs, hydraulic power packs, and precision industrial fixtures with complete turnkey commissioning.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  // Contact details intentionally omitted for now; populate these fields when ready
  contact: {
    phones: [] as { label: string; number: string }[],
    email: "",
    whatsappNumber: "",
    address: "",
    googleMapsEmbedUrl: "",
    businessHours: "Monday – Saturday, 9:00 AM – 6:30 PM IST",
  },

  navLinks: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Services", href: "/services" },
    { label: "Contact Us", href: "/contact" },
  ],

  heroSlides: [
    {
      id: "slide-1",
      image: "/images/machines/carousel-1.svg",
      eyebrow: "Special Purpose Machinery",
      headline: "Engineered for High-Precision Industrial Production",
      subheadline:
        "Custom-built Special Purpose Machines, hydraulic presses, and automated assembly systems designed to match your exact shop-floor cycle times.",
      primaryCta: { label: "Explore Machines", href: "/products" },
      secondaryCta: { label: "Request a Quote", href: "/contact" },
    },
    {
      id: "slide-2",
      image: "/images/machines/carousel-2.svg",
      eyebrow: "Hydraulic Presses & Press Tools",
      headline: "Heavy-Duty Press Systems Built for Continuous Duty",
      subheadline:
        "From 20-ton C-frame presses to 250-ton 4-pillar deep draw hydraulic presses with PLC & HMI controls and safety light curtains.",
      primaryCta: { label: "View Press Systems", href: "/products" },
      secondaryCta: { label: "Our Services", href: "/services" },
    },
    {
      id: "slide-3",
      image: "/images/machines/carousel-3.svg",
      eyebrow: "Turnkey Commissioning",
      headline: "From CAD Engineering to Production Sign-Off",
      subheadline:
        "We design, fabricate, test at our facility, install at your factory floor, and train your operators until full production runs smoothly.",
      primaryCta: { label: "How We Work", href: "/services" },
      secondaryCta: { label: "Get a Quote", href: "/contact" },
    },
    {
      id: "slide-4",
      image: "/images/machines/carousel-4.svg",
      eyebrow: "Testing Rigs & Hydraulic Power Packs",
      headline: "Reliable Quality Testing & Custom Power Units",
      subheadline:
        "Automated endurance test benches, pneumatic/hydraulic leak testers, and custom high-pressure power packs engineered for repeatability.",
      primaryCta: { label: "Browse Catalog", href: "/products" },
      secondaryCta: { label: "Contact Us", href: "/contact" },
    },
  ],

  whyChooseUs: [
    {
      title: "Turnkey Commissioning",
      description:
        "We install every machine at your factory, conduct live trial runs, and train your operators until production runs reliably.",
    },
    {
      title: "Confirmed Industrial Specs",
      description:
        "Every machine is built to verified tonnage, cycle-time, and tolerance requirements with PLC/HMI automation.",
    },
    {
      title: "10+ Years of Engineering Expertise",
      description:
        "Trusted by leading automotive, electrical transmission, and precision engineering manufacturers.",
    },
    {
      title: "Warranty & After-Sales Support",
      description:
        "Comprehensive 12-month mechanical & hydraulic warranty backed by responsive preventive maintenance and spare support.",
    },
  ],

  clients: [
    "Apex Auto Components",
    "Vanguard Transmission Systems",
    "Precision Forge & Stampings",
    "Southern Powerline Hardware",
    "Delta Drivetrain Industries",
    "Metro Heavy Fabrication",
  ],
};
