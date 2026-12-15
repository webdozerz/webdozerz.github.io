<script lang="ts" setup>
import { chAges, chAud, chFilter, chImg, chLabels, chMm, chPath, chProduct, chSection, chShops, chTypes } from '~/utils/cleverhobby'
import { useChUi } from '~/composables/useCleverhobby'
import ChCard from '~/components/redesign/cleverhobby/ChCard.vue'
import ChIcon from '~/components/redesign/cleverhobby/ChIcon.vue'

const route = useRoute()
const router = useRouter()
const ui = useChUi()
const p = computed(() => chProduct(route.params.id as string))
if (!p.value) throw createError({ statusCode: 404, statusMessage: 'Набор не найден' })
const sec = computed(() => chSection(p.value!.sec)!)
const ageInfo = computed(() => chAges.find((a) => a.v === p.value!.age))
const labels = computed(() => chLabels.filter((l) => p.value!.lab.includes(l.v)))
const type = computed(() => chTypes.find((t) => t.v === p.value!.type))
const aud = computed(() => chAud.filter((a) => p.value!.aud.includes(a.v)))
const inSeries = computed(() => chFilter({ sec: p.value!.sec, series: p.value!.series }).filter((x) => x.id !== p.value!.id))
const inSec = computed(() => chFilter({ sec: p.value!.sec }).filter((x) => x.id !== p.value!.id && x.series !== p.value!.series).slice(0, 10))
// Паспорт набора — те же строки, что в карточке оригинала
const rows = computed(() =>
  [
    ['Артикул', p.value!.art],
    ['Техника', sec.value.n],
    ['Серия', p.value!.series],
    ['Возраст', ageInfo.value ? `для детей ${ageInfo.value.n}` : ''],
    ['Упаковка', p.value!.pack],
    ['Размер упаковки', p.value!.wh ? chMm(p.value!.wh) : p.value!.ps],
    ['Размер изделия', p.value!.res],
  ].filter((r) => r[1]),
)
const back = () => (window.history.length > 1 ? router.back() : router.push(chPath(`/catalog/${p.value!.sec}`)))
useSeoMeta({ title: () => `${p.value?.n} — Клевер | Концепт редизайна` })
</script>

<template>
  <div v-if="p" class="ch-wrap ch-page ch-item">
    <nav class="ch-crumbs" aria-label="Навигация">
      <NuxtLink :to="chPath()">Главная</NuxtLink>
      <span><NuxtLink :to="chPath('/catalog')">Каталог продукции</NuxtLink></span>
      <span><NuxtLink :to="chPath(`/catalog/${sec.slug}`)">{{ sec.n }}</NuxtLink></span>
      <span><NuxtLink :to="{ path: chPath(`/catalog/${sec.slug}`), query: { series: p.series } }">{{ p.series }}</NuxtLink></span>
    </nav>

    <div class="ch-item__top">
      <div class="ch-item__media">
        <button type="button" class="ch-item__ph" aria-label="Увеличить упаковку" @click="ui.zoom.value = chImg(p.img)">
          <img :src="chImg(p.img)" :alt="p.t" width="440" height="660" />
        </button>
        <button type="button" class="ch-link ch-item__zoom" @click="ui.zoom.value = chImg(p.img)"><ChIcon name="zoom" />Увеличить упаковку</button>
      </div>

      <div class="ch-item__info">
        <div class="ch-item__tags">
          <span v-for="l in labels" :key="l.v" class="ch-item__lab">{{ l.one }}</span>
          <NuxtLink v-if="ageInfo" :to="chPath(`/catalog?age=${ageInfo.v}`)" class="ch-pill">{{ ageInfo.short }}</NuxtLink>
          <NuxtLink v-if="type" :to="chPath(`/catalog?type=${type.v}`)" class="ch-pill">{{ type.n }}</NuxtLink>
          <NuxtLink v-for="a in aud" :key="a.v" :to="chPath(`/catalog?aud=${a.v}`)" class="ch-pill">{{ a.n }}</NuxtLink>
        </div>
        <h1>{{ p.t }}</h1>

        <dl class="ch-item__pass">
          <div v-for="r in rows" :key="r[0]">
            <dt>{{ r[0] }}</dt>
            <dd>{{ r[1] }}</dd>
          </div>
        </dl>
        <div v-if="p.kit" class="ch-item__kit">
          <h2>Комплектация</h2>
          <p>{{ p.kit }}</p>
        </div>

        <div class="ch-item__buy">
          <div>
            <h2>Купить в розницу</h2>
            <div class="ch-item__shops">
              <a v-for="s in chShops.retail.slice(0, 3)" :key="s.n" :href="s.url" target="_blank" rel="noopener" class="ch-btn ch-btn--line ch-btn--sm">{{ s.n }}</a>
              <NuxtLink :to="chPath('/where')" class="ch-link">Все магазины</NuxtLink>
            </div>
          </div>
          <div>
            <h2>Оптом</h2>
            <p>Цены — в прайс-листе для оптовых покупателей.</p>
            <NuxtLink :to="chPath(`/opt?art=${encodeURIComponent(p.art)}#letter`)" class="ch-btn ch-btn--main">Запросить прайс</NuxtLink>
          </div>
        </div>

        <button type="button" class="ch-link ch-item__back" @click="back"><ChIcon name="back" />Назад</button>
      </div>
    </div>

    <section v-if="inSeries.length" class="ch-sec">
      <div class="ch-head2">
        <h2>{{ p.series }}</h2>
      </div>
      <div class="ch-grid">
        <ChCard v-for="x in inSeries.slice(0, 10)" :key="x.id" :p="x" />
      </div>
    </section>
    <section v-if="inSec.length" class="ch-sec">
      <div class="ch-head2">
        <h2>Ещё в технике «{{ sec.n }}»</h2>
        <NuxtLink :to="chPath(`/catalog/${sec.slug}`)" class="ch-btn ch-btn--line">Весь раздел ({{ sec.count }})</NuxtLink>
      </div>
      <div class="ch-grid">
        <ChCard v-for="x in inSec" :key="x.id" :p="x" />
      </div>
    </section>
  </div>
