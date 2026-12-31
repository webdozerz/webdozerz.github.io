<script setup lang="ts">
import type { FilmPlayer } from '~/lib/home-film'

// Первый экран — живая 3D-сцена: один предмет проходит пять экранов, положение задаёт прокрутка.
// Сцену рисует видеокарта (lib/home-film/, three.js), код и картинки экранов грузятся после первой отрисовки страницы.
// До этого, без WebGL и при «уменьшении движения» показываем готовые картинки: scripts/home-film/posters.mjs.

const STEPS = 5

const { t } = useLocale()
const { stats } = useProfile()
const { scrollTo, paletteOpen, terminalOpen } = useHomeUi()

const scenes = [
  {
    title: t('Экран — только верхний слой', 'The screen is just the top layer'),
    text: t('Под ним UI-кит, состояние и данные, API и realtime. Всё это собрано в моём Starter Kit: новый проект стартует с готовой архитектурой.',
      'Underneath are the UI kit, state and data, API and real-time. It all comes together in my Starter Kit, so a new project starts with its architecture in place.'),
    stat: stats[3],
  },
  {
    title: t('Торговые терминалы', 'Trading terminals'),
    text: t('Стакан, сделки и график обновляются в реальном времени, а суммы ордеров считаются без ошибок округления.',
      'The order book, trades and chart update in real time, and order amounts are calculated without rounding errors.'),
    stat: stats[2],
    link: { id: 'experience', label: t('Посмотреть опыт', 'See my experience') },
  },
  {
    title: 'Telegram Mini Apps',
    text: t('Приложения, которые открываются прямо в чате: без установки и отдельной регистрации.',
      'Apps that open right inside a chat, with nothing to install and no separate sign-up.'),
    stat: stats[1],
    link: { id: 'projects', label: t('Посмотреть проекты', 'See my projects') },
  },
  {
    title: t('Сайты для бизнеса', 'Websites for businesses'),
    text: t('«Олимп Фиш»: вес и цена видны сразу. «Мёд и Соты»: покупатель сам собирает заявку и видит сумму. Оба сайта уже работают.',
      'Olimp Fish shows weight and price upfront. Honey & Combs lets buyers build an order and see the total. Both sites are live.'),
    link: { id: 'works', label: t('Посмотреть работы', 'See client work') },
  },
]
const stepNames = [t('Начало', 'Start'), t('Слои интерфейса', 'Interface layers'), ...scenes.slice(1).map(s => s.title)]

// Подписи слоёв: проценты — место на готовой картинке, в живой сцене подпись едет за своим слоем.
const layers = [
  { label: t('Экран', 'Screen'), x: 86.9, y: 22.3 },
  { label: t('UI-кит', 'UI kit'), x: 85.4, y: 41.1 },
  { label: t('Данные', 'Data'), x: 84, y: 58.3 },
  { label: 'API', x: 82.7, y: 74.2 },
]

const root = ref<HTMLElement>()
const stage = ref<HTMLElement>()
const object = ref<HTMLElement>()
const canvas = ref<HTMLCanvasElement>()
const labels = ref<HTMLElement[]>([])
const current = ref(0)
const live = ref(false)
// Картинки грузим по одной: только экраны, до которых дошли.
const posters = reactive(new Set([0]))
watch(current, step => live.value || posters.add(step))

let texts: HTMLElement[] = []
let reduced = false
let disposed = false

let player: FilmPlayer | undefined
let box = { x: 0, y: 0, w: 1, h: 1 }
let onScreen = true
let raf = 0
let last = 0
let time = 0
let target = 0
let shown = 0
let moving = false
const tilt = { x: 0, y: 0, toX: 0, toY: 0 }

