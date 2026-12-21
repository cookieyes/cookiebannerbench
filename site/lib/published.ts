/**
 * The sole publication policy. Exclusion records are build/test-only.
 *
 * c15t appears twice on purpose. Its package documents two install modes, and
 * the hosted one resolves consent state over the network before it decides
 * whether to show a banner — worth about a second on throttled mobile. Both are
 * published, because measuring only the hosted install would overstate the
 * library's cost and measuring only the offline one would hide a cost real
 * users pay. CookieYes appears three times: two npm packages and the CDN
 * script. The CDN row exists because every competitor here is a CDN install,
 * and comparing our bundled package against their hosted script confounds the
 * product with the delivery method. The CDN row is the like-for-like one, and
 * it is the least flattering of the three.
 */
export type InstallModel = "self-hosted-npm" | "hosted-backend" | "vendor-cdn" | "control";
export interface PublishedTarget {
  app: string;
  displayName: string;
  vendor: string;
  /** As shown beside the name. For a mode of a package, the mode is part of it. */
  package: string | null;
  /** The npm package to link to, where the shown name is not one. */
  npmPackage?: string;
  installModel: InstallModel;
  vendorUrl: string | null;
  /** Stated in the row when the provider is affiliated with whoever publishes the site. */
  affiliation: string | null;
  /**
   * Shown after the installed package's licence, for a licence change the
   * measured version predates. The licence itself is still read from the
   * installed package, so the row never claims more than that version grants.
   */
  licenseNote?: string;
  /**
   * For a package that only runs on its own framework: the framework it was
   * measured on. Such an installation is scored against that framework's own
   * no-SDK page and ranked only with the other installations on it, never on
   * the main leaderboard, whose installations share one Next.js page. Absent
   * for every installation on the main leaderboard and for its control.
   */
  framework?: Framework;
}
/**
 * The frameworks with their own control, in the order the page lists them.
 * A score compares within one framework, never across: what a package adds to
 * a Nuxt page and what another adds to the shared Next.js page answer different
 * questions, because each framework's own start-up cost is taken out first.
 */
export const FRAMEWORKS = [
  { id: "vanilla", slug: "plain-html", label: "Plain HTML" },
  { id: "vue", slug: "vue", label: "Vue" },
  { id: "nuxt", slug: "nuxt", label: "Nuxt" },
  { id: "svelte", slug: "svelte", label: "Svelte" },
  { id: "sveltekit", slug: "sveltekit", label: "SvelteKit" },
  { id: "astro", slug: "astro", label: "Astro" },
  { id: "tanstackstart", slug: "tanstack-start", label: "TanStack Start" },
] as const;
export type Framework = (typeof FRAMEWORKS)[number]["id"];
export const frameworkLabel = (id: Framework) => FRAMEWORKS.find((f) => f.id === id)?.label ?? id;
/** A framework as its addresses name it: /leaderboard/<slug>/, /cmp/<vendor>/<slug>/. */
export const frameworkSlug = (id: Framework) => FRAMEWORKS.find((f) => f.id === id)?.slug ?? id;
export const frameworkFromSlug = (slug: string): Framework | undefined =>
  FRAMEWORKS.find((f) => f.slug === slug)?.id;

/** A framework's no-SDK page: the control every installation on that framework is scored against. */
const frameworkControl = (framework: Framework): PublishedTarget => ({
  app: `baseline-${framework}`,
  displayName: `Baseline, ${frameworkLabel(framework)} (no consent SDK)`,
  vendor: "none",
  package: null,
  installModel: "control",
  vendorUrl: null,
  affiliation: null,
  framework,
});
/** A CookieYes framework package, measured on its own framework. */
const cookieyesOn = (
  framework: Framework,
  app: string,
  pkg: string,
  npmPackage?: string,
): PublishedTarget => ({
  app,
  displayName: "CookieYes",
  vendor: "cookieyes",
  package: pkg,
  ...(npmPackage ? { npmPackage } : {}),
  installModel: "self-hosted-npm",
  vendorUrl: "https://developers.cookieyes.com/",
  affiliation: "Publishes this site",
  framework,
});

/** c15t's own package for each framework (Nuxt and SvelteKit use the Vue and Svelte packages). */
const C15T_PACKAGE: Record<Framework, string> = {
  vanilla: "@c15t/browser",
  vue: "@c15t/vue",
  nuxt: "@c15t/vue (Nuxt module)",
  svelte: "@c15t/svelte",
  sveltekit: "@c15t/svelte (SvelteKit)",
  astro: "@c15t/astro",
  tanstackstart: "@c15t/tanstack-start",
};

/**
 * Every vendor measured on every framework: the same install as the vendor's
 * Next.js row, on that framework's page, scored against that framework's control.
 */
