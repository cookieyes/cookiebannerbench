import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ConsentBench" },
    ],
  }),
  shellComponent: RootDocument,
  component: Outlet,
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* OneTrust: the vendor's CDN install, same tag as apps/onetrust, first in <head>. */}
        <script
          src="https://cdn.cookielaw.org/scripttemplates/otSDKStub.js"
          charSet="UTF-8"
          data-domain-script="fff8df06-1dd2-491b-88f6-01cae248cd17"
          async
        />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: the vendor's own inline snippet, verbatim and static */}
        <script dangerouslySetInnerHTML={{ __html: "function OptanonWrapper() {}" }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
