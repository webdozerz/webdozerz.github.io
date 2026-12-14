<script lang="ts" setup>
import { efPath, efSections } from '~/utils/tkelf'

useSeoMeta({ title: 'Страница не найдена — Торговая Компания «Эльф» | Концепт редизайна' })
</script>

<template>
  <div class="ef-wrap ef-404">
    <p class="ef-404__code">404</p>
    <h1>Такой страницы нет</h1>
    <p>Возможно, коллекцию переименовали или ссылка устарела. Начните с каталога.</p>
    <div class="ef-404__btns">
      <NuxtLink :to="efPath('/catalog')" class="ef-btn ef-btn--main">Каталог</NuxtLink>
      <NuxtLink :to="efPath()" class="ef-btn ef-btn--line">На главную</NuxtLink>
    </div>
    <ul class="ef-404__secs">
      <li v-for="s in efSections" :key="s.slug"><NuxtLink :to="efPath(`/catalog/${s.slug}`)" class="ef-link">{{ s.n }}</NuxtLink></li>
    </ul>
  </div>
</template>

<style lang="scss">
.ef {
  .ef-404 {
    padding-top: 96px;
    max-width: 760px;
    margin-left: auto;
    margin-right: auto;
    text-align: center;
    &__code {
      font-family: var(--ef-head);
      font-size: 96px;
      line-height: 1;
      color: var(--ef-blue);
    }
    h1 {
      margin-top: 16px;
      font-size: 40px;
    }
    > p {
      margin-top: 14px;
      color: var(--ef-muted);
    }
    &__btns {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 12px;
      margin-top: 32px;
    }
    ul.ef-404__secs {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px 24px;
      margin: 40px 0 0;
      padding: 0;
      list-style: none;
    }
  }
  @media (max-width: 576px) {
    .ef-404 {
      padding-top: 56px;
      h1 {
        font-size: 30px;
      }
      &__btns .ef-btn {
        flex: 1 1 100%;
      }
    }
  }
}
</style>
