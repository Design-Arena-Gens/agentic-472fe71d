import { BlogShareBar } from "@/components/BlogShareBar";
import { blogPosts } from "@/data/blogPosts";
import Image from "next/image";
import { notFound } from "next/navigation";

interface BlogArticlePageProps {
  params: { slug: string };
}

export default function BlogArticlePage({ params }: BlogArticlePageProps) {
  const article = blogPosts.find((post) => post.slug === params.slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="bg-hh-off-white">
      <article className="mx-auto max-w-5xl px-6 py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto]">
          <div className="space-y-8">
            <header className="space-y-4">
              <p className="text-xs uppercase tracking-[0.3em] text-hh-purple">
                {article.categories.join(" · ")}
              </p>
              <h1 className="font-serif text-4xl text-hh-charcoal md:text-5xl">
                {article.title}
              </h1>
              <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-hh-charcoal/60">
                <span>{article.author}</span>
                <span aria-hidden>•</span>
                <span>{article.publishedAt}</span>
                <span aria-hidden>•</span>
                <span>{article.readingTime}</span>
              </div>
            </header>
            <div className="relative h-96 overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src={article.heroImage}
                alt={article.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6 rounded-3xl border border-hh-charcoal/10 bg-white/80 p-8 shadow-xl">
              {article.content.map((paragraph, index) => (
                <p
                  key={`${article.slug}-paragraph-${index}`}
                  className="text-base leading-relaxed text-hh-charcoal/80"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <BlogShareBar title={article.title} />
        </div>
      </article>
    </div>
  );
}
