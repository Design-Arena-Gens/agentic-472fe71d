import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-hh-charcoal text-white"
    >
      <div className="absolute inset-0">
        <div className="parallax-hero h-full w-full">
          <Image
            src="https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=2100&q=80"
            alt="Bottle of luxurious fragrance with textured backdrop"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 gradient-overlay" aria-hidden />
      </div>
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-24 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl space-y-8"
        >
          <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.35em] text-hh-gold shadow-glow-gold">
            <span className="h-2 w-2 rounded-full bg-hh-gold" />
            Signature Edition 2024
          </div>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl">
            H&H Fragrances
          </h1>
          <p className="text-lg leading-relaxed text-white/85 md:text-xl">
            Immerse yourself in artisanal compositions crafted in small batches
            by master perfumers. Discover a collection that harmonizes rare
            botanicals with modern sophistication.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="#shop"
              className="focus-ring inline-flex items-center justify-center rounded-full bg-hh-gold px-8 py-3 font-semibold uppercase tracking-[0.3em] text-hh-charcoal shadow-glow-gold transition-transform hover:-translate-y-0.5"
            >
              Explore Collection
            </Link>
            <Link
              href="#story"
              className="focus-ring inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 py-3 font-semibold uppercase tracking-[0.3em] text-white transition hover:border-hh-gold hover:text-hh-gold"
            >
              Our Story
            </Link>
          </div>
        </motion.div>
      </div>
      <motion.div
        className="absolute inset-x-0 bottom-8 flex justify-center text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <a
          href="#shop"
          className="focus-ring flex flex-col items-center text-sm uppercase tracking-[0.3em] text-white/70"
        >
          Scroll
          <span
            aria-hidden
            className="mt-2 h-10 w-px bg-gradient-to-b from-white/40 to-white"
          />
        </a>
      </motion.div>
    </section>
  );
};
