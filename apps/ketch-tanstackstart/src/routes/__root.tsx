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
        {/* Ketch: the vendor's CDN install, same tag as apps/ketch, first in <head>. */}
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: the vendor's own inline snippet, verbatim and static
          dangerouslySetInnerHTML={{
            __html:
              '!function(){window.semaphore=window.semaphore||[],window.ketch=function(){window.semaphore.push(arguments)};var n=document.createElement("script");n.type="text/javascript",n.src="https://global.ketchcdn.com/web/v3/config/kozilor/website_smart_tag/boot.js",n.defer=n.async=!0,document.getElementsByTagName("head")[0].appendChild(n)}();',
          }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
