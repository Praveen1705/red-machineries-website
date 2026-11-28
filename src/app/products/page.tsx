import type { Metadata } from "next";
import ProductCatalog from "@/components/ProductCatalog";
import QuoteBanner from "@/components/QuoteBanner";

export const metadata: Metadata = {
  title: "Products & Machines",
  description:
    "Explore Special Purpose Machines, hydraulic presses, testing rigs, hydraulic power packs, and precision industrial fixtures built by Red Machineries & Press Tools.",
};

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;

  return (
    <>
      {/* Page Header */}
      <section className="bg-oxford-800 text-white py-14 sm:py-16 border-b border-oxford-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-crimson-500">
            Machine Catalog
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight">
            Our Machines &amp; Press Tools
          </h1>
          <p className="mt-4 max-w-2xl text-oxford-100 text-base sm:text-lg leading-relaxed">
            Filter by machine category to inspect confirmed technical specifications, cycle times,
            and application details. New custom builds are added to our catalog every month.
          </p>
        </div>
      </section>

      {/* Filterable Catalog */}
      <section className="py-14 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductCatalog initialCategory={params.category} />
        </div>
      </section>

      {/* "Can't find your machine?" Banner */}
      <QuoteBanner
        title="Can't Find Your Exact Machine in the Catalog?"
        description="Most of our Special Purpose Machines and press tools are custom-built to customer drawings. Share your component specs and we will design a solution from scratch."
        buttonLabel="Request a Custom Build"
        href="/contact?product=Custom+Machine+Requirement"
      />
    </>
  );
}
