<script lang="ts" setup>
// Первый экран AM «Хостел на N мест»: число мест, ярусы, модель и размер их товарами → ряд кроватей схемой, сумма и цена за место.
// На CMS: товары раздела «Для хостелов» + ~80 строк JS; от 10 шт. — их «индивидуальная система скидок» (заявка на звонок).
import { mgAsset, mgHookModels, mgModelShort, mgModelSizes, mgPath, mgPlural, mgRub } from '~/utils/mbgreen'
import { useMgShop, useMgUi } from '~/composables/useMbgreen'
import MgIcon from '~/components/redesign/mbgreen/MgIcon.vue'

const shop = useMgShop()
const ui = useMgUi()

const places = ref(24)
const tiers = ref(2)
const model = ref(mgHookModels(2)[0])
const size = ref('80×190')
const models = computed(() => mgHookModels(tiers.value))
const sizes = computed(() => mgModelSizes(model.value))
const product = computed(() => sizes.value.find((p) => p.size === size.value) ?? sizes.value[0])

watch(tiers, (t) => {
  model.value = mgHookModels(t)[0]
})
watch(model, () => {
  if (!sizes.value.some((p) => p.size === size.value)) size.value = sizes.value.find((p) => p.size === '80×190')?.size ?? sizes.value[0].size
})

const setPlaces = (v: number) => {
  places.value = Math.max(1, Math.min(200, Math.round(v) || 1))
}
const beds = computed(() => Math.ceil(places.value / tiers.value))
const sum = computed(() => beds.value * product.value.price)
const perPlace = computed(() => Math.round(product.value.price / tiers.value))
const spare = computed(() => beds.value * tiers.value - places.value)
// Схема — 10 × 3 кровати; если больше, последняя клетка — «+N», чтобы блок не менял высоту
const drawn = computed(() => (beds.value > 30 ? 29 : beds.value))
// Колонок столько, чтобы схема поместилась в рамку постоянной высоты: 1 ряд крупно, 2 ряда, 3 ряда мелко
const cols = computed(() => (drawn.value <= 6 ? 6 : drawn.value <= 14 ? 7 : 10))

const added = ref(false)
const buy = () => {
  shop.add(product.value, beds.value)
  added.value = true
  setTimeout(() => (added.value = false), 2200)
}
const tierNames = [
  { v: 1, n: '1 ярус' },
  { v: 2, n: '2 яруса' },
  { v: 3, n: '3 яруса' },
]
// Боковой вид кровати: стойки, лестница и матрас на каждом ярусе
const tierY = (i: number, t: number) => 52 - 10 - i * (t === 3 ? 13 : 17)
</script>

