<script lang="ts" setup>
import { efColLeft, efDesignsWord, efFillers, efImg, efNum, efPath, efSection, efSetsWord, efWhIn } from '~/utils/tkelf'
import { efKpb, efPledCols, efPledText, efPledy, efTowels } from '~/utils/tkelf.data'
import { useEfStock } from '~/composables/useTkelf'
import EfManager from '~/components/redesign/tkelf/EfManager.vue'

const route = useRoute()
const slug = computed(() => String(route.params.sec))
const sec = computed(() => efSection(slug.value))
if (!sec.value) throw createError({ statusCode: 404, statusMessage: 'Раздел не найден', fatal: true })
useSeoMeta({ title: () => `${sec.value?.n} — Торговая Компания «Эльф» | Концепт редизайна` })
const { wh } = useEfStock()

const fillers = computed(() => efFillers(slug.value))
const lead: Record<string, string> = {
  postel: 'Коллекции из бязи, сатина, микросатина и микроволокна, у каждой своя комплектация и таблица размеров. Остаток показан по выбранному складу.',
  odeyala: 'Одеяла по наполнителям: стандартные, облегчённые и всесезонные.',
  podushki: 'Подушки по наполнителям в двух-трёх размерах, у каждой коллекции свои артикулы.',
  matrasy: 'Матрасы из пенополиуретана и наматрасники глосс-сатин.',
  pledy: efPledText,
  polotenca: 'Махровые полотенца из хлопка: гладкокрашеные, жаккардовые, пестротканые, кухонные и подарочные наборы.',
}
const towelOpen = ref<string | null>(null)
const big = ref<{ img: string; n: string } | null>(null)
</script>

<template>
  <div v-if="sec" class="ef-wrap">
    <nav class="ef-crumbs" aria-label="Навигация">
      <NuxtLink :to="efPath()">Главная</NuxtLink>
      <span><NuxtLink :to="efPath('/catalog')">Каталог</NuxtLink></span>
      <span>{{ sec.n }}</span>
    </nav>
    <header class="ef-phead">
      <h1>{{ sec.n }}</h1>
      <p>{{ lead[slug] }}</p>
    </header>

    <!-- Постельное бельё: коллекции с остатком на складе -->
    <div v-if="slug === 'postel'" class="ef-cols">
      <NuxtLink v-for="c in efKpb" :key="c.slug" :to="efPath(`/collection/${c.slug}`)" class="ef-ccard">
        <span class="ef-ccard__ph"><img :src="efImg(c.designs[0].img)" :alt="c.n" width="800" height="500" loading="lazy" /></span>
        <h3>{{ c.n }}</h3>
        <p>{{ efDesignsWord(c.total) }}</p>
        <p><b>{{ efNum(efColLeft(c, wh)) }}</b> {{ efSetsWord(efColLeft(c, wh)) }} {{ efWhIn(wh) }}, по выборке</p>
      </NuxtLink>
    </div>

    <!-- Одеяла, подушки, матрасы: строки коллекций -->
    <div v-else-if="fillers.length" class="ef-frows">
      <NuxtLink v-for="f in fillers" :key="f.slug" :to="efPath(`/collection/${f.slug}`)" class="ef-frow">
        <span v-if="f.img" class="ef-frow__ph"><img :src="efImg(f.img)" :alt="f.n" width="900" height="412" loading="lazy" /></span>
        <span v-else class="ef-frow__noph">Фото у менеджера</span>
        <div>
          <h3>{{ f.n }}</h3>
          <div class="ef-chips"><span v-for="s in f.sizes" :key="s" class="ef-chip">{{ s }}</span></div>
        </div>
        <span class="ef-frow__arts">Арт. {{ f.arts.join(', ') }}</span>
      </NuxtLink>
    </div>

    <!-- Пледы и покрывала -->
    <template v-else-if="slug === 'pledy'">
      <div class="ef-grid">
        <button v-for="p in efPledy" :key="p.id" type="button" class="ef-dcard" @click="big = { img: p.img, n: `${p.col}, ${p.n}` }">
          <span class="ef-dcard__ph"><img :src="efImg(p.img)" :alt="`${p.col}, ${p.n}`" width="800" height="500" loading="lazy" /></span>
          <span class="ef-dcard__n">{{ p.col }}</span>
          <span class="ef-dcard__col">{{ p.n }}</span>
        </button>
      </div>
      <h2 class="ef-subh">Ещё коллекции</h2>
      <div class="ef-frows">
        <div v-for="c in efPledCols" :key="c.n" class="ef-frow ef-frow--text">
          <div>
            <h3>{{ c.n }}</h3>
            <div class="ef-chips"><span v-for="s in c.sizes" :key="s" class="ef-chip">{{ s }}</span></div>
          </div>
          <span class="ef-frow__arts">Арт. {{ c.arts.join(', ') }}</span>
        </div>
      </div>
    </template>

    <!-- Полотенца -->
    <template v-else-if="slug === 'polotenca'">
      <div class="ef-grid ef-grid--towels">
        <button v-for="t in efTowels" :key="t.id" type="button" class="ef-dcard" :aria-expanded="towelOpen === t.id" @click="big = { img: t.img, n: t.full }">
          <span class="ef-dcard__ph"><img :src="efImg(t.img)" :alt="t.full" width="640" height="480" loading="lazy" /></span>
          <span class="ef-dcard__n ef-dcard__n--wrap">{{ t.n }}</span>
        </button>
      </div>
    </template>

    <div class="ef-sec ef-catmgr">
      <div>
        <h2>Цены и наличие у менеджера</h2>
        <p>Цен на сайте нет: условия зависят от объёма и региона. Позвоните или напишите менеджеру склада, который вы выбрали.</p>
      </div>
      <EfManager :wh="wh" :subject="`Эльф: ${sec.n.toLowerCase()}, запрос условий`" />
    </div>

    <div v-if="big" class="ef-view ef-view--img" @click.self="big = null">
      <div class="ef-view__box ef-view__box--img" role="dialog" aria-modal="true" :aria-label="big.n">
        <button type="button" class="ef-view__x" aria-label="Закрыть" @click="big = null">×</button>
        <img :src="efImg(big.img)" :alt="big.n" />
        <p>{{ big.n }}</p>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.ef {
  .ef-subh {
    margin: 72px 0 24px;
    font-size: 30px;
  }
  .ef-frow--text {
    grid-template-columns: minmax(0, 1fr) auto;
    padding: 24px 28px;
  }
  .ef-dcard__n--wrap {
    white-space: normal;
    font-size: 14px;
  }
  .ef-grid--towels .ef-dcard__ph img {
    aspect-ratio: 4 / 3;
  }
  .ef-catmgr {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 460px;
    gap: 48px;
    align-items: start;
    h2 {
      font-size: 32px;
    }
    p {
      margin-top: 12px;
      color: var(--ef-muted);
      max-width: 520px;
    }
  }
  .ef-view--img {
    .ef-view__box--img {
      display: block;
      width: min(960px, 100%);
      padding: 16px 16px 20px;
      img {
        width: 100%;
        height: auto;
        border-radius: 16px;
      }
      p {
        margin-top: 12px;
        padding: 0 8px;
      }
      .ef-view__x {
        font-size: 26px;
        line-height: 1;
      }
    }
  }
  @media (max-width: 989px) {
    .ef-catmgr {
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
    }
  }
  @media (max-width: 768px) {
    .ef-frow--text {
      grid-template-columns: minmax(0, 1fr);
      padding: 20px;
    }
    .ef-catmgr h2 {
      font-size: 28px;
    }
  }
}
</style>
