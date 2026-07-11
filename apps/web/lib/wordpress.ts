import sanitizeHtml from "sanitize-html";

export type Post = {
  id: number;
  date: string;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
};

function wordpressUrl() {
  return process.env.WORDPRESS_URL ?? "http://127.0.0.1:8080";
}

export async function getPosts(): Promise<Post[]> {
  // WordPress canonicalizes REST collection URLs with a trailing slash. Avoiding
  // that redirect matters in local Services mode, where the internal binding is
  // HTTP but WordPress correctly sees the public Portless request as HTTPS.
  const endpoint = new URL("wp-json/wp/v2/posts/?_fields=id,date,slug,title,excerpt&per_page=6", wordpressUrl());
  const response = await fetch(endpoint, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`WordPress returned ${response.status}`);
  }

  return response.json() as Promise<Post[]>;
}

export function cleanHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: ["p", "strong", "em", "a", "code"],
    allowedAttributes: { a: ["href", "rel"] },
  });
}
