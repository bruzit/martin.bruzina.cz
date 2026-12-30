<script setup lang="ts">
const { tier } = useRuntimeConfig().public;
</script>

<template>
  <header v-if="tier !== 'prod'" class="bg-tango-400 px-4 py-1.5 text-center font-semibold text-[#0b0c0d] print:hidden">
    {{ tier }}: preview of martin.bruzina.cz
  </header>
  <main class="px-4 py-6 sm:py-12 print:p-0">
    <article class="mx-auto max-w-4xl rounded-sm border-t-6 border-tango-300 bg-card shadow-sm print:max-w-none print:shadow-none">
      <slot />
      <SiteFooter />
    </article>
  </main>
</template>
