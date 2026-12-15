<script lang="ts" setup>
// «Вакансии» — их текст с тремя этапами, правами и обязанностями, FAQ (резкие слова смягчены)
import { dnContacts, dnPath, dnTel, dnVacancy } from '~/utils/donator'
useSeoMeta({ title: 'Вакансии — Донатор | Концепт редизайна' })
</script>

<template>
  <div class="dn-wrap dn-top">
    <nav class="dn-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="dnPath()">Главная</NuxtLink>
      <span><NuxtLink :to="dnPath('/about')">О компании</NuxtLink></span>
    </nav>
    <h1 class="dn-title">Вакансии</h1>
    <p class="dn-lead">{{ dnVacancy.intro }}</p>
    <div class="dn-info">
      <div>
        <h2 class="dn-vac__h">Требования</h2>
        <ul class="dn-list">
          <li v-for="t in dnVacancy.needs" :key="t">{{ t }}</li>
        </ul>
        <p class="dn-vac__alien">{{ dnVacancy.alien }}</p>
      </div>
      <aside class="dn-panel dn-info__side">
        <p>{{ dnVacancy.path }}</p>
        <a :href="dnTel(dnContacts.phones[0])" class="dn-btn dn-btn--main">Позвонить: {{ dnContacts.phones[0] }}</a>
      </aside>
    </div>

    <section class="dn-sec">
      <div class="dn-vac">
        <article v-for="s in dnVacancy.stages" :key="s.n" class="dn-vac__stage">
          <h2>{{ s.n }}</h2>
          <b class="dn-vac__pay">{{ s.pay }}</b>
          <p class="dn-vac__note">{{ s.note }}</p>
          <h3>Права</h3>
          <ul class="dn-list">
            <li v-for="t in s.rights" :key="t">{{ t }}</li>
          </ul>
          <h3>Обязанности</h3>
          <ul class="dn-list">
            <li v-for="t in s.duties" :key="t">{{ t }}</li>
          </ul>
        </article>
      </div>
      <p class="dn-vac__warn">{{ dnVacancy.warn }}</p>
    </section>

    <section class="dn-sec dn-info">
      <div>
        <h2 class="dn-vac__h">Вы прошли все стадии обучения</h2>
        <ul class="dn-list">
          <li v-for="t in dnVacancy.done" :key="t">{{ t }}</li>
        </ul>
      </div>
      <div class="dn-faq">
        <h2 class="dn-vac__h">Частые вопросы</h2>
        <details v-for="f in dnVacancy.faq" :key="f.q">
          <summary>{{ f.q }}</summary>
          <p>{{ f.a }}</p>
        </details>
      </div>
    </section>
  </div>
</template>
