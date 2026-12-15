<script lang="ts" setup>
import { CH_MAT, chAges, chHookKits, chImg, chKits, chMm, chPath } from '~/utils/cleverhobby'

// AN «Коврик для резки»: возраст → три их набора ложатся на раскройный коврик в масштабе по размерам упаковки из паспорта.
// На CMS: возраст и размер упаковки уже есть в карточке товара; нужны только ~80 строк JS и сетка коврика CSS.
const age = ref(8)
const pick = ref(0)
const kits = computed(() => chHookKits(age.value))
const cur = computed(() => kits.value[pick.value] ?? kits.value[0])
const ageInfo = computed(() => chAges.find((a) => a.v === age.value)!)
const setAge = (v: number) => {
  age.value = v
  pick.value = 0
}
const pct = (v: number, of: number) => `${(v / of) * 100}%`
const ticksX = Array.from({ length: Math.floor((CH_MAT.w - 20) / 50) + 1 }, (_, i) => i * 5)
const ticksY = Array.from({ length: Math.floor((CH_MAT.h - 20) / 50) + 1 }, (_, i) => i * 5).slice(1)
</script>

<template>
  <section class="ch-wrap ch-sec ch-sec--first">
    <div class="ch-hook">
      <div class="ch-hook__text">
        <h1>Наборы для творчества, где <span>всё включено</span></h1>
        <p class="ch-hook__lead">
          В каждом наборе есть все материалы для готового изделия: картину сразу вешают на стену, открытку дарят, украшения носят. Производим в
          Москве с 2003 года.
        </p>
        <div class="ch-hook__ages" role="radiogroup" aria-label="Возраст ребёнка">
          <span class="ch-hook__label">Для детей</span>
          <button
            v-for="a in chAges"
            :key="a.v"
            type="button"
            role="radio"
            :aria-checked="age === a.v"
            class="ch-pill"
            :class="{ 'is-on': age === a.v }"
            :title="a.n"
            @click="setAge(a.v)"
          >
            {{ a.short }}
          </button>
        </div>
        <div class="ch-hook__go">
          <NuxtLink :to="chPath(`/catalog?age=${age}`)" class="ch-btn ch-btn--main">Смотреть {{ chKits(ageInfo.count) }} {{ ageInfo.short }}</NuxtLink>
          <NuxtLink :to="chPath('/opt')" class="ch-btn ch-btn--line">Прайс оптовикам</NuxtLink>
        </div>
      </div>

      <div class="ch-hook__work">
        <div class="ch-mat">
          <span v-for="t in ticksX" :key="`x${t}`" class="ch-mat__nx" :style="{ left: pct(t * 10, CH_MAT.w) }">{{ t || '' }}</span>
          <template v-for="t in ticksY" :key="`y${t}`">
            <!-- в высоту выбранной коробки цифры не ставим: там её размерная линия -->
            <span v-if="!cur || t * 10 < cur.y - 8 || t * 10 > cur.y + cur.h + 8" class="ch-mat__ny" :style="{ top: pct(t * 10, CH_MAT.h) }">{{ t }}</span>
          </template>
          <Transition name="ch-mat" mode="out-in">
            <div :key="age" class="ch-mat__layer">
              <button
                v-for="(k, i) in kits"
                :key="k.p.id"
                type="button"
                class="ch-mat__kit"
                :class="{ 'is-on': i === pick }"
                :style="{ left: pct(k.x, CH_MAT.w), top: pct(k.y, CH_MAT.h), width: pct(k.w, CH_MAT.w), height: pct(k.h, CH_MAT.h) }"
                :aria-label="`${k.p.n}, упаковка ${chMm(k.p.wh)}`"
                :aria-pressed="i === pick"
                @click="pick = i"
              >
                <img :src="chImg(k.p.img)" alt="" />
              </button>
              <template v-if="cur">
                <span
                  class="ch-mat__dw"
                  :style="{ left: pct(cur.x, CH_MAT.w), top: pct(cur.y + cur.h + 12, CH_MAT.h), width: pct(cur.w, CH_MAT.w) }"
                >
                  <b>{{ cur.w }}<span class="ch-mat__xh"> × {{ cur.h }}</span> мм</b>
                </span>
                <span
                  class="ch-mat__dh"
                  :style="{ left: pct(cur.x - 12, CH_MAT.w), top: pct(cur.y, CH_MAT.h), height: pct(cur.h, CH_MAT.h) }"
                >
                  <b>{{ cur.h }} мм</b>
                </span>
              </template>
            </div>
          </Transition>
        </div>

        <div v-if="cur" class="ch-pass" aria-live="polite">
          <div class="ch-pass__head">
            <small>{{ cur.p.art }}</small>
            <NuxtLink :to="chPath(`/nabor/${cur.p.id}`)" class="ch-pass__n">{{ cur.p.n }}</NuxtLink>
          </div>
          <dl class="ch-pass__facts">
            <div>
              <dt>Упаковка</dt>
              <dd>{{ chMm(cur.p.wh) }}</dd>
            </div>
            <div class="ch-pass__res">
              <dt>Изделие</dt>
              <dd :title="cur.p.res ?? ''">{{ cur.p.res || '—' }}</dd>
            </div>
            <div class="ch-pass__kit">
              <dt>В наборе</dt>
              <dd>{{ cur.p.kit || '—' }}</dd>
            </div>
          </dl>
          <NuxtLink :to="chPath(`/nabor/${cur.p.id}`)" class="ch-link ch-pass__more">Подробнее о наборе</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss">
