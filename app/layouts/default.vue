<script setup lang="ts"></script>
<template>
  <div
    id="layout"
    class="block pt-16 lg:grid lg:[grid-template-columns:256px_1fr] lg:gap-6 lg:m-0 lg:pt-0 max-w-7xl mx-auto"
  >
    <AppNav />
    <div id="main-content" class="min-h-screen">
      <div class="mx-auto p-6">
        <slot />
      </div>
    </div>
  </div>
</template>