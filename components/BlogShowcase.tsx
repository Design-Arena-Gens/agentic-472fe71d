import { blogPosts } from "@/data/blogPosts";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiFacebook, FiLinkedin, FiTwitter } from "react-icons/fi";

export const BlogShowcase = () => (
  <section
    id="blog"
    className="relative overflow-hidden rounded-3xl border border-hh-charcoal/10 bg-white/80 p-10 shadow-2xl backdrop-blur"
  >
    <div className="absolute -right-24 top-10 hidden h-64 w-64 rounded-full bg-hh-purple/20 blur-3xl md:block" />
    <header className="relative mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="space-y-3">
        <h2 className="font-serif text-3xl text-hh-charcoal">
          Journal of Scented Stories
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-hh-charcoal/80">
          Immerse yourself in the craft of fragrance with curated essays by our
          perfume historians, ingredient ambassadors, and resident sommeliers.
        </p>
      </div>
      <Link
        href="/blog"
        className="focus-ring inline-flex items-center gap-2 rounded-full border border-hh-charcoal/20 px-5 py-3 text-xs uppercase tracking-[0.35em] text-hh-charcoal transition hover:border-hh-purple/40 hover:text-hh-purple"
      >
        View all
      </Link>
    </header>
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {blogPosts.map((post) => (
        <article
          key={post.slug}
          className="group relative overflow-hidden rounded-3xl border border-hh-charcoal/10 bg-gradient-to-br from-white to-hh-gold/10 shadow-xl"
        >
          <div className="relative h-56">
            <Image
              src={post.heroImage}
              alt={post.title}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition group-hover:opacity-100" />
            <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/80">
              {post.categories.map((category) => (
                <span
                  key={`${post.slug}-${category}`}
                  className="rounded-full bg-black/50 px-3 py-1"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-4 p-6">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-hh-charcoal/60">
              <span>{post.author}</span>
              <span>{post.readingTime}</span>
            </div>
            <h3 className="font-serif text-2xl text-hh-charcoal">
              {post.title}
            </h3>
            <p className="text-sm leading-relaxed text-hh-charcoal/80">
              {post.excerpt}
            </p>
            <div className="flex items-center justify-between">
              <Link
                href={`/blog/${post.slug}`}
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-hh-charcoal px-5 py-2 text-xs uppercase tracking-[0.35em] text-white transition hover:bg-hh-purple"
              >
                Read Story
                <FiArrowRight aria-hidden className="h-4 w-4" />
              </Link>
              <div
                className="flex items-center gap-3 text-hh-charcoal/50"
                aria-label="Share this article"
              >
                <FiTwitter className="h-4 w-4" aria-hidden />
                <FiFacebook className="h-4 w-4" aria-hidden />
                <FiLinkedin className="h-4 w-4" aria-hidden />
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
);
