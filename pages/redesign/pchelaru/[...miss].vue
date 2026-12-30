<script lang="ts" setup>
import { klPath } from '~/utils/pchelaru'

useSeoMeta({ title: 'Страница не найдена | Пасека Калёнова, концепт редизайна' })
</script>

<template>
  <div class="kl-wrap kl-page kl-text">
    <h1 class="kl-h1">Страница не найдена</h1>
    <p class="kl-lead">Возможно, адрес изменился. Попробуйте поиск или карту сайта.</p>
    <div class="kl-btns">
      <NuxtLink :to="klPath('/search')" class="kl-btn kl-btn--main">Поиск</NuxtLink>
      <NuxtLink :to="klPath('/sitemap')" class="kl-btn kl-btn--soft">Карта сайта</NuxtLink>
    </div>
  </div>
</template>
