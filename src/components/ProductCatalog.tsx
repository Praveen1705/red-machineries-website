"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  products,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from "@/data/products";

interface ProductCatalogProps {
  initialCategory?: string;
}

export default function ProductCatalog({ initialCategory }: ProductCatalogProps) {
  const validInitial = PRODUCT_CATEGORIES.includes(initialCategory as ProductCategory)
    ? (initialCategory as ProductCategory)
    : "All";

  const [selectedCategory, setSelectedCategory] = useState<"All" | ProductCategory>(
    validInitial
  );

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-2.5 mb-10">
        <button
          type="button"
          onClick={() => setSelectedCategory("All")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
            selectedCategory === "All"
              ? "bg-oxford-800 text-white border-oxford-800 shadow-sm"
              : "bg-white text-slate-700 border-slate-300 hover:border-oxford-600 hover:text-oxford-800"
          }`}
        >
          All Machines ({products.length})
        </button>

        {PRODUCT_CATEGORIES.map((category) => {
          const count = products.filter((p) => p.category === category).length;
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                active
                  ? "bg-crimson-600 text-white border-crimson-600 shadow-sm"
                  : "bg-white text-slate-700 border-slate-300 hover:border-oxford-600 hover:text-oxford-800"
              }`}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <article
            key={product.slug}
            className="group flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-lg hover:border-oxford-300 transition-all"
          >
            <Link href={`/products/${product.slug}`} className="relative aspect-[4/3] overflow-hidden bg-oxford-900">
              <img
                src={product.photos[0].src}
                alt={product.name}
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 rounded-md bg-oxford-900/90 px-2.5 py-1 text-xs font-semibold text-white border border-white/15">
                {product.category}
              </span>
            </Link>

            <div className="flex flex-1 flex-col p-6">
              <h2 className="text-lg font-bold text-oxford-900 group-hover:text-crimson-600 transition-colors">
                <Link href={`/products/${product.slug}`}>{product.name}</Link>
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                {product.shortDescription}
              </p>

              {/* Key Facts */}
              <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                {product.keyFacts.map((fact) => (
                  <li key={fact} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="h-3.5 w-3.5 text-crimson-600 shrink-0" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-oxford-800 hover:text-crimson-600 transition-colors"
                >
                  View Full Specs
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="text-xs font-semibold text-crimson-600 hover:underline"
                >
                  Enquire
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
