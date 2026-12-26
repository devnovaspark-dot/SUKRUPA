import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { RESOURCES } from "@/lib/data";
import { ButtonLink } from "@/components/ButtonLink";

export function generateStaticParams() {
  return RESOURCES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = RESOURCES.find((r) => r.slug === slug);
  if (!article) return { title: "Resource" };
  return { title: article.title, description: article.excerpt };
}

export default async function ResourceArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = RESOURCES.find((r) => r.slug === slug);
  if (!article) notFound();

  return (
    <div className="px-3 sm:px-5 pt-4 pb-16">
      <article className="mx-auto max-w-3xl space-y-8">
        <Link
          href="/resources"
          className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-brand-blue"
        >
          <ArrowLeft className="w-4 h-4" />
          All resources
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span className="rounded-full bg-sky-mist text-brand-blue px-3.5 py-1.5 font-bold">
              {article.category}
            </span>
            <span className="text-muted">
              {article.date} · {article.author} · {article.readTime}
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-navy leading-[1.08]">
            {article.title}
          </h1>
          <p className="text-lg sm:text-xl text-muted leading-relaxed">
            {article.excerpt}
          </p>
        </header>

        <div className="relative h-[320px] sm:h-[400px] rounded-[36px] overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="rounded-[36px] bg-white border border-line p-7 sm:p-11 space-y-5 text-base sm:text-lg text-navy/85 leading-relaxed">
          {article.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {article.relatedProgramSlug && (
          <div className="rounded-[32px] bg-navy text-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-bold text-sun-yellow uppercase tracking-wider mb-1">
                Next step
              </p>
              <p className="font-display text-2xl font-bold">
                {article.relatedProgramLabel}
              </p>
            </div>
            <ButtonLink
              href={`/programs/${article.relatedProgramSlug}`}
              variant="yellow"
            >
              View program
            </ButtonLink>
          </div>
        )}
      </article>
    </div>
  );
}
