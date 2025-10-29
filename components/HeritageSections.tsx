import Image from "next/image";
import { motion } from "framer-motion";

export const HeritageSections = () => (
  <section
    id="about"
    className="space-y-12 rounded-3xl border border-hh-charcoal/10 bg-white/80 p-10 shadow-2xl backdrop-blur"
  >
    <div className="grid gap-10 lg:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <h2 className="font-serif text-3xl text-hh-charcoal">
          The Maison Philosophy
        </h2>
        <p className="text-sm leading-relaxed text-hh-charcoal/80">
          H&H Fragrances merges heritage French perfumery with global botanicals
          sourced through equitable partnerships. Every pour is macerated for
          72 days to achieve an ethereal sillage that feels like a second skin.
        </p>
        <p className="text-sm leading-relaxed text-hh-charcoal/80">
          We craft in micro-batches of 500 bottles, each engraved, numbered, and
          inspected by a master perfumer. This commitment ensures unrivaled
          freshness and preserves the nuance of rare accords.
        </p>
      </motion.div>
      <div className="relative h-80 overflow-hidden rounded-3xl">
        <Image
          src="https://images.unsplash.com/photo-1524594154908-eddff0266e9f?auto=format&fit=crop&w=1600&q=80"
          alt="Perfumer blending fragrance oils in an atelier"
          fill
          className="object-cover"
        />
      </div>
    </div>
    <div
      id="story"
      className="grid gap-10 rounded-3xl bg-hh-purple/5 p-8 lg:grid-cols-[0.85fr_1.15fr]"
    >
      <div className="relative h-72 overflow-hidden rounded-3xl">
        <Image
          src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1600&q=80"
          alt="Fragrance display in a luxury boutique"
          fill
          className="object-cover"
        />
      </div>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <h3 className="font-serif text-3xl text-hh-charcoal">
          Our Story: Born from heritage
        </h3>
        <p className="text-sm leading-relaxed text-hh-charcoal/80">
          The maison was born in Grasse where Helena and Henri, third-generation
          perfumers, inherited archives of forgotten formulas. They reimagined
          them with contemporary artistry, working with indigenous communities to
          cultivate botanicals responsibly.
        </p>
        <p className="text-sm leading-relaxed text-hh-charcoal/80">
          Today our ateliers in Paris and New York collaborate with ceramicists,
          musicians, and designers to create immersive scent rituals that linger
          in memory.
        </p>
      </motion.div>
    </div>
    <div
      id="ingredients"
      className="grid gap-10 lg:grid-cols-3"
    >
      {[
        {
          title: "Pristine Botanicals",
          copy:
            "We source from regenerative farms in Madagascar, Kyoto, and Marrakech, ensuring the finest essences while preserving biodiversity."
        },
        {
          title: "Sustainable Craft",
          copy:
            "Every bottle is refillable and crafted from recycled French glass. Packaging is FSC-certified and soy-ink printed."
        },
        {
          title: "Transparency",
          copy:
            "Scan each bottle to trace harvesting, perfumer notes, and sustainability impact, reaffirming our commitment to conscious luxury."
        }
      ].map((item) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-3 rounded-3xl border border-hh-charcoal/10 bg-white/80 p-6 shadow-lg"
        >
          <h4 className="font-serif text-2xl text-hh-charcoal">
            {item.title}
          </h4>
          <p className="text-sm leading-relaxed text-hh-charcoal/80">
            {item.copy}
          </p>
        </motion.div>
      ))}
    </div>
  </section>
);
