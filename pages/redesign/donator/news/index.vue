<script lang="ts" setup>
// «Новости» — архив их новостей по годам
import { dnNews, dnPath } from '~/utils/donator'
useSeoMeta({ title: 'Новости — Донатор | Концепт редизайна' })
const years = computed(() => {
  const m = new Map<string, typeof dnNews>()
  dnNews.forEach((n) => {
    const y = n.date.slice(-4)
    m.set(y, [...(m.get(y) ?? []), n])
  })
  return [...m.entries()]
})
const lead = (n: (typeof dnNews)[number]) => (n.lead === 'Подробности далее...' ? n.body.slice(0, 2).join('. ') : n.lead)
</script>

<template>
  <div class="dn-wrap dn-top">
    <nav class="dn-crumbs" aria-label="Хлебные крошки"><NuxtLink :to="dnPath()">Главная</NuxtLink></nav>
    <h1 class="dn-title">Новости</h1>
    <section v-for="[y, list] in years" :key="y" class="dn-newsyear">
      <h2>{{ y }}</h2>
      <div>
        <NuxtLink v-for="n in list" :key="n.id" :to="dnPath(`/news/${n.id}`)" class="dn-newsline">
          <time>{{ n.date.replace(/ \d{4}$/, '') }}</time>
          <span>
            <b>{{ n.t }}</b>
            <small>{{ lead(n) }}</small>
          </span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