.ch .ch-hook {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 56px;
  align-items: center;
  padding: 56px;
  border-radius: var(--ch-panel);
  background: var(--ch-pale);

  &__text h1 {
    font-size: clamp(38px, 3.6vw, 54px);
    span {
      color: var(--ch-berry);
    }
  }
  &__lead {
    margin-top: 20px;
    font-size: 18px;
    color: var(--ch-muted);
    max-width: 480px;
  }
  &__ages {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-top: 36px;
    .ch-pill {
      min-width: 56px;
      justify-content: center;
      font-size: 16px;
      font-weight: 600;
    }
  }
  &__label {
    margin-right: 6px;
    font-weight: 600;
  }
  &__go {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 32px;
  }
  &__work {
    display: grid;
    gap: 20px;
  }
}

/* раскройный коврик 56 × 36 см: сетка 1 см, каждая пятая линия ярче */
.ch .ch-mat {
  position: relative;
  aspect-ratio: 560 / 360;
  border-radius: 24px;
  background-color: #def1e3;
  background-image:
    linear-gradient(to right, rgba(31, 154, 76, 0.34) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(31, 154, 76, 0.34) 1px, transparent 1px),
    linear-gradient(to right, rgba(31, 154, 76, 0.14) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(31, 154, 76, 0.14) 1px, transparent 1px);
  background-size:
    calc(100% / 11.2) 100%,
    100% calc(100% / 7.2),
    calc(100% / 56) 100%,
    100% calc(100% / 36);
  overflow: hidden;

  &__nx,
  &__ny {
    position: absolute;
    font-size: 11px;
    font-weight: 600;
    color: #1d7a42;
    line-height: 1;
    pointer-events: none;
  }
  &__nx {
    top: 6px;
    margin-left: 4px;
  }
  &__ny {
    left: 6px;
    margin-top: 4px;
  }
  &__layer {
    position: absolute;
    inset: 0;
  }
  &__kit {
    position: absolute;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    transition: transform 0.2s;
    img {
      width: 100%;
      height: 100%;
      object-fit: fill;
      filter: drop-shadow(0 6px 10px rgba(16, 48, 30, 0.18));
    }
    &:hover {
      transform: translateY(-4px);
    }
    &.is-on img {
      filter: drop-shadow(0 10px 18px rgba(16, 48, 30, 0.3));
    }
    &:focus-visible {
      outline: 2px solid var(--ch-berry);
      outline-offset: 4px;
    }
  }
  /* размерные линии выбранной упаковки */
  &__dw,
  &__dh {
    position: absolute;
    pointer-events: none;
    color: var(--ch-berry);
    b {
      position: absolute;
      padding: 1px 7px;
      border-radius: 999px;
      background: var(--ch-berry);
      color: #fff;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
      line-height: 1.5;
    }
  }
  &__xh {
    display: none;
  }
  &__dw {
    height: 9px;
    border-left: 1.5px solid;
    border-right: 1.5px solid;
    background: linear-gradient(currentColor, currentColor) center / 100% 1.5px no-repeat;
    b {
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
    }
  }
  &__dh {
    width: 9px;
    margin-left: -4.5px;
    border-top: 1.5px solid;
    border-bottom: 1.5px solid;
    background: linear-gradient(currentColor, currentColor) center / 1.5px 100% no-repeat;
    b {
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%) rotate(-90deg);
    }
  }
}
.ch .ch-mat-enter-active,
.ch .ch-mat-leave-active {
  transition:
    opacity 0.22s,
    transform 0.22s;
}
.ch .ch-mat-enter-from {
  opacity: 0;
  transform: translateY(14px);
}
.ch .ch-mat-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.ch .ch-pass {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 12px 24px;
  align-items: start;
  padding: 22px 26px;
  border-radius: var(--ch-r);
  background: #fff;
  &__head {
    small {
      display: block;
      color: var(--ch-muted);
      font-size: 13px;
    }
  }
  /* постоянная высота при смене возраста: название в одну строку, размер изделия в одну, состав ровно в две */
  &__head {
    min-width: 0;
  }
  &__n {
    display: block;
    font-size: 18px;
    font-weight: 600;
    line-height: 1.3;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    &:hover {
      color: var(--ch-berry);
    }
  }
  &__more {
    font-size: 14px;
    white-space: nowrap;
    padding-top: 18px;
  }
  &__res {
    min-width: 0;
    flex: 1;
    dd {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
  &__facts {
    grid-column: 1 / -1;
    display: flex;
    flex-wrap: wrap;
    gap: 8px 28px;
    font-size: 14px;
    dt {
      color: var(--ch-muted);
    }
    dd {
      font-weight: 600;
    }
  }
  &__kit {
    flex-basis: 100%;
    dd {
      font-weight: 400;
      height: 3.1em;
      line-height: 1.55;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  }
}

@media (max-width: 1199px) {
  .ch .ch-hook {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
    padding: 48px;
    &__lead {
      max-width: 640px;
    }
  }
}
@media (max-width: 768px) {
  /* на телефоне коврик сразу под выбором возраста, кнопки — после паспорта */
  .ch .ch-hook {
    padding: 28px 16px 16px;
    border-radius: 24px;
    gap: 0;
    &__text {
      display: contents;
    }
    &__text h1 {
      order: 1;
      padding: 0 4px;
      font-size: 32px;
    }
    &__lead {
      display: none;
    }
    &__work {
      order: 3;
      margin-top: 18px;
      gap: 12px;
    }
    &__ages {
      order: 2;
      padding: 0 4px;
      margin-top: 20px;
      gap: 6px;
      .ch-pill {
        min-width: 0;
        flex: 1;
        padding: 0 8px;
        font-size: 15px;
      }
    }
    &__label {
      flex-basis: 100%;
      margin-bottom: 2px;
    }
    &__go {
      order: 4;
      margin-top: 16px;
      .ch-btn {
        flex: 1 1 100%;
      }
    }
  }
  .ch .ch-mat {
    border-radius: 16px;
    &__nx {
      font-size: 9px;
    }
    /* на узком коврике высота уходит в подпись под коробкой, чтобы не наезжать на упаковку */
    &__ny,
    &__dh {
      display: none;
    }
    &__xh {
      display: inline;
    }
    &__dw b,
    &__dh b {
      font-size: 10px;
      padding: 0 5px;
    }
  }
  .ch .ch-pass {
    grid-template-columns: minmax(0, 1fr);
    padding: 18px;
    &__more {
      padding-top: 0;
    }
  }
}
</style>
