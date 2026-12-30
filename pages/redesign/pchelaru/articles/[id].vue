<script lang="ts" setup>
import { klImg, klPath, klProduct } from '~/utils/pchelaru'
import { klArticles, klTexts } from '~/utils/pchelaru.data'
import KlForm from '~/components/redesign/pchelaru/KlForm.vue'
import KlCard from '~/components/redesign/pchelaru/KlCard.vue'

const id = String(useRoute().params.id)
const a = klArticles.find((x) => x.id === id)
if (!a) throw createError({ statusCode: 404, statusMessage: 'Нет такой статьи', fatal: true })
useSeoMeta({ title: `${a.t} | Статьи Калёнова, концепт редизайна` })
const text = klTexts[id]
const pic = id === 'kachestvo-matki' ? { s: 'exit.jpg', w: 870, h: 1280, alt: 'Матка выходит из маточника' } : { s: 'bees.jpg', w: 1088, h: 844, alt: 'Пчёлы на соте' }
const goods = ['plodnaya-matka', 'neplodnaya-matka'].map((x) => klProduct(x)!)
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head">
      <NuxtLink :to="klPath('/articles')" class="kl-link">Все статьи</NuxtLink>
      <h1 class="kl-h1 kl-read__h">{{ a!.t }}</h1>
    </div>
    <div class="kl-read">
      <div class="kl-text"><p v-for="t in text" :key="t">{{ t }}</p></div>
      <aside>
        <img :src="klImg(pic.s)" :alt="pic.alt" :width="pic.w" :height="pic.h" class="kl-photo" />
        <div class="kl-read__goods"><KlCard v-for="p in goods" :key="p.id" :p="p" /></div>
      </aside>
    </div>
    <section class="kl-sec kl-panel kl-split">
      <div class="kl-text">
        <h2 class="kl-h2">Вопрос по статье</h2>
        <p>Отвечу здесь же, под статьёй. Вопрос появится после проверки.</p>
      </div>
      <KlForm form="ask" btn="Отправить" :subject="`Статья «${a!.t}»`" moderated />
    </section>
  </div>
</template>

<style lang="scss">
.kl {
  .kl-read__h {
    margin-top: 16px;
  }
  .kl-read {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
    gap: 72px;
    align-items: start;
    .kl-text {
      font-size: 18px;
    }
  }
  .kl-read__goods {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 16px;
    margin-top: 32px;
  }
}
@media (max-width: 989px) {
  .kl .kl-read {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }
}
</style>
