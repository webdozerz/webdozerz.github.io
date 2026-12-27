<script lang="ts" setup>
// Циферблат из логотипа: круг — срок учёбы, дуга — учебный год (10 месяцев), просвет — летние каникулы (2 месяца).
import { STC_START } from '~/utils/startCollege'
import type { StcBase, StcSpec } from '~/utils/startCollege'

const props = defineProps<{ spec: StcSpec; base: StcBase }>()
const R = 262
const DOT = 196
const years = computed(() => props.spec.years[props.base])
const colors: Record<number, string[]> = {
  2: ['#ff7000', '#5d7e17'],
  3: ['#ff7000', '#ffd200', '#5d7e17'],
  4: ['#ff7000', '#ffa700', '#ffd200', '#5d7e17'],
}
const at = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180
  return [(300 + r * Math.cos(a)).toFixed(1), (300 + r * Math.sin(a)).toFixed(1)]
}
const arcs = computed(() => {
  const n = years.value
  const step = 360 / n
  const cap = 3
  return Array.from({ length: n }, (_, i) => {
    const from = i * step + cap + step / 12
    const to = i * step + (step * 11) / 12 - cap
    const [x1, y1] = at(from, R)
    const [x2, y2] = at(to, R)
    const [cx, cy] = at((from + to) / 2, DOT)
    return { d: `M${x1} ${y1}A${R} ${R} 0 ${to - from > 180 ? 1 : 0} 1 ${x2} ${y2}`, cx, cy, color: colors[n][i], n: i + 1 }
  })
})
const end = computed(() => STC_START + years.value)
const label = computed(() => `Учёба с сентября ${STC_START} по июнь ${end.value}, ${years.value} курса. Квалификация: ${props.spec.who}`)
</script>

<template>
  <figure class="stc-dial">
    <div class="stc-dial__box" role="img" :aria-label="label">
      <svg viewBox="0 0 600 600" fill="none">
        <g :key="years">
          <g v-for="(a, i) in arcs" :key="a.n" class="stc-dial__year" :style="{ '--i': i }">
            <path :d="a.d" :stroke="a.color" stroke-width="22" stroke-linecap="round" pathLength="1" />
            <circle :cx="a.cx" :cy="a.cy" r="27" :fill="a.color" />
            <text :x="a.cx" :y="a.cy" dy="8.500" text-anchor="middle" :fill="a.n === years ? '#fff' : '#17192a'">{{ a.n }}</text>
          </g>
        </g>
      </svg>
      <div class="stc-dial__mid">
        <span>Диплом в июне</span>
        <b>{{ end }}</b>
        <p>{{ spec.who }}</p>
      </div>
    </div>
    <figcaption>Начало в сентябре {{ STC_START }}, каждая дуга это один курс</figcaption>
  </figure>
</template>

<style lang="scss">
.stc-dial {
  margin: 0;

  &__box {
    position: relative;
    container-type: inline-size;
    aspect-ratio: 1;
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  text {
    font: 600 25px 'TikTok Sans', sans-serif;
  }

  &__year path {
    stroke-dasharray: 1 2;
    animation: stc-arc 0.55s calc(var(--i) * 0.16s) cubic-bezier(0.3, 0, 0.2, 1) both;
  }

  &__year circle,
  &__year text {
    transform-box: fill-box;
    transform-origin: center;
    animation: stc-dot 0.3s calc(var(--i) * 0.16s + 0.2s) ease-out both;
  }

  &__mid {
    position: absolute;
    inset: 26%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;

    span {
      font-size: clamp(14px, 3.2cqi, 18px);
      color: var(--stc-mute);
    }

    b {
      font-size: 15cqi;
      font-weight: 600;
      line-height: 1;
      letter-spacing: -0.03em;
      font-variant-numeric: tabular-nums;
    }

    p {
      max-width: 40cqi;
      min-height: 3.9em; // три строки: год в центре не сдвигается от длины квалификации
      margin-top: 2cqi;
      font-size: clamp(13px, 3.1cqi, 17px);
      line-height: 1.3;
    }
  }

  figcaption {
    text-wrap: balance;
    margin-top: 16px;
    font-size: 14px;
    color: var(--stc-mute);
    text-align: center;
  }
}

@keyframes stc-arc {
  from {
    stroke-dashoffset: 1;
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes stc-dot {
  from {
    opacity: 0;
    transform: scale(0.4);
  }
}

@media (prefers-reduced-motion: reduce) {
  .stc-dial__year * {
    animation: none !important;
  }
}

@media (max-width: 576px) {
  .stc-dial__mid p {
    min-height: 5.2em;
  }
}
</style>
