import Link from "next/link";
import { createClient } from "@/src/prismicio";

export const metadata = {
  title: "Articles | Knowledge Base",
};

export default async function ArticlesPage() {
  const client = createClient();
  const articles = await client.getAllByType("article", {
    orderings: [{ field: "my.article.last_updated", direction: "desc" }],
    fetch: ["article.title", "article.category", "article.tags", "article.last_updated"],
  });

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-3xl font-bold mb-6">Knowledge Base Articles</h1>
      {articles.length === 0 ? (
        <p>No articles found. Add content in Prismic, then publish.</p>
      ) : (
        <ul className="space-y-4">
          {articles.map((article) => {
            const title = Array.isArray(article.data.title)
              ? article.data.title.map((chunk: any) => chunk.text).join("")
              : article.data.title;
            const category = article.data.category?.name ?? "Uncategorized";
            const updated = article.data.last_updated
              ? new Date(article.data.last_updated).toLocaleDateString()
              : "—";

            return (
              <li key={article.id} className="rounded-lg border p-4 shadow-sm">
                <Link href={`/articles/${article.uid}`} className="text-xl font-semibold text-blue-700 hover:underline">
                  {title || "Untitled article"}
                </Link>
                <div className="mt-1 text-sm text-slate-600">
                  <span>Category: {category}</span>
                  <span className="mx-2">·</span>
                  <span>Updated: {updated}</span>
                </div>
                {Array.isArray(article.data.tags) && article.data.tags.length > 0 && (
                  <div className="mt-2 text-xs text-slate-500">Tags: {article.data.tags.join(", ")}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
