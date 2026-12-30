<script lang="ts" setup>
import { klPath, klPic, klRub } from '~/utils/pchelaru'
import type { KlProduct } from '~/utils/pchelaru'
import { useKlCart } from '~/composables/usePchelaru'

defineProps<{ p: KlProduct }>()
const { add } = useKlCart()
</script>

<template>
  <article class="kl-card">
    <NuxtLink :to="klPath(`/product/${p.id}`)" class="kl-card__link">
      <span class="kl-card__pic" :class="{ hang: p.pic.startsWith('s') }"><img :src="klPic(p.pic)" :alt="p.n" width="800" height="800" loading="lazy" /></span>
      <span class="kl-card__name">{{ p.n }}</span>
      <span class="kl-card__short">{{ p.short }}</span>
    </NuxtLink>
    <div class="kl-card__buy">
      <span class="kl-card__price"><b>{{ klRub(p.price) }}</b> {{ p.unit }}</span>
      <button type="button" class="kl-round" :aria-label="`${p.n}: в корзину`" @click="add(p)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button>
    </div>
  </article>
</template>
