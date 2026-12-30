<script lang="ts" setup>
import { mpImg, mpPath } from '~/utils/medpolyana'

useSeoMeta({ title: 'О нас | Медовая поляна, концепт редизайна' })
</script>

<template>
  <div class="mp-wrap mp-page">
    <div class="mp-page__head">
      <h1 class="mp-h1">Пасека в липовом лесу</h1>
      <p class="mp-lead">Караидельский район Башкортостана, берег Павловского водохранилища.</p>
    </div>
    <img class="mp-about__top" :src="mpImg('forest')" alt="Ульи вдоль леса" width="1200" height="900" />
    <div class="mp-about">
      <img :src="mpImg('beekeeper')" alt="Александр осматривает рамку у улья" width="900" height="1200" loading="lazy" />
      <div>
        <p>
          Уникальность расположения пасеки в её удалённости от сельскохозяйственных полей и крупных посёлков: до ближайшего поля 50 км. Пасека
          находится в липовом лесу.
        </p>
        <p>Всё это вместе позволяет нам собирать уникальный по вкусу, экологически чистый мёд.</p>
        <p>
          <NuxtLink :to="mpPath('/products')" class="mp-btn mp-btn--main">Посмотреть мёд</NuxtLink>
          <NuxtLink :to="mpPath('/photo')" class="mp-btn mp-btn--soft">Фотогалерея</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.mp {
  .mp-about__top {
    width: 100%;
    height: 520px;
    object-fit: cover;
    object-position: 50% 80%;
    border-radius: var(--mp-panel);
  }
  .mp-about {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
    gap: 72px;
    align-items: center;
    margin-top: 72px;
    font-size: 24px;
    line-height: 1.45;
    img {
      width: 100%;
      height: auto;
      border-radius: var(--mp-panel);
    }
    p + p {
      margin-top: 24px;
    }
    .mp-btn {
      margin: 8px 8px 0 0;
      font-size: 16px;
    }
  }
}
@media (max-width: 768px) {
  .mp {
    .mp-about__top {
      height: 300px;
    }
    .mp-about {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
      margin-top: 32px;
      font-size: 19px;
    }
  }
}
</style>
