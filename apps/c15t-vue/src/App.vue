<script setup lang="ts">
import { ConsentDialogLink, ConsentRoot } from "@c15t/vue/vue-plugin";
</script>

<template>
  <ConsentRoot />
  <RouterView />
  <ConsentDialogLink>Privacy settings</ConsentDialogLink>
</template>
