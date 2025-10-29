"use client";

import { Fragrance } from "@/data/fragrances";
import { formatCurrency } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiRotateCcw, FiShield, FiThermometer, FiWind } from "react-icons/fi";
import { FragranceNotes } from "./FragranceNotes";
import { StickyAddToCart } from "./StickyAddToCart";
import { Fragrance360Viewer } from "./Fragrance360Viewer";

interface ProductDetailContentProps {
  fragrance: Fragrance;
}

export const ProductDetailContent = ({
  fragrance
}: ProductDetailContentProps) => {
  const [activeImage, setActiveImage] = useState(fragrance.galleryImages[0]);
  const [viewerOpen, setViewerOpen] = useState(false);

  return (
    <div className="bg-hh-off-white">
      <div className="relative">
        <div className="absolute inset-0">
          <div className="h-80 bg-gradient-to-b from-hh-charcoal via-hh-charcoal to-transparent" />
        </div>
        <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 py-24 lg:flex-row">
          <div className="flex-1 space-y-4">
            <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="relative h-[460px]"
                >
                  <Image
                    src={activeImage}
                    alt={`${fragrance.name} bottle`}
                    fill
                    className="h-full w-full object-cover transition duration-1000 hover:scale-105"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {fragrance.galleryImages.map((image) => (
                <button
                  type="button"
                  key={image}
                  onClick={() => setActiveImage(image)}
                  className={`focus-ring relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-2xl border ${
                    activeImage === image
                      ? "border-hh-purple"
                      : "border-transparent"
                  }`}
                  aria-label="Switch gallery image"
                >
                  <Image
                    src={image}
                    alt={`${fragrance.name} gallery thumbnail`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 space-y-6 rounded-3xl border border-white/20 bg-white/80 p-8 shadow-2xl backdrop-blur">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.35em] text-hh-purple">
                {fragrance.intensity}
              </p>
              <h1 className="font-serif text-4xl text-hh-charcoal">
                {fragrance.name}
              </h1>
              <p className="text-sm uppercase tracking-[0.35em] text-hh-charcoal/60">
                {fragrance.genderExpression} · {fragrance.rating.toFixed(1)} ★ ·{" "}
                {fragrance.reviews} reviews
              </p>
            </div>
            <p className="text-base leading-relaxed text-hh-charcoal/80">
              {fragrance.description}
            </p>
            <div className="flex flex-wrap gap-3">
              {fragrance.formatOptions.map((option) => (
                <span
                  key={option}
                  className="rounded-full border border-hh-charcoal/20 bg-white px-4 py-2 text-xs uppercase tracking-[0.35em] text-hh-charcoal"
                >
                  {option}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 rounded-2xl bg-hh-purple/10 px-4 py-3 text-xs uppercase tracking-[0.35em] text-hh-purple">
                <FiShield className="h-4 w-4" aria-hidden />
                Cruelty-Free
              </div>
              <div className="flex items-center gap-2 rounded-2xl bg-hh-purple/10 px-4 py-3 text-xs uppercase tracking-[0.35em] text-hh-purple">
                <FiThermometer className="h-4 w-4" aria-hidden />
                Small Batch
              </div>
              <div className="flex items-center gap-2 rounded-2xl bg-hh-purple/10 px-4 py-3 text-xs uppercase tracking-[0.35em] text-hh-purple">
                <FiWind className="h-4 w-4" aria-hidden />
                Air Freight Neutral
              </div>
            </div>
            <button
              type="button"
              onClick={() => setViewerOpen(true)}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-hh-charcoal/20 px-5 py-3 text-xs uppercase tracking-[0.35em] text-hh-charcoal transition hover:border-hh-purple/40 hover:text-hh-purple"
            >
              <FiRotateCcw aria-hidden className="h-4 w-4" />
              View 360° Experience
            </button>
            <div className="space-y-3 rounded-3xl bg-hh-charcoal/5 p-6 text-sm text-hh-charcoal/80">
              <p>
                {fragrance.story}
              </p>
              <p>
                Notes of{" "}
                {fragrance.notes.top.join(", ")} intertwine with{" "}
                {fragrance.notes.heart.join(", ")} before resting on{" "}
                {fragrance.notes.base.join(", ")}.
              </p>
            </div>
          </div>
          <StickyAddToCart
            fragranceName={fragrance.name}
            price={formatCurrency(fragrance.price)}
          />
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl gap-10 px-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-10">
          <FragranceNotes fragrance={fragrance} />
          <div className="space-y-4 rounded-3xl border border-hh-charcoal/10 bg-white/80 p-6 shadow-xl">
            <h2 className="font-serif text-2xl text-hh-charcoal">
              Ritual & Layering
            </h2>
            <p className="text-sm leading-relaxed text-hh-charcoal/80">
              Apply Midnight Serenade at pulse points after moisturizing with a
              scentless balm. Layer with Aurora Tea Rose for a radiant top note
              or Embers of Kyoto to deepen the smoky base.
            </p>
            <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-hh-charcoal/60">
              {fragrance.occasions.map((occasion) => (
                <span
                  key={occasion}
                  className="rounded-full border border-hh-charcoal/20 px-3 py-1"
                >
                  {occasion}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-4 rounded-3xl border border-hh-charcoal/10 bg-white/80 p-6 shadow-xl">
            <h2 className="font-serif text-2xl text-hh-charcoal">
              Provenance
            </h2>
            <ul className="space-y-3 text-sm text-hh-charcoal/80">
              {fragrance.keyIngredients.map((ingredient) => (
                <li key={ingredient}>
                  <strong className="uppercase tracking-[0.3em] text-hh-charcoal">
                    {ingredient}:
                  </strong>{" "}
                  Responsibly harvested through our fair-trade partnerships,
                  ensuring full transparency from farm to flacon.
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="space-y-6">
          {fragrance.lifestyleImages.map((image, index) => (
            <div
              key={`${fragrance.slug}-lifestyle-${index}`}
              className="relative h-64 overflow-hidden rounded-3xl"
            >
              <Image
                src={image}
                alt={`${fragrance.name} lifestyle inspiration ${index + 1}`}
                fill
                className="object-cover transition duration-1000 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
      <Fragrance360Viewer
        fragrance={fragrance}
        open={viewerOpen}
        onClose={() => setViewerOpen(false)}
      />
    </div>
  );
};
