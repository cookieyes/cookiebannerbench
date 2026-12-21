<script lang="ts">
import { ConsentBanner, ConsentDialog, ConsentDialogLink, ConsentRoot } from "@c15t/svelte";

let { children, data } = $props();
</script>

<ConsentRoot state={data.consent}>
  {@render children()}
  <ConsentDialogLink>Privacy settings</ConsentDialogLink>
  <ConsentBanner />
  <ConsentDialog />
</ConsentRoot>
