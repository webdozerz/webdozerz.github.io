<script lang="ts" setup>
import type { PzPost } from '~/utils/svoyapaseka'

const props = defineProps<{ p: PzPost }>()
const own = computed(() => !!props.p.body)
</script>

<template>
  <NuxtLink :to="pzPostLink(p)" :target="own ? undefined : '_blank'" :rel="own ? undefined : 'noopener'" class="pz-post">
    <img :src="`${PZ_IMG}b/${p.pic}.webp`" alt="" width="900" height="600" loading="lazy" />
    <h3>{{ p.n }}</h3>
    <p>{{ p.date }}<template v-if="!own">, статья на svoyapaseka.ru</template></p>
  </NuxtLink>
</template>

<style lang="scss">
.pz .pz-posts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 48px 24px;
}
.pz .pz-post {
  text-decoration: none;
  img {
    width: 100%;
    aspect-ratio: 3 / 2;
    object-fit: cover;
    border-radius: var(--pz-r);
  }
  h3 {
    margin-top: 18px;
    font-size: 22px;
    line-height: 1.2;
  }
  p {
    margin-top: 8px;
    color: var(--pz-muted);
  }
  &:hover h3 {
    color: var(--pz-main);
  }
}
@media (max-width: 989px) {
  .pz .pz-posts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 768px) {
  .pz .pz-posts {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
}
</style>
