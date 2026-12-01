import React from "react";
import Link from "next/link";
import { ArrowLeft, Search, Package, Phone } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[70dvh] flex items-center justify-center bg-[#FBFBFA] px-5 py-16">
      <div className="w-full max-w-xl rounded-lg border border-[#E4E4E0] bg-white p-8 sm:p-10 shadow-xs space-y-6">
        <div className="inline-flex items-center gap-2 rounded bg-orange-50 border border-orange-200 px-3 py-1 text-xs font-mono font-semibold text-[#B84700]">
          HTTP 404 • PAGE NOT FOUND
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141A21]">
            This product or page could not be found
          </h1>
          <p className="text-sm text-stone-600 leading-relaxed">
            The SKU or link may have been updated or moved. Search our 35,000+ genuine OEM industrial catalog or send us your part number directly for an instant B2B quote.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-md bg-[#C24D00] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#9E3E00] active:scale-[0.98] transition-[background-color,transform]"
          >
            <Search className="w-4 h-4" />
            Search All Products
          </Link>
          <Link
            href="/brands"
            className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#141A21] hover:border-[#141A21] active:scale-[0.98] transition-[border-color,transform]"
          >
            <Package className="w-4 h-4" />
            Browse OEM Brands
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-stone-600 hover:text-[#141A21] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back Home
          </Link>
        </div>

        <div className="border-t border-stone-200 pt-4 flex items-center justify-between text-xs text-stone-500">
          <span>Need a hard-to-find part number?</span>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 font-semibold text-[#B84700] hover:underline"
          >
            <Phone className="w-3.5 h-3.5" />
            Contact RFQ Desk
          </Link>
        </div>
      </div>
    </section>
  );
}
