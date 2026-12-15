import { COLUMNS, cellValue } from "@/components/leaderboard";
import { Mark, ScoreChip, Value } from "@/components/ui";
import { detailHref, profileLabel } from "@/lib/config";
import { formatMetric } from "@/lib/metrics";
import type { Framework } from "@/lib/published";
import type { Row } from "@/lib/ranking";

/** An install mode of a package, where the row is one: "@cookieyes/vanilla (pre-rendered shell mode)" → "pre-rendered shell". */
const modeOf = (row: Row) => row.package?.match(/\((.+) mode\)$/)?.[1] ?? null;

export interface FrameworkResult {
  id: Framework;
  label: string;
  profiles: { profile: string; rows: Row[]; control: Row | undefined }[];
}

/**
 * One framework: its installations on every test profile, each read against the
 * same framework's no-SDK page, with that page's own figures stated beneath so
 * a reader can see what was taken out. The columns, and what each cell means,
 * are the leaderboard's own; nothing here is computed differently.
 *
 * A rank is shown only when there is something to rank against: one
 * installation on a framework is a measurement, not a first place.
 */
export function FrameworkTable({ framework }: { framework: FrameworkResult }) {
  const installs = (rows: Row[]) => rows.filter((r) => !r.control);
  const ranked = framework.profiles.some((p) => installs(p.rows).length > 1);
  const headingId = `${framework.id}-h`;
  return (
    <section className="region framework" id={framework.id} aria-labelledby={headingId}>
      <div className="section-head">
        <h2 className="t-title" id={headingId}>
          {framework.label}
        </h2>
      </div>
      <section
        className="table-scroll card"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a horizontally scrolling region must be keyboard-reachable (axe scrollable-region-focusable); the tabIndex is the accessibility fix, not a defect.
        tabIndex={0}
        aria-label={`${framework.label} results; scrolls sideways`}
      >
        <table className="lb">
          <caption className="sr-only">
            {framework.label}: each installation on every test profile, cold cache, p75, scored
            against the same {framework.label} page with no consent SDK.
          </caption>
          <thead>
            <tr>
              {ranked ? (
                <th scope="col" className="l rank-col">
                  <span className="t-label">#</span>
                </th>
              ) : null}
              <th scope="col" className="l">
                <span className="t-label">Installation</span>
              </th>
              <th scope="col" className="l">
                <span className="t-label">Profile</span>
              </th>
              {COLUMNS.map((c) => (
                <th key={c.key} scope="col" data-metric={c.key}>
                  <span className="t-label" title={c.define}>
                    {c.label}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {framework.profiles.flatMap(({ profile, rows, control }) =>
              installs(rows).map((row) => (
                <tr key={`${row.app}|${profile}`} data-app={row.app}>
                  {ranked ? (
                    <td className="l rank rank-col">{row.rank ? String(row.rank) : "—"}</td>
                  ) : null}
                  <th scope="row" className="l">
                    <span className="identity">
                      <Mark app={row.app} lazy />
                      <span>
                        <a href={detailHref(row.app, profile)}>{row.label}</a>
                        <span className="slug">
                          {row.version}
                          {modeOf(row) ? ` · ${modeOf(row)}` : ""}
                        </span>
                      </span>
                    </span>
                  </th>
                  <td className="l t-ident-sm">{profileLabel(profile)}</td>
                  {COLUMNS.map((c) => {
                    if (c.key === "score")
                      return (
                        <td key={c.key} data-metric={c.key}>
                          <ScoreChip scores={row.scores} words={false} />
                        </td>
                      );
                    const v = cellValue(row, c.key, control);
                    return (
                      <td
                        key={c.key}
                        data-metric={c.key}
                        className={v === null ? "unmeasured-cell" : ""}
                      >
                        <Value value={v} unit={c.unit ?? "ms"} />
                      </td>
                    );
                  })}
                </tr>
              )),
            )}
          </tbody>
        </table>
      </section>
      <p className="t-body-sm secondary framework-control">
        Measured against the same {framework.label} page with no consent SDK:{" "}
        {framework.profiles.map(({ profile, control }, i) => (
          <span key={profile}>
            {i > 0 ? "; " : ""}
            {control ? (
              <a href={detailHref(control.app, profile)}>{profileLabel(profile).toLowerCase()}</a>
            ) : (
              profileLabel(profile).toLowerCase()
            )}{" "}
            {control
              ? `first paint ${formatMetric(control.values.fcp ?? null, "ms")}, LCP ${formatMetric(
                  control.values.lcp ?? null,
                  "ms",
                )}, ${formatMetric(
                  control.values.wireBytes ?? control.values.transferBytes ?? null,
                  "bytes",
                )} over the wire`
              : "not in this run, so nothing on this profile is scored"}
          </span>
        ))}
        .
      </p>
    </section>
  );
}
