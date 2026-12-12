<script lang="ts" setup>
import { RL_LENT, RL_RECOMMEND, RL_SALE, rlAsset, rlGoods, rlPath, rlProduct, rlRub, rlSections, rlSlides, rlZones } from '~/utils/magazinribi'
import { rlProducts, rlReviews, type RlProduct } from '~/utils/magazinribi.data'
import RlHook from '~/components/redesign/magazinribi/RlHook.vue'
import RlShelf from '~/components/redesign/magazinribi/RlShelf.vue'
import RlIcon from '~/components/redesign/magazinribi/RlIcon.vue'

useSeoMeta({ title: 'Рыбная Лавка — рыба, икра и морепродукты с доставкой по Москве | Концепт редизайна' })

const recommend = RL_RECOMMEND.map(rlProduct).filter(Boolean) as RlProduct[]
const sale = rlProducts.filter((p) => p.sale)
// «Новые поступления» — карточки с самыми свежими номерами на сайте
const fresh = [...rlProducts].sort((a, b) => Number(b.id) - Number(a.id)).slice(0, 12)
const reviews = rlReviews.slice(0, 3)

// Слайдер их баннеров: автосмена, пауза, точки
const slide = ref(0)
const paused = ref(false)
let timer: ReturnType<typeof setInterval> | undefined
const go = (i: number) => {
  slide.value = (i + rlSlides.length) % rlSlides.length
}
onMounted(() => {
  timer = setInterval(() => {
    if (!paused.value) go(slide.value + 1)
  }, 6000)
})
onBeforeUnmount(() => clearInterval(timer))
const date = (d: string) => new Date(d).toLocaleDateString('ru-RU')
</script>

