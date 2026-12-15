<script lang="ts" setup>
// 404 концепта: у оригинала здесь заглушка хостинга без меню
import { dnContacts, dnPath, dnTel } from '~/utils/donator'
useSeoMeta({ title: 'Страница не найдена — Донатор | Концепт редизайна' })
</script>

<template>
  <div class="dn-wrap dn-top">
    <div class="dn-panel dn-404">
      <b>404</b>
      <h1 class="dn-title">Такой страницы нет</h1>
      <p class="dn-lead">Возможно, проект переехал в другой раздел. Найдите его по номеру или позвоните, мы подскажем.</p>
      <div class="dn-info__btns">
        <NuxtLink :to="dnPath('/projects')" class="dn-btn dn-btn--main">Все проекты</NuxtLink>
        <a :href="dnTel(dnContacts.phones[0])" class="dn-btn dn-btn--line">{{ dnContacts.phones[0] }}</a>
      </div>
    </div>
  </div>
</template>
