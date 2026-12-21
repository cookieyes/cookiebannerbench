import { CookieYesRoot, CookieYesStyles, loadConsent } from "@cookieyes/tanstackstart";
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { config } from "../lib/cookieyes";

// The package README's manual setup (what `npx @cookieyes/cli init` writes):
// consent read in the root loader, styles in the head, the page inside CookieYesRoot.
export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ConsentBench" },
    ],
  }),
  loader: () => loadConsent(config),
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <CookieYesStyles />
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
    <CookieYesRoot config={config} state={consent}>
      <Outlet />
    </CookieYesRoot>
  );
}