const competitorsOn = (framework: Framework): PublishedTarget[] => {
  const on = (base: string, overrides: Partial<PublishedTarget> = {}): PublishedTarget => {
    const entry = BASE_ENTRIES.find((e) => e.app === base);
    if (!entry) throw new Error(`no base entry ${base}`);
    return { ...entry, app: `${base}-${framework}`, framework, ...overrides };
  };
  const pkg = C15T_PACKAGE[framework];
  return [
    on("cookieyes-cdn"),
    {
      ...on("c15t-react"),
      app: `c15t-${framework}`,
      package: pkg,
      npmPackage: pkg.split(" ")[0] ?? pkg,
    },
    on("onetrust"),
    on("osano"),
    on("iubenda"),
    on("ketch"),
    on("enzuzo"),
  ].filter((entry) => !NOT_MEASURABLE.has(entry.app));
};
/**
 * Framework rows a vendor's own CDN made impossible to measure. Ketch's CDN
 * has answered HeadlessChrome with an empty 204 since after Dec 18 2026, so
 * its boot script never loads in the harness; its rows on the other
 * frameworks were measured before that. See REMOVED.
 */
const NOT_MEASURABLE = new Set(["ketch-tanstackstart"]);

const BASE_ENTRIES: readonly PublishedTarget[] = [
  {
    app: "cookieyes-nextjs",
    displayName: "CookieYes",
    vendor: "cookieyes",
    package: "@cookieyes/nextjs",
    installModel: "self-hosted-npm",
    vendorUrl: "https://developers.cookieyes.com/",
    affiliation: "Publishes this site",
  },
  {
    app: "cookieyes-react",
    displayName: "CookieYes",
    vendor: "cookieyes",
    package: "@cookieyes/react",
    installModel: "self-hosted-npm",
    vendorUrl: "https://developers.cookieyes.com/",
    affiliation: "Publishes this site",
  },
  {
    app: "cookieyes-cdn",
    displayName: "CookieYes",
    vendor: "cookieyes",
    package: null,
    installModel: "vendor-cdn",
    vendorUrl: "https://www.cookieyes.com",
    affiliation: "Publishes this site",
  },
  {
    app: "c15t-nextjs",
    displayName: "c15t",
    vendor: "c15t",
    package: "@c15t/nextjs",
    installModel: "hosted-backend",
    vendorUrl: "https://c15t.com",
    affiliation: null,
  },
  {
    app: "c15t-react",
    displayName: "c15t",
    vendor: "c15t",
    package: "@c15t/react",
    installModel: "hosted-backend",
    vendorUrl: "https://c15t.com",
    affiliation: null,
  },
  {
    app: "c15t-nextjs-offline",
    displayName: "c15t",
    vendor: "c15t",
    package: "@c15t/nextjs (offline mode)",
    npmPackage: "@c15t/nextjs",
    installModel: "self-hosted-npm",
    vendorUrl: "https://c15t.com",
    affiliation: null,
  },
  {
    app: "c15t-react-offline",
    displayName: "c15t",
    vendor: "c15t",
    package: "@c15t/react (offline mode)",
    npmPackage: "@c15t/react",
    installModel: "self-hosted-npm",
    vendorUrl: "https://c15t.com",
    affiliation: null,
  },
  {
    app: "onetrust",
    displayName: "OneTrust",
    vendor: "onetrust",
    package: null,
    installModel: "vendor-cdn",
    vendorUrl: "https://www.onetrust.com",
    affiliation: null,
  },
  {
    app: "osano",
    displayName: "Osano",
    vendor: "osano",
    package: null,
    installModel: "vendor-cdn",
    vendorUrl: "https://www.osano.com",
    affiliation: null,
  },
  {
    app: "iubenda",
    displayName: "Iubenda",
    vendor: "iubenda",
    package: null,
    installModel: "vendor-cdn",
    vendorUrl: "https://www.iubenda.com",
    affiliation: null,
  },
  {
    app: "ketch",
    displayName: "Ketch",
    vendor: "ketch",
    package: null,
    installModel: "vendor-cdn",
    vendorUrl: "https://www.ketch.com",
    affiliation: null,
  },
  {
    app: "enzuzo",
    displayName: "Enzuzo",
    vendor: "enzuzo",
    package: null,
    installModel: "vendor-cdn",
    vendorUrl: "https://www.enzuzo.com",
    affiliation: null,
  },
  {
    app: "baseline",
    displayName: "Baseline (no consent SDK)",
    vendor: "none",
    package: null,
    installModel: "control",
    vendorUrl: null,
    affiliation: null,
  },
  // Framework packages: each on its own framework, against that framework's control.
  cookieyesOn("vanilla", "cookieyes-vanilla", "@cookieyes/vanilla"),
  // The same package's documented pre-rendered setup, which ships the banner's
  // markup in the HTML: an install mode of the package, shown as one.
  cookieyesOn(
    "vanilla",
    "cookieyes-vanilla-shell",
    "@cookieyes/vanilla (pre-rendered shell mode)",
    "@cookieyes/vanilla",
  ),
  cookieyesOn("vue", "cookieyes-vue", "@cookieyes/vue"),
  cookieyesOn("nuxt", "cookieyes-nuxt", "@cookieyes/nuxt"),
  cookieyesOn("svelte", "cookieyes-svelte", "@cookieyes/svelte"),
  cookieyesOn("sveltekit", "cookieyes-sveltekit", "@cookieyes/sveltekit"),
  cookieyesOn("astro", "cookieyes-astro", "@cookieyes/astro"),
  cookieyesOn("tanstackstart", "cookieyes-tanstackstart", "@cookieyes/tanstackstart"),
  ...FRAMEWORKS.map((f) => frameworkControl(f.id)),
];

