<script lang="ts">
// c15t v3's Svelte quickstart: hosted() reads the backend URL from consentManifest() in vite.config.ts.
import {
  ConsentBanner,
  ConsentDialog,
  ConsentDialogLink,
  ConsentProvider,
  hosted,
} from "@c15t/svelte";
</script>

<ConsentProvider mode={hosted()}>
  <main><h1>ConsentBench</h1></main>
  <ConsentDialogLink>Privacy settings</ConsentDialogLink>
  <ConsentBanner />
  <ConsentDialog />
</ConsentProvider>
