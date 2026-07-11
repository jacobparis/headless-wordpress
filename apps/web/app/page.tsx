import { ArrowUpRight, Boxes, Cable, Container } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cleanHtml, getPosts } from "@/lib/wordpress";

export const dynamic = "force-dynamic";

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-8 sm:px-10 sm:py-12">
      <header className="flex items-center justify-between border-b border-stone-200 pb-6">
        <div className="flex items-center gap-3 text-sm font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-stone-950 text-white">W</span>
          Headless Press
        </div>
        <a className={buttonVariants({ variant: "outline" })} href="/wp-admin/">
          WordPress admin <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </header>

      <section className="grid flex-1 items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <p className="mb-5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-stone-500">
            One deployment · Two services
          </p>
          <h1 className="max-w-2xl text-balance text-5xl font-semibold tracking-[-0.055em] sm:text-7xl">
            WordPress, with a Next.js point of view.
          </h1>
          <p className="mt-7 max-w-xl text-pretty text-lg leading-8 text-stone-600">
            Next.js reads the WordPress REST API over a private Vercel Service binding. The browser only sees the polished frontend.
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              [Boxes, "Turborepo"],
              [Cable, "Service binding"],
              [Container, "Dockerized WP"],
            ].map(([Icon, label]) => (
              <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4 text-sm font-medium shadow-sm" key={String(label)}>
                <Icon className="size-4 text-stone-500" aria-hidden="true" />
                {label as string}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-3 shadow-xl shadow-stone-200/60">
          <div className="rounded-2xl bg-stone-950 p-7 text-white sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-stone-400">Latest from WordPress</p>
            <div className="mt-8 space-y-8">
              {posts.map((post) => (
                <article className="border-t border-stone-800 pt-6 first:border-0 first:pt-0" key={post.id}>
                  <time className="font-mono text-xs text-stone-500" dateTime={post.date}>
                    {new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(post.date))}
                  </time>
                  <h2 className="mt-3 text-2xl font-medium tracking-tight" dangerouslySetInnerHTML={{ __html: cleanHtml(post.title.rendered) }} />
                  <div className="mt-3 text-sm leading-6 text-stone-400" dangerouslySetInnerHTML={{ __html: cleanHtml(post.excerpt.rendered) }} />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
