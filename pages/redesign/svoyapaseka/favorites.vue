<script lang="ts" setup>
import PzCard from '~/components/redesign/svoyapaseka/PzCard.vue'

useSeoMeta({ title: 'Список желаний | Пасека Здоровья Букиных, концепт' })
const { fav } = usePz()
const list = computed(() => fav.value.map((i) => pzProduct(i)!).filter(Boolean))
</script>

<template>
  <div class="pz-wrap pz-page">
    <header class="pz-page__head">
      <h1 class="pz-h1">Список желаний</h1>
      <ClientOnly><p v-if="!list.length" class="pz-lead">Пока пусто. Нажмите на сердечко у товара, и он останется здесь. <NuxtLink :to="pzPath('/catalog')" class="pz-link">Открыть каталог</NuxtLink></p></ClientOnly>
    </header>
    <ClientOnly><div class="pz-grid"><PzCard v-for="p in list" :key="p.id" :p="p" /></div></ClientOnly>
  </div>
</template>
