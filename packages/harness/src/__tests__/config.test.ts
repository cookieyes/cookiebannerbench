import { describe, expect, it } from "vitest";
import { checkControls, parseAppConfig, parseTargets } from "../config.js";
import type { AppConfig } from "../types.js";

describe("parseAppConfig", () => {
  const valid = JSON.stringify({
    name: "matched-c15t",
    label: "c15t (matched, offline)",
    vendor: "c15t",
    bannerSelectors: ['[data-testid="consent-banner-root"]'],
  });

  it("defaults the optional arrays", () => {
    const config = parseAppConfig(valid, "test");
    expect(config.serviceHosts).toEqual([]);
    expect(config.tags).toEqual([]);
  });

  it("names the file in the error so a bad config is findable", () => {
    expect(() => parseAppConfig("{}", "apps/foo/cookiebannerbench.json")).toThrow(
      /apps\/foo\/cookiebannerbench\.json: "name" is required/,
    );
  });

  it("rejects a non-string selector list", () => {
    const raw = JSON.stringify({ name: "a", label: "A", vendor: "v", bannerSelectors: [1] });
    expect(() => parseAppConfig(raw, "test")).toThrow(/array of strings/);
  });
});

describe("control", () => {
  const app = (name: string, extra: Partial<AppConfig> = {}): AppConfig => ({
    name,
    label: name,
    vendor: "v",
    bannerSelectors: [],
    serviceHosts: [],
    tags: [],
    ...extra,
  });

  it("is absent unless the config names one", () => {
    const raw = JSON.stringify({ name: "a", label: "A", vendor: "v" });
    expect("control" in parseAppConfig(raw, "test")).toBe(false);
  });

  it("is kept when the config names one", () => {
    const raw = JSON.stringify({ name: "a", label: "A", vendor: "v", control: "baseline-nuxt" });
    expect(parseAppConfig(raw, "test").control).toBe("baseline-nuxt");
  });

  it("rejects a control that is not a string", () => {
    const raw = JSON.stringify({ name: "a", label: "A", vendor: "v", control: 1 });
    expect(() => parseAppConfig(raw, "test")).toThrow(/"control" must be the name of an app/);
  });

  it("accepts a named app tagged control", () => {
    const apps = [
      app("nuxt", { control: "baseline-nuxt" }),
      app("baseline-nuxt", { tags: ["control"] }),
    ];
    expect(() => checkControls(apps)).not.toThrow();
  });

  it("rejects a control that is not an app, which would leave the row unscored", () => {
    expect(() => checkControls([app("nuxt", { control: "baseline-nuxtt" })])).toThrow(/not an app/);
  });

  it("rejects a control that is not tagged control", () => {
    const apps = [app("nuxt", { control: "vue" }), app("vue")];
    expect(() => checkControls(apps)).toThrow(/not tagged "control"/);
  });
});

describe("parseTargets", () => {
  it("defaults unknown provenance rather than dropping the target", () => {
    const raw = JSON.stringify({ baseline: { url: "https://example.com" } });
    expect(parseTargets(raw, "test").baseline).toEqual({
      url: "https://example.com",
      version: "unknown",
      deployedAt: "unknown",
    });
  });

  it("rejects http, which would change TLS and HTTP/2 timings", () => {
    const raw = JSON.stringify({ baseline: { url: "http://example.com" } });
    expect(() => parseTargets(raw, "test")).toThrow(/must be https/);
  });
});