<template>
  <section class="mg-hook">
    <div class="mg-wrap">
      <div class="mg-hook__panel">
        <div class="mg-hook__head">
          <h1>Двухъярусные кровати <span>от производителя</span></h1>
          <p>
            Мебель из массива архангельской сосны для хостелов, гостиниц и дома. Склад и самовывоз в Москве, гарантия 12 месяцев.
          </p>
        </div>

        <div class="mg-hook__board">
          <div class="mg-hook__ctrl">
            <div class="mg-hook__field">
              <h2 class="mg-hook__q">Сколько спальных мест в хостеле?</h2>
              <div class="mg-hook__places">
                <button type="button" aria-label="Меньше мест" @click="setPlaces(places - 1)"><MgIcon name="minus" /></button>
                <input :value="places" inputmode="numeric" aria-label="Спальных мест" @change="setPlaces(Number(($event.target as HTMLInputElement).value))" />
                <button type="button" aria-label="Больше мест" @click="setPlaces(places + 1)"><MgIcon name="plus" /></button>
                <span>{{ mgPlural(places, 'место', 'места', 'мест') }}</span>
              </div>
            </div>
            <div class="mg-hook__field">
              <span class="mg-hook__label">Кровати</span>
              <div class="mg-hook__tiers" role="radiogroup" aria-label="Ярусов">
                <button v-for="t in tierNames" :key="t.v" type="button" role="radio" :aria-checked="tiers === t.v" :class="{ 'is-on': tiers === t.v }" @click="tiers = t.v">
                  <svg viewBox="0 0 40 52" aria-hidden="true">
                    <path class="mg-hook__frame" :d="`M3 50V${tierY(t.v - 1, t.v) - 9}M37 50V${tierY(t.v - 1, t.v) - 9}`" />
                    <g v-for="i in t.v" :key="i">
                      <rect class="mg-hook__bunk" x="5" :y="tierY(i - 1, t.v) - 5" width="30" height="5" rx="2" />
                      <path class="mg-hook__frame" :d="`M3 ${tierY(i - 1, t.v)}H37`" />
                    </g>
                  </svg>
                  {{ t.n }}
                </button>
              </div>
            </div>
            <div class="mg-hook__field">
              <span class="mg-hook__label">Спальное место, см</span>
              <div class="mg-hook__sizes" role="radiogroup" aria-label="Спальное место">
                <button v-for="p in sizes" :key="p.id" type="button" role="radio" :aria-checked="size === p.size" :class="{ 'is-on': size === p.size }" @click="size = p.size">
                  {{ p.size }}
                </button>
              </div>
            </div>
          </div>

          <div class="mg-hook__scene">
            <div class="mg-hook__look">
              <NuxtLink :to="mgPath(`/product/${product.id}`)" class="mg-hook__photo">
                <img :src="mgAsset(product.img)" :alt="product.n" width="640" height="640" />
              </NuxtLink>
              <div class="mg-hook__models" role="radiogroup" aria-label="Модель">
                <button
                  v-for="m in models"
                  :key="m"
                  type="button"
                  role="radio"
                  :aria-checked="model === m"
                  :class="{ 'is-on': model === m }"
                  @click="model = m"
                >
                  <img :src="mgAsset(mgModelSizes(m)[0].img)" alt="" width="64" height="64" loading="lazy" />
                  <span>{{ mgModelShort(m) }}</span>
                </button>
              </div>
            </div>
            <div class="mg-hook__room" :style="{ '--cols': cols }" :aria-label="`${beds} ${mgPlural(beds, 'кровать', 'кровати', 'кроватей')}`">
              <svg v-for="b in drawn" :key="b" viewBox="0 0 40 52" aria-hidden="true">
                <path class="mg-hook__frame" :d="`M3 ${52 - 2}V${tierY(tiers - 1, tiers) - 9}M37 ${52 - 2}V${tierY(tiers - 1, tiers) - 9}`" />
                <g v-for="i in tiers" :key="i">
                  <rect
                    class="mg-hook__bunk"
                    :class="{ 'is-free': (b - 1) * tiers + i > places }"
                    x="5"
                    :y="tierY(i - 1, tiers) - 5"
                    width="30"
                    height="5"
                    rx="2"
                  />
                  <path class="mg-hook__frame" :d="`M3 ${tierY(i - 1, tiers)}H37`" />
                </g>
              </svg>
              <span v-if="beds > drawn" class="mg-hook__more">+{{ beds - drawn }}</span>
            </div>
            <div class="mg-hook__sum">
              <div class="mg-hook__total">
                <span>
                  {{ beds }} {{ mgPlural(beds, 'кровать', 'кровати', 'кроватей') }} «{{ mgModelShort(model) }}» {{ product.size.replace('×', ' × ') }}
                  <template v-if="spare"> · {{ spare }} {{ mgPlural(spare, 'место', 'места', 'мест') }} про запас</template>
                </span>
                <b>{{ mgRub(sum) }}</b>
                <small>{{ mgRub(product.price) }} за кровать<template v-if="tiers > 1"> · {{ mgRub(perPlace) }} за место</template></small>
              </div>
              <div class="mg-hook__btns">
                <button type="button" class="mg-btn mg-btn--main" @click="buy">
                  {{ added ? 'Добавлено' : `В корзину · ${beds} шт.` }}
                </button>
                <button v-if="beds >= 10" type="button" class="mg-btn mg-btn--line" @click="ui.call.value = 'sale'">Узнать скидку от 10 шт.</button>
                <NuxtLink v-else :to="mgPath(`/product/${product.id}`)" class="mg-btn mg-btn--line">Подробнее о модели</NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss">
