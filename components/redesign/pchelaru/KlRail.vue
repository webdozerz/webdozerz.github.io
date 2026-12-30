<script lang="ts" setup>
// Прививочная рамка: четыре стадии одной матки, каждая — отдельный товар магазина.
// На CMS: пять картинок и один скрипт с переключением, цены из карточек.
import { klPath, klPic, klProduct, klRub, klStages } from '~/utils/pchelaru'
import { useKlCart } from '~/composables/usePchelaru'

const { add } = useKlCart()
const on = ref(1)
const swing = ref(-1)
const row = ref<HTMLElement | null>(null)
const stages = klStages.map((s) => ({ ...s, p: klProduct(s.id)! }))
const cur = computed(() => stages[on.value])

const pick = (i: number, scroll = true) => {
  on.value = i
  swing.value = -1
  requestAnimationFrame(() => (swing.value = i))
  const el = row.value
  if (scroll && el && el.scrollWidth > el.clientWidth + 4) {
    const c = el.children[i] as HTMLElement
    el.scrollTo({ left: c.offsetLeft - (el.clientWidth - c.offsetWidth) / 2, behavior: 'smooth' })
  }
}
// На телефоне рамка листается пальцем: выбрана та ячейка, что оказалась в середине
let t: ReturnType<typeof setTimeout> | undefined
const onScroll = () => {
  clearTimeout(t)
  t = setTimeout(() => {
    const el = row.value
    if (!el || el.scrollWidth <= el.clientWidth + 4) return
    const mid = el.scrollLeft + el.clientWidth / 2
    let best = 0
    for (let i = 0; i < el.children.length; i++) {
      const c = el.children[i] as HTMLElement
      const b = el.children[best] as HTMLElement
      if (Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) < Math.abs(b.offsetLeft + b.offsetWidth / 2 - mid)) best = i
    }
    if (best !== on.value) pick(best, false)
  }, 90)
}
const key = (e: KeyboardEvent, i: number) => {
  const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
  if (!d) return
  e.preventDefault()
  const n = (i + d + stages.length) % stages.length
  pick(n)
  ;(row.value?.children[n] as HTMLElement)?.focus({ preventScroll: true })
}
onMounted(() => {
  const el = row.value
  const c = el?.children[on.value] as HTMLElement | undefined
  if (el && c && el.scrollWidth > el.clientWidth + 4) el.scrollLeft = c.offsetLeft - (el.clientWidth - c.offsetWidth) / 2
})
onBeforeUnmount(() => clearTimeout(t))
</script>

