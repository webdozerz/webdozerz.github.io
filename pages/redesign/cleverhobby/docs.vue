<script lang="ts" setup>
import { CH_ORIG, chDocs, chPath } from '~/utils/cleverhobby'
import ChIcon from '~/components/redesign/cleverhobby/ChIcon.vue'

useSeoMeta({ title: 'Документы — Клевер | Концепт редизайна' })
// Сканы документов лежат на сайте оригинала
const docs = [
  ...chDocs.policy.map((u, i) => ({ n: `Защита персональных данных, лист ${i + 1}`, u })),
  { n: 'Сертификаты соответствия ТР ТС 008/2011', u: `${CH_ORIG}sertifikati/` },
  { n: 'Специальная оценка условий труда (СОУТ)', u: chDocs.sout },
]
</script>

<template>
  <div class="ch-wrap ch-page">
    <nav class="ch-crumbs" aria-label="Навигация">
      <NuxtLink :to="chPath()">Главная</NuxtLink>
      <span><NuxtLink :to="chPath('/about')">О компании</NuxtLink></span>
      <span>Документы</span>
    </nav>
    <h1>Документы</h1>
    <p class="ch-lead">Политика защиты персональных данных, сертификаты соответствия и результаты специальной оценки условий труда.</p>
    <div class="ch-docs">
      <a v-for="d in docs" :key="d.u" :href="d.u.replace('http://', 'https://')" target="_blank" rel="noopener" class="ch-docs__item">
        <ChIcon name="doc" />
        <span>{{ d.n }}</span>
      </a>
    </div>
  </div>
</template>

<style lang="scss">
.ch .ch-docs {
  display: grid;
  max-width: 760px;
  margin-top: 40px;
  border-top: 1px solid var(--ch-line);
  &__item {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 18px 0;
    border-bottom: 1px solid var(--ch-line);
    font-weight: 600;
    .ch-icon {
      color: var(--ch-berry);
    }
    &:hover {
      color: var(--ch-berry);
    }
  }
}
</style>
