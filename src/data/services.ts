export interface ServiceBlock {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  icon: "cog" | "layers" | "gauge" | "zap" | "wrench" | "shield";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface RecentProject {
  id: string;
  title: string;
  clientCategory: string;
  summary: string;
  image: string;
  specsHighlight: string;
}

export const serviceBlocks: ServiceBlock[] = [
  {
    id: "spm-design",
    title: "Special Purpose Machines (SPMs)",
    description:
      "End-to-end custom engineering of automated assembly, pressing, crimping, and multi-spindle machining SPMs tailored to your component drawings.",
    highlights: [
      "Custom 3D CAD mechanical & pneumatic design",
      "PLC & HMI automation integration",
      "Cycle-time optimization for mass production",
    ],
    icon: "cog",
  },
  {
    id: "press-tools-dies",
    title: "Press Tools, Dies & Hydraulic Presses",
    description:
      "Design and manufacture of progressive dies, deep-draw tooling, blanking tools, and heavy-duty C-frame & 4-pillar hydraulic presses.",
    highlights: [
      "20 Ton to 250 Ton hydraulic press builds",
      "Hardened tool-steel progressive & forming dies",
      "Die tryout & first-article sample validation",
    ],
    icon: "layers",
  },
  {
    id: "testing-machines",
    title: "Testing & Inspection Rigs",
    description:
      "Automated pneumatic leak testers, hydrostatic burst benches, load-cell force testers, and endurance rigs with digital pass/fail traceability.",
    highlights: [
      "Pressure decay & mass-flow leak detection",
      "Real-time HMI graphs & USB data export",
      "Poka-yoke part presence & barcode interlocks",
    ],
    icon: "gauge",
  },
  {
    id: "hydraulic-power-packs",
    title: "Hydraulic Power Packs & Cylinders",
    description:
      "Custom-sized hydraulic power units, CETOP valve manifolds, and tie-rod or welded cylinders engineered for continuous factory duty.",
    highlights: [
      "Pressures up to 350 Bar",
      "Energy-efficient variable displacement pumps",
      "Complete hydraulic circuit retrofits",
    ],
    icon: "zap",
  },
  {
    id: "jigs-fixtures",
    title: "Industrial Jigs & CNC Fixtures",
    description:
      "Hydraulic, pneumatic, and manual workholding fixtures for VMC, HMC, welding, and inspection applications with micron-level repeatability.",
    highlights: [
      "Hydraulic swing-clamp & zero-point fixtures",
      "Air-blast seating confirmation sensors",
      "Stress-relieved & precision-ground bases",
    ],
    icon: "wrench",
  },
  {
    id: "turnkey-commissioning",
    title: "Turnkey Commissioning & After-Sales",
    description:
      "Complete factory-floor installation, production trial sign-off, operator training, and responsive after-sales maintenance support.",
    highlights: [
      "On-site erection, leveling & utility hookup",
      "Hands-on operator & maintenance training",
      "12-month warranty & rapid spares availability",
    ],
    icon: "shield",
  },
];

export const howWeWorkSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Requirement Study & CAD Design",
    description:
      "We review your component drawings, target cycle time, and factory layout to submit a confirmed 3D machine concept and specification sheet.",
  },
  {
    step: "02",
    title: "Precision Manufacturing & Assembly",
    description:
      "In-house fabrication, CNC machining, hydraulic assembly, and PLC/HMI control cabinet wiring built to strict quality checklists.",
  },
  {
    step: "03",
    title: "Factory Acceptance Trials (FAT)",
    description:
      "Every machine undergoes full-load dry runs and live component trials at our workshop so you can inspect cycle time and quality before dispatch.",
  },
  {
    step: "04",
    title: "Turnkey Commissioning & Training",
    description:
      "Our engineers install the machine at your facility, integrate it into your line, and train your operators until it runs smoothly in production.",
  },
];

export const industriesServed = [
  {
    name: "Automotive & EV Components",
    detail: "Drivetrain housings, damper assemblies, chassis stampings, and leak testing.",
  },
  {
    name: "Electrical Transmission",
    detail: "Vibration damper crimping presses, conductor clamps, and insulator hardware.",
  },
  {
    name: "Heavy Engineering & Fabrication",
    detail: "High-tonnage hydraulic presses, straightening systems, and custom power packs.",
  },
  {
    name: "Precision CNC & Casting Units",
    detail: "Multi-spindle drilling/tapping SPMs and hydraulic zero-point VMC/HMC fixtures.",
  },
  {
    name: "Industrial Valves & Pumps",
    detail: "Hydrostatic test benches, pressure-decay leak rigs, and assembly presses.",
  },
  {
    name: "General Manufacturing",
    detail: "Bespoke automation cells and poka-yoke assembly stations.",
  },
];

export const recentProjects: RecentProject[] = [
  {
    id: "proj-1",
    title: "40T Vibration Damper End Press Line",
    clientCategory: "Electrical Transmission Sector",
    summary:
      "Delivered and commissioned two synchronized 40-ton PLC crimping presses cutting assembly time by 45%.",
    image: "/images/machines/vibration-damper-press.svg",
    specsHighlight: "40 Ton · 12s Cycle · Turnkey Installed",
  },
  {
    id: "proj-2",
    title: "150T Deep Draw Hydraulic Press",
    clientCategory: "Tier-1 Automotive Supplier",
    summary:
      "4-pillar deep draw press with 50-ton die cushion and recipe-based HMI for multi-SKU sheet metal housings.",
    image: "/images/machines/hydraulic-deep-draw-press.svg",
    specsHighlight: "150 Ton · 50 Recipes · Light Curtain Safety",
  },
  {
    id: "proj-3",
    title: "Dual-Station Leak & Endurance Rig",
    clientCategory: "Precision Drivetrain Manufacturer",
    summary:
      "Automated 100-bar hydrostatic & pneumatic test bench with digital pressure curves and USB QC batch logs.",
    image: "/images/machines/endurance-leak-tester.svg",
    specsHighlight: "100 Bar · Dual Station · Auto Data Log",
  },
];
