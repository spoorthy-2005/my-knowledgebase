import Link from "next/link";
import { notFound } from "next/navigation";
import type { RichTextField } from "@prismicio/client";
import { PrismicRichText, PrismicText } from "@prismicio/react";
import { createClient } from "@/src/prismicio";

type ArticlePageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  const client = createClient();
  const articles = await client.getAllByType("article", { fetch: ["article.uid"] });

  return articles
    .filter((article) => typeof article.uid === "string" && article.uid.length > 0)
    .map((article) => ({ slug: article.uid }));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  console.log("ArticlePage: slug =", slug);

  if (!slug) {
    console.log("ArticlePage: no slug, calling notFound");
    notFound();
  }

  const client = createClient();
  let article = null;

  // Load the specific article for this page
  if (slug) {
    article = await client.getByUID("article", slug).catch((err) => {
      console.log("ArticlePage: fetch error for slug", slug, err);
      return null;
    });
  }

  // Load all article documents (multiple docs in repo)
  const allArticles = await client.getAllByType("article", {
    fetch: ["article.uid", "article.title"],
  });
  console.log("ArticlePage: all articles count =", allArticles.length);
  console.log(
    "ArticlePage: all articles uids =",
    allArticles.map((item) => item.uid)
  );

  console.log("ArticlePage: article fetched =", !!article);
  console.log("ArticlePage: title field =", article?.data?.title);

  if (!article) {
    console.log("ArticlePage: article not found, calling notFound");
    notFound();
  }

  const titleContent: string | RichTextField =
    typeof article.data.title === "string"
      ? article.data.title
      : Array.isArray(article.data.title)
      ? (article.data.title as RichTextField)
      : "Untitled";

  return (
    <main className="mx-auto max-w-3xl p-6">
      <div className="mb-6 space-x-4">
        <Link href="/articles" className="text-sm text-blue-600 hover:underline">
          ← Back to articles
        </Link>
      </div>
      <h1 className="text-3xl font-bold mb-3">
        {typeof titleContent === "string" ? (
          titleContent
        ) : (
          <PrismicText field={titleContent} fallback="Untitled" />
        )}
      </h1>
      <div className="mb-4 text-sm text-slate-500">
        Updated: {article.data.last_updated ? new Date(article.data.last_updated).toLocaleDateString() : "—"}
      </div>
      <div className="prose max-w-none">
        <PrismicRichText field={article.data.body} />
      </div>
    </main>
  );
}
