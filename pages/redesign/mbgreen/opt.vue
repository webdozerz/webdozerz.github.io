<script lang="ts" setup>
import { mgContacts, mgOnePerModel, mgPath, mgTel } from '~/utils/mbgreen'
import { mgProducts } from '~/utils/mbgreen.data'
import { useMgUi } from '~/composables/useMbgreen'
import MgCard from '~/components/redesign/mbgreen/MgCard.vue'
import MgGallery from '~/components/redesign/mbgreen/MgGallery.vue'

useSeoMeta({ title: 'Двухъярусные кровати для хостела оптом — Green Mebel | Концепт редизайна' })
const ui = useMgUi()
const beds = mgOnePerModel(mgProducts.filter((p) => p.sec === 'krovati' && p.tiers >= 2 && p.subs.includes('krovati-dlya-hostelov'))).slice(0, 8)
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>Для хостелов и оптовиков</span>
    </nav>
    <div class="mg-opt">
      <div class="mg-opt__text">
        <h1>Двухъярусные кровати для хостела оптом</h1>
        <p>
          Мы производитель, продаём со склада в Москве двухъярусные кровати собственного производства, постельное бельё, матрасы холконовые, пружинные и ППУ. Всегда в
          наличии мебель и аксессуары для оборудования хостелов, гостиниц и общежитий.
        </p>
        <p>
          Для интернет-магазинов и оптовиков мы предлагаем выгодные условия для закупки. Гарантируем наличие товара на складе и можем произвести необходимые вам
          размеры и модели на заказ.
        </p>
      </div>
      <div class="mg-opt__deal">
        <b>от 10 шт.</b>
        <p>При единовременном заказе от 10 шт. действует индивидуальная система скидок.</p>
        <a :href="mgTel(mgContacts.phones[1])" class="mg-opt__tel">{{ mgContacts.phones[1] }}</a>
        <button type="button" class="mg-btn mg-btn--main mg-btn--wide" @click="ui.call.value = 'sale'">Заказать звонок</button>
        <NuxtLink :to="mgPath()" class="mg-link">Посчитать кровати на хостел</NuxtLink>
      </div>
    </div>

    <section class="mg-sec">
      <div class="mg-sec__head">
        <h2>Двух- и трёхъярусные для хостелов</h2>
        <NuxtLink :to="mgPath('/catalog/krovati-dlya-hostelov')" class="mg-btn mg-btn--line">Все 161</NuxtLink>
      </div>
      <div class="mg-grid">
        <MgCard v-for="p in beds" :key="p.id" :p="p" />
      </div>
    </section>

    <section class="mg-sec">
      <div class="mg-sec__head">
        <h2>Наши кровати в хостелах</h2>
        <NuxtLink :to="mgPath('/works')" class="mg-btn mg-btn--line">Все фото</NuxtLink>
      </div>
      <MgGallery :limit="8" />
    </section>
  </div>
</template>

<style lang="scss">
.mg {
  .mg-opt {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    gap: 48px;
    align-items: start;
    &__text {
      display: grid;
      gap: 16px;
      h1 {
        font-size: clamp(30px, 3.2vw, 44px);
      }
      p {
        font-size: 17px;
        color: var(--mg-muted);
        max-width: 680px;
      }
    }
    &__deal {
      background: var(--mg-pale);
      border-radius: var(--mg-panel);
      padding: 36px;
      display: grid;
      gap: 14px;
      justify-items: start;
      b {
        font-size: 44px;
        font-weight: 600;
        line-height: 1;
        color: var(--mg-green);
      }
      p {
        color: var(--mg-muted);
      }
    }
    &__tel {
      font-size: 24px;
      font-weight: 500;
    }
  }
  @media (max-width: 989px) {
    .mg-opt {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
      &__deal {
        padding: 28px 22px;
        border-radius: 24px;
      }
    }
  }
}
</style>
