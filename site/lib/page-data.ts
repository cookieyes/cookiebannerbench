import { loadRun, runIds } from "@/data/source";
import {
  FRAMEWORKS,
  type Framework,
  frameworkLabel,
  frameworkSlug,
  PUBLISHED,
} from "@/lib/published";
import { availableSlices, buildRows, type Group, type Row } from "@/lib/ranking";
import type { RunManifest } from "@/lib/schema";

/**
 * Every condition's rows for one run and one group, scored and ranked, with
 * the score change against the run before it when there is one. The default
 * group is the main leaderboard.
 */
export function leaderboardData(id?: string, group: Group = null) {
  const run = loadRun(id);
  const ids = runIds();
  const index = ids.indexOf(run.runId);
  const previous = index > 0 ? loadRun(ids[index - 1]) : undefined;
  const slices: Record<string, Row[]> = {};
  for (const s of availableSlices(run))
    for (const percentile of ["p50", "p75", "p95"] as const)
      slices[`${s.profile}|${s.cache}|${percentile}`] = buildRows(
        run,
        { ...s, percentile },
        previous,
        group,
      );
  return { run, slices, previous };
}

/**
 * The frameworks a run measured an installation on, in the order the tabs list
 * them. A framework with only its control, or nothing, gets no tab: an empty
 * leaderboard says nothing a missing tab does not.
 */
export function frameworksIn(run: RunManifest): Framework[] {
  const measured = new Set(run.apps.map((a) => a.name));
  return FRAMEWORKS.map((f) => f.id).filter((id) =>
    PUBLISHED.some(
      (p) => p.framework === id && p.installModel !== "control" && measured.has(p.app),
    ),
  );
}

/** A leaderboard tab's address: the main leaderboard is the home page. */
export const tabHref = (group: Group) => (group ? `/leaderboard/${frameworkSlug(group)}/` : "/");

export interface Tab {
  group: Group;
  label: string;
  href: string;
}
/** The tabs over the leaderboard: the shared Next.js page first, then each measured framework. */
export function leaderboardTabs(run: RunManifest): Tab[] {
  return [
    { group: null, label: "Next.js & React", href: tabHref(null) },
    ...frameworksIn(run).map((id) => ({ group: id, label: frameworkLabel(id), href: tabHref(id) })),
  ];
}
