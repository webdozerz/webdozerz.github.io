<script lang="ts" setup>
import type { PzProduct } from '~/utils/svoyapaseka'
import PzIcon from './PzIcon.vue'

const props = defineProps<{ p: PzProduct; wide?: boolean }>()
const { add, fav, cmp, toggleFav, toggleCmp, dialog } = usePz()
const i = ref(0)
const v = computed(() => props.p.v[i.value])
const link = computed(() => pzPath(`/product/${props.p.id}`))
const isFav = computed(() => fav.value.includes(props.p.id))
const isCmp = computed(() => cmp.value.includes(props.p.id))
</script>

<template>
  <article class="pz-card" :class="{ 'pz-card--wide': wide }">
    <div class="pz-card__pic" :class="{ 'is-cut': pzCut(p.id) }">
      <NuxtLink :to="link" :aria-label="p.n"><img :src="pzPhoto(p)" :alt="p.n" width="720" height="720" loading="lazy" /></NuxtLink>
      <span v-if="p.badge" class="pz-card__badge">{{ p.badge }}</span>
      <div class="pz-card__tools">
        <button type="button" :class="{ on: isFav }" :aria-pressed="isFav" aria-label="В список желаний" title="В список желаний" @click="toggleFav(p.id)"><PzIcon name="heart" /></button>
        <button type="button" class="pz-card__more" :class="{ on: isCmp }" :aria-pressed="isCmp" aria-label="Сравнить" title="Сравнить" @click="toggleCmp(p.id)"><PzIcon name="compare" /></button>
        <button type="button" class="pz-card__more" aria-label="Быстрый просмотр" title="Быстрый просмотр" @click="dialog = { kind: 'quick', id: p.id, i: 0 }"><PzIcon name="eye" /></button>
      </div>
    </div>
    <div class="pz-card__body">
      <h3><NuxtLink :to="link">{{ p.n }}</NuxtLink></h3>
      <p class="pz-card__note">{{ p.taste || p.text || '' }}</p>
      <div v-if="p.v.length > 1 && v.price" class="pz-card__packs" role="radiogroup" aria-label="Фасовка">
        <button v-for="(x, k) in p.v" :key="x.n" type="button" role="radio" :aria-checked="k === i" :class="{ on: k === i }" @click="i = k">{{ x.n }}</button>
      </div>
      <div class="pz-card__foot">
        <template v-if="v.price">
          <b>{{ pzRub(v.price) }}</b>
          <button type="button" class="pz-plus" :aria-label="`В корзину: ${p.n}`" @click="add(p, i)"><PzIcon name="plus" /></button>
        </template>
        <template v-else>
          <span>Цена по запросу</span>
          <button type="button" class="pz-btn pz-btn--soft pz-btn--sm" @click="dialog = { kind: 'ask', id: p.id, i: 0 }">Под заказ</button>
        </template>
      </div>
    </div>
  </article>
</template>
