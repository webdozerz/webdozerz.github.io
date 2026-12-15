<script lang="ts" setup>
import { RD_ICON_CATALOG } from '~/utils/redesignIcons'
// Линейные иконки концепта donator (24×24, обводка currentColor) — только у управления
const props = defineProps<{ name: string }>()
const paths: Record<string, string> = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4',
  phone: 'M6 3h3l1.5 4.5-2 1.5a12 12 0 0 0 6.5 6.5l1.5-2L21 15v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  grid: RD_ICON_CATALOG,
  close: 'M6 6l12 12M18 6 6 18',
  down: 'M6 9l6 6 6-6',
  right: 'M9 6l6 6-6 6',
  left: 'M15 6l-6 6 6 6',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  filter: 'M4 6h16M7 12h10M10 18h4',
  zoom: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4M11 8v6M8 11h6',
  swatch: 'M4 4h7v16H4zM13 4h7v7h-7zM13 13h7v7h-7z',
  coin: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM9 9h4.5a2 2 0 0 1 0 4H9V8v9M8 15h5',
  pin: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11ZM12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
}
</script>

<template>
  <svg class="dn-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="paths[props.name] || ''" />
  </svg>
</template>
