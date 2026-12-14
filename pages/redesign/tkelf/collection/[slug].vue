<script lang="ts" setup>
import { efCollection, efColLeft, efDesignsWord, efFillerCol, efImg, efLeft, efNum, efPath, efSection, efSetsWord, efWh, efWhIn, efWhList, type EfDesign } from '~/utils/tkelf'
import { useEfStock, useEfUi } from '~/composables/useTkelf'
import EfDesignCard from '~/components/redesign/tkelf/EfDesignCard.vue'
import EfIcon from '~/components/redesign/tkelf/EfIcon.vue'
import EfManager from '~/components/redesign/tkelf/EfManager.vue'

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const kpb = computed(() => efCollection(slug.value))
const fil = computed(() => (kpb.value ? null : efFillerCol(slug.value)))
if (!kpb.value && !fil.value) throw createError({ statusCode: 404, statusMessage: 'Коллекция не найдена', fatal: true })
const name = computed(() => kpb.value?.n ?? fil.value?.n ?? '')
const sec = computed(() => efSection(kpb.value ? 'postel' : (fil.value?.sec ?? '')))
useSeoMeta({ title: () => `${name.value} — ${sec.value?.n} «Эльф» | Концепт редизайна` })

const stock = useEfStock()
const ui = useEfUi()

// Дизайны: поиск по названию, «только в наличии» на выбранном складе (у оригинала — select склада с перезагрузкой страницы)
const q = ref('')
const only = ref(false)
const designs = computed<EfDesign[]>(() => (kpb.value ? kpb.value.designs.map((d) => ({ ...d, col: kpb.value!.n, colSlug: kpb.value!.slug })) : []))
const shown = computed(() => {
  const s = q.value.trim().toLowerCase().replace(/ё/g, 'е')
  return designs.value.filter((d) => (!s || d.n.toLowerCase().replace(/ё/g, 'е').includes(s)) && (!only.value || efLeft(d, stock.wh.value) > 0))
})
const total = computed(() => (kpb.value ? efColLeft(kpb.value, stock.wh.value) : 0))
const open = (id: string) => ui.openDesign(id, shown.value.map((d) => d.id))

onMounted(() => {
  stock.persist()
  const d = route.query.d
  if (typeof d === 'string' && designs.value.some((x) => x.id === d)) open(d)
})

// Закрыли окно, открытое по ссылке, — убираем дизайн из адреса, чтобы оно не всплывало при обновлении
const router = useRouter()
watch(
  () => ui.view.value,
  (v) => {
    if (!v && route.query.d) router.replace({ query: { ...route.query, d: undefined } })
  },
)
</script>

