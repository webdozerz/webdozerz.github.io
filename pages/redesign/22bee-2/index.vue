<script lang="ts" setup>
import { bzDocs, bzPhotos, bzReviews } from '~/utils/22bee'
import { msHoney, msMore, msQuotes } from '~/utils/22bee2'
import { useMedSoty } from '~/composables/useMedSoty'
import MsPallet from '~/components/redesign/22bee-2/MsPallet.vue'
import MsCard from '~/components/redesign/22bee-2/MsCard.vue'
import MsForm from '~/components/redesign/22bee-2/MsForm.vue'

const { gallery, modal } = useMedSoty()
const doc = ref(0)
const open = (items: { img: string; title: string }[], index: number) => (gallery.value = { items, index })
const facts = [
  { t: 'Свои пасеки', d: 'Есть реальные пасеки в собственности.' },
  { t: 'Меркурий', d: 'Работаем в системе Меркурий.' },
  { t: 'Повторные заказы', d: 'Большинство клиентов возвращаются, для них действуют скидки.' },
]
</script>

<template>
  <div>
    <div class="ms-wrap"><MsPallet /></div>

    <section id="med" class="ms-wrap ms-sec">
      <div class="ms-sec__head">
        <h2 class="ms-h2">Мёд весовой в куботейнерах</h2>
        <p class="ms-lead">Сбор 2026 года. Вес считаем по всей заявке: 200 кг можно набрать из разных сортов.</p>
      </div>
      <div class="ms-grid"><MsCard v-for="g in msHoney" :key="g.id" :good="g" /></div>
    </section>

    <section class="ms-wrap ms-sec">
      <h2 class="ms-h2 ms-more__h">Соты, пыльца, воск и мёд в банке</h2>
      <div class="ms-grid"><MsCard v-for="g in msMore" :key="g.id" :good="g" /></div>
    </section>

    <section class="ms-wrap ms-sec ms-own">
      <button type="button" class="ms-own__pic" aria-label="Открыть фото: осмотр рамок на пасеке" @click="open(bzPhotos, 0)">
        <img src="/redesign/22bee/img/beekeeper.jpg" alt="Пчеловод осматривает рамку на пасеке" width="1280" height="722" loading="lazy" />
      </button>
      <ul>
        <li v-for="f in facts" :key="f.t">
          <h3>{{ f.t }}</h3>
          <p>{{ f.d }}</p>
        </li>
      </ul>
    </section>

    <section id="dokumenty" class="ms-wrap ms-sec">
      <div class="ms-docs">
        <div>
          <h2 class="ms-h2">Анализы, сертификаты и паспорт пасеки</h2>
          <p class="ms-lead">Вместе с мёдом даём договор поставки, протокол испытаний и ветеринарное свидетельство.</p>
          <ul>
            <li v-for="(d, i) in bzDocs" :key="d.img">
              <button type="button" :class="{ on: i === doc }" @mouseenter="doc = i" @focus="doc = i" @click="open(bzDocs, i)">{{ d.title }}</button>
            </li>
          </ul>
        </div>
        <button type="button" class="ms-docs__pic" :aria-label="`Открыть: ${bzDocs[doc].title}`" @click="open(bzDocs, doc)"><img :src="bzDocs[doc].img" :alt="bzDocs[doc].title" width="900" height="1200" loading="lazy" /></button>
      </div>
    </section>

    <section id="dostavka" class="ms-wrap ms-sec">
      <div class="ms-solid">
        <h2 class="ms-h2">Мёд стоит в деревне, поэтому отправляем за 2–5 рабочих дней</h2>
        <div class="ms-solid__cols">
          <div>
            <h3>Оплата</h3>
            <p>Предоплата 100%: по счёту на расчётный счёт ИП, по QR-коду или через СБП.</p>
          </div>
          <div>
            <h3>Отправка</h3>
            <p>После оплаты везём мёд в Барнаул с ближайшей поездкой и сдаём в транспортную компанию.</p>
          </div>
          <div>
            <h3>Доставка</h3>
            <p>Платите транспортной компании при получении. Подберём самый выгодный вариант до вашего города.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="ms-wrap ms-sec">
      <div class="ms-sec__head">
        <h2 class="ms-h2">Пишут после получения</h2>
        <button type="button" class="ms-link ms-rev__all" @click="open(bzReviews, 0)">Все {{ bzReviews.length }} отзывов</button>
      </div>
      <div class="ms-rev">
        <figure v-for="q in msQuotes" :key="q.shot">
          <blockquote>{{ q.t }}</blockquote>
          <figcaption>
            {{ q.n }}
            <button type="button" class="ms-link" @click="open(bzReviews, q.shot)">Показать переписку</button>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="ms-wrap ms-sec">
      <h2 class="ms-h2 ms-more__h">На пасеке</h2>
      <div class="ms-photos">
        <button v-for="i in [7, 1, 3, 6, 5, 2]" :key="i" type="button" :aria-label="`Открыть фото: ${bzPhotos[i].title}`" @click="open(bzPhotos, i)"><img :src="bzPhotos[i].img" :alt="bzPhotos[i].title" loading="lazy" /></button>
      </div>
    </section>

    <section id="prajs" class="ms-wrap ms-sec">
      <div class="ms-ask">
        <div>
          <h2 class="ms-h2">Пришлём оптовый прайс</h2>
          <p class="ms-lead">Оставьте телефон с MAX или WhatsApp. Мы на Алтае, это плюс 4 часа к Москве, спасибо за понимание.</p>
        </div>
        <MsForm v-if="!modal" />
      </div>
    </section>
  </div>
