<script lang="ts" setup>
// «Мерная ваза»: снимок вазы с сайта пасеки, мёд поднимается до выбранного веса, у отметки цена
const LV = [
  { k: '05', y: 77.25, x: 84 },
  { k: '1', y: 67.75, x: 90 },
  { k: '2', y: 51.5, x: 93 },
  { k: '3', y: 33.5, x: 90.5 },
]
const { add } = usePz()
const s = ref(2)
const w = ref(2)
const shown = ref(0)
const sort = computed(() => pzVase[s.value])
const p = computed(() => pzProduct(sort.value.id)!)
const src = (key: string, l: string) => `${PZ_IMG}vase/${key}-${l}.webp`
const visited = ref([2])
const last = computed(() => p.value.v.length - 1)
const perKg = (i: number) => p.value.v[i].price / [0.5, 1, 2, 3][i]

let timer: ReturnType<typeof setInterval> | undefined
const pour = () => {
  clearInterval(timer)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    shown.value = w.value
    return
  }
  timer = setInterval(() => {
    if (shown.value === w.value) return clearInterval(timer)
    shown.value += Math.sign(w.value - shown.value)
  }, 190)
}
const setW = (i: number) => {
  w.value = i
  pour()
}
const setS = (i: number) => {
  s.value = i
  if (!visited.value.includes(i)) visited.value = [...visited.value, i]
  if (w.value > last.value) setW(last.value)
  center()
}
// Лента сортов на телефоне: выбранный сорт по центру, видно, что по бокам есть ещё
const tape = ref<HTMLElement | null>(null)
const center = (smooth = true) => {
  const b = tape.value?.children[s.value] as HTMLElement | undefined
  if (!tape.value || !b) return
  tape.value.scrollTo({ left: b.offsetLeft - tape.value.offsetLeft - (tape.value.clientWidth - b.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' })
}
const warm = (i: number) => {
  if (!visited.value.includes(i)) visited.value = [...visited.value, i]
}
onMounted(() => {
  center(false)
  setTimeout(pour, 500)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section class="pz-vase">
    <div class="pz-wrap">
      <header class="pz-vase__head">
        <h1>Мёд с пасеки Букиных</h1>
        <p>Собираем у Хопёрского заповедника и на кочёвках. По Москве привезём завтра.</p>
      </header>

      <div class="pz-vase__grid">
        <div class="pz-vase__left">
          <div ref="tape" class="pz-vase__sorts" role="radiogroup" aria-label="Сорт мёда">
            <button v-for="(x, i) in pzVase" :key="x.id" type="button" role="radio" :aria-checked="i === s" :class="{ on: i === s }" @mouseenter="warm(i)" @click="setS(i)">{{ x.n }}</button>
          </div>
          <p class="pz-vase__taste">{{ p.taste }}. {{ p.region }}, урожай {{ p.year }} года.</p>
        </div>

        <div class="pz-vase__stage">
          <template v-for="i in visited" :key="pzVase[i].key">
            <img
              v-for="(l, k) in LV.slice(0, pzProduct(pzVase[i].id)!.v.length)"
              :key="l.k"
              :src="src(pzVase[i].key, l.k)"
              :class="{ on: i === s && k === shown }"
              :alt="i === s && k === shown ? `${p.n} в стеклянной вазе` : ''"
              width="880"
              height="800"
            />
          </template>
          <span v-for="(v, i) in p.v" :key="v.n" class="pz-vase__line" :class="{ on: i === w }" :style="{ top: `${LV[i].y}%`, left: `${LV[i].x}%` }" />
        </div>

        <div class="pz-vase__scale">
          <div class="pz-vase__marks" role="radiogroup" aria-label="Вес">
            <button v-for="(v, i) in p.v" :key="v.n" type="button" role="radio" :aria-checked="i === w" :class="{ on: i === w }" :style="{ '--y': `${LV[i].y}%` }" @click="setW(i)">
              <b>{{ v.n }}</b><span>{{ pzRub(v.price) }}</span><small v-if="i !== 1">{{ pzRub(perKg(i)) }} за кг</small>
            </button>
          </div>
          <button type="button" class="pz-btn pz-btn--main pz-vase__add" @click="add(p, w)">В корзину, {{ pzRub(p.v[w].price) }}</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss">
.pz .pz-vase {
  padding: 56px 0 64px;
  background: var(--pz-pale);
}
.pz .pz-vase__head {
  text-align: center;
  h1 {
    font-size: clamp(38px, 5vw, 76px);
    letter-spacing: -0.03em;
  }
  p {
    max-width: 64ch;
    margin: 16px auto 0;
    font-size: 20px;
    color: var(--pz-muted);
    text-wrap: balance;
  }
}
.pz .pz-vase__grid {
  --h: clamp(400px, calc(100vh - 430px), 560px);
  display: grid;
  grid-template-columns: minmax(0, 1fr) calc(var(--h) * 1.1) minmax(0, 1fr);
  gap: 32px;
  align-items: center;
  margin-top: 20px;
}
.pz .pz-vase__sorts {
  display: grid;
  justify-items: start;
  button {
    padding: 7px 0;
    font-size: clamp(24px, 2.1vw, 32px);
    line-height: 1.2;
    letter-spacing: -0.015em;
    color: #8d8493;
    text-align: left;
    transition: color 0.2s;
    &:hover {
      color: var(--pz-ink);
    }
    &.on {
      color: var(--pz-main);
    }
  }
}
.pz .pz-vase__taste {
  max-width: 34ch;
  min-height: 4.5em;
  margin-top: 22px;
  color: var(--pz-muted);
}
.pz .pz-vase__stage {
  position: relative;
  aspect-ratio: 880 / 800;
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    transition: opacity 0.2s 0.18s;
    &.on {
      z-index: 1;
      opacity: 1;
      transition: opacity 0.2s;
    }
  }
}
.pz .pz-vase__line {
  position: absolute;
  z-index: 2;
  right: -24px;
  height: 1px;
  background: #b9aebf;
  transition: background 0.2s;
  &.on {
    height: 2px;
    margin-top: -0.5px;
    background: var(--pz-main);
  }
}
.pz .pz-vase__scale {
  position: relative;
  height: var(--h);
}
.pz .pz-vase__marks button {
  position: absolute;
  top: var(--y);
  left: 0;
  display: grid;
  grid-template-columns: 78px 88px auto;
  align-items: baseline;
  min-height: 44px;
  padding: 7px 0;
  transform: translateY(-50%);
  font-size: 22px;
  white-space: nowrap;
  text-align: left;
  b {
    font-weight: 500;
  }
  small {
    font-size: 16px;
    color: var(--pz-muted);
  }
  &:hover,
  &.on {
    color: var(--pz-main);
  }
}
.pz .pz-vase__add {
  position: absolute;
  left: 0;
  bottom: 0;
  min-width: 240px;
}

@media (max-width: 1199px) {
  .pz .pz-vase__grid {
    --h: 400px;
    gap: 24px;
  }
  .pz .pz-vase__marks button {
    grid-template-columns: 64px 80px;
    font-size: 19px;
    small {
      display: none;
    }
  }
}
@media (max-width: 989px) {
  .pz .pz-vase {
    padding: 32px 0 40px;
  }
  .pz .pz-vase__grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
    margin-top: 18px;
  }
  .pz .pz-vase__left {
    display: contents;
  }
  .pz .pz-vase__sorts {
    display: flex;
    gap: 22px;
    margin: 0 -20px;
    padding: 0 20px;
    overflow-x: auto;
    scrollbar-width: none;
    button {
      flex: none;
      min-height: 44px;
      font-size: 20px;
      white-space: nowrap;
    }
  }
  .pz .pz-vase__stage {
    width: min(100%, 420px, 32vh);
    margin: 2px auto 0;
  }
  .pz .pz-vase__line {
    display: none;
  }
  .pz .pz-vase__scale {
    height: auto;
    margin-top: 10px;
  }
  .pz .pz-vase__marks {
    display: flex;
    gap: 6px;
    button {
      position: static;
      flex: 1;
      display: grid;
      grid-template-columns: auto;
      justify-items: center;
      min-width: 0;
      padding: 9px 2px;
      border-radius: 20px;
      transform: none;
      font-size: 18px;
      line-height: 1.25;
      span {
        font-size: 16px;
      }
      &.on {
        background: #fff;
      }
    }
  }
  .pz .pz-vase__add {
    position: static;
    width: 100%;
    margin-top: 14px;
  }
  .pz .pz-vase__taste {
    order: 3;
    max-width: none;
    min-height: 3em;
    margin-top: 16px;
    text-align: center;
  }
}
@media (max-width: 768px) {
  .pz .pz-vase {
    padding-top: 24px;
  }
  .pz .pz-vase__grid {
    margin-top: 10px;
  }
  .pz .pz-vase__head {
    text-align: left;
    p {
      margin: 12px 0 0;
      font-size: 17px;
      text-wrap: wrap;
    }
  }
}
</style>
