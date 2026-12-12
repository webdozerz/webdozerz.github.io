<script lang="ts" setup>
import { rlPath } from '~/utils/magazinribi'
import { rlMakers, rlProducts } from '~/utils/magazinribi.data'
import RlCard from '~/components/redesign/magazinribi/RlCard.vue'

const route = useRoute()
const m = computed(() => rlMakers.find((x) => x.slug === String(route.params.slug)))
if (!m.value) throw createError({ statusCode: 404, statusMessage: 'Производитель не найден' })
const list = computed(() => rlProducts.filter((p) => p.man?.[0] === m.value!.slug))
useSeoMeta({ title: () => `Продукция ${m.value?.n} с доставкой по Москве — Рыбная Лавка | Концепт редизайна` })
</script>

<template>
  <div v-if="m" class="rl-wrap">
    <nav class="rl-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="rlPath()">Главная</NuxtLink><span>›</span>
      <NuxtLink :to="rlPath('/makers')">Производители</NuxtLink><span>›</span>
      <span aria-current="page">{{ m.n }}</span>
    </nav>
    <h1 class="rl-title">{{ m.n }}</h1>
    <p class="rl-lead">Заказать продукцию {{ m.n }} в Москве с доставкой по Москве и области до 30 км от МКАД. Оплата при получении.</p>
    <div v-if="list.length" class="rl-grid" style="margin-top: 24px">
      <RlCard v-for="p in list" :key="p.id" :p="p" />
    </div>
    <div v-else class="rl-empty" style="margin-top: 24px">
      <b>Товары этого производителя не попали в выборку концепта</b>
      <NuxtLink :to="rlPath('/makers')" class="rl-btn rl-btn--main">Все производители</NuxtLink>
    </div>
  </div>
</template>
