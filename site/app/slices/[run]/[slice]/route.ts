import { renderToReadableStream } from "react-dom/server.edge";
import { Results } from "@/components/leaderboard";
import { loadRun, publishedRunId, runIds } from "@/data/source";
import { LEADERBOARD_SLICE } from "@/lib/config";
import { frameworksIn, leaderboardData } from "@/lib/page-data";
import type { Framework } from "@/lib/published";
import type { Group, Slice } from "@/lib/ranking";

/**
 * Leaderboard condition fragments: /slices/<run>/<profile>_<cache>_<percentile>.html
 *
 * The document ships only the default condition. The other eleven are the same
 * server-rendered `Results` markup, exported here as standalone HTML fragments
 * so that switching profile / cache / percentile is one fetch and one
 * `replaceWith` in enhance.js — no client-side templating, and nothing inert
 * inflating the page. Namespaced by run because the run-history pages render
 * the leaderboard for earlier runs. A framework tab's fragments carry the
 * framework before a "--" (/slices/<run>/vue--throttled-mobile_cold_p75.html);
 * only the published run has framework tabs.
 */

export const dynamic = "force-static";

const DEFAULT_KEY = `${LEADERBOARD_SLICE.profile}|${LEADERBOARD_SLICE.cache}|${LEADERBOARD_SLICE.percentile}`;
const toFile = (key: string, group: Group) =>
  `${group ? `${group}--` : ""}${key.replaceAll("|", "_")}.html`;
function fromFile(file: string): { key: string; group: Group } {
  const name = file.replace(/\.html$/, "");
  const [group, rest] = name.includes("--") ? name.split("--") : [null, name];
  return { key: (rest ?? "").replaceAll("_", "|"), group: (group as Framework | null) ?? null };
}

/** The groups a run has fragments for: the main leaderboard always, framework tabs on the published run. */
const groupsFor = (run: string): Group[] => [
  null,
  ...(run === publishedRunId() ? frameworksIn(loadRun(run)) : []),
];

export function generateStaticParams() {
  return runIds().flatMap((run) =>
    groupsFor(run).flatMap((group) =>
      Object.keys(leaderboardData(run, group).slices)
        .filter((key) => key !== DEFAULT_KEY)
        .map((key) => ({ run, slice: toFile(key, group) })),
    ),
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ run: string; slice: string }> },
) {
  const { run, slice } = await params;
  const { key, group } = fromFile(slice);
  if (!groupsFor(run).includes(group)) return new Response("Not found", { status: 404 });
  const { run: manifest, slices } = leaderboardData(run, group);
  const rows = slices[key];
  if (!rows || key === DEFAULT_KEY) return new Response("Not found", { status: 404 });
  const [profile = "", cache = "", percentile = "p75"] = key.split("|");
  // The streaming API is the one Next permits inside the app directory; the
  // stream is awaited to completion so the export is a plain file.
  const stream = await renderToReadableStream(
    Results({
      rows,
      runId: run,
      slice: { profile, cache, percentile: percentile as Slice["percentile"] },
      profiles: manifest.profiles,
    }),
  );
  await stream.allReady;
  const html = await new Response(stream).text();
  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
