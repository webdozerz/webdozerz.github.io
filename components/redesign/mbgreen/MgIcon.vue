<script lang="ts" setup>
import { RD_ICON_CATALOG, RD_ICON_TILES } from '~/utils/redesignIcons'
// Линейные иконки одной стилистики (mbgreen) (24×24, обводка currentColor)
const props = defineProps<{ name: string }>()
const paths: Record<string, string> = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4',
  cart: 'M3 4h2.5l2.2 10.5h10.2L20 7H7M9.5 19.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM17 19.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20a7.5 7.5 0 0 1 15 0',
  phone: 'M6 3h3l1.5 4.5-2 1.5a12 12 0 0 0 6.5 6.5l1.5-2L21 15v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  grid: RD_ICON_CATALOG,
  tiles: RD_ICON_TILES,
  close: 'M6 6l12 12M18 6 6 18',
  down: 'M6 9l6 6 6-6',
  right: 'M9 6l6 6-6 6',
  left: 'M15 6l-6 6 6 6',
  pin: 'M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15 12 21 12 21ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10 11v6M14 11v6',
  filter: 'M4 6h16M7 12h10M10 18h4',
  star: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.500 9.7l5.900-.9Z',
  truck: 'M3 6h11v10H3zM14 9h4l3 3.5V16h-7M7.5 19a1.5 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3ZM17.500 19a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3Z',
  card: 'M3 6h18v12H3zM3 10h18M7 15h4',
  gift: 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7s-1-4-4-4-2 4 4 4ZM12 7s1-4 4-4 2 4-4 4Z',
  back: 'M9 7l-5 5 5 5M4 12h11a5 5 0 0 1 5 5v1',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  bolt: 'M13 3 5 13h6l-1 8 8-10h-6l1-8Z',
  fire: 'M12 21c-4 0-6.5-2.6-6.5-6 0-4 3.5-6 4-10 2.5 1.8 3.5 4 3.5 6 1-1 1.5-2.2 1.5-3.5 2 1.6 4 4.3 4 7.5 0 3.4-2.5 6-6.5 6Z',
  snow: 'M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5',
  shield: 'M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3ZM8.8 12.2l2.2 2.2 4.2-4.4',
  doc: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
  knife: 'M3 17 15.5 4.5a2.1 2.1 0 0 1 3 3L14 12l-4 1-7 4ZM14 12l3.5 3.5a1.4 1.4 0 0 1-2 2L12 14',
  chat: 'M4 5h16v11H9l-5 4V5ZM8 9.5h8M8 12.5h5',
  pack: 'M4 8l8-4 8 4v8l-8 4-8-4V8ZM4 8l8 4 8-4M12 12v8',
  plus: 'M12 5v14M5 12h14',
  compare: 'M7 4v16M17 4v16M4 8h6M14 14h6M4 8l3-4 3 4M14 14l3 4 3-4',
  bed: 'M3 19V6M21 19v-5M3 14h18M3 11h7a3 3 0 0 1 3 3M6.5 11a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z',
  photo: 'M4 6h16v12H4zM4 15l4.500-4 4 3.500 3-2.500L20 15M15.500 9.500h.01',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  minus: 'M5 12h14',
  out: 'M9 4H5v16h4M15 8l4 4-4 4M19 12H9',
  percent: 'M19 5 5 19M7 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM17 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  leaf: 'M20 4C8 3 2 9 5 16c7 4 14-1 15-12ZM4 21 15 10',
  pause: 'M9 6v12M15 6v12',
  play: 'M8 5.5v13l10-6.5-10-6.5Z',
  factory: 'M3 20V10l5 3V10l5 3V6l8 3v11H3ZM7 16h2M12 16h2M17 16h2',
  scale: 'M4 20h16M7 20c0-5 2-8 5-8s5 3 5 8M5 9h14M12 9v3M8 6h8',
}
const filled = computed(() => props.name === 'star')
</script>

<template>
  <svg class="mg-icon" viewBox="0 0 24 24" width="24" height="24" :fill="filled ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="paths[name] || ''" />
  </svg>
</template>
