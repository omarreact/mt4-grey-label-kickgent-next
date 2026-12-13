import type { Metadata } from "next";
import Link from "next/link";
import { SitemapDirectory, type SitemapGroup } from "@/components/SitemapDirectory";
import { navigation } from "@/content/site";

// Groups come from the header navigation in content/site.ts, so new menu pages appear here on the next build.
const groups: SitemapGroup[] = [
  { title: "Solutions", pages: navigation.solutions.map(([label, slug]) => ({ label, href: `/${slug}` })) },
  { title: "Guides", pages: navigation.guides.map(([label, slug]) => ({ label, href: `/${slug}` })) },
  {
    title: "Company",
    pages: [
      { label: "Home", href: "/" },
      { label: "About & Why Choose Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
];
const total = groups.reduce((n, group) => n + group.pages.length, 0);

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Every page on MT4 Grey Label: MT4 and MT5 grey label, CRM, PAMM/MAM, liquidity, broker websites, brokerage guides and company pages.",
};

export default function SitemapPage() {
  return (
    <main>
      <section data-tone="dark" aria-labelledby="page-title" className="relative isolate overflow-hidden pb-7 pt-[104px] text-white sm:pb-8 sm:pt-[116px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1781246212288-7fa538344718?auto=format&fit=crop&w=2200&q=84"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-30 h-full w-full object-cover object-center"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 bg-slate-950/48 backdrop-blur-[1.5px]" />
        <div className="mx-auto flex w-[min(1180px,calc(100%_-_32px))] max-w-[980px] flex-col items-start">
          <nav aria-label="Breadcrumb" className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3 py-1.5 text-[.66rem] font-extrabold uppercase tracking-[.1em] text-white shadow-[0_12px_34px_rgba(15,23,42,.18)] backdrop-blur-xl">
            <Link href="/" className="text-white/78 no-underline hover:text-white">Home</Link>
            <span aria-hidden="true" className="text-white/45">→</span>
            <span aria-current="page" className="rounded-full bg-white/14 px-2.5 py-1 text-white">Sitemap</span>
          </nav>
          <h1 id="page-title" className="m-0 max-w-[900px] text-[clamp(1.95rem,4vw,3.55rem)] font-extrabold leading-[.98] tracking-[-.04em] text-white drop-shadow-[0_3px_18px_rgba(15,23,42,.5)] max-[640px]:text-[clamp(1.55rem,6.5vw,1.95rem)] max-[640px]:leading-[1.02]">
            Sitemap
          </h1>
          <p className="mb-0 mt-2 max-w-[760px] text-[.95rem] leading-5 text-white/86 drop-shadow-[0_3px_18px_rgba(15,23,42,.45)] max-[640px]:text-[.82rem] max-[640px]:leading-[1.4]">
            All {total} pages of MT4 Grey Label in {groups.length} sections. Type in the box below to find a page quickly.
          </p>
        </div>
      </section>
      <SitemapDirectory groups={groups} />
    </main>
  );
}
