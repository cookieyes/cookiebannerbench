"use client";

import {
  ConsentBanner,
  ConsentDialog,
  ConsentDialogLink,
  ConsentProvider,
  hosted,
} from "@c15t/react";
import type { ReactNode } from "react";

/** c15t v3's React quickstart, as documented, in a client component. */
const mode = hosted({ backendURL: "https://consent-bench-test-consent-bench.inth.app" });

export function Consent({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <ConsentProvider options={{ mode }}>
      {children}
      <ConsentBanner />
      <ConsentDialog />
      <ConsentDialogLink>Privacy settings</ConsentDialogLink>
    </ConsentProvider>
  );
}
