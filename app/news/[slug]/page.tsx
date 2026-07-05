import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell, Section } from "@/components/ui/PageBits";
import { articles, getArticle } from "@/components/news/data";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "News | Fortham 2026" };
  return {
    title: `${article.title} | Fortham 2026`,
    description: article.excerpt,
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const more = articles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <PageShell
      label={article.category}
      title={article.title}
      intro={`${article.date} · ${article.location}`}
      image={article.image}
    >
      <Section>
        <div className="grid lg:grid-cols-[1fr_320px] gap-10 lg:gap-14 items-start">
          {/* ── Left: Article ────────────────────────────── */}
          <article>
            <div className="relative w-full aspect-video rounded-xl overflow-hidden">
              <Image
                src={article.image}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 720px"
                className="object-cover"
              />
            </div>
            <div className="mt-8 space-y-5 text-zinc-700 font-sans text-base leading-relaxed">
              {article.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="mt-10">
              <Link
                href="/news"
                className="inline-flex items-center gap-2 text-[#0072BC] font-heading font-bold text-sm hover:gap-3 transition-all"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 12H5M11 18l-6-6 6-6" />
                </svg>
                Back to all news
              </Link>
            </div>
          </article>

          {/* ── Right: Sidebar ───────────────────────────── */}
          <aside className="lg:sticky lg:top-28 space-y-8">
            {/* Article info card */}
            <div className="border border-zinc-200 rounded-xl p-6 bg-white space-y-4">
              <h3 className="font-heading font-bold text-base text-[#202325]">
                Article Info
              </h3>
              <dl className="space-y-3 text-sm font-sans">
                <div className="flex items-start gap-3">
                  <dt className="text-zinc-400 w-20 shrink-0">Date</dt>
                  <dd className="text-zinc-700 font-medium">{article.date}</dd>
                </div>
                <div className="flex items-start gap-3">
                  <dt className="text-zinc-400 w-20 shrink-0">Location</dt>
                  <dd className="text-zinc-700 font-medium">
                    {article.location}
                  </dd>
                </div>
                <div className="flex items-start gap-3">
                  <dt className="text-zinc-400 w-20 shrink-0">Category</dt>
                  <dd className="text-[#0072BC] font-semibold">
                    {article.category}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Share */}
            <div className="border border-zinc-200 rounded-xl p-6 bg-white space-y-4">
              <h3 className="font-heading font-bold text-base text-[#202325]">
                Share this article
              </h3>
              <div className="flex gap-3">
                {(["Facebook", "Twitter / X", "WhatsApp"] as const).map(
                  (label) => (
                    <span
                      key={label}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-zinc-100 text-zinc-500 text-xs font-heading font-bold hover:bg-[#D92F20] hover:text-white transition-colors cursor-pointer select-none"
                      title={label}
                    >
                      {label[0]}
                    </span>
                  ),
                )}
              </div>
            </div>

            {/* Related articles */}
            {more.length > 0 && (
              <div className="border border-zinc-200 rounded-xl p-6 bg-white space-y-4">
                <h3 className="font-heading font-bold text-base text-[#202325]">
                  More Updates
                </h3>
                <ul className="space-y-4">
                  {more.map((a) => (
                    <li key={a.slug}>
                      <Link
                        href={`/news/${a.slug}`}
                        className="group flex gap-3.5"
                      >
                        <div className="relative w-16 h-16 rounded-md overflow-hidden shrink-0">
                          <Image
                            src={a.image}
                            alt={a.title}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[#0072BC] font-heading font-semibold text-[11px]">
                            {a.category}
                          </p>
                          <p className="mt-0.5 font-heading font-bold text-sm text-[#202325] leading-snug line-clamp-2 group-hover:text-[#D92F20] transition-colors">
                            {a.title}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </Section>
    </PageShell>
  );
}