.mg .mg-hook {
  padding-top: 24px;

  &__panel {
    background: var(--mg-pale);
    border-radius: var(--mg-panel);
    padding: 40px 44px 44px;
  }
  &__head {
    display: grid;
    grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);
    gap: 48px;
    align-items: end;
    margin-bottom: 28px;

    h1 {
      font-size: clamp(32px, 3.4vw, 46px);
      line-height: 1.08;
      span {
        color: var(--mg-green);
      }
    }
    p {
      font-size: 16px;
      line-height: 1.55;
      color: var(--mg-muted);
      max-width: 400px;
    }
  }
  &__board {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.3fr);
    background: #fff;
    border-radius: 24px;
    overflow: hidden;
  }
  &__ctrl {
    padding: 28px 32px 32px;
    display: grid;
    gap: 22px;
    align-content: space-between;
    border-right: 1px solid var(--mg-line);
  }
  &__q {
    font-size: 20px;
    line-height: 1.3;
  }
  &__field {
    display: grid;
    gap: 10px;
    min-width: 0;
  }
  &__label {
    font-size: 13px;
    color: var(--mg-muted);
  }
  &__places {
    display: flex;
    align-items: center;
    gap: 8px;

    button {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 1px solid var(--mg-line);
      background: #fff;
      color: var(--mg-ink);
      display: grid;
      place-items: center;
      cursor: pointer;
      flex: none;
      &:hover {
        border-color: var(--mg-green);
        color: var(--mg-green);
      }
      .mg-icon {
        width: 20px;
        height: 20px;
      }
    }
    input {
      width: 3.4ch;
      font: inherit;
      font-size: 44px;
      font-weight: 500;
      text-align: center;
      border: 0;
      background: none;
      color: var(--mg-ink);
      font-variant-numeric: tabular-nums;
      padding: 0;
      &:focus {
        outline: none;
        color: var(--mg-green);
      }
    }
    span {
      margin-left: 4px;
      font-size: 16px;
      color: var(--mg-muted);
    }
  }
  &__tiers {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;

    button {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      height: 56px;
      padding: 0 10px;
      border: 1px solid var(--mg-line);
      border-radius: var(--mg-s);
      background: #fff;
      color: var(--mg-ink);
      font: inherit;
      font-size: 15px;
      white-space: nowrap;
      cursor: pointer;
      transition: border-color 0.2s, background 0.2s;
      &:hover {
        border-color: var(--mg-green);
      }
      &.is-on {
        border-color: var(--mg-green);
        background: var(--mg-pale);
        box-shadow: inset 0 0 0 1px var(--mg-green);
      }
    }
    svg {
      width: 26px;
      height: 34px;
      flex: none;
    }
    .mg-hook__frame {
      stroke-width: 3;
    }
    button:not(.is-on) .mg-hook__bunk {
      fill: var(--mg-muted);
    }
  }
  &__sizes {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    grid-auto-rows: 42px;
    gap: 8px;
    // 9 размеров — максимум у моделей зацепки: место под два ряда держим всегда
    min-height: calc(42px * 2 + 8px);
    align-content: start;

    button {
      padding: 0;
      border: 1px solid var(--mg-line);
      border-radius: var(--mg-s);
      background: #fff;
      color: var(--mg-ink);
      font: inherit;
      font-size: 14px;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      cursor: pointer;
      transition: border-color 0.2s, background 0.2s;
      &:hover {
        border-color: var(--mg-green);
      }
      &.is-on {
        border-color: var(--mg-green);
        background: var(--mg-pale);
        box-shadow: inset 0 0 0 1px var(--mg-green);
      }
    }
  }
  &__look {
    grid-area: photo;
    display: grid;
    grid-template-rows: 1fr auto;
    gap: 14px;
    min-width: 0;
  }
  &__models {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;

    button {
      display: grid;
      justify-items: center;
      gap: 4px;
      padding: 6px 4px 8px;
      border: 1px solid var(--mg-line);
      border-radius: var(--mg-s);
      background: #fff;
      color: var(--mg-ink);
      font: inherit;
      font-size: 13px;
      line-height: 1.25;
      text-align: center;
      cursor: pointer;
      transition: border-color 0.2s;
      &:hover {
        border-color: var(--mg-green);
      }
      &.is-on {
        border-color: var(--mg-green);
        box-shadow: inset 0 0 0 1px var(--mg-green);
      }
    }
    img {
      width: 56px;
      height: 56px;
      object-fit: contain;
    }
    span {
      display: flex;
      align-items: center;
      min-height: 2.5em;
    }
  }
  &__scene {
    display: grid;
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1fr);
    grid-template-areas: 'photo room' 'photo sum';
    grid-template-rows: 1fr auto;
    padding: 32px;
    gap: 20px 28px;
    min-width: 0;
  }
  &__photo {
    position: relative;
    display: block;
    min-height: 260px;

    img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }
  &__room {
    grid-area: room;
    display: grid;
    grid-template-columns: repeat(var(--cols, 10), minmax(0, 1fr));
    align-content: start;
    align-items: end;
    gap: 8px 6px;
    // Высота под три ряда схемы при любом числе мест
    aspect-ratio: 2.6;
    overflow: hidden;

    svg {
      width: 100%;
      height: auto;
      aspect-ratio: 40 / 52;
    }
  }
  &__frame {
    stroke: var(--mg-wood);
    stroke-width: 2.4;
    stroke-linecap: round;
    fill: none;
  }
  &__bunk {
    fill: var(--mg-green);
    transition: fill 0.2s;
    &.is-free {
      fill: var(--mg-line);
    }
  }
  &__more {
    align-self: center;
    font-size: 13px;
    color: var(--mg-muted);
    white-space: nowrap;
  }
  &__sum {
    grid-area: sum;
    display: grid;
    gap: 18px;
    align-self: end;
    padding-top: 18px;
    border-top: 1px solid var(--mg-line);
  }
  &__total {
    display: grid;
    gap: 4px;
    min-width: 0;

    span {
      font-size: 15px;
      line-height: 1.4;
      color: var(--mg-ink);
      // Две строки под название и «места про запас» всегда — сумма не скачет
      min-height: 2.8em;
      align-content: end;
    }
    b {
      font-size: 36px;
      font-weight: 700;
      line-height: 1.1;
      font-variant-numeric: tabular-nums;
    }
    small {
      font-size: 13px;
      color: var(--mg-muted);
    }
  }
  &__btns {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  @media (max-width: 1199px) {
    &__panel {
      padding: 36px;
    }
    &__board {
      grid-template-columns: minmax(0, 1fr);
    }
    &__ctrl {
      border-right: 0;
      border-bottom: 1px solid var(--mg-line);
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (max-width: 768px) {
    padding-top: 12px;
    &__panel {
      padding: 24px 16px 16px;
      border-radius: 24px;
    }
    &__head {
      grid-template-columns: minmax(0, 1fr);
      gap: 12px;
      margin-bottom: 20px;
      p {
        font-size: 15px;
      }
    }
    &__board {
      display: flex;
      flex-direction: column;
      border-radius: 18px;
    }
    // Схема и фото — первыми, чтобы кровать была видна на первом экране
    &__scene {
      display: contents;
    }
    &__look {
      order: 1;
      margin: 18px 18px 0;
    }
    &__photo {
      height: 200px;
      min-height: 0;
    }
    &__room {
      order: 2;
      margin: 0 18px;
    }
    &__sizes {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      min-height: calc(42px * 3 + 16px);
    }
    &__ctrl {
      order: 3;
      grid-template-columns: minmax(0, 1fr);
      padding: 20px 18px;
      gap: 18px;
      border-bottom: 0;
      border-top: 1px solid var(--mg-line);
      h2 {
        font-size: 20px;
      }
    }
    &__sum {
      order: 4;
      padding: 18px;
      border-top: 1px solid var(--mg-line);
    }
    &__places input {
      font-size: 36px;
    }
    &__total b {
      font-size: 30px;
    }
    &__btns {
      width: 100%;
      .mg-btn {
        flex: 1 1 100%;
      }
    }
  }
}
</style>
