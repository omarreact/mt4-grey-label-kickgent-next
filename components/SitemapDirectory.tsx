"use client";

import Link from "next/link";
import { useState } from "react";

export type SitemapGroup = { title: string; pages: { label: string; href: string }[] };

/**
 * Filterable grid of numbered cards, one per group, each listing page names and their paths.
 * The data-sm-* attributes let the WordPress theme (assets/js/theme.js) run the same filter without React.
 */
export function SitemapDirectory({ groups }: { groups: SitemapGroup[] }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const total = groups.reduce((n, group) => n + group.pages.length, 0);
  const matches = (page: { label: string; href: string }) => !q || `${page.label} ${page.href}`.toLowerCase().includes(q);
  const shown = groups.reduce((n, group) => n + group.pages.filter(matches).length, 0);

  return (
    <section data-tone="light" data-sitemap aria-label="All pages" className="bg-white py-[clamp(48px,7vw,96px)] text-[#180a21]">
      <div className="mx-auto w-[min(1180px,calc(100%_-_32px))]">
        <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <label className="flex min-h-11 max-w-[560px] flex-[1_1_320px] items-center gap-3 rounded-full border border-violet-200 bg-violet-50/60 px-5 py-3 text-violet-700 transition focus-within:border-[#9448f7] focus-within:ring-3 focus-within:ring-[#d7aaff]/60">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter pages, e.g. crm, mt5, guide"
              aria-label="Filter pages"
              data-sm-filter
              autoComplete="off"
              className="w-full min-w-0 bg-transparent text-sm text-[#180a21] outline-none placeholder:text-violet-900/45"
            />
          </label>
          <span role="status" aria-live="polite" data-sm-status className="font-mono text-xs text-violet-900/60">
            {q ? `${shown} of ${total} pages` : ""}
          </span>
        </div>

        <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => {
            const pages = group.pages.filter(matches);
            if (!pages.length) return null;
            return (
              <div key={group.title} data-sm-col className="relative rounded-[20px] border border-violet-100 bg-[#faf6ff] p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(36,16,47,.10)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <span aria-hidden="true" className="absolute inset-x-6 top-0 h-[3px] rounded-b bg-[#9448f7]" />
                <div className="flex items-center justify-between font-mono text-[11px] font-semibold text-violet-900/55">
                  <span className="rounded-md bg-[#24102f] px-2 py-0.5 text-[#d7aaff]">{String(index + 1).padStart(2, "0")}</span>
                  <span>
                    {group.pages.length} {group.pages.length === 1 ? "page" : "pages"}
                  </span>
                </div>
                <h2 className="mb-3 mt-5 text-[1.35rem] font-extrabold leading-[1.1] tracking-[-.02em]">{group.title}</h2>
                <ul className="m-0 grid list-none gap-0.5 p-0">
                  {pages.map((page) => (
                    <li key={page.href}>
                      <Link
                        href={page.href}
                        className="-mx-2.5 flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-0.5 rounded-xl px-2.5 py-2 text-[#180a21] no-underline transition hover:bg-white hover:text-[#7a2fe0]"
                      >
                        <span className="text-sm font-semibold">{page.label}</span>
                        <code className="font-mono text-[11px] text-[#7a2fe0]/80">{page.href}</code>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <p data-sm-empty hidden={!(q && !shown)} className="mt-5 font-mono text-sm text-violet-900/60">
          No page matches that filter.
        </p>
      </div>
    </section>
  );
}