</template>

<style lang="scss">
.ch .ch-item {
  &__top {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    gap: 64px;
    align-items: start;
  }
  &__media {
    position: sticky;
    top: 100px;
    display: grid;
    gap: 14px;
    justify-items: start;
  }
  &__ph {
    position: relative;
    width: 100%;
    aspect-ratio: 1;
    padding: 0;
    border: 0;
    border-radius: var(--ch-panel);
    background: var(--ch-pale);
    cursor: zoom-in;
    img {
      position: absolute;
      inset: 8%;
      width: 84%;
      height: 84%;
      object-fit: contain;
      mix-blend-mode: multiply;
    }
  }
  &__zoom {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
  }
  &__tags {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-bottom: 18px;
  }
  &__lab {
    padding: 6px 14px;
    border-radius: 999px;
    border: 1.5px solid var(--ch-berry);
    color: var(--ch-berry);
    font-size: 14px;
    font-weight: 600;
  }
  &__info h1 {
    font-size: 38px;
  }
  &__pass {
    margin-top: 32px;
    border-top: 1px solid var(--ch-line);
    > div {
      display: grid;
      grid-template-columns: 200px minmax(0, 1fr);
      gap: 16px;
      padding: 12px 0;
      border-bottom: 1px solid var(--ch-line);
    }
    dt {
      color: var(--ch-muted);
    }
  }
  &__kit {
    margin-top: 32px;
    h2 {
      font-size: 22px;
      margin-bottom: 8px;
    }
    p {
      max-width: 640px;
    }
  }
  &__buy {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 32px;
    margin-top: 40px;
    padding: 32px;
    border-radius: var(--ch-panel);
    background: var(--ch-pale);
    h2 {
      font-size: 20px;
      margin-bottom: 12px;
    }
    p {
      color: var(--ch-muted);
      margin-bottom: 16px;
    }
  }
  &__shops {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
  }
  &__back {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 28px;
  }
}
@media (max-width: 1199px) {
  .ch .ch-item {
    &__top {
      gap: 40px;
    }
    &__buy {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
    }
  }
}
@media (max-width: 768px) {
  .ch .ch-item {
    &__top {
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
    }
    &__media {
      position: static;
    }
    &__ph {
      aspect-ratio: 4 / 3;
      border-radius: 24px;
    }
    &__info h1 {
      font-size: 28px;
    }
    &__pass > div {
      grid-template-columns: 130px minmax(0, 1fr);
      gap: 12px;
      font-size: 15px;
    }
    &__buy {
      padding: 24px 20px;
      border-radius: 24px;
      .ch-btn--main {
        width: 100%;
      }
    }
  }
}
</style>
