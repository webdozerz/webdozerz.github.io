<script lang="ts" setup>
import { efColLeft, efDesignsWord, efLeft, efNum, efPath, efSetsWord, efWhIn, efWhList, type EfDesign } from '~/utils/tkelf'
import { efKpb } from '~/utils/tkelf.data'
import { useEfStock, useEfUi } from '~/composables/useTkelf'
import EfDesignCard from '~/components/redesign/tkelf/EfDesignCard.vue'
import EfIcon from '~/components/redesign/tkelf/EfIcon.vue'

// AL «Что есть на складе»: склад слева, стена дизайнов коллекции с настоящими остатками; чего нет — гаснет.
// На CMS: остатки уже лежат в их базе (скрипт ?skladname=), нужна одна выборка на главную и ~60 строк JS.
const { wh, setWh } = useEfStock()
const ui = useEfUi()
const colSlug = ref(efKpb[0].slug)
const col = computed(() => efKpb.find((c) => c.slug === colSlug.value) ?? efKpb[0])
const SHOW = 12
const more = ref(false)
const designs = computed<EfDesign[]>(() => col.value.designs.slice(0, SHOW).map((d) => ({ ...d, col: col.value.n, colSlug: col.value.slug })))
const total = computed(() => efColLeft(col.value, wh.value))
const inStock = computed(() => col.value.designs.filter((d) => efLeft(d, wh.value) > 0).length)

// Одно движение на экране: число остатка докручивается до нового значения
const shown = ref(0)
let raf = 0
const run = (to: number) => {
  if (!import.meta.client) {
    shown.value = to
    return
  }
  cancelAnimationFrame(raf)
  const from = shown.value
  const t0 = performance.now()
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / 550)
    shown.value = Math.round(from + (to - from) * (1 - (1 - k) ** 3))
    if (k < 1) raf = requestAnimationFrame(step)
  }
  raf = requestAnimationFrame(step)
}
shown.value = total.value
watch(total, run)
onBeforeUnmount(() => cancelAnimationFrame(raf))

const pick = (id: string) => {
  setWh(id)
}
const open = (id: string) => ui.openDesign(id, col.value.designs.map((d) => d.id))
</script>

<template>
  <section class="ef-hook" aria-labelledby="ef-hook-title">
    <div class="ef-hook__side">
      <h1 id="ef-hook-title">Текстиль для дома <span>«Эльф»</span></h1>
      <p class="ef-hook__lead">Собственные фабрики, 16 представительств и более 3000 магазинов-партнёров. Выберите склад, и стена покажет, что на нём есть.</p>
      <div class="ef-hook__whs" role="radiogroup" aria-label="Склад">
        <button
          v-for="w in efWhList"
          :key="w.id"
          type="button"
          role="radio"
          :aria-checked="wh === w.id"
          :class="{ on: wh === w.id }"
          @click="pick(w.id)"
        >
          <span>{{ w.n }}</span>
          <em>{{ efNum(efColLeft(col, w.id)) }}</em>
        </button>
      </div>
    </div>

    <div class="ef-hook__main">
      <div class="ef-hook__tabs" role="tablist" aria-label="Коллекция постельного белья">
        <button
          v-for="c in efKpb"
          :key="c.slug"
          type="button"
          role="tab"
          :aria-selected="colSlug === c.slug"
          :class="{ on: colSlug === c.slug }"
          @click="colSlug = c.slug; more = false"
        >
          {{ c.n }}
        </button>
      </div>
      <p class="ef-hook__count" aria-live="polite">
        <b>{{ efNum(shown) }}</b>
        <span>{{ efSetsWord(total) }} {{ col.n }} {{ efWhIn(wh) }}, в наличии {{ inStock }} из {{ col.designs.length }} дизайнов выборки</span>
      </p>
      <div class="ef-hook__wall" :class="{ 'is-more': more }">
        <EfDesignCard v-for="d in designs" :key="d.id" :d="d" @open="open" />
      </div>
      <div class="ef-hook__foot">
        <button type="button" class="ef-btn ef-btn--line ef-hook__more" @click="more = !more">{{ more ? 'Свернуть' : 'Показать ещё' }}</button>
        <NuxtLink :to="efPath(`/collection/${col.slug}`)" class="ef-btn ef-btn--main">Все {{ efDesignsWord(col.total) }} коллекции</NuxtLink>
        <NuxtLink :to="efPath('/catalog')" class="ef-btn ef-btn--line"><EfIcon name="grid" />Каталог</NuxtLink>
      </div>
    </div>
  </section>
