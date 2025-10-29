"use client";

import { useMemo, useState } from "react";
import { Navigation } from "./Navigation";
import { Hero } from "./Hero";
import { FragranceFilters, FilterState } from "./FragranceFilters";
import { FragranceGrid } from "./FragranceGrid";
import { Fragrance360Viewer } from "./Fragrance360Viewer";
import { FragranceFinderQuiz } from "./FragranceFinderQuiz";
import { Testimonials } from "./Testimonials";
import { InstagramCarousel } from "./InstagramCarousel";
import { BlogShowcase } from "./BlogShowcase";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { HeritageSections } from "./HeritageSections";
import { getAllFragrances } from "@/lib/fragrance";
import { fragranceFilters, Fragrance } from "@/data/fragrances";

const initialFilters: FilterState = {
  scentProfiles: [],
  occasions: [],
  ingredients: [],
  priceRange: "all",
  sortBy: "featured"
};

const matchFilter = (
  fragrance: Fragrance,
  filters: FilterState
) => {
  if (
    filters.scentProfiles.length &&
    !filters.scentProfiles.every((profile) =>
      fragrance.scentProfile.includes(profile)
    )
  ) {
    return false;
  }
  if (
    filters.occasions.length &&
    !filters.occasions.some((occasion) =>
      fragrance.occasions.includes(occasion)
    )
  ) {
    return false;
  }
  if (
    filters.ingredients.length &&
    !filters.ingredients.some((ingredient) =>
      fragrance.keyIngredients.includes(ingredient)
    )
  ) {
    return false;
  }
  const priceRange = fragranceFilters.priceRanges.find(
    (range) => range.id === filters.priceRange
  );
  if (priceRange) {
    if (
      fragrance.price < priceRange.min ||
      fragrance.price > priceRange.max
    ) {
      return false;
    }
  }
  return true;
};

export const LandingPage = () => {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [viewerFragrance, setViewerFragrance] = useState<Fragrance | null>(
    null
  );

  const filteredFragrances = useMemo(() => {
    const filtered = getAllFragrances().filter((fragrance) =>
      matchFilter(fragrance, filters)
    );
    switch (filters.sortBy) {
      case "price-asc":
        return filtered.sort((a, b) => a.price - b.price);
      case "price-desc":
        return filtered.sort((a, b) => b.price - a.price);
      default:
        return filtered;
    }
  }, [filters]);

  return (
    <div className="bg-hh-off-white">
      <Navigation />
      <main className="space-y-16 pt-24">
        <Hero />
        <section
          id="shop"
          className="mx-auto flex max-w-6xl flex-col gap-8 px-6 lg:flex-row lg:items-start"
        >
          <FragranceFilters filters={filters} onFilterChange={setFilters} />
          <div className="flex-1 space-y-6">
            <header className="flex flex-col gap-2">
              <h2 className="font-serif text-3xl text-hh-charcoal">
                Signature Collection
              </h2>
              <p className="text-sm text-hh-charcoal/70">
                Curated fragrances elevated by luminous botanicals, presented
                with immersive discovery rituals.
              </p>
            </header>
            <FragranceGrid
              fragrances={filteredFragrances}
              onView360={(fragrance) => setViewerFragrance(fragrance)}
            />
          </div>
        </section>
        <HeritageSections />
        <FragranceFinderQuiz />
        <Testimonials />
        <InstagramCarousel />
        <BlogShowcase />
        <ContactSection />
      </main>
      <Footer />
      <Fragrance360Viewer
        fragrance={viewerFragrance}
        open={Boolean(viewerFragrance)}
        onClose={() => setViewerFragrance(null)}
      />
    </div>
  );
};
