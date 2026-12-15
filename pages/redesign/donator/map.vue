<script lang="ts" setup>
// «Карта сайта» оригинала
import { dnGroups, dnMatTree, dnMat, dnMenu, dnPath, dnSection } from '~/utils/donator'
useSeoMeta({ title: 'Карта сайта — Донатор | Концепт редизайна' })
</script>

<template>
  <div class="dn-wrap dn-top">
    <nav class="dn-crumbs" aria-label="Хлебные крошки"><NuxtLink :to="dnPath()">Главная</NuxtLink></nav>
    <h1 class="dn-title">Карта сайта</h1>
    <div class="dn-sitemap">
      <div>
        <h2>Разделы</h2>
        <NuxtLink v-for="l in dnMenu" :key="l.to" :to="dnPath(l.to)">{{ l.n }}</NuxtLink>
        <NuxtLink :to="dnPath('/vacancies')">Вакансии</NuxtLink>
        <NuxtLink :to="dnPath('/news')">Новости</NuxtLink>
        <NuxtLink :to="dnPath('/projects/search')">Поиск проектов</NuxtLink>
      </div>
      <div v-for="g in dnGroups" :key="g.key">
        <h2>{{ g.n }}</h2>
        <NuxtLink v-for="l in g.links" :key="l.n" :to="dnPath(`/projects/${l.gid}`)">{{ l.n }} <small>{{ dnSection(l.gid)?.count }}</small></NuxtLink>
      </div>
      <div v-for="g in dnMatTree" :key="g.n">
        <h2>{{ g.n }}</h2>
        <template v-for="n in g.nodes" :key="n.gid">
          <NuxtLink :to="dnPath(`/materials/${n.gid}`)">{{ dnMat(n.gid)?.n }}</NuxtLink>
          <NuxtLink v-for="k in n.kids" :key="k" :to="dnPath(`/materials/${k}`)" class="is-kid">{{ dnMat(k)?.n }}</NuxtLink>
        </template>
      </div>
    </div>
  </div>
</template>
