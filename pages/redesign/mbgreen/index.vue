<script lang="ts" setup>
import { MG_DELIVERY, MG_PER_KM, mgOnePerModel, mgPath, mgSectionImg, mgSections, mgVideos } from '~/utils/mbgreen'
import { MG_WORKS_TOTAL, mgProducts, mgReviews } from '~/utils/mbgreen.data'
import MgHook from '~/components/redesign/mbgreen/MgHook.vue'
import MgCard from '~/components/redesign/mbgreen/MgCard.vue'
import MgIcon from '~/components/redesign/mbgreen/MgIcon.vue'
import MgGallery from '~/components/redesign/mbgreen/MgGallery.vue'
import MgRev from '~/components/redesign/mbgreen/MgRev.vue'

const beds = mgSections[0]
const others = mgSections.slice(1)
const hostel = mgOnePerModel(mgProducts.filter((p) => p.subs.includes('krovati-dlya-hostelov') && p.img)).slice(0, 12)
const track = ref<HTMLElement | null>(null)
const scroll = (d: number) => track.value?.scrollBy({ left: d * track.value.clientWidth * 0.8, behavior: 'smooth' })
const video = ref(false)
const v = mgVideos[0]
</script>

<template>
  <div>
    <MgHook />

    <section class="mg-sec mg-wrap">
      <div class="mg-sec__head">
        <div>
          <h2>Каталог</h2>
          <p>405 товаров: кровати всех размеров, матрасы, текстиль и мебель для хостелов.</p>
        </div>
      </div>
      <div class="mg-cats">
        <div class="mg-cats__beds">
          <NuxtLink :to="mgPath(`/catalog/${beds.slug}`)" class="mg-cats__main">
            <img :src="mgSectionImg('krovati')" alt="" width="640" height="640" />
            <span>
              <b>{{ beds.n }}</b>
              <small>{{ beds.count }} товаров</small>
            </span>
          </NuxtLink>
          <div class="mg-chips">
            <NuxtLink v-for="s in beds.subs.slice(0, 8)" :key="s.slug" :to="mgPath(`/catalog/${s.slug}`)" class="mg-chip">
              {{ s.n }}<small>{{ s.count }}</small>
            </NuxtLink>
          </div>
        </div>
        <NuxtLink v-for="s in others" :key="s.slug" :to="mgPath(`/catalog/${s.slug}`)" class="mg-cats__tile">
          <img :src="mgSectionImg(s.slug)" alt="" width="640" height="640" loading="lazy" />
          <span>
            <b>{{ s.n }}</b>
            <small>{{ s.count }}</small>
          </span>
        </NuxtLink>
      </div>
    </section>

    <section class="mg-sec mg-wrap">
      <div class="mg-sec__head">
        <div>
          <h2>Кровати для хостелов</h2>
          <p>Одно-, двух- и трёхъярусные модели из массива сосны. Собираются одним ключом, гарантия 12 месяцев.</p>
        </div>
        <div class="mg-shelf__arrows">
          <button type="button" class="mg-shelf__arrow" aria-label="Назад" @click="scroll(-1)"><MgIcon name="left" /></button>
          <button type="button" class="mg-shelf__arrow" aria-label="Вперёд" @click="scroll(1)"><MgIcon name="right" /></button>
        </div>
      </div>
      <div class="mg-shelf">
        <div ref="track" class="mg-shelf__track">
          <MgCard v-for="p in hostel" :key="p.id" :p="p" />
        </div>
      </div>
      <NuxtLink :to="mgPath('/catalog/krovati-dlya-hostelov')" class="mg-btn mg-btn--line mg-home__more">Все кровати для хостелов: 161</NuxtLink>
    </section>

    <section class="mg-sec mg-wrap">
      <div class="mg-credit">
        <div>
          <h2>Мебель из массива в рассрочку на 6 месяцев</h2>
          <p>Без первоначального взноса и переплаты, сумма от 3 до 300 тыс. ₽. Заявка онлайн, одобрение от 2 минут.</p>
        </div>
        <div class="mg-credit__act">
          <NuxtLink :to="mgPath('/rassrochka')" class="mg-btn mg-credit__btn">Условия рассрочки</NuxtLink>
          <span>Покупай со Сбером</span>
        </div>
      </div>
    </section>

    <section class="mg-sec mg-wrap">
      <div class="mg-sec__head">
        <div>
          <h2>Наши работы</h2>
          <p>{{ MG_WORKS_TOTAL }} фото наших кроватей в хостелах, гостиницах и общежитиях.</p>
        </div>
        <NuxtLink :to="mgPath('/works')" class="mg-btn mg-btn--line">Все фото</NuxtLink>
      </div>
      <MgGallery :limit="8" />
    </section>

    <section class="mg-sec mg-wrap">
      <div class="mg-sec__head">
        <div>
          <h2>Отзывы покупателей</h2>
        </div>
        <NuxtLink :to="mgPath('/reviews')" class="mg-btn mg-btn--line">Все отзывы: {{ mgReviews.length }}</NuxtLink>
      </div>
      <div class="mg-revs">
        <MgRev v-for="r in mgReviews.slice(0, 3)" :key="r.x" :r="r" />
      </div>
    </section>

    <section class="mg-sec mg-wrap">
      <div class="mg-sec__head">
        <div>
          <h2>Доставка и гарантия</h2>
        </div>
        <NuxtLink :to="mgPath('/garanty')" class="mg-btn mg-btn--line">Подробнее</NuxtLink>
      </div>
      <div class="mg-facts">
        <div class="mg-fact">
          <b>{{ MG_DELIVERY.toLocaleString('ru-RU') }} ₽</b>
          <p>Доставка по Москве в пределах МКАД, за МКАД +{{ MG_PER_KM }} ₽/км. Самовывоз со склада бесплатно.</p>
        </div>
        <div class="mg-fact">
          <b>12 месяцев</b>
          <p>Безусловная гарантия на все кровати, которые мы делаем. В случае дефекта просто заменим товар.</p>
        </div>
        <div class="mg-fact">
          <b>По всей России</b>
          <p>Отправляем транспортной компанией «Деловые линии» после 100 % предоплаты.</p>
        </div>
      </div>
    </section>

    <section class="mg-sec mg-wrap">
      <div class="mg-home__video">
        <div class="mg-video">
          <iframe
            v-if="video"
            :src="`https://www.youtube.com/embed/${v.id}?autoplay=1`"
            :title="v.t"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowfullscreen
          />
          <button v-else type="button" :aria-label="`Смотреть: ${v.t}`" @click="video = true">
            <img :src="`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`" alt="" loading="lazy" />
            <span><MgIcon name="play" /></span>
          </button>
        </div>
        <div class="mg-home__vtext">
          <h2>Производство и склад в Москве</h2>
          <p>Делаем кровати из массива архангельской сосны и продаём со своего склада. Приезжайте в шоу-рум у метро «Марьина роща» и посмотрите мебель вживую.</p>
          <NuxtLink :to="mgPath('/press')" class="mg-link">Пресса и видео</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss">
