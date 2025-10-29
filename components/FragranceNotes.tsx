"use client";

import { Fragrance } from "@/data/fragrances";
import { useMemo, useState } from "react";

const noteDescriptions: Record<string, string> = {
  "Black Orchid":
    "An intense floral accord with earthy undertones and a whisper of truffle.",
  "Madagascar Vanilla":
    "Sun-cured vanilla pods with creamy caramel warmth and rich depth.",
  "Smoked Oud":
    "A resinous, smoky wood revered for its mysterious sensual aura.",
  Bergamot:
    "A sparkling citrus essence expressed from Calabrian bergamot rind.",
  "Saffron Filaments":
    "Threads of saffron lending leathery warmth and golden spice.",
  "Tea Rose":
    "Hand-harvested rose petals with dewy freshness and soft powder facets.",
  Peony: "Airy spring blossoms with subtle sweetness and silky texture.",
  Magnolia:
    "Velvety petals with creamy citrus inflections reminiscent of moonlit gardens.",
  Yuzu: "Japanese citrus with bright, zesty tartness and green sparkle.",
  "Japanese Cedar": "Clean, meditative cedar wood with crisp forest character.",
  "White Musk": "Soft, sheer musk that amplifies skin warmth and radiance.",
  "Hinoki Smoke":
    "Smoky hinoki shavings invoking traditional Japanese temple baths.",
  "Ambergris Accord":
    "A modern interpretation with oceanic mineral facets and smooth depth."
};

interface FragranceNotesProps {
  fragrance: Fragrance;
}

export const FragranceNotes = ({ fragrance }: FragranceNotesProps) => {
  const [activeNote, setActiveNote] = useState<string | null>(null);

  const noteGroups = useMemo(
    () => [
      { title: "Top Notes", notes: fragrance.notes.top },
      { title: "Heart Notes", notes: fragrance.notes.heart },
      { title: "Base Notes", notes: fragrance.notes.base }
    ],
    [fragrance.notes.base, fragrance.notes.heart, fragrance.notes.top]
  );

  return (
    <div className="grid gap-6 rounded-3xl border border-hh-charcoal/10 bg-white/70 p-6 shadow-lg backdrop-blur lg:grid-cols-3">
      {noteGroups.map((group) => (
        <div key={group.title} className="space-y-3">
          <h4 className="font-serif text-xl text-hh-charcoal">{group.title}</h4>
          <ul className="space-y-2">
            {group.notes.map((note) => (
              <li key={note}>
                <button
                  type="button"
                  className="focus-ring flex w-full items-start justify-between gap-2 rounded-2xl border border-transparent bg-white/80 px-4 py-3 text-left text-sm font-medium text-hh-charcoal transition hover:border-hh-purple/30 hover:bg-hh-purple/5"
                  onMouseEnter={() => setActiveNote(note)}
                  onMouseLeave={() => setActiveNote(null)}
                  onFocus={() => setActiveNote(note)}
                  onBlur={() => setActiveNote(null)}
                >
                  <span>{note}</span>
                  <span
                    className="rounded-full border border-hh-purple px-2 py-0.5 text-xs uppercase tracking-[0.3em] text-hh-purple"
                    aria-hidden
                  >
                    i
                  </span>
                </button>
                {activeNote === note ? (
                  <div className="mt-2 rounded-2xl bg-hh-charcoal/5 p-4 text-sm leading-relaxed text-hh-charcoal">
                    {noteDescriptions[note] ??
                      "A meticulously sourced note with signature H&H refinement."}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};