<template>
  <div>
    <div class="rl-wrap"><RlHook /></div>

    <section class="rl-wrap rl-sec" aria-labelledby="rl-cats">
      <div class="rl-sec-head">
        <h2 id="rl-cats">Каталог</h2>
        <NuxtLink :to="rlPath('/catalog')">Все 193 товара</NuxtLink>
      </div>
      <div class="rl-tiles">
        <NuxtLink v-for="s in rlSections" :key="s.slug" :to="rlPath(`/catalog/${s.slug}`)" class="rl-tile">
          <span class="rl-tile__pic"><img :src="s.img" :alt="s.n" loading="lazy" /></span>
          <b>{{ s.n }}</b>
          <small>{{ rlGoods(s.count) }}</small>
        </NuxtLink>
        <NuxtLink :to="rlPath(`/catalog/${RL_SALE.slug}`)" class="rl-tile rl-tile--sale">
          <span class="rl-tile__pic"><RlIcon name="percent" /></span>
          <b>{{ RL_SALE.n }}</b>
          <small>{{ rlGoods(RL_SALE.count) }}</small>
        </NuxtLink>
        <NuxtLink :to="rlPath(`/catalog/${RL_LENT.slug}`)" class="rl-tile rl-tile--lent">
          <span class="rl-tile__pic"><RlIcon name="leaf" /></span>
          <b>{{ RL_LENT.n }}</b>
          <small>{{ rlGoods(RL_LENT.count) }}</small>
        </NuxtLink>
      </div>
    </section>

    <section class="rl-wrap rl-sec" aria-labelledby="rl-rec">
      <div class="rl-sec-head">
        <h2 id="rl-rec">Рекомендуем</h2>
        <NuxtLink :to="rlPath('/catalog/riba')">Вся рыба</NuxtLink>
      </div>
      <RlShelf :items="recommend" />
    </section>

    <section class="rl-wrap rl-sec">
      <div class="rl-slider" @mouseenter="paused = true" @mouseleave="paused = false">
        <NuxtLink
          v-for="(s, i) in rlSlides"
          :key="s.t"
          :to="rlPath(s.to)"
          class="rl-slider__slide"
          :class="{ on: i === slide }"
          :aria-hidden="i !== slide"
          :tabindex="i === slide ? 0 : -1"
        >
          <img :src="s.img" :alt="s.t" loading="lazy" />
          <span class="rl-slider__text">
            <b>{{ s.t }}</b>
            <span>{{ s.s }}</span>
            <em>Смотреть</em>
          </span>
        </NuxtLink>
        <div class="rl-slider__nav">
          <button v-for="(s, i) in rlSlides" :key="s.t" type="button" :class="{ on: i === slide }" :aria-label="`Слайд ${i + 1}: ${s.t}`" @click="go(i)" />
          <button type="button" class="rl-slider__pause" :aria-label="paused ? 'Продолжить' : 'Пауза'" @click="paused = !paused">
            <RlIcon :name="paused ? 'play' : 'pause'" />
          </button>
        </div>
      </div>
    </section>

    <section class="rl-wrap rl-sec" aria-labelledby="rl-sale">
      <div class="rl-promo">
        <div>
          <h2 id="rl-sale">Скидки!</h2>
          <p>Актуальные акции и специальные предложения на рыбу, икру и морепродукты. Сейчас {{ rlGoods(RL_SALE.count) }}, скидки до 12%.</p>
        </div>
        <NuxtLink :to="rlPath(`/catalog/${RL_SALE.slug}`)" class="rl-btn rl-btn--main">К акциям</NuxtLink>
      </div>
      <RlShelf :items="sale" />
    </section>

    <section class="rl-wrap rl-sec" aria-labelledby="rl-new">
      <div class="rl-sec-head">
        <h2 id="rl-new">Новые поступления</h2>
        <NuxtLink :to="rlPath('/catalog')">В каталог</NuxtLink>
      </div>
      <RlShelf :items="fresh" />
    </section>

    <section class="rl-wrap rl-sec" aria-labelledby="rl-rev">
      <div class="rl-sec-head">
        <h2 id="rl-rev">Отзывы покупателей</h2>
        <NuxtLink :to="rlPath('/reviews')">Все отзывы</NuxtLink>
      </div>
      <div class="rl-revrow">
        <article v-for="r in reviews" :key="r.n + r.d" class="rl-review">
          <div class="rl-review__head">
            <span><b>{{ r.n }}</b><template v-if="r.c"> · {{ r.c }}</template></span>
            <time :datetime="r.d">{{ date(r.d) }}</time>
          </div>
          <div class="rl-review__stars" :aria-label="`Оценка ${r.s} из 5`">
            <RlIcon v-for="i in 5" :key="i" name="star" :class="{ off: i > r.s }" />
          </div>
          <p>{{ r.t }}</p>
        </article>
      </div>
    </section>

    <section class="rl-wrap rl-sec" aria-labelledby="rl-del">
      <div class="rl-howto">
        <div>
          <h2 id="rl-del">Как заказать</h2>
          <ol class="rl-howto__steps">
            <li><b>Выберите товары</b> и оформите заявку на сайте без регистрации, круглосуточно.</li>
            <li><b>Дождитесь звонка.</b> Оператор подтвердит вес, сумму, адрес и день доставки.</li>
            <li><b>Получите и оплатите</b> заказ при получении.</li>
          </ol>
        </div>
        <div class="rl-howto__zones">
          <div v-for="z in rlZones" :key="z.id" class="rl-howto__zone">
            <b>{{ z.id === 'msk' ? 'Москва, Домодедово, Щербинка, Видное, Подольск' : 'Остальная область до 30 км от МКАД' }}</b>
            <span>{{ rlRub(z.fee) }} · бесплатно от {{ rlRub(z.free) }}</span>
          </div>
          <NuxtLink :to="rlPath('/delivery')" class="rl-btn rl-btn--line">Условия доставки и оплаты</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss">
