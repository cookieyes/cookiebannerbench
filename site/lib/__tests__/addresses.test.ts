import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { detailHref } from "@/lib/config";
import { tabHref } from "@/lib/page-data";
import {
  appFromSlug,
  FRAMEWORKS,
  frameworkOptions,
  installPath,
  installSlug,
  PUBLISHED,
} from "@/lib/published";

const routes: { src: string; status?: number; headers?: Record<string, string> }[] = JSON.parse(
  readFileSync(join(__dirname, "../../vercel.json"), "utf8"),
).routes;

describe("addresses", () => {
  it("gives every installation its own /cmp/<vendor>/<install>/ page, and reads it back", () => {
    const paths = PUBLISHED.map((p) => installPath(p.app));
    expect(new Set(paths).size).toBe(paths.length);
    for (const p of PUBLISHED) {
      const { vendor, install } = installSlug(p.app);
      expect(appFromSlug(vendor, install)).toBe(p.app);
      expect(installPath(p.app)).toMatch(/^\/cmp\/[a-z0-9-]+\/[a-z0-9-]+\/$/);
    }
  });

  it("names the page by vendor and framework", () => {
    expect(installPath("cookieyes-nextjs")).toBe("/cmp/cookieyes/nextjs/");
    expect(installPath("cookieyes-react")).toBe("/cmp/cookieyes/react/");
    expect(installPath("cookieyes-cdn")).toBe("/cmp/cookieyes/nextjs-script-tag/");
    expect(installPath("cookieyes-vanilla")).toBe("/cmp/cookieyes/plain-html/");
    expect(installPath("cookieyes-vanilla-shell")).toBe("/cmp/cookieyes/plain-html-shell/");
    expect(installPath("c15t-react-offline")).toBe("/cmp/c15t/react-offline/");
    expect(installPath("onetrust")).toBe("/cmp/onetrust/nextjs/");
    expect(installPath("onetrust-vue")).toBe("/cmp/onetrust/vue/");
    expect(installPath("baseline-nuxt")).toBe("/cmp/no-consent-tool/nuxt/");
    expect(detailHref("cookieyes-vue", "fast-desktop")).toBe("/cmp/cookieyes/vue/fast-desktop/");
    expect(tabHref("vanilla")).toBe("/leaderboard/plain-html/");
  });

  it("offers the same install on each framework, and only that install", () => {
    const options = frameworkOptions("cookieyes-cdn-vue").map((o) => o.app);
    expect(options).toEqual(["cookieyes-cdn", ...FRAMEWORKS.map((f) => `cookieyes-cdn-${f.id}`)]);
    expect(frameworkOptions("cookieyes-vue").map((o) => o.label)).toEqual([
      "Next.js",
      "React",
      ...FRAMEWORKS.map((f) => f.label),
    ]);
  });

  it("redirects every old /cmp/<app>/ address to the installation's page", () => {
    for (const p of PUBLISHED) {
      const route = routes.find(
        (r) => r.status === 308 && new RegExp(r.src).test(`/cmp/${p.app}/`),
      );
      expect(route, `${p.app} has no redirect`).toBeDefined();
      expect(route?.headers?.Location).toBe(`${installPath(p.app)}$1`);
    }
    expect(
      routes.some((r) => r.status === 308 && new RegExp(r.src).test("/leaderboard/vanilla/")),
    ).toBe(true);
    // Old and new share a prefix (/cmp/onetrust/ and /cmp/onetrust/vue/): no
    // redirect may catch a page that exists now.
    for (const p of PUBLISHED)
      for (const path of [installPath(p.app), `${installPath(p.app)}fast-desktop/`])
        expect(
          routes.filter((r) => r.status === 308 && new RegExp(r.src).test(path)),
          `${path} is caught by a redirect`,
        ).toEqual([]);
    const old = routes.find(
      (r) => r.status === 308 && new RegExp(r.src).test("/cmp/onetrust/fast-desktop/"),
    );
    expect(
      "/cmp/onetrust/fast-desktop/".replace(
        new RegExp(old?.src ?? "x"),
        old?.headers?.Location ?? "",
      ),
    ).toBe("/cmp/onetrust/nextjs/fast-desktop/");
  });
});
