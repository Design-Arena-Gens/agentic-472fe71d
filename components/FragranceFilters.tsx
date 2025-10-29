"use client";

import { fragranceFilters, PriceRangeId } from "@/data/fragrances";
import { Listbox, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { FiCheck, FiChevronDown } from "react-icons/fi";
import classNames from "classnames";

export interface FilterState {
  scentProfiles: string[];
  occasions: string[];
  ingredients: string[];
  priceRange: PriceRangeId;
  sortBy: "featured" | "price-asc" | "price-desc";
}

interface FragranceFiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

const toggleValue = (values: string[], value: string) => {
  if (values.includes(value)) {
    return values.filter((item) => item !== value);
  }
  return [...values, value];
};

export const FragranceFilters = ({
  filters,
  onFilterChange
}: FragranceFiltersProps) => {
  const setFilter = (partial: Partial<FilterState>) => {
    onFilterChange({ ...filters, ...partial });
  };

  const renderChipGroup = (
    title: string,
    group: string[],
    activeValues: string[],
    key: keyof FilterState
  ) => (
    <div className="space-y-2">
      <span className="text-sm font-semibold uppercase tracking-[0.3em] text-hh-charcoal">
        {title}
      </span>
      <div className="flex flex-wrap gap-2" role="group" aria-label={title}>
        {group.map((value) => {
          const isActive = activeValues.includes(value);
          return (
            <button
              key={value}
              type="button"
              className={classNames(
                "focus-ring rounded-full border px-4 py-2 text-sm transition",
                isActive
                  ? "border-hh-purple bg-hh-purple/10 text-hh-purple"
                  : "border-hh-charcoal/20 text-hh-charcoal hover:border-hh-purple/50"
              )}
              onClick={() =>
                setFilter({
                  [key]: toggleValue(activeValues, value)
                } as Partial<FilterState>)
              }
            >
              {value}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <aside
      aria-label="Fragrance filters"
      className="sticky top-28 space-y-8 rounded-3xl border border-hh-charcoal/10 bg-white/70 p-6 shadow-xl backdrop-blur"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-2xl text-hh-charcoal">Refine Selection</h3>
        <button
          type="button"
          onClick={() =>
            onFilterChange({
              scentProfiles: [],
              occasions: [],
              ingredients: [],
              priceRange: "all",
              sortBy: "featured"
            })
          }
          className="focus-ring text-sm uppercase tracking-[0.3em] text-hh-purple underline-offset-4 transition hover:text-hh-gold"
        >
          Reset
        </button>
      </div>
      {renderChipGroup(
        "Scent Profile",
        fragranceFilters.scentProfiles,
        filters.scentProfiles,
        "scentProfiles"
      )}
      {renderChipGroup(
        "Occasion",
        fragranceFilters.occasions,
        filters.occasions,
        "occasions"
      )}
      {renderChipGroup(
        "Key Ingredient",
        fragranceFilters.ingredients,
        filters.ingredients,
        "ingredients"
      )}
      <div className="space-y-2">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-hh-charcoal">
          Price
        </span>
        <div className="flex flex-col gap-2">
          {fragranceFilters.priceRanges.map((range) => (
            <label
              key={range.id}
              className="flex cursor-pointer items-center gap-3 text-sm"
            >
              <input
                type="radio"
                name="price-range"
                className="h-4 w-4 border-hh-charcoal text-hh-purple focus:ring-hh-purple"
                checked={filters.priceRange === range.id}
                onChange={() => setFilter({ priceRange: range.id })}
              />
              <span>{range.label}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-hh-charcoal">
          Sort By
        </span>
        <Listbox
          value={filters.sortBy}
          onChange={(value) => setFilter({ sortBy: value })}
        >
          <div className="relative">
            <Listbox.Button className="focus-ring flex w-full items-center justify-between rounded-full border border-hh-charcoal/20 bg-white px-4 py-3 text-left text-sm transition hover:border-hh-purple/50">
              <span>
                {
                  {
                    featured: "Featured",
                    "price-asc": "Price: Low to High",
                    "price-desc": "Price: High to Low"
                  }[filters.sortBy]
                }
              </span>
              <FiChevronDown aria-hidden className="h-4 w-4 text-hh-charcoal" />
            </Listbox.Button>
            <Transition
              as={Fragment}
              leave="transition ease-in duration-100"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Listbox.Options className="absolute z-10 mt-2 w-full rounded-2xl border border-hh-charcoal/10 bg-white p-2 shadow-2xl focus:outline-none">
                {[
                  { value: "featured", label: "Featured" },
                  { value: "price-asc", label: "Price: Low to High" },
                  { value: "price-desc", label: "Price: High to Low" }
                ].map((option) => (
                  <Listbox.Option
                    key={option.value}
                    className={({ active }) =>
                      classNames(
                        "flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-sm transition",
                        active ? "bg-hh-purple/10 text-hh-purple" : ""
                      )
                    }
                    value={option.value as FilterState["sortBy"]}
                  >
                    {({ selected }) => (
                      <>
                        <span>{option.label}</span>
                        {selected ? (
                          <FiCheck aria-hidden className="h-4 w-4" />
                        ) : null}
                      </>
                    )}
                  </Listbox.Option>
                ))}
              </Listbox.Options>
            </Transition>
          </div>
        </Listbox>
      </div>
    </aside>
  );
};
