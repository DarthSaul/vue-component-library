<script setup>
import { CnbToast } from '@darthsaul/vue-component-library-ui'
</script>

<template>
  <nav class="docs-nav">
    <RouterLink to="/guide/button">Button</RouterLink>
    <RouterLink to="/guide/card">Card</RouterLink>
    <RouterLink to="/guide/alert">Alert</RouterLink>
    <RouterLink to="/guide/toast">Toast</RouterLink>
  </nav>
  <main class="docs-main">
    <RouterView />
  </main>
  <!-- Mounted once for the whole app; any component can queue toasts into it. -->
  <CnbToast />
</template>
