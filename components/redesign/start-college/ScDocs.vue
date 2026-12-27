<script lang="ts" setup>
import type { StcDoc } from '~/utils/startCollege'
defineProps<{ items: StcDoc[] }>()
</script>

<template>
  <ul class="stc-docs">
    <li v-for="d in items" :key="d.n + d.url">
      <a :href="d.url" target="_blank" rel="noopener">{{ d.n }}</a>
    </li>
  </ul>
</template>
