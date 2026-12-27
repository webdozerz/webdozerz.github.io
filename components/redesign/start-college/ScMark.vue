<script lang="ts" setup>
// Знаки специальностей собраны из деталей логотипа: дуги со скруглёнными концами и точки тех же четырёх цветов.
defineProps<{ id: string }>()
</script>

<template>
  <svg class="stc-mark" viewBox="0 0 120 120" fill="none" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <g v-if="id === 'izo'">
      <path d="M103 41A48 48 0 1 0 108 62c0 14-24 4-28 18-3 11 4 14-2 24" stroke="#5d7e17" />
      <circle cx="36" cy="66" r="8" fill="#ff7000" />
      <circle cx="47" cy="40" r="8" fill="#ffa700" />
      <circle cx="75" cy="37" r="8" fill="#ffd200" />
    </g>
    <g v-else-if="id === 'reklama'">
      <circle cx="26" cy="94" r="11" fill="#5d7e17" />
      <path d="M26 64a30 30 0 0 1 30 30" stroke="#ff7000" />
      <path d="M26 39a55 55 0 0 1 55 55" stroke="#ffa700" />
      <path d="M26 14a80 80 0 0 1 80 80" stroke="#ffd200" />
    </g>
    <g v-else>
      <path d="M38 28L10 60l28 32" stroke="#5d7e17" />
      <path d="M82 28l28 32-28 32" stroke="#ff7000" />
      <circle cx="60" cy="46" r="8" fill="#ffd200" />
      <circle cx="60" cy="74" r="8" fill="#ffa700" />
    </g>
  </svg>
</template>
