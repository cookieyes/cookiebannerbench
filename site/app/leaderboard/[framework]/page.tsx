import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Leaderboard } from "@/components/leaderboard";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { loadRun } from "@/data/source";
import { frameworksIn, leaderboardData, leaderboardTabs, tabHref } from "@/lib/page-data";
import { pageMetadata } from "@/lib/page-metadata";
import { FRAMEWORKS, type Framework, frameworkFromSlug, frameworkLabel } from "@/lib/published";

/**
 * A page per framework the benchmark knows, measured in the published run or
 * not: a static export cannot have a route with no pages, and a run that
 * measured nothing on a framework still answers its address. Only measured
 * frameworks get a tab, a sitemap entry and a place in search.
 */
export function generateStaticParams() {
  return FRAMEWORKS.map((f) => ({ framework: f.slug }));
}

type Params = { params: Promise<{ framework: string }> };

function framework(slug: string): Framework {
  const found = frameworkFromSlug(slug);
  if (!found) notFound();
  return found;
}
const measured = (id: Framework) => frameworksIn(loadRun()).includes(id);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const id = framework((await params).framework);
  const name = frameworkLabel(id);
  const metadata = pageMetadata({
    title: `${name} Cookie Banner Performance`,
    description: `Cookie banners on ${name}, each scored against the same ${name} page with no consent tool: time to banner, LCP, blocking time and bytes added, with every measurement public.`,
    path: tabHref(id),
  });
  return measured(id) ? metadata : { ...metadata, robots: { index: false } };
}

/**
 * The leaderboard for one framework: the same chart and table as the home
 * page, over the installations measured on that framework and scored against
 * its own no-SDK page. The opening is the home page's, so moving between tabs
 * reads as one leaderboard rather than a different page.
 */
export default async function FrameworkLeaderboard({ params }: Params) {
  const id = framework((await params).framework);
  const { run, slices } = leaderboardData(undefined, id);
  return (
    <>
      <SiteHeader current="/" />
      <main id="main" className="page">
        <section className="opening region">
          <h1 className="t-label">{frameworkLabel(id)} cookie banner performance benchmark</h1>
          <p className="t-display headline">
            The open benchmark for what consent banners actually cost.
          </p>
          <p className="lede t-body">
            Compare how cookie banners affect load speed and visitor experience under identical
            conditions. Open source, with public methodology and raw data.
          </p>
        </section>
        {measured(id) ? (
          <Leaderboard
            slices={slices}
            profiles={run.profiles}
            runId={run.runId}
            tabs={leaderboardTabs(run)}
            group={id}
          />
        ) : (
          <p className="t-body region">
            The published run measured no installation on {frameworkLabel(id)}.{" "}
            <a href="/#leaderboard">See the leaderboard</a>.
          </p>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
