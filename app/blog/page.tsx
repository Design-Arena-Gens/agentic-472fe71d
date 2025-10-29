import { blogPosts } from "@/data/blogPosts";
import Image from "next/image";
import Link from "next/link";

export default function BlogPage() {
  return (
    <div className="bg-hh-off-white">
      <div className="mx-auto max-w-5xl px-6 py-24 space-y-12">
        <header className="space-y-4 text-center">
          <h1 className="font-serif text-4xl text-hh-charcoal">
            Journal of Scent
          </h1>
          <p className="mx-auto max-w-3xl text-sm leading-relaxed text-hh-charcoal/80">
            Insights from our atelier, stories of artisans, and guides to
            crafting your personal olfactory wardrobe.
          </p>
        </header>
        <div className="grid gap-10">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="rounded-3xl border border-hh-charcoal/10 bg-white/80 shadow-xl"
            >
              <div className="grid gap-6 p-6 md:grid-cols-[1.2fr_1fr]">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-hh-charcoal/60">
                    <span>{post.author}</span>
                    <span aria-hidden>•</span>
                    <span>{post.publishedAt}</span>
                    <span aria-hidden>•</span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h2 className="font-serif text-3xl text-hh-charcoal">
                    {post.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-hh-charcoal/80">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-hh-charcoal/60">
                    {post.categories.map((category) => (
                      <span
                        key={`${post.slug}-${category}`}
                        className="rounded-full border border-hh-charcoal/20 px-3 py-1"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="focus-ring inline-flex items-center gap-2 rounded-full bg-hh-charcoal px-5 py-2 text-xs uppercase tracking-[0.35em] text-white transition hover:bg-hh-purple"
                  >
                    Continue Reading
                  </Link>
                </div>
                <div className="relative h-64 overflow-hidden rounded-3xl">
                  <Image
                    src={post.heroImage}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
