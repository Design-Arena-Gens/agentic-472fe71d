import { testimonials } from "@/data/testimonials";
import Image from "next/image";
import { FaRegStar, FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

const renderStars = (rating: number) =>
  Array.from({ length: 5 }, (_, index) =>
    index < rating ? (
      <FaStar key={index} className="h-4 w-4 text-hh-gold" aria-hidden />
    ) : (
      <FaRegStar key={index} className="h-4 w-4 text-hh-gold/50" aria-hidden />
    )
  );

export const Testimonials = () => (
  <section
    id="testimonials"
    className="rounded-3xl border border-hh-charcoal/10 bg-white/80 p-10 shadow-2xl backdrop-blur"
  >
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="space-y-3">
        <h2 className="font-serif text-3xl text-hh-charcoal md:text-4xl">
          Revered by connoisseurs
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-hh-charcoal/80">
          Our patrons span renowned couturiers, tastemakers, and fragrance
          historians. Their words capture the evocative journeys each bottle
          invites you to experience.
        </p>
      </div>
      <a
        href="#instagram"
        className="focus-ring inline-flex items-center gap-2 rounded-full border border-hh-charcoal/20 px-6 py-3 text-xs uppercase tracking-[0.35em] text-hh-charcoal transition hover:border-hh-purple/40 hover:text-hh-purple"
      >
        Join our community
      </a>
    </div>
    <div className="grid gap-8 md:grid-cols-3">
      {testimonials.map((testimonial, index) => (
        <motion.figure
          key={testimonial.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-hh-charcoal/10 bg-gradient-to-br from-white to-hh-purple/5 p-6 shadow-xl"
        >
          <div className="flex items-center gap-4">
            <div className="relative h-14 w-14 overflow-hidden rounded-full">
              <Image
                src={testimonial.avatar}
                alt={`${testimonial.name} portrait`}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <figcaption className="font-serif text-lg text-hh-charcoal">
                {testimonial.name}
              </figcaption>
              <p className="text-xs uppercase tracking-[0.3em] text-hh-charcoal/60">
                {testimonial.title}
              </p>
            </div>
          </div>
          <blockquote className="text-sm leading-relaxed text-hh-charcoal/80">
            “{testimonial.quote}”
          </blockquote>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {renderStars(testimonial.rating)}
            </div>
            <span className="text-xs uppercase tracking-[0.3em] text-hh-charcoal/60">
              Verified Patron
            </span>
          </div>
        </motion.figure>
      ))}
    </div>
  </section>
);
