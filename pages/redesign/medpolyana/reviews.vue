<script lang="ts" setup>
import { mpReviews } from '~/utils/medpolyana.data'

useSeoMeta({ title: 'Отзывы | Медовая поляна, концепт редизайна' })
</script>

<template>
  <div class="mp-wrap mp-page">
    <div class="mp-page__head"><h1 class="mp-h1">Отзывы о нас</h1></div>
    <div class="mp-reviews">
      <figure v-for="r in mpReviews" :key="r.n + r.d">
        <blockquote>{{ r.t }}</blockquote>
        <figcaption>{{ r.n }}, {{ r.d }}</figcaption>
      </figure>
    </div>
  </div>
</template>

<style lang="scss">
.mp .mp-reviews {
  columns: 2;
  column-gap: 24px;
  figure {
    break-inside: avoid;
    margin-bottom: 24px;
    padding: 32px;
    border-radius: var(--mp-r);
    background: var(--mp-pale);
  }
  blockquote {
    font-size: 18px;
    white-space: pre-line;
  }
  figcaption {
    margin-top: 16px;
    font-size: 14px;
    color: var(--mp-muted);
  }
}
@media (max-width: 768px) {
  .mp .mp-reviews {
    columns: 1;
    figure {
      margin-bottom: 12px;
      padding: 24px;
    }
  }
}
</style>
