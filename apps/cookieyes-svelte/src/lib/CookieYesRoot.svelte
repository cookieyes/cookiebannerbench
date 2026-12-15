<script lang="ts">
import {
  CookieBanner,
  CookiePreferences,
  CookieYesProvider,
  RecallButton,
} from "@cookieyes/svelte";
import type { Snippet } from "svelte";
import { config } from "./cookieyes";

let { children }: { children?: Snippet } = $props();
</script>

<CookieYesProvider {config}>
  <CookieBanner />
  <CookiePreferences />
  <RecallButton />
  {@render children?.()}
</CookieYesProvider>
