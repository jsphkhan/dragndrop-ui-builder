"use client";

import Link from "next/link";
import { useState } from "react";
import { PublishedPageView } from "@/components/page-builder/published-page-view";
import type { BuilderPageSnapshot } from "@/lib/builder-types";
import { loadPreviewSnapshot } from "@/lib/preview-storage";

export default function PreviewClient() {
  const [snapshot] = useState<BuilderPageSnapshot | null>(loadPreviewSnapshot);

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <main className="mx-auto max-w-5xl px-4 py-10">
        {snapshot ? (
          <PublishedPageView snapshot={snapshot} />
        ) : (
          <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              No preview data yet. Use{" "}
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                Preview page
              </span>{" "}
              from the builder to open this tab with your layout.
            </p>
            <Link
              href="/"
              className="mt-4 inline-block text-sm font-medium text-zinc-900 underline dark:text-zinc-100"
            >
              Go to builder
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
