import type { Metadata } from "next";
import { FrameworkTable } from "@/components/framework-tables";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Notice } from "@/components/ui";
import { formatDate } from "@/lib/metrics";
import { frameworksData } from "@/lib/page-data";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Cookie banner performance by framework",
  description:
    "Consent packages for Vue, Nuxt, Svelte, SvelteKit, Astro and vanilla JS, each measured against the same page on its own framework with no consent tool.",
  path: "/frameworks/",
});

/**
 * Installations whose package runs on one framework only. Each is scored
 * against that framework's own no-SDK page and ranked only with the other
 * installations on it, so a score here and a score on the leaderboard are
 * never put side by side: each framework's start-up cost is taken out first,
 * and those costs differ.
 */
export default function Frameworks() {
  const { run, frameworks } = frameworksData();
  return (
    <>
      <SiteHeader current="/frameworks/" />
      <main id="main" className="page">
        <section className="opening region">
          <h1 className="t-label">Cookie banner performance by framework</h1>
          <p className="t-display headline">What a consent package adds to its own framework.</p>
          <p className="lede t-body">
            Each installation below is measured against the same page on the same framework with no
            consent tool, so the framework&rsquo;s own start-up cost is taken out and what is left
            is the package&rsquo;s. Same run, same test profiles, same score as the{" "}
            <a href="/">leaderboard</a>, which compares installations on one shared Next.js page.
          </p>
          <Notice title="Compare within a framework, not across">
            A Vue score and a Next.js score answer different questions: each is measured against its
            own framework&rsquo;s page. Some of the difference between frameworks also comes from
            how they render: a single-page app cannot show a banner before it has mounted, while a
            server-rendered or static page can.
          </Notice>
          <Notice title="Who is measured here">
            This run measures CookieYes&rsquo;s framework packages. Other vendors ship packages for
            some of these frameworks, such as c15t for Vue, Svelte and Astro, and they are not in
            this run yet. A vendor missing from a framework is a gap in this benchmark, not a
            verdict on that vendor.
          </Notice>
        </section>

        {frameworks.length === 0 ? (
          <p className="t-body region">
            The published run of {formatDate(run.finishedAt)} has no framework installations.
          </p>
        ) : (
          frameworks.map((f) => <FrameworkTable key={f.id} framework={f} />)
        )}

        <p className="t-body-sm secondary region">
          Cold cache, p75 of {run.iterations} loads per installation and profile, run of{" "}
          {formatDate(run.finishedAt)}.{" "}
          <a href="/methodology/#frameworks">How framework controls work</a> ·{" "}
          <a href="/methodology/#score">How scoring works</a>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
