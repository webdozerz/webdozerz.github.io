<script setup lang="ts">
const { t } = useLocale()
const { contacts, profile, stats } = useProfile()

const { copyEmail } = useHomeUi()
const emit = defineEmits<{ next: [] }>()

// Время в Томске и «чем я сейчас занят». Считаем только в браузере, чтобы не ломать гидратацию.
const clock = ref('')
const status = ref('')
let timer: ReturnType<typeof setInterval> | undefined

function tick() {
  const now = new Date()
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Tomsk',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hourCycle: 'h23',
  }).formatToParts(now)
  const get = (type: string) => parts.find(p => p.type === type)?.value ?? ''
  const hour = Number(get('hour'))
  const weekend = ['sat', 'sun'].includes(get('weekday').toLowerCase())

  clock.value = `${get('hour')}:${get('minute')}`
  // Сутки по Томску: ночь 23–7, утро 7–9, рабочий день 9–19, вечер 19–23.
  if (hour >= 23 || hour < 7)
    status.value = t('скорее всего сплю', 'probably asleep')
  else if (weekend)
    status.value = t('выходной, отвечаю не сразу', 'weekend, replies may be slow')
  else if (hour < 9)
    status.value = t('утро, скоро сяду за код', 'morning, coding soon')
  else if (hour < 19)
    status.value = t('скорее всего пишу код', 'probably writing code')
  else
    status.value = t('вечер, отвечаю не сразу', 'evening, replies may be slow')
}

onMounted(() => {
  tick()
  timer = setInterval(tick, 15_000)
})

onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="hero">
    <p class="hero__meta mono">
      <span class="dot" aria-hidden="true" />
      <span>{{ profile.city }}</span>
      <ClientOnly>
        <span class="hero__clock">· {{ clock }} · {{ status }}</span>
      </ClientOnly>
    </p>

    <h1 class="hero__title" :aria-label="`${profile.firstName} ${profile.lastName}`">
      <HomeScrambleText :text="`${profile.firstName} ${profile.lastName}`" />
    </h1>

    <p class="hero__role">
      {{ profile.role }} <span class="hero__grade mono">{{ profile.grade }}</span>
      <span class="hero__stack">{{ profile.stackLine }}</span>
    </p>

    <p class="hero__lead">
      {{ profile.leadIntro }}
    </p>

    <div class="hero__actions">
      <a :href="contacts.telegram" target="_blank" rel="noopener" class="h-btn h-btn--telegram">
        <svg class="h-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21.6 3.6 2.9 10.8c-1.3.5-1.3 1.2-.2 1.6l4.8 1.5 1.8 5.6c.2.6.4.8.8.8.4 0 .6-.2.9-.5l2.4-2.3 4.9 3.6c.9.5 1.6.2 1.8-.8l3.2-15.2c.3-1.3-.5-1.9-1.4-1.5ZM9.4 14.4l-.4 4.1-1.5-4.8 11-6.9c.5-.3.9-.1.5.2l-9.6 7.4Z" />
        </svg>
        {{ t('Написать в Telegram', 'Message on Telegram') }}
      </a>
      <button type="button" class="h-btn" @click="copyEmail">
        {{ t('Скопировать email', 'Copy email') }}
      </button>
      <a :href="contacts.github" target="_blank" rel="noopener" class="h-btn h-btn--ghost">
        GitHub ↗
      </a>
    </div>

    <HomeFilmStat class="hero__stat" :value="stats[0]!.value" :label="stats[0]!.label" :delay="1000" />

    <button type="button" class="hero__next" @click="emit('next')">
      {{ t('Листайте', 'Scroll') }} <span aria-hidden="true">↓</span>
    </button>
  </div>
</template>

<style lang="scss" scoped>
.hero {
  width: 100%;

  &__meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin: 0 0 24px;
    color: var(--h-muted);
    font-size: 13px;
  }

  &__title {
    margin: 0;
    font-size: clamp(44px, 6vw, 88px);
    font-weight: 600;
    line-height: 0.98;
    letter-spacing: -0.04em;
  }

  &__role {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 8px 14px;
    margin: 28px 0 0;
    font-size: clamp(18px, 1.6vw, 22px);
    font-weight: 500;
  }

  &__grade {
    padding: 3px 8px;
    border: 1px solid var(--h-line-strong);
    border-radius: 6px;
    color: var(--h-accent);
    font-size: 12px;
    font-weight: 500;
    vertical-align: middle;
  }

  &__stack {
    color: var(--h-muted);
    font-weight: 400;
  }

  &__lead {
    margin: 16px 0 0;
    color: var(--h-muted);
    font-size: 17px;
    line-height: 1.6;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    width: max-content;
    max-width: min(530px, 50vw - 40px);
    margin-top: 28px;
  }

  &__next {
    position: absolute;
    left: 0;
    bottom: 28px;
    color: var(--h-muted);
    font-size: 14px;
    transition: color 0.2s;

    &:hover {
      color: var(--h-text);
    }
  }
}

.dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--h-up);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--h-up) 18%, transparent);
}

@media (max-width: 900px) {
  .hero {
    &__meta {
      margin-bottom: 12px;
      font-size: 12px;
    }

    &__title {
      font-size: clamp(38px, 11.4vw, 72px);
      white-space: nowrap;
    }

    &__role {
      margin-top: 14px;
    }

    &__lead {
      margin-top: 8px;
      font-size: 15px;
      line-height: 1.5;
    }

    &__actions {
      flex-wrap: nowrap;
      gap: 8px;
      max-width: none;
      margin-top: 18px;

      .h-btn {
        padding: 0 12px;
        font-size: 14px;
        white-space: nowrap;
      }

      .h-btn--ghost {
        display: none;
      }
    }

    &__stat {
      display: none;
    }

    &__next {
      position: static;
      height: 36px;
      margin-top: 4px;
    }
  }
}

// Первый экран появляется по шагам, а не весь сразу: имя → роль → фраза → кнопки → цифра.
@keyframes hero-step-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}

.hero__meta {
  animation: hero-step-in 0.5s ease-out 0.05s both;
}

.hero__role {
  animation: hero-step-in 0.55s ease-out 0.35s both;
}

.hero__lead {
  animation: hero-step-in 0.55s ease-out 0.5s both;
}

.hero__actions {
  animation: hero-step-in 0.55s ease-out 0.65s both;
}

.hero__stat,
.hero__next {
  animation: hero-step-in 0.6s ease-out 0.85s both;
}
</style>
