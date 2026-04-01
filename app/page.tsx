import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-4xl font-bold">Knowledge Base</h1>
        <p className="text-lg mt-3 mb-8 text-slate-600">
          Go to your article list and view content from Prismic.
        </p>
        <Link
          className="px-5 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          href="/articles"
        >
          View Articles
        </Link>
      </main>
    </div>
  );
}
