"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mail, Plus, Check, Minus, Copy } from "lucide-react";
import { useQuoteCart, useSiteRuntime } from "./Providers";
import { QuickQuoteModal } from "./QuickQuoteModal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import type { EnquiryItem } from "@/db/schema";

const QTY_PRESETS = ["1", "10", "50", "100"];

export function ProductDetailActions({ item }: { item: EnquiryItem }) {
  const { addItem } = useQuoteCart();
  const { openDirectWhatsApp, showPublicPrices } = useSiteRuntime();
  const [qty, setQty] = useState(item.qty || "1");
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [copiedSku, setCopiedSku] = useState(false);
  const addedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const stepQty = (delta: number) => {
    const parsed = parseInt(qty, 10);
    const next = Math.max(1, (Number.isFinite(parsed) ? parsed : 1) + delta);
    setQty(String(next));
  };

  const handleCopySku = async () => {
    if (!item.sku || typeof navigator === "undefined" || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(item.sku);
      setCopiedSku(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedSku(false), 1800);
    } catch {
      // ignore clipboard denial
    }
  };

  const configuredItem: EnquiryItem = {
    ...item,
    qty: qty || "1",
    listedPrice: showPublicPrices ? item.listedPrice : null,
  };

  const handleAdd = () => {
    addItem({
      productId: configuredItem.productId,
      sku: configuredItem.sku || "CUSTOM",
      name: configuredItem.name,
      brand: configuredItem.brand,
      qty: configuredItem.qty,
      unit: configuredItem.unit || "NOS",
      listedPrice: configuredItem.listedPrice ?? null,
    });
    setJustAdded(true);
    if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <>
      <div className="space-y-4 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="pdp-qty-input"
              className="text-xs font-mono uppercase tracking-wider text-stone-500"
            >
              Required Qty ({item.unit || "NOS"})
            </label>
            <div className="inline-flex items-center rounded-md border border-stone-300 bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => stepQty(-1)}
                aria-label="Decrease quantity"
                className="px-2.5 py-2 text-stone-600 hover:bg-stone-100 hover:text-[#141A21] active:scale-95 transition-[background-color,transform] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <input
                id="pdp-qty-input"
                inputMode="numeric"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="w-16 border-x border-stone-200 bg-white px-2 py-2 text-base sm:text-sm font-mono-num text-center text-[#141A21] outline-none focus:bg-orange-50/40"
              />
              <button
                type="button"
                onClick={() => stepQty(1)}
                aria-label="Increase quantity"
                className="px-2.5 py-2 text-stone-600 hover:bg-stone-100 hover:text-[#141A21] active:scale-95 transition-[background-color,transform] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex items-center gap-1.5">
              {QTY_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setQty(preset)}
                  className={`rounded px-2 py-1 text-xs font-mono-num border active:scale-95 transition-[background-color,border-color,color,transform] cursor-pointer ${
                    qty === preset
                      ? "border-[#C24D00] bg-orange-50 text-[#B84700] font-semibold"
                      : "border-stone-200 bg-white text-stone-600 hover:border-stone-400"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {item.sku && (
            <button
              type="button"
              onClick={handleCopySku}
              className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 text-xs font-mono active:scale-95 transition-[background-color,border-color,color,transform] cursor-pointer ${
                copiedSku
                  ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                  : "border-stone-200 bg-[#FAFAF8] text-stone-600 hover:border-stone-400 hover:text-[#141A21]"
              }`}
              title="Copy part code to clipboard"
            >
              {copiedSku ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied SKU</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy {item.sku}</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => openDirectWhatsApp({ items: [configuredItem] })}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#15803D] active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Get Quote on WhatsApp
          </button>
          <button
            type="button"
            onClick={() => setEmailModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#141A21] px-4 py-3 text-sm font-semibold text-white hover:bg-[#EA6A12] active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            Email Enquiry
          </button>
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center justify-center gap-2 rounded-md border px-4 py-3 text-sm font-semibold active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-150 cursor-pointer ${
              justAdded
                ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                : "border-[#141A21] bg-white text-[#141A21] hover:bg-stone-100"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" />
                Added to Quote List
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Add to Quote List
              </>
            )}
          </button>
        </div>

        <p className="text-xs text-stone-500">
          WhatsApp opens immediately with this product pre-filled, or click Email Enquiry for a formal quotation &amp; confirmation email.
        </p>
      </div>

      <QuickQuoteModal
        isOpen={emailModalOpen}
        onClose={() => setEmailModalOpen(false)}
        item={configuredItem}
      />
    </>
  );
}
