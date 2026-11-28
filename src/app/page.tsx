import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cog,
  Layers,
  Gauge,
  Zap,
  ShieldCheck,
  Building2,
} from "lucide-react";
import HeroCarousel from "@/components/HeroCarousel";
import QuoteBanner from "@/components/QuoteBanner";
import { siteConfig } from "@/data/siteConfig";
import { getFeaturedProducts } from "@/data/products";
import { recentProjects } from "@/data/services";

const whatWeDoTiles = [
  {
    title: "Special Purpose Machines",
    description:
      "Bespoke automated assembly, pressing, and multi-spindle machining SPMs tailored to your production line.",
    icon: Cog,
  },
  {
    title: "Hydraulic Presses & Dies",
    description:
      "Heavy-duty 20T–250T hydraulic presses, progressive dies, and deep-draw press tooling.",
    icon: Layers,
  },
  {
    title: "Testing & Inspection Rigs",
    description:
      "Automated pneumatic/hydrostatic leak testers and endurance rigs with pass/fail data logging.",
    icon: Gauge,
  },
  {
    title: "Power Packs & Fixtures",
    description:
      "High-pressure hydraulic power units up to 350 Bar and precision hydraulic CNC workholding fixtures.",
    icon: Zap,
  },
];

export default function HomePage() {
  const featuredMachines = getFeaturedProducts();

  return (
    <>
      {/* 1. Sliding Photo Carousel */}
      <HeroCarousel />

      {/* 2. "What We Do" Tiles */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-crimson-600">
              What We Do
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-oxford-900">
              Custom Industrial Machinery Engineered for Reliability
            </h2>
            <p className="mt-3 text-slate-600 text-base">
              Every machine is designed in-house, tested under full load, and commissioned directly on your shop floor.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whatWeDoTiles.map((tile) => {
              const Icon = tile.icon;
              return (
                <div
                  key={tile.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 hover:border-oxford-400 hover:bg-white hover:shadow-md transition-all"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-oxford-800 text-white mb-5">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-oxford-900">{tile.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {tile.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Featured Machines */}
      <section className="py-16 sm:py-20 bg-oxford-50/60 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-crimson-600">
                Featured Machines
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-oxford-900">
                Flagship Production Equipment
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-oxford-800 hover:text-crimson-600 transition-colors"
            >
              View All Machines
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredMachines.map((machine) => (
              <article
                key={machine.slug}
                className="group flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all"
              >
                <Link
                  href={`/products/${machine.slug}`}
                  className="relative aspect-[4/3] overflow-hidden bg-oxford-900"
                >
                  <img
                    src={machine.photos[0].src}
                    alt={machine.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-crimson-600">
                    {machine.category}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-oxford-900 group-hover:text-crimson-600 transition-colors">
                    <Link href={`/products/${machine.slug}`}>{machine.name}</Link>
                  </h3>
                  <ul className="mt-3 space-y-1 text-xs text-slate-600">
                    {machine.keyFacts.map((fact) => (
                      <li key={fact} className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-oxford-700 shrink-0" />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-4">
                    <Link
                      href={`/products/${machine.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-oxford-800 hover:text-crimson-600"
                    >
                      Technical Specifications
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Red Machineries */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-crimson-600">
                Why Choose {siteConfig.shortName}
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-oxford-900">
                Built for Heavy Duty. Commissioned for Production.
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Since {siteConfig.establishedYear}, {siteConfig.companyName} has partnered with
                industrial manufacturers to automate critical pressing, testing, and machining
                operations with verifiable accuracy.
              </p>
              <div className="mt-6 flex items-center gap-3 rounded-lg bg-oxford-50 border border-oxford-100 p-4">
                <ShieldCheck className="h-8 w-8 text-crimson-600 shrink-0" />
                <div className="text-sm">
                  <p className="font-bold text-oxford-900">Turnkey Commissioning Included</p>
                  <p className="text-slate-600">
                    On-site installation, production trials, and hands-on operator training.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {siteConfig.whyChooseUs.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 p-6 bg-white shadow-sm"
                >
                  <div className="h-1.5 w-10 rounded-full bg-crimson-600 mb-4" />
                  <h3 className="text-base font-bold text-oxford-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Recent Work / Finished Projects */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-crimson-600">
              Recent Work
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-oxford-900">
              Completed Machines &amp; Client Installations
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
            {recentProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm"
              >
                <div className="aspect-[16/10] bg-oxford-900 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-oxford-600">
                    {project.clientCategory}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-oxford-900">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {project.summary}
                  </p>
                  <p className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-crimson-600">
                    {project.specsHighlight}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Trusted Clients Showcase */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-oxford-600">
              Trusted by Leading Manufacturers
            </span>
            <h2 className="mt-2 text-2xl font-bold text-oxford-900">
              Partnering With Precision Engineering Teams
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {siteConfig.clients.map((client) => (
              <div
                key={client}
                className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-4 text-center text-xs font-semibold text-oxford-800"
              >
                <Building2 className="h-4 w-4 text-crimson-600 shrink-0" />
                <span>{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Get a Quote Banner */}
      <QuoteBanner />
    </>
  );
}