.mg {
  .mg-cats {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) repeat(3, minmax(0, 1fr));
    grid-template-rows: auto auto;
    gap: 20px;

    &__beds {
      grid-row: span 2;
      background: var(--mg-pale);
      border-radius: var(--mg-r);
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    &__main {
      display: grid;
      gap: 14px;
      img {
        width: 100%;
        aspect-ratio: 4 / 3;
        object-fit: contain;
        background: #fff;
        border-radius: 16px;
        padding: 12px;
        mix-blend-mode: multiply;
      }
      b {
        display: block;
        font-size: 26px;
        font-weight: 500;
      }
      small {
        color: var(--mg-muted);
        font-size: 14px;
      }
      &:hover b {
        color: var(--mg-green);
      }
    }
    &__tile {
      display: grid;
      grid-template-rows: 1fr auto;
      gap: 12px;
      border: 1px solid var(--mg-line);
      border-radius: var(--mg-r);
      padding: 16px 18px 18px;
      min-width: 0;
      img {
        width: 100%;
        aspect-ratio: 4 / 3;
        object-fit: contain;
      }
      span {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 10px;
      }
      b {
        font-weight: 500;
        font-size: 17px;
        line-height: 1.3;
      }
      small {
        color: var(--mg-muted);
        font-size: 14px;
      }
      &:hover {
        border-color: var(--mg-green);
        b {
          color: var(--mg-green);
        }
      }
    }
  }
  .mg-home__more {
    margin-top: 28px;
  }
  .mg-credit {
    background: var(--mg-green);
    color: #fff;
    border-radius: var(--mg-panel);
    padding: 56px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 32px;
    h2 {
      color: #fff;
      font-size: clamp(28px, 2.8vw, 40px);
      max-width: 640px;
    }
    p {
      margin-top: 14px;
      color: rgb(255 255 255 / 85%);
      font-size: 17px;
      max-width: 560px;
    }
    &__act {
      display: grid;
      gap: 10px;
      justify-items: center;
      flex: none;
      span {
        font-size: 13px;
        color: rgb(255 255 255 / 75%);
      }
    }
    &__btn,
    &__btn:focus {
      background: #fff;
      color: var(--mg-ink);
      &:hover {
        color: var(--mg-green);
      }
    }
  }
  .mg-home__video {
    display: grid;
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
    gap: 56px;
    align-items: center;
  }
  .mg-home__vtext {
    display: grid;
    gap: 16px;
    justify-items: start;
    h2 {
      font-size: clamp(28px, 2.6vw, 36px);
    }
    p {
      color: var(--mg-muted);
      font-size: 17px;
    }
  }

  @media (max-width: 1199px) {
    .mg-cats {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      &__beds {
        grid-column: 1 / -1;
        grid-row: auto;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
        align-items: center;
      }
    }
  }
  @media (max-width: 989px) {
    .mg-credit {
      flex-direction: column;
      align-items: flex-start;
      padding: 40px;
      &__act {
        justify-items: start;
      }
    }
    .mg-home__video {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
    }
  }
  @media (max-width: 768px) {
    .mg-cats {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      &__beds {
        grid-template-columns: minmax(0, 1fr);
        padding: 18px;
      }
      &__tile {
        padding: 12px 12px 14px;
        border-radius: 16px;
        span {
          display: grid;
          gap: 2px;
        }
        b {
          font-size: 15px;
        }
      }
    }
    .mg-credit {
      padding: 32px 22px;
      border-radius: 24px;
      .mg-btn {
        width: 100%;
      }
      &__act {
        width: 100%;
        justify-items: center;
      }
    }
  }
}
</style>