.rl {
  .rl-tiles {
    display: grid;
    grid-template-columns: repeat(9, minmax(0, 1fr));
    gap: 16px;
  }
  .rl-tile {
    display: grid;
    grid-template-rows: auto 1fr auto;
    gap: 2px;
    text-align: center;
    text-decoration: none;
    &:hover .rl-tile__pic {
      background: var(--rl-sky);
    }
    &__pic {
      position: relative;
      display: grid;
      place-items: center;
      aspect-ratio: 1;
      margin-bottom: 10px;
      border-radius: var(--rl-r);
      background: var(--rl-ice);
      transition: background 0.15s;
      img {
        position: absolute;
        inset: 14%;
        width: 72%;
        height: 72%;
        object-fit: contain;
        mix-blend-mode: multiply;
      }
      .rl-icon {
        width: 44px;
        height: 44px;
      }
    }
    b {
      font-size: 15px;
      line-height: 1.25;
    }
    small {
      color: var(--rl-muted);
      font-size: 12.5px;
    }
    &--sale .rl-tile__pic {
      color: var(--rl-coral-dark);
    }
    &--lent .rl-tile__pic {
      color: var(--rl-green);
    }
  }
  .rl-slider {
    position: relative;
    aspect-ratio: 1170 / 303;
    border-radius: 20px;
    overflow: hidden;
    background: var(--rl-ice);
    &__slide {
      position: absolute;
      inset: 0;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.5s, visibility 0.5s;
      text-decoration: none;
      background: #e9eef8;
      &.on {
        opacity: 1;
        visibility: visible;
      }
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        mix-blend-mode: multiply;
      }
    }
    &__text {
      position: absolute;
      left: 32px;
      top: 50%;
      transform: translateY(-50%);
      display: grid;
      gap: 6px;
      max-width: 420px;
      padding: 20px 22px;
      border-radius: 20px;
      background: #fff;
      box-shadow: 0 2px 6px rgba(21, 29, 104, 0.1), 0 16px 40px rgba(21, 29, 104, 0.16);
      b {
        font-size: 22px;
        line-height: 1.2;
        color: var(--rl-navy);
      }
      span {
        color: var(--rl-muted);
        font-size: 14.5px;
      }
      em {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-style: normal;
        font-weight: 500;
        color: var(--rl-navy);
        .rl-icon {
          width: 16px;
          height: 16px;
        }
      }
    }
    &__nav {
      position: absolute;
      right: 18px;
      bottom: 14px;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 6px 8px;
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.92);
      button {
        width: 10px;
        height: 10px;
        padding: 0;
        border: 0;
        border-radius: 5px;
        background: #c3c9e2;
        cursor: pointer;
        &.on {
          width: 24px;
          background: var(--rl-navy);
        }
      }
      .rl-slider__pause {
        display: grid;
        place-items: center;
        width: 26px;
        height: 26px;
        background: none;
        color: var(--rl-navy);
        .rl-icon {
          width: 16px;
          height: 16px;
        }
      }
    }
  }
  .rl-promo {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 32px;
    margin-bottom: 40px;
    padding: 48px 56px;
    border-radius: var(--rl-panel);
    background: var(--rl-navy);
    color: #fff;
    h2 {
      font-size: clamp(28px, 3vw, 40px);
      color: #fff;
    }
    p {
      margin-top: 10px;
      max-width: 620px;
      font-size: 17px;
      color: rgba(255, 255, 255, 0.78);
    }
    .rl-btn {
      background: #fff;
      color: var(--rl-navy);
      &:hover {
        background: var(--rl-sky);
      }
    }
  }
  .rl-revrow {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }
  .rl-howto {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: 56px;
    padding: 56px;
    border-radius: var(--rl-panel);
    background: var(--rl-ice);
    h2 {
      font-size: clamp(28px, 3vw, 36px);
    }
    ol.rl-howto__steps {
      list-style: decimal;
      display: grid;
      gap: 16px;
      margin: 28px 0 0;
      padding-left: 22px;
      li {
        padding-left: 4px;
        font-size: 15.5px;
        &::marker {
          font-weight: 600;
          color: var(--rl-navy);
        }
      }
    }
    &__zones {
      display: grid;
      gap: 10px;
      align-content: start;
      .rl-btn {
        justify-self: start;
        margin-top: 4px;
      }
    }
    &__zone {
      display: grid;
      gap: 2px;
      padding: 18px 20px;
      border-radius: var(--rl-r);
      background: #fff;
      span {
        color: var(--rl-muted);
        font-size: 14px;
      }
    }
  }
  @media (max-width: 989px) {
    .rl-tiles {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .rl-revrow {
      grid-template-columns: minmax(0, 1fr);
    }
    .rl-howto {
      grid-template-columns: minmax(0, 1fr);
      padding: 24px;
    }
    .rl-slider {
      aspect-ratio: 16 / 7;
    }
  }
  @media (max-width: 576px) {
    .rl-tiles {
      gap: 16px 10px;
    }
    .rl-tile b {
      font-size: 13.5px;
    }
    .rl-slider {
      aspect-ratio: 4 / 3;
      &__text {
        left: 12px;
        right: 12px;
        top: auto;
        bottom: 62px;
        transform: none;
        padding: 14px 16px;
        b {
          font-size: 18px;
        }
      }
      &__slide img {
        object-position: 80% 50%;
      }
    }
    .rl-promo {
      grid-template-columns: minmax(0, 1fr);
      padding: 32px 24px;
      .rl-btn {
        justify-self: start;
      }
    }
    .rl-howto {
      gap: 32px;
      padding: 32px 20px;
    }
  }
}
</style>
