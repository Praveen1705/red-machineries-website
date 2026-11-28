import type { Metadata } from "next";
import { Clock, ShieldCheck, CheckCircle2 } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Send your Special Purpose Machine, hydraulic press, testing rig, or press tool enquiry directly to Red Machineries & Press Tools.",
};

interface ContactPageProps {
  searchParams: Promise<{ product?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const defaultProduct = params.product || "";

  return (
    <>
      {/* Page Header */}
      <section className="bg-oxford-800 text-white py-14 sm:py-16 border-b border-oxford-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-crimson-500">
            Get in Touch
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight">
            Contact Us &amp; Request a Quote
          </h1>
          <p className="mt-4 max-w-2xl text-oxford-100 text-base sm:text-lg leading-relaxed">
            Fill in the enquiry form below with your machine requirements. Our engineering team
            reviews every submission and responds with a technical quotation.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-14 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Enquiry Form */}
            <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
              <h2 className="text-2xl font-bold text-oxford-900">Send an Enquiry</h2>
              <p className="mt-1.5 text-sm text-slate-600 mb-6">
                Fields marked with <span className="text-crimson-600 font-semibold">*</span> are
                required so we can follow up accurately.
              </p>
              <ContactForm defaultProduct={defaultProduct} />
            </div>

            {/* Sidebar Information (phone, email, and address intentionally omitted for now) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-oxford-800 text-white">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-oxford-900">Business Hours</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {siteConfig.contact.businessHours}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-oxford-800 text-white p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <ShieldCheck className="h-6 w-6 text-crimson-500 shrink-0" />
                  <h3 className="text-lg font-bold">What Happens Next?</h3>
                </div>
                <ol className="space-y-3 text-sm text-oxford-100">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-crimson-500 shrink-0 mt-0.5" />
                    <span>Your enquiry is validated and routed directly to our engineering team.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-crimson-500 shrink-0 mt-0.5" />
                    <span>We review your tonnage, cycle time, and application details.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-crimson-500 shrink-0 mt-0.5" />
                    <span>We follow up with a clear technical proposal and delivery timeline.</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