function frame(now: number) {
  raf = requestAnimationFrame(frame)
  const delta = now - last
  last = now
  const dt = Math.min(delta, 50) / 1000
  time += dt
  // При анимации сглаживать нечего: сцена идёт ровно за прокруткой.
  shown = moving ? target : shown + (target - shown) * (1 - Math.exp(-dt * 24))
  const ease = 1 - Math.exp(-dt * 6)
  tilt.x += (tilt.toX - tilt.x) * ease
  tilt.y += (tilt.toY - tilt.y) * ease
  player!.render(shown, time, tilt.x, tilt.y)
  if (Math.abs(shown - 1) < 0.5) {
    layers.forEach((layer, i) => {
      const { x, y } = player!.label(layers.length - 1 - i) // в сцене слои считаются снизу
      labels.value[i]!.style.translate = `${(x - box.x - layer.x / 100 * box.w).toFixed(1)}px ${(y - box.y - layer.y / 100 * box.h).toFixed(1)}px`
    })
  }
  tune(delta)
}

function toggleLoop() {
  const run = live.value && onScreen && !document.hidden
  if (run && !raf) {
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  else if (!run) {
    cancelAnimationFrame(raf)
    raf = 0
  }
}

// Не успеваем рисовать — снижаем разрешение. Если две ступени подряд не помогли, дело не в видеокарте
// (например, телефон в режиме энергосбережения держит 30 кадров): возвращаем качество и больше не трогаем.
let lowest = 0
const load = { sum: 0, count: 0, level: 0, base: 0, tries: 0, settled: false }

function tune(delta: number) {
  if (load.settled || delta > 250)
    return
  load.sum += delta
  if (++load.count < 40 || moving)
    return
  const average = load.sum / load.count
  load.sum = load.count = 0
  if (load.tries && average < load.base * 0.85)
    load.tries = 0
  if (average < 21)
    return
  if (load.tries === 2 || load.level === lowest) {
    load.settled = true
    if (average > 55)
      stopLive()
    else if (load.tries === 2)
      player!.setQuality(load.level -= 2)
    return
  }
  if (!load.tries)
    load.base = average
  load.tries++
  player!.setQuality(++load.level)
}

function onProgress(progress: number, animating: boolean) {
  current.value = Math.round(progress)
  target = progress
  moving = animating
  if (reduced)
    return
  texts.forEach((panel, i) => {
    const d = progress - i
    panel.style.opacity = String(Math.max(0, 1 - Math.abs(d) * 2.6))
    panel.style.transform = d ? `translateY(${(Math.max(-1, Math.min(1, d)) * 75).toFixed(2)}svh)` : ''
  })
}

const { goTo } = useFilmScroll(root, STEPS, {
  blocked: () => paletteOpen.value || terminalOpen.value,
  onProgress,
})

function measure() {
  const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = object.value!
  box = { x, y, w, h }
  player?.resize(stage.value!.clientWidth, stage.value!.clientHeight, box)
}

async function startLive() {
  try {
    const film = await import('~/lib/home-film')
    if (disposed)
      return
    lowest = film.QUALITY_LEVELS - 1
    player = await film.createFilm(canvas.value!)
  }
  catch {
    return // нет WebGL или видеокарты: остаются картинки
  }
  if (disposed) {
    player.dispose()
    return
  }
  measure()
  shown = target
  player.render(shown, 0, 0, 0)
  live.value = true
  toggleLoop()
}

function stopLive() {
  posters.add(current.value)
  live.value = false
  toggleLoop()
  labels.value.forEach(label => (label.style.translate = ''))
}

const grid = ref<{ onPointerMove: (e: PointerEvent) => void, onPointerLeave: () => void, onPointerDown: (e: PointerEvent) => void }>()
const pointerInside = ref(false)

function onPointerMove(event: PointerEvent) {
  grid.value?.onPointerMove(event)
  if (event.pointerType !== 'mouse' || reduced)
    return
  pointerInside.value = true
  const el = root.value!
  el.style.setProperty('--mx', `${event.clientX}px`)
  el.style.setProperty('--my', `${event.clientY}px`)
  // Предмет чуть поворачивается за курсором.
  tilt.toX = (event.clientY / innerHeight - 0.5) * 0.14
  tilt.toY = (event.clientX / innerWidth - 0.5) * 0.24
}

function onPointerLeave() {
  pointerInside.value = false
  grid.value?.onPointerLeave()
  tilt.toX = tilt.toY = 0
}

let resizeObserver: ResizeObserver | undefined
let viewObserver: IntersectionObserver | undefined

onMounted(() => {
  texts = [...root.value!.querySelectorAll<HTMLElement>('.film__text')]
  reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } }
  if (reduced || connection?.saveData)
    return
  resizeObserver = new ResizeObserver(measure)
  resizeObserver.observe(stage.value!)
  viewObserver = new IntersectionObserver(([entry]) => {
    onScreen = !!entry?.isIntersecting
    toggleLoop()
  })
  viewObserver.observe(stage.value!)
  document.addEventListener('visibilitychange', toggleLoop)
  canvas.value!.addEventListener('webglcontextlost', stopLive)
  if ('requestIdleCallback' in window)
    requestIdleCallback(startLive, { timeout: 1500 })
  else
    setTimeout(startLive, 300)
})

