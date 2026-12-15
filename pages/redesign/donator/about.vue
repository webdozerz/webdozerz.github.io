<script lang="ts" setup>
// «О компании» — текст оригинала, годы из истории, вакансии и новости
import { dnAbout, dnPath, dnTotals } from '~/utils/donator'
useSeoMeta({ title: 'О компании — Донатор | Концепт редизайна' })
const facts = [
  { n: '1993', t: 'основана компания' },
  { n: '1999', t: 'своё производство нестандартной кухонной мебели' },
  { n: '2002', t: 'проектирование в AutoCAD на дому у заказчика' },
  { n: String(dnTotals.projects), t: 'проектов в архиве на сайте' },
]
</script>

<template>
  <div class="dn-wrap dn-top">
    <nav class="dn-crumbs" aria-label="Хлебные крошки"><NuxtLink :to="dnPath()">Главная</NuxtLink></nav>
    <h1 class="dn-title">О компании</h1>
    <div class="dn-facts">
      <div v-for="f in facts" :key="f.n"><b>{{ f.n }}</b><span>{{ f.t }}</span></div>
    </div>
    <div class="dn-info">
      <div class="dn-prose">
        <p v-for="t in dnAbout" :key="t">{{ t }}</p>
      </div>
      <aside class="dn-panel dn-info__side">
        <h2>Вакансии</h2>
        <p>Учим работать в цеху, на установке и конструктором. Зарплата сдельная, от 50 000 до 100 000 ₽ и больше.</p>
        <NuxtLink :to="dnPath('/vacancies')" class="dn-btn dn-btn--line">Смотреть вакансии</NuxtLink>
        <h2>Новости</h2>
        <p>Новые фото проектов, режим работы в праздники, акции.</p>
        <NuxtLink :to="dnPath('/news')" class="dn-btn dn-btn--line">Архив новостей</NuxtLink>
      </aside>
    </div>
  </div>
</template>
