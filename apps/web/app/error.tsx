"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <div className="max-w-md text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500">WordPress is unavailable</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">The content service did not answer.</h1>
        <p className="mt-4 leading-7 text-stone-600">It may still be starting. Container cold starts and first-time setup can take a moment.</p>
        <Button className="mt-8" onClick={reset}>Try again</Button>
      </div>
    </main>
  );
}
