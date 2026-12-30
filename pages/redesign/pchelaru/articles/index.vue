<script lang="ts" setup>
import { klImg, klPath } from '~/utils/pchelaru'
import { klArticles } from '~/utils/pchelaru.data'

useSeoMeta({ title: 'Статьи о пчеловодстве | Пасека Калёнова, концепт редизайна' })
const groups = [...new Set(klArticles.map((a) => a.s))].map((s) => ({ s, list: klArticles.filter((a) => a.s === s) }))
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head">
      <h1 class="kl-h1">Статьи о пчеловодстве</h1>
      <p class="kl-lead">Информационная выжимка на определённые темы. Без воды и отвлечённых рассуждений.</p>
    </div>
    <img :src="klImg('frames.jpg')" alt="Прививочная рамка с запечатанными маточниками" width="1700" height="927" class="kl-photo kl-art__photo" />
    <section v-for="g in groups" :key="g.s" class="kl-art">
      <h2 class="kl-h2">{{ g.s }}</h2>
      <ul class="kl-rows">
        <li v-for="a in g.list" :key="a.u">
          <NuxtLink v-if="a.id" :to="klPath(`/articles/${a.id}`)">{{ a.t }}</NuxtLink>
          <a v-else :href="a.u" target="_blank" rel="noopener">{{ a.t }}</a>
        </li>
      </ul>
    </section>
    <p class="kl-lead kl-sec">В концепте целиком перенесены две статьи: «Качество пчеломатки» и «Плодные матки не летают». Остальные открываются на действующем сайте.</p>
  </div>
</template>

<style lang="scss">
.kl {
  .kl-art {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    gap: 48px;
    margin-top: 72px;
    .kl-h2 {
      font-size: 30px;
    }
  }
  .kl-art__photo {
    aspect-ratio: 5 / 2;
    object-fit: cover;
  }
}
@media (max-width: 768px) {
  .kl {
    .kl-art {
      grid-template-columns: minmax(0, 1fr);
      gap: 20px;
      margin-top: 48px;
      .kl-h2 {
        font-size: 26px;
      }
    }
    .kl-art__photo {
      aspect-ratio: 3 / 2;
    }
  }
}
</style>
