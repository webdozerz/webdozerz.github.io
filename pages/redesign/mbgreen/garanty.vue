<script lang="ts" setup>
import { MG_DELIVERY, MG_FLOOR, MG_FLOOR3, MG_LIFT, MG_PER_KM, mgPath } from '~/utils/mbgreen'
import { mgGaranty } from '~/utils/mbgreen.texts'

useSeoMeta({ title: 'Гарантии и доставка — Green Mebel | Концепт редизайна' })
// Их текст абзацами; подзаголовки — их же слова до двоеточия
const blocks = mgGaranty.map((p) => {
  const m = p.match(/^(Возврат товаров надлежащего качества|Условия возврата товара надлежащего качества|Возврат товаров ненадлежащего качества|Доставка транспортными компаниями|Адрес склада и самовывоз товаров):?\s*/)
  return m ? { h: m[1], t: p.slice(m[0].length) } : { h: '', t: p }
})
const dellin = 'https://www.dellin.ru/requests/'
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>Гарантии и доставка</span>
    </nav>
    <div class="mg-page__head">
      <h1>Гарантии и доставка</h1>
    </div>
    <div class="mg-facts mg-gar__facts">
      <div class="mg-fact">
        <b>{{ MG_DELIVERY.toLocaleString('ru-RU') }} ₽</b>
        <p>Доставка по Москве в пределах МКАД, за МКАД +{{ MG_PER_KM }} ₽/км. До подъезда.</p>
      </div>
      <div class="mg-fact">
        <b>{{ MG_LIFT }} ₽</b>
        <p>Подъём на лифте за 1 кровать. Без лифта — {{ MG_FLOOR }} ₽ за этаж, трёхъярусные {{ MG_FLOOR3 }} ₽.</p>
      </div>
      <div class="mg-fact">
        <b>12 месяцев</b>
        <p>Безусловная гарантия на все кровати: в случае дефекта просто заменим товар.</p>
      </div>
    </div>
    <div class="mg-prose">
      <template v-for="(b, i) in blocks" :key="i">
        <h2 v-if="b.h">{{ b.h }}</h2>
        <p v-if="b.t.includes(dellin)">
          {{ b.t.replace(dellin, '').trim() }} <a :href="dellin" target="_blank" rel="noopener">dellin.ru/requests</a>
        </p>
        <p v-else>{{ b.t }}</p>
      </template>
    </div>
  </div>
</template>

<style lang="scss">
.mg .mg-gar__facts {
  margin-bottom: 56px;
}
</style>
