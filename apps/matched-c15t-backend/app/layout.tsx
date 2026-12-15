import { ConsentBanner, ConsentDialog, ConsentDialogLink, ConsentRoot } from "@c15t/nextjs";
import { resolveConsent } from "@c15t/nextjs/server";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "ConsentBench" };

/** c15t v3's Next.js App Router quickstart, as documented. */
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* Not awaited: the page renders while consent resolves. */}
        <ConsentRoot state={resolveConsent()}>
          {children}
          <ConsentBanner />
          <ConsentDialog />
          <footer>
            <ConsentDialogLink>Privacy settings</ConsentDialogLink>
          </footer>
        </ConsentRoot>
      </body>
    </html>
  );
}
