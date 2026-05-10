<script setup lang="ts">
  const props = withDefaults(
    defineProps<{
      title?: string | null
    }>(),
    {
      title: '',
    }
  )
</script>

<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <div class="mb-3">
      <slot name="header" />
      <h3 v-if="title" class="text-lg">{{ title }}</h3>
    </div>
  </div>
</template>

<style scoped></style>
