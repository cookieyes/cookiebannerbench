import {
  ConsentBanner,
  ConsentDialog,
  ConsentDialogLink,
  ConsentRoot,
  hosted,
} from "@c15t/tanstack-start";
import { consentLoaderOptions, createConsentStateHandler } from "@c15t/tanstack-start/server";
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import type { ReactNode } from "react";

// c15t v3's TanStack Start quickstart, in hosted mode like the other
// new-framework c15t apps (SvelteKit, Nuxt and Astro also default to
// manifest()): hosted() reads the backend URL from consentManifest() in
// vite.config.ts. Without the example PostHog loader: no c15t app in the
// benchmark loads vendor scripts.
const getConsentState = createServerFn({ method: "GET" }).handler(
  createConsentStateHandler({ mode: hosted() }),
);

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ConsentBench" },
    ],
  }),
  shellComponent: RootDocument,
  component: RootComponent,
  ...consentLoaderOptions,
  loader: async () => ({ consent: await getConsentState() }),
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { consent } = Route.useLoaderData();
  return (
    <ConsentRoot state={consent}>
      <Outlet />
      <ConsentBanner />
      <ConsentDialog />
      <ConsentDialogLink>Privacy settings</ConsentDialogLink>
    </ConsentRoot>
  );
}
