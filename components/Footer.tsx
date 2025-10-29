import Link from "next/link";

const footerLinks = [
  {
    title: "Collections",
    links: [
      { label: "Signature", href: "/#shop" },
      { label: "Limited Editions", href: "/products/embers-of-kyoto" },
      { label: "Discovery Sets", href: "/#shop" }
    ]
  },
  {
    title: "Maison",
    links: [
      { label: "About", href: "/#about" },
      { label: "Our Story", href: "/#story" },
      { label: "Ingredients", href: "/#ingredients" }
    ]
  },
  {
    title: "Experience",
    links: [
      { label: "Fragrance Finder", href: "/#fragrance-finder" },
      { label: "Journal", href: "/blog" },
      { label: "Concierge", href: "/#contact" }
    ]
  }
];

export const Footer = () => (
  <footer className="mt-20 rounded-t-3xl border-t border-hh-charcoal/10 bg-hh-charcoal text-white">
    <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
      <div className="space-y-4">
        <p className="text-xl font-serif uppercase tracking-[0.4em]">H&H</p>
        <p className="text-sm leading-relaxed text-white/70">
          Atelier-crafted fragrances honoring heritage techniques with modern
          storytelling. Each composition is meticulously blended in limited
          batches.
        </p>
      </div>
      {footerLinks.map((column) => (
        <div key={column.title} className="space-y-3">
          <h3 className="text-sm uppercase tracking-[0.35em] text-white/70">
            {column.title}
          </h3>
          <ul className="space-y-2 text-sm">
            {column.links.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="focus-ring text-white/80 transition hover:text-hh-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="border-t border-white/10 px-6 py-6 text-center text-xs uppercase tracking-[0.3em] text-white/60">
      © {new Date().getFullYear()} H&H Fragrances. All rights reserved.
    </div>
  </footer>
);
