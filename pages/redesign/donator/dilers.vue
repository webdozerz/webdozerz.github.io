<script lang="ts" setup>
// «Дилерам»: агентский и дилерский договор, программа расчёта заказа, картинки оригинала
import { dnContacts, dnDealers, dnImg, dnPath, dnTel } from '~/utils/donator'
import { useDnUi } from '~/composables/useDonator'
useSeoMeta({ title: 'Дилерам — Донатор | Концепт редизайна' })
const ui = useDnUi()
const zoom = (i: number) => (ui.gallery.value = { pics: ['x/dil.jpg', 'x/screen.jpg'], i, cap: i ? 'Программа, в которой рассчитывается заказ' : 'Схема работы с дилером' })
</script>

<template>
  <div class="dn-wrap dn-top">
    <nav class="dn-crumbs" aria-label="Хлебные крошки"><NuxtLink :to="dnPath()">Главная</NuxtLink></nav>
    <h1 class="dn-title">Дилерам</h1>
    <p class="dn-lead">Приглашаем к сотрудничеству предпринимателей, архитекторов, дизайнеров, мебельные салоны.</p>
    <div class="dn-deal">
      <article v-for="d in dnDealers" :key="d.n" class="dn-panel dn-deal__card">
        <h2>{{ d.n }}</h2>
        <b class="dn-deal__reward">{{ d.reward }}</b>
        <p>{{ d.t }}</p>
        <p class="dn-deal__note">Заключить договор можно в нашем офисе.</p>
      </article>
    </div>
    <section class="dn-sec dn-info">
      <div class="dn-prose">
        <p class="dn-info__big">Мы не продаём то, что уже сделали — мы производим именно то, что Вы продаёте.</p>
        <p>
          Нестандартные кухни — это то, что востребовано сейчас на рынке. Часто люди не могут заказать именно то, что им нужно, так как мебельные фабрики штампуют стандартные
          коробки, а менеджеры и дизайнеры при проектировании и в разговоре с заказчиком скованы узким ассортиментом в цветах, размерах и материалах. Научитесь проектировать
          нестандартные кухни, и Вы будете вне конкуренции в этом секторе рынка.
        </p>
        <p>
          Процесс оформления заказов в производство автоматизирован, что позволяет избежать множества ошибок. Дилеру выдаётся программа, в которой он рассчитывает заказ. Далее в
          электронном виде заказ отправляется в производство.
        </p>
        <p>Для получения более подробной информации звоните нам в офис, мы с радостью ответим на Ваши вопросы.</p>
        <div class="dn-info__btns">
          <a :href="dnTel(dnContacts.phones[0])" class="dn-btn dn-btn--main">Позвонить в офис</a>
        </div>
      </div>
      <div class="dn-deal__pics">
        <button type="button" @click="zoom(0)">
          <img :src="dnImg('x/dil.jpg')" alt="Схема работы с дилером" width="400" height="600" loading="lazy" />
          <span>Для тех, кому лень читать текст, — смотрите картинку</span>
        </button>
        <button type="button" @click="zoom(1)">
          <img :src="dnImg('x/screen.jpg')" alt="Программа расчёта заказа" width="600" height="382" loading="lazy" />
          <span>Программа, в которой придётся работать</span>
        </button>
      </div>
    </section>
  </div>
</template>
