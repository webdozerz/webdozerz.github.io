<script setup lang="ts">
// Первый экран — фильм из Blender: один предмет проходит пять сцен, по кадрам на прокрутку.
// Кадры — webp с прозрачностью, поэтому годятся и тёмной, и светлой теме.
// Сцена и рендер: scripts/home-film/.

const STEP_FRAMES = 32
const STEPS = 5
const LAST_FRAME = STEP_FRAMES * (STEPS - 1)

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

// Подписи слоёв стоят у правых углов пластин; точки посчитаны проекцией камеры в кадре 32.
const layers = [
  { label: t('Экран', 'Screen'), x: 87, y: 21.5 },
  { label: t('UI-кит', 'UI kit'), x: 86, y: 40 },
  { label: t('Данные', 'Data'), x: 85, y: 57 },
  { label: 'API', x: 84, y: 73 },
]

const root = ref<HTMLElement>()
const object = ref<HTMLElement>()
const canvas = ref<HTMLCanvasElement>()
const current = ref(0)
const painted = ref(false)

let texts: HTMLElement[] = []
let ctx: CanvasRenderingContext2D | null = null
let reduced = false
let target = 0
let shown = 0
let drawn = -1
let raf = 0
let disposed = false
const frames: (HTMLImageElement | undefined)[] = []

function nearest(frame: number) {
  for (let d = 0; d <= LAST_FRAME; d++) {
    if (frames[frame - d])
      return frame - d
    if (frames[frame + d])
      return frame + d
  }
  return -1
}

function paint() {
  const index = nearest(Math.round(shown))
  if (index < 0 || index === drawn || !ctx)
    return
  const { width, height } = canvas.value!
  ctx.clearRect(0, 0, width, height)
  ctx.drawImage(frames[index]!, 0, 0, width, height)
  drawn = index
  painted.value = true
}

function render() {
  raf = 0
  const gap = target - shown
  shown = Math.abs(gap) < 0.4 ? target : shown + gap * 0.4
  paint()
  if (shown !== target)
    schedule()
}

function schedule() {
  raf ||= requestAnimationFrame(render)
}

function onProgress(progress: number, animating: boolean) {
  current.value = Math.round(progress)
  target = reduced ? current.value * STEP_FRAMES : progress * STEP_FRAMES
  // При анимации сглаживать нечего: кадр идёт ровно за прокруткой.
  if (animating || reduced)
    shown = target
  schedule()
  if (reduced)
    return
  texts.forEach((panel, i) => {
    const d = progress - i
    panel.style.opacity = String(Math.max(0, 1 - Math.abs(d) * 2.6))
    panel.style.transform = d ? `translateY(${(Math.max(-1, Math.min(1, d)) * 75).toFixed(2)}svh)` : ''
  })
}

onMounted(() => {
  texts = [...root.value!.querySelectorAll<HTMLElement>('.film__text')]
  reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
})

const { goTo } = useFilmScroll(root, STEPS, {
  blocked: () => paletteOpen.value || terminalOpen.value,
  onProgress,
})

// Сначала пять опорных кадров, затем каждый четвёртый, затем остальные: прокрутка работает, не дожидаясь всех.
async function loadFrames() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  const keysOnly = reduced || !!connection?.saveData
  const folder = innerWidth <= 900 ? 'm' : 'd'
  const all = Array.from({ length: LAST_FRAME + 1 }, (_, i) => i)
  const rank = (i: number) => (i % STEP_FRAMES === 0 ? 0 : i % 4 === 0 ? 1 : 2)
  const queue = all.filter(i => !keysOnly || rank(i) === 0).sort((a, b) => rank(a) - rank(b) || a - b)
  const worker = async () => {
    while (queue.length && !disposed) {
      const index = queue.shift()!
      const image = new Image()
      image.src = `/home/film/${folder}/${String(index).padStart(3, '0')}.webp`
      try {
        await image.decode()
        frames[index] = image
        if (Math.abs(index - shown) <= Math.abs(drawn - shown) || drawn < 0)
          schedule()
      }
      catch {
        // Кадр не загрузился: вместо него покажется соседний.
      }
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker))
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
  object.value?.style.setProperty('--ry', `${((event.clientX / innerWidth - 0.5) * 7).toFixed(2)}deg`)
  object.value?.style.setProperty('--rx', `${((0.5 - event.clientY / innerHeight) * 6).toFixed(2)}deg`)
}

function onPointerLeave() {
  pointerInside.value = false
  grid.value?.onPointerLeave()
  object.value?.style.setProperty('--ry', '0deg')
  object.value?.style.setProperty('--rx', '0deg')
}

onMounted(() => {
  const el = canvas.value!
  el.width = innerWidth <= 900 ? 720 : 1280
  el.height = Math.round(el.width / 1.2)
  ctx = el.getContext('2d')
  loadFrames()
})

onBeforeUnmount(() => {
  disposed = true
  cancelAnimationFrame(raf)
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
    <div class="film__stage">
      <div class="film__glow" aria-hidden="true" />
      <ClientOnly>
        <HomeDotGrid ref="grid" />
      </ClientOnly>

      <div ref="object" class="film__object" aria-hidden="true">
        <div class="film__float">
          <picture v-show="!painted">
            <source media="(max-width: 900px)" srcset="/home/film/m/000.webp">
            <img src="/home/film/d/000.webp" alt="" width="1280" height="1067" fetchpriority="high">
          </picture>
          <canvas ref="canvas" />
          <span
            v-for="layer in layers"
            :key="layer.label"
            class="film__layer mono"
            :class="{ 'film__layer--on': current === 1 }"
            :style="{ left: `${layer.x}%`, top: `${layer.y}%` }"
          >{{ layer.label }}</span>
        </div>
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
    transform: perspective(1400px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
    transition: transform 0.35s ease-out;
  }

  &__float {
    position: absolute;
    inset: 0;
    animation: film-float 7s ease-in-out infinite alternate;

    img,
    canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      // Предметы, влетающие из-за края кадра, проявляются, а не обрезаются по линейке.
      mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent), linear-gradient(transparent, #000 4%, #000 96%, transparent);
      mask-composite: intersect;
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

  &__text {
    width: 410px;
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

@keyframes film-float {
  from {
    transform: translateY(-7px);
  }

  to {
    transform: translateY(7px);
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

@media (prefers-reduced-motion: reduce) {
  .film__float {
    animation: none;
  }
}
</style>
