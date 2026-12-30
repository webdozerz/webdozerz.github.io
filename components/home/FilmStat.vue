<script setup lang="ts">
// Одна крупная цифра с подписью: на каждом экране фильма своя.
defineProps<{ value: string, label: string, delay?: number }>()
</script>

<template>
  <p class="film-stat">
    <span class="film-stat__value"><HomeCountUp :value="value" :delay="delay ?? 0" /></span>
    <span class="film-stat__label">{{ label }}</span>
  </p>
</template>

<style lang="scss" scoped>
.film-stat {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 32px 0 0;

  &__value {
    font-size: clamp(32px, 3.4vw, 44px);
    font-weight: 600;
    line-height: 1;
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
  }

  &__label {
    max-width: 190px;
    color: var(--h-muted);
    font-size: 14px;
    line-height: 1.35;
  }
}

@media (max-width: 900px) {
  .film-stat {
    margin-top: 18px;
  }
}
</style>