export const PUBLISHED: readonly PublishedTarget[] = [
  ...BASE_ENTRIES,
  ...FRAMEWORKS.flatMap((f) => competitorsOn(f.id)),
];
/**
 * Published installations whose app is not yet deployed, so no run can contain
 * them. Named explicitly rather than tolerated silently: a published app the
 * run does not carry is either this — a row waiting on a deployment — or a
 * typo, and only one of those should pass a test.
 *
 * An entry here is removed the moment its target exists.
 */
export const AWAITING_DEPLOYMENT: readonly string[] = [
  // Installations deployed but not yet in the published run. Empty: the
  // Dec 2026 run measured every one.
];

export const REMOVED = [
  {
    app: "didomi",
    category: "invalid-banner-run",
    reason: "Banner never detected in the run.",
    aliases: ["didomi"],
  },
  {
    app: "usercentrics",
    category: "invalid-banner-run",
    reason: "Banner never detected in the run.",
    aliases: ["usercentrics"],
  },
  {
    app: "cookie-control",
    category: "invalid-banner-run",
    reason: "Test domain not licensed for normal vendor-script operation.",
    aliases: ["cookie-control", "Cookie Control", "/cmp/civic"],
  },
  {
    app: "ketch-tanstackstart",
    category: "invalid-banner-run",
    reason:
      "Ketch's CDN returns an empty boot script to headless browsers (since after Dec 18 2026); no banner can be measured.",
    aliases: ["ketch-tanstackstart"],
  },
  {
    app: "cookieyes-core",
    category: "internal-variant",
    reason: "Headless package; renders no consent banner.",
    aliases: ["cookieyes-core", "@cookieyes/core"],
  },
  {
    app: "cookieyes-nextjs-no-critical-css",
    category: "internal-variant",
    reason: "CSS-delivery ablation, not a separate product.",
    aliases: ["cookieyes-nextjs-no-critical-css", "linked CSS"],
  },
  {
    app: "matched-cookieyes",
    category: "internal-variant",
    reason: "Internal pair control.",
    aliases: ["matched-cookieyes"],
  },
  {
    app: "matched-cookieyes-backend",
    category: "internal-variant",
    reason: "Internal pair control.",
    aliases: ["matched-cookieyes-backend"],
  },
  {
    app: "matched-c15t",
    category: "internal-variant",
    reason: "Internal pair control.",
    aliases: ["matched-c15t"],
  },
  {
    app: "matched-c15t-backend",
    category: "internal-variant",
    reason: "Internal pair control.",
    aliases: ["matched-c15t-backend"],
  },
] as const;
export function publishedTarget(app: string) {
  return PUBLISHED.find((entry) => entry.app === app);
}
const FRAMEWORK: Record<string, string> = {
  nextjs: "Next.js",
  react: "React",
  ...Object.fromEntries(FRAMEWORKS.map((f) => [f.id, f.label])),
};
/**
 * One installation's name in words, unique across the published set: the
 * vendor, then the framework its package targets and any mode ("c15t Next.js
 * Offline"), or "CDN Script" where the vendor also ships a package.
 * Titles and headings use it; the npm name stays beside it as the identifier.
 */
