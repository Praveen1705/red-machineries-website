import type { Metadata } from "next";
import {
  Cog,
  Layers,
  Gauge,
  Zap,
  Wrench,
  ShieldCheck,
  CheckCircle2,
  Factory,
} from "lucide-react";
import QuoteBanner from "@/components/QuoteBanner";
import {
  serviceBlocks,
  howWeWorkSteps,
  industriesServed,
  type ServiceBlock,
} from "@/data/services";

export const metadata: Metadata = {
  title: "Services & Turnkey Commissioning",
  description:
    "Six core engineering services: Special Purpose Machines, press tools & dies, testing rigs, hydraulic power packs, industrial fixtures, and turnkey commissioning.",
};

const iconMap: Record<ServiceBlock["icon"], typeof Cog> = {
  cog: Cog,
  layers: Layers,
  gauge: Gauge,
  zap: Zap,
  wrench: Wrench,
  shield: ShieldCheck,
};

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-oxford-800 text-white py-14 sm:py-16 border-b border-oxford-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-crimson-500">
            Engineering Capabilities
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight">
            Services &amp; Turnkey Solutions
          </h1>
          <p className="mt-4 max-w-2xl text-oxford-100 text-base sm:text-lg leading-relaxed">
            From initial 3D concept design to factory-floor installation and operator training, we
            deliver complete industrial machinery solutions under one roof.
          </p>
        </div>
      </section>

      {/* Six Service Blocks */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-crimson-600">
              Core Offerings
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-oxford-900">
              Six Specialized Engineering Disciplines
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {serviceBlocks.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <div
                  key={service.id}
                  className="flex flex-col rounded-xl border border-slate-200 bg-white p-7 shadow-sm hover:shadow-md hover:border-oxford-300 transition-all"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-oxford-800 text-white mb-5">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-oxford-900">{service.title}</h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-crimson-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* "How We Work" Steps */}
      <section className="py-16 sm:py-20 bg-oxford-50/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-crimson-600">
              How We Work
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-oxford-900">
              Our 4-Step Turnkey Delivery Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howWeWorkSteps.map((item) => (
              <div
                key={item.step}
                className="relative rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-crimson-600 text-sm font-bold text-white mb-4">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-oxford-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-crimson-600">
              Industries We Serve
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-oxford-900">
              Proven Across Demanding Manufacturing Sectors
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industriesServed.map((industry) => (
              <div
                key={industry.name}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-oxford-800 text-white shrink-0">
                  <Factory className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-oxford-900">{industry.name}</h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {industry.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get a Quote Banner */}
      <QuoteBanner />
    </>
  );
}
