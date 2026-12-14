<script lang="ts" setup>
import { efCollection, efImg, efLeft, efPath, efWh, efWhIn, efWarehousesSorted } from '~/utils/tkelf'
import { useEfStock, useEfUi } from '~/composables/useTkelf'
import EfIcon from '~/components/redesign/tkelf/EfIcon.vue'
import EfManager from '~/components/redesign/tkelf/EfManager.vue'

// Просмотр дизайна (у оригинала — lightbox с подписью «осталось N»): фото, остаток по всем складам, комплектация, менеджер
const ui = useEfUi()
const { wh, setWh } = useEfStock()
const d = ui.viewed
const col = computed(() => (d.value ? efCollection(d.value.colSlug) : null))
const idx = computed(() => (ui.view.value && d.value ? ui.view.value.list.indexOf(d.value.id) : -1))
const go = (k: number) => {
  const v = ui.view.value
  if (!v || v.list.length < 2) return
  v.id = v.list[(idx.value + k + v.list.length) % v.list.length]
}
const close = () => (ui.view.value = null)
const rows = computed(() => (d.value ? efWarehousesSorted(d.value) : []))
const left = computed(() => (d.value ? efLeft(d.value, wh.value) : 0))
const subject = computed(() => (d.value ? `Эльф: комплект «${d.value.n}», ${d.value.col}, склад «${efWh(wh.value).n}»` : ''))

const onKey = (e: KeyboardEvent) => {
  if (!ui.view.value) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowRight') go(1)
  if (e.key === 'ArrowLeft') go(-1)
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
watch(
  () => !!ui.view.value,
  (v) => import.meta.client && document.documentElement.classList.toggle('ef-lock', v),
)
</script>

<template>
  <div v-if="d" class="ef-view" @click.self="close">
    <div class="ef-view__box" role="dialog" aria-modal="true" :aria-label="`Комплект «${d.n}»`">
      <button type="button" class="ef-view__x" aria-label="Закрыть" @click="close"><EfIcon name="close" /></button>
      <div class="ef-view__ph">
        <img :src="efImg(d.img)" :alt="`Комплект «${d.n}»`" width="800" height="500" />
        <template v-if="(ui.view.value?.list.length ?? 0) > 1">
          <button type="button" class="ef-view__nav ef-view__nav--l" aria-label="Предыдущий дизайн" @click="go(-1)"><EfIcon name="left" /></button>
          <button type="button" class="ef-view__nav ef-view__nav--r" aria-label="Следующий дизайн" @click="go(1)"><EfIcon name="right" /></button>
          <span class="ef-view__pos">{{ idx + 1 }} / {{ ui.view.value?.list.length }}</span>
        </template>
      </div>
      <div class="ef-view__info">
        <NuxtLink :to="efPath(`/collection/${d.colSlug}`)" class="ef-view__col" @click="close">{{ d.col }}</NuxtLink>
        <h2>{{ d.n }}</h2>
        <p class="ef-view__left" :class="{ 'is-out': !left }">
          <template v-if="left"><b>{{ left }}</b> шт. {{ efWhIn(wh) }}</template>
          <template v-else>Нет {{ efWhIn(wh) }}</template>
        </p>

        <h3>Остатки по складам</h3>
        <ul class="ef-view__whs">
          <li v-for="r in rows" :key="r.id" :class="{ on: r.id === wh, zero: !r.n }">
            <button type="button" @click="setWh(r.id)">
              <span>{{ r.name }}</span><em>{{ r.n || '—' }}</em>
            </button>
          </li>
        </ul>

        <template v-if="col?.eq.length">
          <h3>Комплектация</h3>
          <ul class="ef-view__eq">
            <li v-for="e in col.eq" :key="e.art"><span>{{ e.n }}</span><em>арт. {{ e.art }}</em></li>
          </ul>
        </template>

        <EfManager :wh="wh" :subject="subject" />
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.ef .ef-view {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgba(20, 24, 43, 0.55);
  overflow-y: auto;

  &__box {
    position: relative;
    width: min(1140px, 100%);
    display: grid;
    grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
    background: #fff;
    border-radius: var(--ef-panel);
    overflow: hidden;
  }
  &__x {
    position: absolute;
    top: 14px;
    right: 14px;
    z-index: 2;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 0;
    border-radius: 50%;
    background: var(--ef-pale);
    color: var(--ef-ink);
    cursor: pointer;
  }
  &__ph {
    position: relative;
    background: var(--ef-pale);
    img {
      width: 100%;
      height: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
    }
  }
  &__nav {
    position: absolute;
    top: 50%;
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    margin-top: -24px;
    border: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.92);
    color: var(--ef-ink);
    cursor: pointer;
    &--l {
      left: 16px;
    }
    &--r {
      right: 16px;
    }
    &:hover {
      color: var(--ef-blue);
    }
  }
  &__pos {
    position: absolute;
    left: 16px;
    bottom: 16px;
    padding: 4px 10px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.92);
    font-size: 13px;
  }
  &__info {
    padding: 36px 32px 32px;
    max-height: min(86vh, 820px);
    overflow-y: auto;
    h2 {
      margin-top: 6px;
      font-size: 34px;
    }
    h3 {
      margin: 28px 0 10px;
      font-family: inherit;
      font-size: 15px;
      font-weight: 600;
      letter-spacing: 0;
    }
  }
  &__col {
    color: var(--ef-muted);
    font-size: 14px;
    text-decoration: none;
    &:hover {
      color: var(--ef-blue);
    }
  }
  &__left {
    margin-top: 12px;
    color: var(--ef-muted);
    b {
      font-family: var(--ef-head);
      font-weight: 400;
      font-size: 32px;
      color: var(--ef-blue);
      margin-right: 4px;
    }
    &.is-out {
      color: var(--ef-ink);
    }
  }
  ul.ef-view__whs {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2px 12px;
    margin: 0;
    padding: 0;
    list-style: none;
    button {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
      min-height: 30px;
      padding: 4px 10px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: inherit;
      font-size: 14px;
      text-align: left;
      cursor: pointer;
      &:hover {
        background: var(--ef-pale);
      }
    }
    span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    em {
      font-style: normal;
      font-variant-numeric: tabular-nums;
    }
    li.zero {
      color: var(--ef-faint);
    }
    li.on button {
      background: var(--ef-pale);
      color: var(--ef-blue);
      font-weight: 500;
    }
  }
  ul.ef-view__eq {
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 14px;
    li {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      padding: 6px 0;
      border-bottom: 1px solid var(--ef-line);
    }
    em {
      font-style: normal;
      color: var(--ef-muted);
      white-space: nowrap;
    }
  }
  .ef-mgr {
    margin-top: 28px;
  }

  @media (max-width: 989px) {
    place-items: start center;
    &__box {
      grid-template-columns: minmax(0, 1fr);
    }
    &__info {
      max-height: none;
      overflow: visible;
    }
  }
  @media (max-width: 576px) {
    padding: 0;
    &__box {
      min-height: 100%;
      border-radius: 0;
    }
    &__info {
      padding: 24px 20px 32px;
    }
    ul.ef-view__whs {
      grid-template-columns: minmax(0, 1fr);
    }
  }
}
</style>