<template>
  <div class="ef-wrap">
    <nav class="ef-crumbs" aria-label="Навигация">
      <NuxtLink :to="efPath()">Главная</NuxtLink>
      <span><NuxtLink :to="efPath('/catalog')">Каталог</NuxtLink></span>
      <span><NuxtLink :to="efPath(`/catalog/${sec?.slug}`)">{{ sec?.n }}</NuxtLink></span>
      <span>{{ name }}</span>
    </nav>

    <!-- Коллекция постельного белья -->
    <template v-if="kpb">
      <header class="ef-phead ef-colhead">
        <div>
          <h1>{{ kpb.n }}</h1>
          <p>{{ kpb.text[0] || `Коллекция постельного белья «Эльф»: ${efDesignsWord(kpb.total)}.` }}</p>
        </div>
        <p class="ef-colhead__n"><b>{{ efNum(kpb.total) }}</b> дизайнов в коллекции</p>
      </header>

      <div class="ef-tools">
        <label class="ef-tools__wh">
          <span>Склад</span>
          <select :value="stock.wh.value" aria-label="Склад" @change="stock.setWh(($event.target as HTMLSelectElement).value)">
            <option v-for="w in efWhList" :key="w.id" :value="w.id">{{ w.n }}</option>
          </select>
          <EfIcon name="down" />
        </label>
        <label class="ef-tools__q">
          <EfIcon name="search" />
          <input v-model="q" type="search" placeholder="Название дизайна" aria-label="Поиск по названию дизайна" />
        </label>
        <label class="ef-tools__only"><input v-model="only" type="checkbox" />Только в наличии</label>
        <p class="ef-tools__sum"><b>{{ efNum(total) }}</b> {{ efSetsWord(total) }} {{ efWhIn(stock.wh.value) }}</p>
      </div>

      <div v-if="shown.length" class="ef-grid">
        <EfDesignCard v-for="d in shown" :key="d.id" :d="d" @open="open" />
      </div>
      <p v-else class="ef-empty">
        Ничего не нашлось{{ only ? ` ${efWhIn(stock.wh.value)}` : '' }}.
        <button type="button" class="ef-link" @click="q = ''; only = false">Показать все дизайны</button>
      </p>
      <p class="ef-sample">
        В концепте показаны {{ designs.length }} дизайнов из {{ kpb.total }}, остатки на 14 декабря.
        <a :href="kpb.url" target="_blank" rel="noopener" class="ef-link">Вся коллекция на сайте</a>
      </p>

      <section class="ef-sec">
        <div class="ef-panel">
          <div class="ef-sec__head">
            <div>
              <h2>Комплектация</h2>
              <p v-if="kpb.text.length > 1">{{ kpb.text.slice(1).join(' ') }}</p>
            </div>
          </div>
          <div class="ef-eq">
            <div v-for="e in kpb.eq" :key="e.art" class="ef-eqc">
              <h3>{{ e.n }}</h3>
              <small>Арт. {{ e.art }}</small>
              <ul>
                <li v-for="i in e.items" :key="i[0] + i[1]">
                  <span>{{ i[0] }}</span><em>{{ i[1] }}</em><em>{{ i[2] }} шт.</em>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </template>

    <!-- Одеяла, подушки, матрасы -->
    <template v-else-if="fil">
      <div class="ef-fil">
        <div class="ef-fil__main">
          <header class="ef-phead">
            <h1>{{ fil.n }}</h1>
          </header>
          <div v-if="fil.img" class="ef-fil__ph"><img :src="efImg(fil.img)" :alt="fil.n" width="900" height="412" /></div>
          <div class="ef-prose ef-fil__text">
            <p v-for="t in fil.text" :key="t">{{ t }}</p>
          </div>
          <h2 class="ef-subh">Размеры и артикулы</h2>
          <dl class="ef-dl">
            <div v-if="fil.sizes.length">
              <dt>Размеры, см</dt>
              <dd class="ef-chips"><span v-for="s in fil.sizes" :key="s" class="ef-chip">{{ s }}</span></dd>
            </div>
            <div>
              <dt>Артикулы</dt>
              <dd class="ef-chips"><span v-for="a in fil.arts" :key="a" class="ef-chip">{{ a }}</span></dd>
            </div>
          </dl>
          <p class="ef-sample">Остатки по складам уточняйте у менеджера.</p>
        </div>
        <aside class="ef-aside">
          <EfManager :wh="stock.wh.value" :subject="`Эльф: ${sec?.n.toLowerCase()} ${fil.n}, склад «${efWh(stock.wh.value).n}»`" />
        </aside>
      </div>
    </template>

    <section v-if="kpb" class="ef-sec ef-catmgr">
      <div>
        <h2>Заказать {{ kpb.n }}</h2>
        <p>Назовите менеджеру дизайны и размеры. Доставка по Москве и области бесплатная от 20 000 ₽.</p>
      </div>
      <EfManager :wh="stock.wh.value" :subject="`Эльф: коллекция ${kpb.n}, склад «${efWh(stock.wh.value).n}»`" />
    </section>
  </div>
</template>

<style lang="scss">
.ef {
  .ef-colhead {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 32px;
    &__n {
      flex: none;
      color: var(--ef-muted);
      text-align: right;
      b {
        display: block;
        font-family: var(--ef-head);
        font-weight: 400;
        font-size: 44px;
        line-height: 1;
        color: var(--ef-blue);
      }
    }
  }
  .ef-tools__wh {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 48px;
    padding: 0 40px 0 16px;
    border: 1px solid var(--ef-blue);
    border-radius: 12px;
    span {
      font-size: 14px;
      color: var(--ef-muted);
    }
    select {
      appearance: none;
      border: 0;
      outline: 0;
      background: transparent;
      color: var(--ef-blue);
      font-size: 15px;
      font-weight: 500;
      cursor: pointer;
    }
    .ef-icon {
      position: absolute;
      right: 14px;
      width: 16px;
      height: 16px;
      color: var(--ef-blue);
      pointer-events: none;
    }
  }
  .ef-empty {
    padding: 48px 0;
    color: var(--ef-muted);
    button {
      border: 0;
      background: none;
      padding: 0;
      cursor: pointer;
      font: inherit;
    }
  }
  .ef-sample {
    margin-top: 32px;
    font-size: 14px;
    color: var(--ef-muted);
  }
  .ef-fil {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 400px;
    gap: 64px;
    align-items: start;
    &__ph {
      padding: 24px;
      border-radius: 24px;
      background: var(--ef-pale);
      img {
        display: block;
        width: 100%;
        height: auto;
      }
    }
    &__text {
      margin-top: 32px;
    }
    .ef-aside {
      margin-top: 112px;
    }
  }
  dl.ef-dl {
    display: grid;
    gap: 20px;
    dt {
      margin-bottom: 8px;
      font-size: 14px;
      color: var(--ef-muted);
    }
  }
  @media (max-width: 1199px) {
    .ef-fil {
      grid-template-columns: minmax(0, 1fr) 340px;
      gap: 40px;
    }
  }
  @media (max-width: 989px) {
    .ef-fil {
      grid-template-columns: minmax(0, 1fr);
      .ef-aside {
        margin-top: 0;
      }
    }
  }
  @media (max-width: 768px) {
    .ef-colhead {
      flex-direction: column;
      align-items: start;
      gap: 16px;
      &__n {
        text-align: left;
        b {
          font-size: 36px;
        }
      }
    }
    .ef-tools__wh {
      flex: 1 1 100%;
      select {
        flex: 1;
      }
    }
    .ef-tools__q {
      flex-basis: 100%;
    }
  }
}
</style>
