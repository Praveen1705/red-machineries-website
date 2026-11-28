export type ProductCategory =
  | "Special Purpose Machine"
  | "Testing Machine"
  | "Hydraulic Power Pack"
  | "Press and Die"
  | "Fixture";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductPhoto {
  src: string;
  caption: string;
}

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  featured: boolean;
  shortDescription: string;
  detailedDescription: string;
  keyFacts: string[];
  specifications: ProductSpec[];
  usedFor: string;
  madeFor?: string;
  photos: ProductPhoto[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Special Purpose Machine",
  "Press and Die",
  "Testing Machine",
  "Hydraulic Power Pack",
  "Fixture",
];

/**
 * Monthly Product Addition Guide (Section 4 of Project Plan):
 * To add new machines each month, append a new Product object to this array
 * and drop the corresponding landscape photos into /public/images/machines/.
 * Static detail pages (/products/[slug]) are generated automatically on build.
 */
export const products: Product[] = [
  {
    slug: "vibration-damper-end-press-machine",
    name: "Vibration Damper End Press Machine",
    category: "Special Purpose Machine",
    featured: true,
    shortDescription:
      "Dual-cylinder horizontal hydraulic pressing machine engineered for uniform crimping and end-assembly of overhead transmission line vibration dampers.",
    detailedDescription:
      "Designed for high-repeatability crimping and pressing of vibration damper weights onto messenger cables. Equipped with a Siemens PLC and 7-inch touch HMI for recipe selection, digital pressure monitoring, and two-hand safety interlocks.",
    keyFacts: ["40 Ton Capacity", "12 sec Cycle Time", "PLC + 7\" HMI"],
    specifications: [
      { label: "Tonnage / Load Capacity", value: "40 Ton (Adjustable 5–40 T)" },
      { label: "Cycle Time", value: "12 seconds per assembly" },
      { label: "Control Type", value: "PLC with 7-inch Colour Touch HMI" },
      { label: "Number of Cylinders", value: "2 Opposed Hydraulic Cylinders" },
      { label: "Size Range", value: "Cable Ø 8 mm to 28 mm" },
      { label: "Safety System", value: "Two-Hand Push Button + Light Curtain" },
    ],
    usedFor: "Electrical transmission hardware & overhead line fittings",
    madeFor: "Leading Electrical Transmission Manufacturer",
    photos: [
      {
        src: "/images/machines/vibration-damper-press.svg",
        caption: "Full machine assembly — front operator view",
      },
      {
        src: "/images/machines/detail-plc-panel.svg",
        caption: "Integrated PLC & 7-inch HMI operator control panel",
      },
      {
        src: "/images/machines/detail-hydraulic-cylinders.svg",
        caption: "Opposed precision hydraulic crimping cylinders & tooling",
      },
    ],
  },
  {
    slug: "hydraulic-deep-draw-press-150t",
    name: "PLC-Controlled Hydraulic Deep Draw Press (150T)",
    category: "Press and Die",
    featured: true,
    shortDescription:
      "Heavy-duty 4-pillar hydraulic deep draw press with programmable blank-holder cushion for wrinkle-free sheet metal forming.",
    detailedDescription:
      "Built on a stress-relieved welded steel frame with hard-chrome plated guide pillars for superior platen parallelism. Supports variable pressing speeds, dwell timers, and quick die-change clamping for automotive and industrial sheet-metal components.",
    keyFacts: ["150 Ton Main Ram", "4-Pillar Guided", "50 Ton Die Cushion"],
    specifications: [
      { label: "Tonnage / Load Capacity", value: "150 Ton Main Ram / 50 Ton Cushion" },
      { label: "Cycle Time", value: "18–25 seconds (stroke dependent)" },
      { label: "Control Type", value: "PLC + HMI with 50 Die Recipes" },
      { label: "Number of Cylinders", value: "1 Main + 2 Fast Approach + 1 Cushion" },
      { label: "Bed Size Range", value: "1200 mm × 1000 mm (Daylight 900 mm)" },
      { label: "Power Pack", value: "20 HP Variable Displacement Piston Pump" },
    ],
    usedFor: "Automotive stampings, stainless steel enclosures & deep-drawn housings",
    madeFor: "Tier-1 Automotive Stamping Supplier",
    photos: [
      {
        src: "/images/machines/hydraulic-deep-draw-press.svg",
        caption: "150-Ton 4-pillar hydraulic deep draw press",
      },
      {
        src: "/images/machines/detail-plc-panel.svg",
        caption: "Recipe-driven PLC control cabinet with pressure readout",
      },
      {
        src: "/images/machines/detail-hydraulic-cylinders.svg",
        caption: "Hard-chrome plated cylinders and guided bolster assembly",
      },
    ],
  },
  {
    slug: "automated-endurance-leak-testing-rig",
    name: "Automated Endurance & Leak Testing Rig",
    category: "Testing Machine",
    featured: true,
    shortDescription:
      "Multi-station pneumatic and hydrostatic test bench for automated pressure decay leak detection and cycle-life endurance validation.",
    detailedDescription:
      "Combines precision pressure transducers, automated pneumatic clamping fixtures, and pass/fail data logging via HMI. Eliminates manual testing variability and exports batch QC logs via USB for full production traceability.",
    keyFacts: ["0–100 Bar Range", "2-Station Indexing", "Auto Pass/Fail Log"],
    specifications: [
      { label: "Test Pressure Capacity", value: "0 to 100 Bar (Hydrostatic / Pneumatic)" },
      { label: "Cycle Time", value: "20 seconds per part (dual station)" },
      { label: "Control Type", value: "PLC + HMI with USB Batch Logging" },
      { label: "Number of Stations", value: "2 Independent Clamping Stations" },
      { label: "Part Size Range", value: "Up to 350 mm × 250 mm × 200 mm" },
      { label: "Measurement Accuracy", value: "±0.25% Full Scale" },
    ],
    usedFor: "Automotive fluid valves, cast housings & hydraulic manifold QA",
    madeFor: "Precision Drivetrain Manufacturer",
    photos: [
      {
        src: "/images/machines/endurance-leak-tester.svg",
        caption: "Dual-station automated leak & endurance test bench",
      },
      {
        src: "/images/machines/detail-plc-panel.svg",
        caption: "Digital pressure curve display & pass/fail HMI screen",
      },
      {
        src: "/images/machines/detail-hydraulic-cylinders.svg",
        caption: "Quick-seal pneumatic clamping fixture & manifold block",
      },
    ],
  },
  {
    slug: "custom-hydraulic-power-pack-250-bar",
    name: "Custom High-Pressure Hydraulic Power Pack (250 Bar)",
    category: "Hydraulic Power Pack",
    featured: true,
    shortDescription:
      "Compact, low-noise industrial hydraulic power unit featuring baffled reservoir, fin-tube oil cooler, and modular CETOP manifold valves.",
    detailedDescription:
      "Engineered for continuous 24/7 factory operation powering presses, clamping fixtures, and SPM actuators. Incorporates high-efficiency filtration, oil level/temperature interlocks, and vibration-isolated motor-pump mounting.",
    keyFacts: ["250 Bar Working", "250 L Reservoir", "15 HP IE3 Motor"],
    specifications: [
      { label: "Operating Pressure", value: "Up to 250 Bar Continuous" },
      { label: "Flow Rate", value: "45 LPM" },
      { label: "Control Type", value: "CETOP-5 Proportional & Solenoid Manifold" },
      { label: "Reservoir Capacity", value: "250 Litres (Baffled Steel Tank)" },
      { label: "Motor Rating", value: "15 HP / 415V / 3-Phase IE3 Motor" },
      { label: "Cooling & Filtration", value: "Air-Blast Oil Cooler + 10-Micron Return Filter" },
    ],
    usedFor: "Hydraulic presses, industrial SPMs & heavy workholding systems",
    photos: [
      {
        src: "/images/machines/hydraulic-power-pack.svg",
        caption: "250 Bar modular hydraulic power pack unit",
      },
      {
        src: "/images/machines/detail-hydraulic-cylinders.svg",
        caption: "CETOP manifold block, pressure gauges & relief valves",
      },
      {
        src: "/images/machines/detail-plc-panel.svg",
        caption: "Temperature, level & motor starter control junction",
      },
    ],
  },
  {
    slug: "multi-spindle-drilling-tapping-spm",
    name: "Multi-Spindle Drilling & Tapping SPM",
    category: "Special Purpose Machine",
    featured: false,
    shortDescription:
      "High-output 4-spindle indexing special purpose machine for simultaneous precision drilling, chamfering, and tapping of forged flanges.",
    detailedDescription:
      "Built with servo-driven ball-screw feed units and a 4-station rotary indexing table so loading/unloading happens concurrently with machining, cutting per-piece cycle time by more than 60%.",
    keyFacts: ["4 Servo Spindles", "9 sec Cycle Time", "Rotary Index Table"],
    specifications: [
      { label: "Spindle Configuration", value: "4 Servo-Driven Drilling/Tapping Heads" },
      { label: "Cycle Time", value: "9 seconds per finished flange" },
      { label: "Control Type", value: "PLC + Servo Motion Controller + HMI" },
      { label: "Indexing Table", value: "4-Station Heavy-Duty Cam Indexer" },
      { label: "Workpiece Size Range", value: "Ø 60 mm to Ø 220 mm" },
    ],
    usedFor: "Automotive hubs, transmission flanges & cast brackets",
    photos: [
      {
        src: "/images/machines/multi-spindle-spm.svg",
        caption: "4-spindle rotary indexing drilling & tapping SPM",
      },
      {
        src: "/images/machines/detail-plc-panel.svg",
        caption: "Servo feed & cycle counter control console",
      },
    ],
  },
  {
    slug: "hydraulic-cnc-machining-fixture",
    name: "Hydraulic Zero-Point CNC Machining Fixture",
    category: "Fixture",
    featured: false,
    shortDescription:
      "Precision hydraulic swing-clamp workholding fixture engineered for VMC/HMC machining centers with ±0.01 mm locating repeatability.",
    detailedDescription:
      "Hardened and ground alloy-steel base plate with integrated hydraulic swing clamps, work supports, and air-blast seating confirmation sensors to minimize setup time and eliminate part distortion during heavy milling.",
    keyFacts: ["±0.01 mm Repeatability", "6 Hydraulic Clamps", "Air-Seat Sensing"],
    specifications: [
      { label: "Clamping Force", value: "6 × 8 kN Hydraulic Swing Clamps" },
      { label: "Locating Accuracy", value: "±0.01 mm Repeatability" },
      { label: "Control Type", value: "Integrated Hydraulic Pressure Switch & Air-Seat Sensor" },
      { label: "Compatibility", value: "VMC / HMC 400–630 mm Pallets" },
      { label: "Material & Finish", value: "EN24 Hardened & Ground (58–60 HRC)" },
    ],
    usedFor: "High-volume CNC milling of cast iron & aluminum housings",
    photos: [
      {
        src: "/images/machines/cnc-machining-fixture.svg",
        caption: "Hydraulic multi-clamp CNC machining fixture",
      },
      {
        src: "/images/machines/detail-hydraulic-cylinders.svg",
        caption: "Integrated hydraulic swing clamps & locating pins",
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
