import { Fragrance } from "@/data/fragrances";
import { formatCurrency } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiRotateCcw } from "react-icons/fi";

interface FragranceGridProps {
  fragrances: Fragrance[];
  onView360: (fragrance: Fragrance) => void;
}

export const FragranceGrid = ({
  fragrances,
  onView360
}: FragranceGridProps) => (
  <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
    {fragrances.map((fragrance) => (
      <motion.article
        key={fragrance.slug}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="group relative rounded-3xl border border-hh-charcoal/10 bg-white/70 p-4 shadow-2xl backdrop-blur"
      >
        <div className="relative overflow-hidden rounded-2xl">
          <Image
            src={fragrance.heroImage}
            alt={`${fragrance.name} hero bottle`}
            width={640}
            height={800}
            className="h-96 w-full transform object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
          {fragrance.bestseller ? (
            <span className="absolute left-4 top-4 rounded-full bg-hh-gold px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-hh-charcoal">
              Bestseller
            </span>
          ) : null}
          {fragrance.newArrival ? (
            <span className="absolute right-4 top-4 rounded-full bg-hh-purple px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
              New
            </span>
          ) : null}
        </div>
        <div className="space-y-4 p-4">
          <div>
            <h3 className="font-serif text-2xl text-hh-charcoal">
              {fragrance.name}
            </h3>
            <p className="text-sm uppercase tracking-[0.4em] text-hh-charcoal/60">
              {fragrance.intensity}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-hh-charcoal/80">
            {fragrance.description}
          </p>
          <p className="text-sm uppercase tracking-[0.3em] text-hh-charcoal/60">
            Key notes:
            <span className="ml-2 text-hh-charcoal">
              {fragrance.notes.top[0]}, {fragrance.notes.heart[0]},
              {" "}
              {fragrance.notes.base[0]}
            </span>
          </p>
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-hh-charcoal">
              {formatCurrency(fragrance.price)}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onView360(fragrance)}
                className="focus-ring flex items-center gap-2 rounded-full border border-hh-charcoal/20 px-4 py-2 text-sm text-hh-charcoal transition hover:border-hh-purple hover:text-hh-purple"
              >
                <FiRotateCcw aria-hidden className="h-4 w-4" />
                360°
              </button>
              <Link
                href={`/products/${fragrance.slug}`}
                className="focus-ring flex items-center gap-2 rounded-full bg-hh-charcoal px-5 py-2 text-sm uppercase tracking-[0.3em] text-white transition hover:bg-hh-purple"
              >
                View
                <FiArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </motion.article>
    ))}
  </div>
);