onBeforeUnmount(() => {
  disposed = true
  cancelAnimationFrame(raf)
  resizeObserver?.disconnect()
  viewObserver?.disconnect()
  document.removeEventListener('visibilitychange', toggleLoop)
  canvas.value?.removeEventListener('webglcontextlost', stopLive)
  player?.dispose()
})
</script>

<template>
  <section
    id="top"
    ref="root"
    class="film"
    :class="{ 'film--pointer': pointerInside }"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
    @pointerdown="grid?.onPointerDown($event)"
  >
    <div ref="stage" class="film__stage">
      <div class="film__glow" aria-hidden="true" />
      <ClientOnly>
        <HomeDotGrid ref="grid" />
      </ClientOnly>

      <canvas ref="canvas" class="film__canvas" :class="{ 'film__canvas--on': live }" aria-hidden="true" />
      <div ref="object" class="film__object" aria-hidden="true">
        <picture v-for="step in posters" :key="step" class="film__poster" :class="{ 'film__poster--on': !live && current === step }">
          <source media="(max-width: 900px)" :srcset="`/home/film/${step}-m.webp`">
          <img :src="`/home/film/${step}.webp`" alt="" width="1280" height="1067" :fetchpriority="step ? 'auto' : 'high'">
        </picture>
        <span
          v-for="layer in layers"
          :key="layer.label"
          ref="labels"
          class="film__layer mono"
          :class="{ 'film__layer--on': current === 1 }"
          :style="{ left: `${layer.x}%`, top: `${layer.y}%` }"
        >{{ layer.label }}</span>
      </div>

      <nav class="film__steps" :aria-label="t('Экраны', 'Screens')">
        <button
          v-for="(name, i) in stepNames"
          :key="name"
          type="button"
          :aria-label="name"
          :title="name"
          :aria-current="current === i ? 'step' : undefined"
          @click="goTo(i)"
        />
      </nav>
    </div>

    <div class="film__panels">
      <div class="film__panel shell">
        <div class="film__text">
          <HomeHero @next="goTo(1)" />
        </div>
      </div>
      <div v-for="scene in scenes" :key="scene.title" class="film__panel shell">
        <div class="film__text">
          <h2 class="film__title">
            {{ scene.title }}
          </h2>
          <p class="film__lead">
            {{ scene.text }}
          </p>
          <HomeFilmStat v-if="scene.stat" :value="scene.stat.value" :label="scene.stat.label" />
          <a v-if="scene.link" :href="`#${scene.link.id}`" class="h-btn film__link" @click.prevent="scrollTo(scene.link.id)">
            {{ scene.link.label }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss">
// Тач-экраны: один свайп — один экран. Класс снимается, как только фильм пролистан.
html.film-snap {
  scroll-snap-type: y mandatory;
}
</style>

<style lang="scss" scoped>
.film {
  --mx: 50%;
  --my: 30%;
  --screen: max(100svh, 560px);

  position: relative;
  margin-top: -65px; // фильм начинается под прозрачной шапкой: 64px и её нижняя линия

  &__stage {
    position: sticky;
    top: 0;
    height: var(--screen);
    overflow: hidden;
  }

  &__glow {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: radial-gradient(360px circle at var(--mx) var(--my), var(--h-accent-glow), transparent 70%);
    opacity: 0;
    transition: opacity 0.4s;
  }

  &--pointer &__glow {
    opacity: 1;
  }

  &__object {
    --w: min(1040px, 50vw + 86px, (var(--screen) - 96px) * 1.2);

    position: absolute;
    top: calc(50% + 24px);
    left: calc(50% - 86px);
    width: var(--w);
    aspect-ratio: 1.2;
    margin-top: calc(var(--w) / -2.4);
    pointer-events: none;
  }

  // Холст на весь экран: предметы влетают из-за его края, а не из-за рамки.
  &__canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    opacity: 0;

    &--on {
      opacity: 1;
    }
  }

  &__poster {
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: opacity 0.35s;

    &--on {
      opacity: 1;
    }

    img {
      width: 100%;
      height: 100%;
    }
  }

  &__layer {
    position: absolute;
    color: var(--h-text-soft);
    font-size: 13px;
    line-height: 1;
    white-space: nowrap;
    opacity: 0;
    transform: translate(-6px, -50%);
    transition: opacity 0.15s, transform 0.15s;

    &--on {
      opacity: 1;
      transform: translate(0, -50%);
      transition: opacity 0.35s 0.45s, transform 0.35s 0.45s;
    }
  }

  &__steps {
    position: absolute;
    top: 50%;
    right: 20px;
    display: grid;
    transform: translateY(-50%);

    button {
      display: grid;
      place-items: center;
      width: 24px;
      height: 30px;

      &::before {
        content: '';
        width: 3px;
        height: 18px;
        border-radius: 2px;
        background: var(--h-line-strong);
        transition: background-color 0.2s;
      }

      &:hover::before {
        background: var(--h-muted);
      }

      &[aria-current]::before {
        background: var(--h-accent);
      }
    }
  }

  &__panels {
    position: relative;
    margin-top: calc(var(--screen) * -1);
    pointer-events: none;
  }

  &__panel {
    position: relative;
    display: flex;
    align-items: center;
    height: var(--screen);
    padding-top: 64px;
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }

  // На всю высоту экрана: «Листайте» держится за низ этого блока и едет вместе с ним.
  &__text {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    align-self: stretch;
    justify-content: center;
    width: 410px;
    will-change: transform, opacity;
    pointer-events: auto;
  }

  &__title {
    margin: 0;
    font-size: clamp(32px, 3.9vw, 56px);
    font-weight: 600;
    line-height: 1.05;
    letter-spacing: -0.035em;
    text-wrap: balance;
  }

  &__lead {
    margin: 20px 0 0;
    color: var(--h-muted);
    font-size: 17px;
    line-height: 1.6;
  }

  &__link {
    margin-top: 32px;
  }
}

@media (max-width: 900px) {
  .film {
    // Предмет сверху, текст под ним.
    --object: min(100vw, (var(--screen) - 64px) * 0.54);

    &__object {
      --w: var(--object);

      top: 60px;
      left: calc(50% - var(--w) / 2);
      margin-top: 0;
    }

    &__layer,
    &__steps {
      display: none;
    }

    &__panel {
      align-items: flex-start;
      padding-top: calc(72px + var(--object) / 1.2);
    }

    &__text {
      align-self: flex-start;
      width: 100%;
      max-width: 560px;
      margin: 0 auto;
    }

    &__lead {
      margin-top: 12px;
      font-size: 16px;
      line-height: 1.5;
    }

    &__link {
      margin-top: 20px;
    }
  }
}
</style>
