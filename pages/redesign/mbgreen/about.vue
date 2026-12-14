<script lang="ts" setup>
import { mgAsset, mgContacts, mgPath } from '~/utils/mbgreen'
import { MG_WORKS_TOTAL, mgWorks } from '~/utils/mbgreen.data'

useSeoMeta({ title: 'О нас — Green Mebel | Концепт редизайна' })
const shots = mgWorks.slice(8, 11)
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>О нас</span>
    </nav>
    <div class="mg-about">
      <div class="mg-about__text mg-prose">
        <h1>Двухъярусные кровати от производителя</h1>
        <p>Мы современная мебельная фабрика, которая производит качественную мебель из материалов еловых пород северного леса.</p>
        <p>
          Компания «Mebel Green» осуществляет не только производство двухъярусных кроватей и экологичной мебели из дерева, но ставит основной целью изготовление
          качественной мебели из массива сосны для квартир, хостелов и общежитий.
        </p>
        <p>Наши поставщики — крупные деревообрабатывающие заводы из Архангельска. Вся продукция проходит строгий контроль качества.</p>
        <p><b>Приезжайте к нам на производство и убедитесь сами!</b></p>
      </div>
      <div class="mg-about__card">
        <h2>Офис и шоу-рум</h2>
        <p>{{ mgContacts.office }}</p>
        <small>{{ mgContacts.officeNote }}</small>
        <h2>Склад и самовывоз</h2>
        <p>{{ mgContacts.store }}</p>
        <small>{{ mgContacts.pickupHours }}</small>
        <NuxtLink :to="mgPath('/contacts')" class="mg-link">Контакты и карта</NuxtLink>
      </div>
    </div>
    <div class="mg-about__photos">
      <img v-for="w in shots" :key="w.img" :src="mgAsset(w.img)" :alt="w.t" width="500" height="500" loading="lazy" />
    </div>
    <NuxtLink :to="mgPath('/works')" class="mg-btn mg-btn--line mg-about__more">Ещё {{ MG_WORKS_TOTAL }} фото наших работ</NuxtLink>
  </div>
</template>

<style lang="scss">
.mg {
  .mg-about {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    gap: 48px;
    align-items: start;
    h1 {
      font-size: clamp(30px, 3.2vw, 44px);
    }
    &__card {
      background: var(--mg-pale);
      border-radius: var(--mg-r);
      padding: 32px;
      display: grid;
      gap: 6px;
      justify-items: start;
      h2 {
        font-size: 20px;
        margin-top: 12px;
        &:first-child {
          margin-top: 0;
        }
      }
      small {
        color: var(--mg-muted);
        font-size: 14px;
      }
      .mg-link {
        margin-top: 12px;
      }
    }
    &__photos {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 16px;
      margin-top: 56px;
      img {
        width: 100%;
        aspect-ratio: 4 / 3;
        object-fit: cover;
        border-radius: var(--mg-r);
      }
    }
    &__more {
      margin-top: 24px;
    }
  }
  @media (max-width: 989px) {
    .mg-about {
      grid-template-columns: minmax(0, 1fr);
      &__photos {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        img:nth-child(3) {
          display: none;
        }
      }
    }
  }
}
</style>
