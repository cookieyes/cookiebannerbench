import { loadRun, runIds } from "@/data/source";
import { LEADERBOARD_SLICE } from "@/lib/config";
import { FRAMEWORKS } from "@/lib/published";
import { availableSlices, buildRows, type Row } from "@/lib/ranking";

/**
 * Every condition's rows for one run, scored and ranked, with the score change
 * against the run before it when there is one.
 */
export function leaderboardData(id?: string) {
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
      );
  return { run, slices, previous };
}

/**
 * Each framework's installations in the published run, per test profile, on the
 * leaderboard's cache state and percentile: scored against that framework's
 * own control and ranked only among themselves. A framework the run carries no
 * installation for is left out rather than shown empty.
 */
export function frameworksData() {
  const run = loadRun();
  const ids = runIds();
  const index = ids.indexOf(run.runId);
  const previous = index > 0 ? loadRun(ids[index - 1]) : undefined;
  const frameworks = FRAMEWORKS.flatMap((framework) => {
    const profiles = run.profiles.map((profile) => {
      const slice = { ...LEADERBOARD_SLICE, profile };
      const rows = buildRows(run, slice, previous, framework.id);
      return { profile, rows, control: rows.find((r) => r.control) };
    });
    const measured = profiles.some((p) => p.rows.some((r) => !r.control));
    return measured ? [{ ...framework, profiles }] : [];
  });
  return { run, frameworks };
}
