<script lang="ts" setup>
import { stcContacts, stcPath, stcTel } from '~/utils/startCollege'
useSeoMeta({ title: 'Страница не найдена — СтАрт-Колледж | Концепт редизайна' })
</script>

<template>
  <div class="stc-wrap stc-page">
    <h1 class="stc-h1">Такой страницы нет</h1>
    <p class="stc-lead stc-miss">Посмотрите специальности или позвоните нам: {{ stcContacts.phone }}.</p>
    <div class="stc-btns">
      <NuxtLink :to="stcPath('/specialnosty')" class="stc-btn stc-btn--main">Специальности</NuxtLink>
      <a :href="stcTel(stcContacts.phone)" class="stc-btn stc-btn--line">Позвонить</a>
    </div>
  </div>
</template>

<style lang="scss">
.stc p.stc-miss {
  margin: 20px 0 32px;
}
</style>
