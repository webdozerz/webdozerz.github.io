<script lang="ts" setup>
import { efImg, efPath } from '~/utils/tkelf'
import { efKpb } from '~/utils/tkelf.data'

useSeoMeta({ title: 'О компании — Торговая Компания «Эльф» | Концепт редизайна' })
</script>

<template>
  <div class="ef-wrap">
    <nav class="ef-crumbs" aria-label="Навигация">
      <NuxtLink :to="efPath()">Главная</NuxtLink><span>О компании</span>
    </nav>
    <header class="ef-phead">
      <h1>О компании</h1>
      <p>Торговая марка «Эльф» известна на рынке постельных принадлежностей России более 20 лет. Качество продукции гарантирует товарный знак — «летящий Эльф».</p>
    </header>
    <img :src="efImg(efKpb[0].designs[3].img)" alt="Постельное бельё «Эльф»" width="800" height="500" class="ef-about__ph" />
    <div class="ef-about">
      <ul class="ef-facts ef-about__facts">
        <li><b>220 тыс.</b><span>комплектов постельного белья в месяц — объём производства к 1999 году</span></li>
        <li><b>1,5 млн</b><span>подушек и одеял в год</span></li>
        <li><b>15</b><span>собственных региональных представительств</span></li>
        <li><b>300+</b><span>дилеров</span></li>
      </ul>
      <div class="ef-prose">
        <p>В 2004 году «Эльф» открыл программу закупки ткани импортных производителей, что позволило производить более качественные изделия, значительно расширить коллекции рисунков, увеличить количество моделей и размеров. Рисунки создаются и в собственной художественной мастерской.</p>
        <p>За восемь лет, прошедших с момента выпуска первой подушки и первого одеяла, «Эльф» вошёл в число ведущих производителей этой продукции: около полутора миллиона изделий в год и огромное разнообразие наполнителей и тканей для чехлов. Развивается направление домашней одежды.</p>
        <p>Для удобства клиентов собственная продукция дополняется сопутствующими товарами — махровыми и вафельными полотенцами всех размеров и цветов, пледами. Мы заботимся обо всех наших покупателях, поэтому уделяем внимание и продукции «Эконом».</p>
        <p>Компания «Эльф» имеет 15 собственных региональных представительств и более 300 дилеров. Филиалы «Эльф» кроме товара предлагают клиентам множество облегчающих работу услуг.</p>
        <div class="ef-about__btns">
          <NuxtLink :to="efPath('/catalog')" class="ef-btn ef-btn--main">Каталог</NuxtLink>
          <NuxtLink :to="efPath('/contacts')" class="ef-btn ef-btn--line">Представительства</NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.ef {
  .ef-about__ph {
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 6;
    object-fit: cover;
    border-radius: var(--ef-panel);
  }
  .ef-about {
    display: grid;
    grid-template-columns: 360px minmax(0, 1fr);
    gap: 64px;
    margin-top: 64px;
  }
  ul.ef-about__facts {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    align-content: start;
    b {
      font-size: 40px;
    }
  }
  .ef-about__btns {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 32px;
  }
  @media (max-width: 989px) {
    .ef-about {
      grid-template-columns: minmax(0, 1fr);
      gap: 40px;
      margin-top: 40px;
    }
    ul.ef-about__facts {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (max-width: 768px) {
    .ef-about__ph {
      aspect-ratio: 16 / 9;
      border-radius: 20px;
    }
  }
  @media (max-width: 576px) {
    ul.ef-about__facts b {
      font-size: 32px;
    }
  }
}
</style>
