<script lang="ts" setup>
// «Контакты»: адрес, режим с их шуткой, телефоны, почта, три маршрута, координаты для навигатора, QR-код, карта
import { dnContacts, dnImg, dnPath, dnTel } from '~/utils/donator'
import { useDnUi } from '~/composables/useDonator'
import DnMap from '~/components/redesign/donator/DnMap.vue'
useSeoMeta({ title: 'Контакты — Донатор | Концепт редизайна' })
const ui = useDnUi()
</script>

<template>
  <div class="dn-wrap dn-top">
    <nav class="dn-crumbs" aria-label="Хлебные крошки"><NuxtLink :to="dnPath()">Главная</NuxtLink></nav>
    <h1 class="dn-title">Контакты</h1>
    <div class="dn-contact dn-contact--page">
      <div class="dn-contact__info">
        <p class="dn-contact__addr">{{ dnContacts.address }}</p>
        <p class="dn-contact__hours">
          <b>{{ dnContacts.hours }}</b>
          <span>{{ dnContacts.joke }}</span>
        </p>
        <div class="dn-contact__tels">
          <a v-for="t in dnContacts.phones" :key="t" :href="dnTel(t)">{{ t }}</a>
          <a :href="`mailto:${dnContacts.email}`">{{ dnContacts.email }}</a>
        </div>
        <button type="button" class="dn-qr" @click="ui.gallery.value = { pics: ['x/QR_Donator2.png'], i: 0, cap: 'QR-код с контактами «Донатора»' }">
          <img :src="dnImg('x/QR_Donator1.png')" alt="QR-код с контактами" width="88" height="88" />
          <span>Отсканируйте QR-код, чтобы сохранить контакты</span>
        </button>
      </div>
      <DnMap />
    </div>

    <section class="dn-sec">
      <h2 class="dn-h2">Как добраться</h2>
      <div class="dn-routes">
        <div v-for="r in dnContacts.routes" :key="r.by" class="dn-routes__item">
          <b>{{ r.by }}</b>
          <p>{{ r.t }}</p>
          <a v-if="r.link" :href="r.link.href" target="_blank" rel="noopener">{{ r.link.n }}</a>
        </div>
        <div class="dn-routes__item">
          <b>Для навигатора</b>
          <p>{{ dnContacts.nav }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
