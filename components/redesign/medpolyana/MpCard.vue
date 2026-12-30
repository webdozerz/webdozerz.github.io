<script lang="ts" setup>
// Карточка продукта: баночка цвета сорта или их фото; без своей фотографии — только текст
import type { MpProduct } from '~/utils/medpolyana.data'
import { mpImg, mpPath } from '~/utils/medpolyana'
import MpTower from './MpTower.vue'

defineProps<{ p: MpProduct }>()
</script>

<template>
  <NuxtLink :to="mpPath(`/product/${p.id}`)" class="mp-card">
    <span class="mp-card__pic" :class="{ photo: p.img && !p.color, bare: !p.img && !p.color }">
      <MpTower v-if="p.color" :sorts="[p.id]" />
      <img v-else-if="p.img" :src="mpImg(p.img)" :alt="p.n" loading="lazy" />
      <img v-else src="/redesign/medpolyana/bee.png" alt="" class="mp-card__bee" />
    </span>
    <span class="mp-card__name">{{ p.n }}</span>
    <span class="mp-card__short">{{ p.short }}</span>
    <span class="mp-card__price"><b>{{ p.price }}</b> {{ p.unit }}</span>
  </NuxtLink>
</template>