</template>

<style lang="scss">
.ef .ef-hook {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  gap: 48px;
  padding: 48px;
  border-radius: var(--ef-panel);
  background: var(--ef-pale);

  h1 {
    font-size: 46px;
    span {
      color: var(--ef-blue);
    }
  }
  &__lead {
    margin-top: 16px;
    color: var(--ef-muted);
  }
  &__whs {
    display: grid;
    gap: 2px;
    margin-top: 28px;
    button {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 34px;
      padding: 6px 14px;
      border: 0;
      border-radius: 10px;
      background: transparent;
      color: var(--ef-ink);
      font-size: 15px;
      text-align: left;
      cursor: pointer;
      transition: background 0.15s, color 0.15s;
      em {
        font-style: normal;
        font-variant-numeric: tabular-nums;
        color: var(--ef-muted);
      }
      &:hover {
        background: #fff;
      }
      &.on {
        background: #fff;
        color: var(--ef-blue);
        font-weight: 500;
        em {
          color: var(--ef-blue);
        }
      }
    }
  }
  &__main {
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  &__tabs {
    display: flex;
    gap: 6px;
    overflow-x: auto;
    scrollbar-width: none;
    mask-image: linear-gradient(90deg, #000 calc(100% - 32px), transparent);
    button {
      flex: none;
      min-height: 40px;
      padding: 8px 16px;
      border: 1px solid var(--ef-line-2);
      border-radius: 12px;
      background: transparent;
      color: var(--ef-ink);
      font-size: 14px;
      white-space: nowrap;
      cursor: pointer;
      &:hover {
        border-color: var(--ef-blue);
      }
      &.on {
        background: var(--ef-blue);
        border-color: var(--ef-blue);
        color: #fff;
      }
    }
  }
  &__count {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 4px 14px;
    margin: 24px 0 20px;
    b {
      font-family: var(--ef-head);
      font-weight: 400;
      font-size: 56px;
      line-height: 1;
      color: var(--ef-blue);
      font-variant-numeric: tabular-nums;
      min-width: 3.2ch;
    }
    span {
      color: var(--ef-muted);
      font-size: 15px;
      max-width: 520px;
    }
  }
  &__wall {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 20px 16px;
  }
  &__foot {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
  }
  &__more {
    display: none;
  }

  @media (max-width: 1199px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
    padding: 40px;
    &__lead {
      max-width: 560px;
    }
    &__whs {
      display: flex;
      gap: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      margin-top: 24px;
      mask-image: linear-gradient(90deg, #000 calc(100% - 32px), transparent);
      button {
        flex: none;
        background: #fff;
        border: 1px solid transparent;
        white-space: nowrap;
        &.on {
          border-color: var(--ef-blue);
        }
      }
    }
  }
  @media (max-width: 768px) {
    padding: 28px 20px;
    border-radius: 24px;
    h1 {
      font-size: 34px;
    }
    &__count b {
      font-size: 44px;
    }
    &__wall {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px 12px;
      .ef-dcard:nth-child(n + 7) {
        display: none;
      }
      &.is-more .ef-dcard:nth-child(n + 7) {
        display: flex;
      }
    }
    &__more {
      display: inline-flex;
    }
    &__foot .ef-btn {
      flex: 1 1 100%;
    }
  }
  @media (max-width: 375px) {
    padding: 24px 16px;
    h1 {
      font-size: 30px;
    }
  }
}
</style>