<template>
  <div class="kl-rail">
    <div class="kl-rail__bar" />
    <div ref="row" class="kl-rail__row" role="tablist" aria-label="Стадии матки" @scroll.passive="onScroll">
      <button
        v-for="(s, i) in stages"
        :id="`kl-stage-${i}`"
        :key="s.id"
        type="button"
        role="tab"
        class="kl-rail__item"
        :class="{ on: on === i, swing: swing === i }"
        :aria-selected="on === i"
        aria-controls="kl-stage"
        :tabindex="on === i ? 0 : -1"
        @click="pick(i)"
        @keydown="key($event, i)"
      >
        <img :src="klPic(s.pic)" :alt="s.n" width="900" height="900" />
        <span class="kl-rail__when">{{ s.when }}</span>
        <span class="kl-rail__name">{{ s.n }}</span>
      </button>
    </div>
    <div class="kl-wrap">
      <div id="kl-stage" class="kl-rail__panel" role="tabpanel" :aria-labelledby="`kl-stage-${on}`">
        <p class="kl-rail__text">{{ cur.text }}</p>
        <p class="kl-rail__price"><b>{{ klRub(cur.p.price) }}</b><span>{{ cur.p.unit }}</span></p>
        <button type="button" class="kl-btn kl-btn--main" @click="add(cur.p)">В корзину</button>
        <NuxtLink :to="klPath(`/product/${cur.id}`)" class="kl-btn kl-btn--soft">Подробнее</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.kl {
  .kl-rail {
    position: relative;
  }
  .kl-rail__bar {
    height: 46px;
    background: url('/redesign/pchelaru/r/bar.webp') center / auto 100% repeat-x;
  }
  .kl-rail__row {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    max-width: 1360px;
    margin: 0 auto;
    padding: 0 32px;
  }
  .kl-rail__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 0 20px;
    border: 0;
    background: none;
    text-align: center;
    cursor: pointer;
    img {
      width: min(100%, 310px);
      height: auto;
      margin-top: -27px;
      margin-bottom: -18px;
      transform-origin: 50% 8%;
      pointer-events: none;
    }
    &:focus-visible {
      outline-offset: -4px;
      border-radius: 20px;
    }
  }
  .kl-rail__item.swing img {
    animation: kl-swing 1.5s ease-out;
  }
  .kl-rail__when {
    color: var(--kl-muted);
  }
  .kl-rail__name {
    position: relative;
    margin-top: 2px;
    padding-bottom: 10px;
    font-size: 22px;
    font-weight: 500;
    line-height: 1.25;
    letter-spacing: -0.015em;
    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 3px;
      border-radius: 3px;
      background: transparent;
      transition: background 0.2s;
    }
  }
  .kl-rail__item:hover .kl-rail__name {
    color: var(--kl-main);
  }
  .kl-rail__item.on .kl-rail__name::after {
    background: var(--kl-main);
  }
  .kl-rail__panel {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto auto;
    align-items: center;
    gap: 12px;
    min-height: 112px;
    padding: 24px 32px;
    border-radius: var(--kl-r);
    background: #fff;
  }
  .kl-rail__text {
    max-width: 62ch;
    padding-right: 24px;
    font-size: 17px;
  }
  .kl-rail__price {
    display: grid;
    min-width: 116px;
    margin-right: 12px;
    text-align: right;
    b {
      font-size: 26px;
      line-height: 1.15;
    }
    span {
      font-size: 14px;
      color: var(--kl-muted);
    }
  }
}
@keyframes kl-swing {
  0% {
    transform: rotate(0);
  }
  18% {
    transform: rotate(3.4deg);
  }
  42% {
    transform: rotate(-2.3deg);
  }
  64% {
    transform: rotate(1.2deg);
  }
  84% {
    transform: rotate(-0.5deg);
  }
  100% {
    transform: rotate(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .kl .kl-rail__item.swing img {
    animation: none;
  }
}
@media (max-width: 1199px) {
  .kl {
    .kl-rail__panel {
      grid-template-columns: minmax(0, 1fr) auto auto;
    }
    .kl-rail__text {
      grid-column: 1 / -1;
      padding-right: 0;
    }
    .kl-rail__price {
      margin-right: auto;
      text-align: left;
    }
  }
}
@media (max-width: 768px) {
  .kl {
    .kl-rail__bar {
      height: 34px;
    }
    .kl-rail__row {
      display: flex;
      padding: 0 24vw;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
      /* рамка чуть выше ячеек, чтобы края картинок не резались при прокрутке */
      margin-top: -34px;
      padding-top: 34px;
      &::-webkit-scrollbar {
        display: none;
      }
    }
    .kl-rail__item {
      flex: 0 0 52vw;
      padding-bottom: 14px;
      scroll-snap-align: center;
      img {
        width: 52vw;
        margin-top: -4.3vw;
        margin-bottom: -10px;
      }
    }
    .kl-rail__panel {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 16px 8px;
      min-height: 238px;
      align-content: space-between;
      padding: 20px;
    }
    .kl-rail__text {
      font-size: 16px;
      line-height: 1.45;
    }
    .kl-rail__price {
      grid-column: 1 / -1;
      display: flex;
      align-items: baseline;
      gap: 8px;
    }
    .kl-rail__panel .kl-btn {
      padding: 0 10px;
    }
  }
}
</style>