export function installName(entry: PublishedTarget): string {
  if (entry.installModel === "control")
    return entry.framework
      ? `No-SDK Baseline, ${frameworkLabel(entry.framework)}`
      : "No-SDK Baseline";
  // On a framework's own page the framework is the point: "OneTrust on Vue",
  // "CookieYes CDN Script on Vue", "CookieYes on Plain HTML (shell)".
  if (entry.framework) {
    const cdn = entry.installModel === "vendor-cdn" && hasOtherInstall(entry) ? " CDN Script" : "";
    const shell = entry.app.endsWith("-shell") ? " (shell)" : "";
    return `${entry.displayName}${cdn} on ${frameworkLabel(entry.framework)}${shell}`;
  }
  if (entry.package) {
    // "@c15t/nextjs (offline mode)" → "c15t Next.js Offline", short enough for a title.
    const [name = "", mode] = entry.package.split(/ \((.+)\)$/);
    const slug = name.split("/").pop() ?? name;
    const suffix = mode?.replace(/ mode$/, "").replace(/^\w/, (c) => c.toUpperCase());
    return [entry.displayName, FRAMEWORK[slug] ?? slug, suffix].filter(Boolean).join(" ");
  }
  return hasOtherInstall(entry) ? `${entry.displayName} CDN Script` : entry.displayName;
}
/** A vendor measured both as its script tag and another way, so the script tag needs naming. */
const hasOtherInstall = (entry: PublishedTarget) =>
  PUBLISHED.some((p) => p.vendor === entry.vendor && p.installModel !== entry.installModel);
export const INCLUSION_RULE =
  "An installable consent product is published when its banner renders on the test domain and the vendor’s licensing permits that domain. A load in which no banner was detected is counted and shown on the row, never dropped quietly. Internal experimental variants are not published; the no-SDK baseline is shown separately as the control every cost is measured against.";

/* ── Addresses ─────────────────────────────────────────────────────────────
 * Every installation has a page at /cmp/<vendor>/<install>/, where
 * <install> names the framework the test page is built with and, for the
 * rarer ways of installing, how: nextjs-offline, vue-script-tag,
 * plain-html-shell. A reader searching "cookieyes vue" lands on a path that
 * says it.
 */

/** The page's framework as its address names it; the shared page is Next.js, React packages say react. */
function pageFrameworkSlug(entry: PublishedTarget): string {
  if (entry.framework) return frameworkSlug(entry.framework);
  return /(^|-)react(-|$)/.test(entry.app) ? "react" : "nextjs";
}
const PAGE_FRAMEWORK_LABEL: Record<string, string> = {
  nextjs: "Next.js",
  react: "React",
  ...Object.fromEntries(FRAMEWORKS.map((f) => [f.slug, f.label])),
};
const PAGE_FRAMEWORK_ORDER = ["nextjs", "react", ...FRAMEWORKS.map((f) => f.slug)];

/** How an installation differs from the vendor's usual install, if it does. */
function variantOf(entry: PublishedTarget): string | null {
  if (entry.app.endsWith("-offline")) return "offline";
  if (entry.app.endsWith("-shell")) return "shell";
  // CookieYes is measured both as packages and as its hosted script tag; the
  // other CDN vendors have only the script tag, so theirs needs no suffix.
  if (entry.vendor === "cookieyes" && entry.installModel === "vendor-cdn") return "script-tag";
  return null;
}
const vendorSlug = (entry: PublishedTarget) =>
  entry.vendor === "none" ? "no-consent-tool" : entry.vendor;

export interface InstallSlug {
  vendor: string;
  install: string;
}
export function installSlug(app: string): InstallSlug {
  const entry = publishedTarget(app);
  if (!entry) throw new Error(`${app} is not published`);
  const variant = variantOf(entry);
  return {
    vendor: vendorSlug(entry),
    install: `${pageFrameworkSlug(entry)}${variant ? `-${variant}` : ""}`,
  };
}
/** The base address of an installation's pages, with a trailing slash. */
export const installPath = (app: string) => {
  const { vendor, install } = installSlug(app);
  return `/cmp/${vendor}/${install}/`;
};
export function appFromSlug(vendor: string, install: string): string | undefined {
  return PUBLISHED.find((p) => {
    const slug = installSlug(p.app);
    return slug.vendor === vendor && slug.install === install;
  })?.app;
}

export interface FrameworkOption {
  app: string;
  label: string;
}
/**
 * The same vendor, installed the same way, on every framework it was measured
 * on: what a framework menu on a detail page offers.
 */
export function frameworkOptions(app: string): FrameworkOption[] {
  const entry = publishedTarget(app);
  if (!entry) return [];
  const variant = variantOf(entry);
  const vendor = vendorSlug(entry);
  return PUBLISHED.filter((p) => vendorSlug(p) === vendor && variantOf(p) === variant)
    .map((p) => ({ app: p.app, fw: pageFrameworkSlug(p) }))
    .sort((a, b) => PAGE_FRAMEWORK_ORDER.indexOf(a.fw) - PAGE_FRAMEWORK_ORDER.indexOf(b.fw))
    .map(({ app: id, fw }) => ({ app: id, label: PAGE_FRAMEWORK_LABEL[fw] ?? fw }));
}
