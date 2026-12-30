<script lang="ts" setup>
import { klBooks, klPath, klPic, klRub, klSet } from '~/utils/pchelaru'
import { klReviews } from '~/utils/pchelaru.data'
import KlForm from '~/components/redesign/pchelaru/KlForm.vue'

const id = String(useRoute().params.id)
const b = klBooks.find((x) => x.id === id)
if (!b && id !== 'all') throw createError({ statusCode: 404, statusMessage: 'Нет такой книги', fatal: true })
const v = b ?? { n: 'Все три книги', pic: 'trio', price: klSet.price, post: klSet.post, form: 'allBooks', lead: '«Аксиомы пчеловодства», «Долгоживущие пчёлы» и «Молочно-медовая пасека в Гаврилово» одним заказом.', text: ['Книги те же, что по отдельности: 1500, 1500 и 1800 ₽. Упаковка и почта по России оплачиваются отдельно.'], list: [] as string[] }
useSeoMeta({ title: `${v.n} | Книги Калёнова, концепт редизайна` })
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-split">
      <div class="kl-bookpic"><img :src="klPic(v.pic)" :alt="v.n" :width="b ? 800 : 1600" :height="b ? 960 : 992" :class="{ wide: !b }" /></div>
      <div class="kl-text">
        <h1 class="kl-h2">{{ v.n }}</h1>
        <p class="kl-lead">{{ v.lead }}</p>
        <p v-for="t in v.text" :key="t">{{ t }}</p>
        <ul v-if="v.list.length" class="kl-list"><li v-for="x in v.list" :key="x">{{ x }}</li></ul>
        <NuxtLink v-if="b" :to="klPath('/books/all')" class="kl-link">Все три книги за {{ klRub(klSet.price) }}</NuxtLink>
      </div>
    </div>
    <section id="order" class="kl-sec kl-panel kl-split">
      <div class="kl-text">
        <h2 class="kl-h2">{{ klRub(v.price) }}</h2>
        <p>Почтой России плюс {{ klRub(v.post) }}, отправляю после полной предоплаты: реквизиты пришлю в ответ на заявку.</p>
        <p>В Москву привожу по средам бесплатно, до метро в пределах Кольцевой линии.</p>
      </div>
      <KlForm :form="v.form" btn="Заказать" :subject="`Заказ: ${v.n}`" :preset="{ qty: '1' }" />
    </section>
    <section class="kl-sec">
      <div class="kl-sec__head">
        <h2 class="kl-h2">Что пишут читатели</h2>
        <NuxtLink :to="klPath('/reviews')" class="kl-link">Все отзывы</NuxtLink>
      </div>
      <article v-for="r in klReviews.slice(5, 8)" :key="r.t" class="kl-qa">
        <p>{{ r.t }}</p>
        <small>{{ r.n }}, {{ r.d }}</small>
      </article>
    </section>
  </div>
</template>

<style lang="scss">
.kl .kl-bookpic {
  display: grid;
  place-items: center;
  padding: 32px;
  border-radius: var(--kl-panel);
  background: var(--kl-pale);
  img {
    width: min(100%, 460px);
    height: auto;
    &.wide {
      width: 100%;
    }
  }
}
@media (max-width: 768px) {
  .kl .kl-bookpic {
    padding: 16px;
    img:not(.wide) {
      width: 240px;
    }
  }
}
</style>
