<script lang="ts" setup>
import { RD_ICON_CATALOG } from '~/utils/redesignIcons'

const props = defineProps<{ name: string }>()
const paths: Record<string, string> = {
  catalog: RD_ICON_CATALOG,
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  search: 'M11 4.500a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM16 16l4 4',
  cart: 'M4 5h2.500l2 10.500h9L20 8.500H7.200M9.500 19.500h.01M16.500 19.500h.01',
  heart: 'M12 19.500S4.500 15 4.500 9.500A4 4 0 0 1 12 7.500a4 4 0 0 1 7.500 2C19.500 15 12 19.500 12 19.500z',
  compare: 'M7 19V9M12 19V5M17 19v-7',
  eye: 'M3.500 12S6.500 6.500 12 6.500 20.500 12 20.500 12 17.500 17.500 12 17.500 3.500 12 3.500 12zM12 9.800a2.200 2.200 0 1 0 0 4.400 2.200 2.200 0 0 0 0-4.400z',
  plus: 'M12 5.500v13M5.500 12h13',
  check: 'M5.500 12.500l4.500 4.500 8.500-10',
  phone: 'M6.500 4h3l1.500 4-2 1.500a11 11 0 0 0 5.500 5.500l1.500-2 4 1.500v3A2 2 0 0 1 18 19.500 15 15 0 0 1 4.500 6 2 2 0 0 1 6.500 4z',
  user: 'M12 12a3.700 3.700 0 1 0 0-7.400 3.700 3.700 0 0 0 0 7.400zM5 19.500c.8-3.300 3.500-5 7-5s6.200 1.700 7 5',
  left: 'M14.500 6l-6 6 6 6',
  right: 'M9.500 6l6 6-6 6',
}
</script>

<template>
  <svg class="pz-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="paths[props.name]" />
  </svg>
</template>
