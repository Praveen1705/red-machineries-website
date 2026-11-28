import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Factory, Award } from "lucide-react";
import { products, getProductBySlug } from "@/data/products";
import ProductGallery from "@/components/ProductGallery";
import QuoteBanner from "@/components/QuoteBanner";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Machine Not Found" };
  }

  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      {/* Breadcrumb Bar */}
      <div className="bg-oxford-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-oxford-800 hover:text-crimson-600 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Machines
          </Link>
          <span className="rounded-full bg-oxford-800 px-3 py-1 text-xs font-semibold text-white">
            {product.category}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left: Interactive Multi-Photo Gallery */}
            <div className="lg:col-span-6">
              <ProductGallery productName={product.name} photos={product.photos} />
            </div>

            {/* Right: Machine Details & Specs */}
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-crimson-600">
                {product.category}
              </span>
              <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-oxford-900">
                {product.name}
              </h1>
              <p className="mt-4 text-base text-slate-700 leading-relaxed">
                {product.shortDescription}
              </p>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {product.detailedDescription}
              </p>

              {/* Key Highlights */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {product.keyFacts.map((fact) => (
                  <span
                    key={fact}
                    className="inline-flex items-center gap-1.5 rounded-md bg-oxford-50 border border-oxford-200 px-3 py-1.5 text-xs font-semibold text-oxford-900"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-crimson-600" />
                    {fact}
                  </span>
                ))}
              </div>

              {/* Application & Client Info */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-oxford-700">
                    <Factory className="h-4 w-4 text-crimson-600" />
                    Used For
                  </div>
                  <p className="mt-1.5 text-sm text-slate-800">{product.usedFor}</p>
                </div>

                {product.madeFor && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-oxford-700">
                      <Award className="h-4 w-4 text-crimson-600" />
                      Built For
                    </div>
                    <p className="mt-1.5 text-sm text-slate-800">{product.madeFor}</p>
                  </div>
                )}
              </div>

              {/* Technical Specifications Table */}
              <div className="mt-8">
                <h2 className="text-lg font-bold text-oxford-900 mb-3">
                  Key Specifications
                </h2>
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <tbody className="divide-y divide-slate-200">
                      {product.specifications.map((spec, idx) => (
                        <tr
                          key={spec.label}
                          className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/80"}
                        >
                          <th
                            scope="row"
                            className="w-5/12 px-4 py-3 text-left font-semibold text-oxford-900"
                          >
                            {spec.label}
                          </th>
                          <td className="px-4 py-3 text-slate-700">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Enquiry CTA */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-crimson-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-crimson-700 transition-colors"
                >
                  Enquire About This Machine
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3.5 text-sm font-semibold text-oxford-900 hover:bg-slate-50 transition-colors"
                >
                  Browse More Machines
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuoteBanner
        title="Need Custom Tonnage, Fixtures, or Cycle Times?"
        description="Every machine can be tailored to your component geometry, floor space, and automation level."
        buttonLabel="Request Custom Specification"
        href={`/contact?product=${encodeURIComponent(product.name + " (Custom Spec)")}`}
      />
    </>
  );
}