</template>

<style lang="scss">
.ms {
  /* первый экран */
  .ms-hero {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.9fr) minmax(0, 1fr);
    gap: 0 16px;
    margin-top: 4px;
    padding: 40px 40px 24px;
    border-radius: var(--ms-panel);
    background: var(--ms-pale);
  }
  .ms-hero__say {
    h1 {
      font-size: clamp(40px, 4vw, 62px);
      line-height: 1.02;
    }
    p {
      margin-top: 24px;
      font-size: 18px;
      color: var(--ms-muted);
    }
  }
  .ms-pallet {
    position: relative;
    width: 100%;
    max-width: 590px;
    margin: 0 auto;
  }
  .ms-pallet__base {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
  }
  .ms-pallet__tub {
    position: absolute;
    width: 37.8%;
    aspect-ratio: 1;
    padding: 0;
    border: 0;
    background: none;
    transform: translate(-50%, 50%);
    pointer-events: none;
    img {
      width: 100%;
      transform-origin: 50% 69%;
      transition: filter 0.2s;
    }
    &.is-small img {
      scale: 0.76;
    }
    @media (hover: hover) {
      &:hover img {
        filter: brightness(1.06);
      }
    }
    &:focus-visible {
      outline: 0;
      img {
        filter: drop-shadow(0 0 3px var(--ms-main)) drop-shadow(0 0 3px var(--ms-main));
      }
    }
  }
  .ms-pallet__hit {
    position: absolute;
    inset: 0;
    clip-path: polygon(50% 4%, 91% 26%, 86% 68%, 50% 90%, 14% 68%, 9% 26%);
    pointer-events: auto;
    cursor: pointer;
  }
  .ms-drop-enter-active img {
    transition:
      transform 0.45s cubic-bezier(0.3, 1.25, 0.5, 1),
      opacity 0.2s;
  }
  .ms-drop-enter-from img {
    opacity: 0;
    transform: translateY(-34%);
  }
  .ms-drop-leave-active {
    transition: opacity 0.18s;
  }
  .ms-drop-leave-to {
    opacity: 0;
  }
  .ms-hero__sum {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    font-variant-numeric: tabular-nums;
    .ms-btn {
      width: 100%;
      margin-top: 20px;
    }
  }
  .ms-hero__kg,
  .ms-hero__total {
    font-size: clamp(34px, 3.4vw, 50px);
    font-weight: 500;
    line-height: 1.02;
    letter-spacing: -0.025em;
    white-space: nowrap;
  }
  .ms-hero__total {
    margin-top: auto;
    padding-top: 20px;
  }
  .ms-scale {
    width: 100%;
    height: 6px;
    margin: 20px 0 14px;
    border-radius: 6px;
    background: var(--ms-line);
    overflow: hidden;
    i {
      display: block;
      height: 100%;
      border-radius: 6px;
      background: var(--ms-ink);
      transform-origin: 0 50%;
      transition: transform 0.4s;
    }
    &.is-full i {
      background: var(--ms-main);
    }
  }
  .ms-hero__left {
    min-height: 50px;
    color: var(--ms-muted);
  }
  .ms-shelf {
    grid-column: 1 / -1;
    margin-top: 12px;
  }
  .ms-shelf__hint {
    margin-bottom: 14px;
    font-size: 14px;
    text-align: center;
    color: var(--ms-muted);
  }
  .ms-shelf__row {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 8px;
  }
  .ms-sort {
    position: relative;
    display: grid;
    grid-template-rows: auto 1fr auto;
    justify-items: center;
    gap: 2px;
    padding: 12px 8px;
    border: 0;
    border-radius: var(--ms-r);
    background: #fff;
    line-height: 1.25;
    cursor: pointer;
    &:hover .ms-sort__pic {
      transform: scale(1.06);
    }
  }
  .ms-sort__pic {
    width: 60px;
    height: 60px;
    margin-bottom: 8px;
    border-radius: 50%;
    background-position: 50% 22%;
    background-size: 320%;
    transition: transform 0.2s;
    &.is-comb {
      background-position: 66% 27%;
      background-size: 560%;
    }
  }
  .ms-sort__name {
    align-self: center;
    font-size: 15px;
  }
  .ms-sort__price {
    font-size: 14px;
    color: var(--ms-muted);
    white-space: nowrap;
    s {
      margin-left: 6px;
      opacity: 0.7;
    }
  }
  .ms-sort__n {
    position: absolute;
    top: 12px;
    left: calc(50% + 18px);
    display: grid;
    place-items: center;
    min-width: 24px;
    height: 24px;
    padding: 0 6px;
    border-radius: 24px;
    background: var(--ms-ink);
    color: #fff;
    font-size: 13px;
    font-weight: 500;
  }

  .ms-more__h {
    margin-bottom: 48px;
  }

  /* пасека */
  .ms-own {
    ul {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 24px;
      margin-top: 32px;
    }
    h3 {
      font-size: 24px;
    }
    p {
      max-width: 34ch;
      margin-top: 10px;
      color: var(--ms-muted);
    }
  }
  .ms-own__pic {
    display: block;
    width: 100%;
    padding: 0;
    border: 0;
    border-radius: var(--ms-panel);
    overflow: hidden;
    cursor: zoom-in;
    img {
      width: 100%;
      aspect-ratio: 2 / 1;
      object-fit: cover;
    }
  }

  /* документы */
  .ms-docs {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    gap: 64px;
    padding: 64px;
    border-radius: var(--ms-panel);
    background: var(--ms-pale);
    .ms-lead {
      margin: 20px 0 32px;
    }
    li + li {
      border-top: 1px solid var(--ms-line);
    }
    li button {
      width: 100%;
      min-height: 46px;
      padding: 10px 0;
      border: 0;
      background: none;
      font-size: 17px;
      text-align: left;
      cursor: pointer;
      transition: color 0.15s;
      &.on {
        color: var(--ms-main);
      }
    }
  }
  .ms-docs__pic {
    align-self: center;
    justify-self: end;
    width: min(100%, 500px);
    padding: 0;
    border: 0;
    background: none;
    cursor: zoom-in;
    img {
      width: 100%;
      aspect-ratio: 3 / 4;
      object-fit: cover;
      object-position: top;
      border-radius: 8px;
      box-shadow: 0 18px 50px rgb(27 33 26 / 14%);
    }
  }

  /* доставка */
  .ms-solid {
    padding: 64px;
    border-radius: var(--ms-panel);
    background: var(--ms-main);
    color: #fff;
    h2 {
      max-width: 20ch;
    }
    h3 {
      margin-bottom: 10px;
      font-size: 24px;
    }
  }
  .ms-solid__cols {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 40px;
    margin-top: 72px;
  }

  /* отзывы */
  .ms-rev__all {
    justify-self: end;
  }
  .ms-rev {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 56px 64px;
    figure {
      display: grid;
      grid-template-rows: 1fr auto;
      gap: 20px;
      padding-top: 28px;
      border-top: 1px solid var(--ms-line);
    }
    blockquote {
      font-size: clamp(20px, 1.8vw, 26px);
      line-height: 1.35;
      letter-spacing: -0.01em;
    }
    figcaption {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 4px 24px;
      color: var(--ms-muted);
    }
  }

  /* фото */
  .ms-photos {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-auto-rows: 320px;
    gap: 16px;
    button {
      padding: 0;
      border: 0;
      border-radius: var(--ms-r);
      overflow: hidden;
      cursor: zoom-in;
      &:nth-child(1),
      &:nth-child(6) {
        grid-column: span 2;
      }
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  /* прайс */
  .ms-ask {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: 64px;
    padding: 64px;
    border-radius: var(--ms-panel);
    background: var(--ms-pale);
    .ms-lead {
      margin-top: 20px;
    }
    .ms-seg {
      background: #fff;
      button.on {
        background: var(--ms-pale);
      }
    }
    .ms-btn--soft {
      background: #fff;
    }
  }

  @media (max-width: 1199px) {
    .ms-hero {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr);
      padding: 36px 32px 24px;
    }
    .ms-pallet {
      grid-column: 2;
      grid-row: 1 / span 2;
      align-self: center;
    }
    .ms-hero__sum {
      margin-top: 32px;
    }
    .ms-docs,
    .ms-ask,
    .ms-solid {
      padding: 48px 40px;
      gap: 40px;
    }
    .ms-photos {
      grid-auto-rows: 240px;
    }
  }
  @media (max-width: 989px) {
    .ms-shelf__row {
      display: flex;
      margin: 0 -32px;
      padding: 0 32px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .ms-sort {
      flex: 0 0 124px;
    }
    .ms-rev__all {
      justify-self: start;
    }
  }
  @media (max-width: 768px) {
    .ms-hero {
      display: flex;
      flex-direction: column;
      margin-left: -8px;
      margin-right: -8px;
      padding: 24px 16px 16px;
    }
    .ms-hero__say {
      h1 {
        font-size: 38px;
      }
      p {
        margin-top: 12px;
        font-size: 16px;
      }
    }
    .ms-pallet {
      margin: 8px auto 0;
    }
    .ms-shelf {
      order: 3;
      min-width: 0;
      margin-top: 8px;
    }
    .ms-shelf__row {
      margin: 0 -16px;
      padding: 0 16px;
    }
    .ms-shelf__hint {
      font-size: 13px;
      line-height: 1.4;
    }
    .ms-sort {
      flex-basis: 108px;
      padding: 12px 6px;
    }
    .ms-hero__sum {
      order: 4;
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: baseline;
      margin-top: 24px;
      .ms-scale {
        order: 2;
        grid-column: 1 / -1;
        margin: 12px 0 8px;
      }
      .ms-hero__left {
        order: 3;
        grid-column: 1 / -1;
        min-height: 0;
        font-size: 15px;
      }
      .ms-btn {
        order: 4;
        grid-column: 1 / -1;
        margin-top: 14px;
      }
    }
    .ms-hero__kg,
    .ms-hero__total {
      padding: 0;
      font-size: 28px;
    }
    .ms-more__h {
      margin-bottom: 28px;
    }
    .ms-own {
      ul {
        grid-template-columns: minmax(0, 1fr);
        margin-top: 24px;
      }
      h3 {
        font-size: 21px;
      }
      p {
        margin-top: 8px;
      }
    }
    .ms-own__pic img {
      aspect-ratio: 5 / 4;
    }
    .ms-docs,
    .ms-ask,
    .ms-solid {
      margin-left: -8px;
      margin-right: -8px;
      padding: 32px 20px;
    }
    .ms-docs,
    .ms-ask {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
    }
    .ms-docs__pic {
      display: none;
    }
    .ms-docs li button.on {
      color: inherit;
    }
    .ms-docs .ms-lead {
      margin: 14px 0 20px;
    }
    .ms-solid__cols {
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
      margin-top: 36px;
    }
    .ms-rev {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
      figure {
        padding-top: 20px;
        gap: 12px;
      }
    }
    .ms-photos {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      grid-auto-rows: 200px;
      gap: 8px;
    }
  }
  /* названия сортов бывают в две строки, цены в ряду должны стоять ровно */
  @media (max-width: 576px) {
    #med h3 {
      min-height: 2.2em;
    }
  }
}
</style>
