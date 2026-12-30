<script lang="ts" setup>
import '~/assets/scss/home.scss'
import { siteUrl } from '~/data/profile'

const ui = useHomeUi()
const { toastText, paletteOpen, terminalOpen, blueprint, snow } = ui

const { en, t } = useLocale()
const pageUrl = en.value ? `${siteUrl}/en` : siteUrl

useSeoMeta(en.value
  ? {
      title: 'Ilya Andryushov — Frontend Developer',
      description: 'Senior Frontend Developer from Tomsk: Vue 3, Nuxt, TypeScript. I own complex frontends end to end, from architecture and the UI kit to API integration and real-time data. Trading terminals, financial admin panels, SSR websites, Telegram Mini Apps.',
      ogTitle: 'Ilya Andryushov — Frontend Developer',
      ogDescription: 'Vue 3, Nuxt, TypeScript. Trading terminals, admin panels, SSR websites and Telegram Mini Apps.',
      ogType: 'website',
      ogUrl: pageUrl,
    }
  : {
      title: 'Илья Андрюшов — Frontend-разработчик',
      description: 'Frontend-разработчик (Senior) из Томска, Vue 3, Nuxt, TypeScript. Беру сложный фронтенд целиком: от архитектуры и UI-кита до интеграции с API и realtime-данными. Торговые терминалы, финансовые админ-панели, SSR-сайты, Telegram Mini Apps.',
      ogTitle: 'Илья Андрюшов — Frontend-разработчик',
      ogDescription: 'Vue 3, Nuxt, TypeScript. Торговые терминалы, админ-панели, SSR-сайты и Telegram Mini Apps.',
      ogType: 'website',
      ogUrl: pageUrl,
    })

useHomeHead({ blueprint })
useHead({
  link: [
    { rel: 'canonical', href: pageUrl },
    { rel: 'alternate', hreflang: 'ru', href: siteUrl },
    { rel: 'alternate', hreflang: 'en', href: `${siteUrl}/en` },
  ],
})

// Konami-код включает «режим чертежа».
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
let konamiStep = 0

function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null
  return !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)
}

function onKeydown(event: KeyboardEvent) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    terminalOpen.value = false
    paletteOpen.value = !paletteOpen.value
    return
  }

  if (isTyping(event.target))
    return

  if (['`', '~', 'ё', 'Ё'].includes(event.key) || event.code === 'Backquote') {
    event.preventDefault()
    paletteOpen.value = false
    terminalOpen.value = !terminalOpen.value
    return
  }

  // B и A берём по физической клавише, чтобы код срабатывал и на русской раскладке.
  const key = event.code === 'KeyB' ? 'b' : event.code === 'KeyA' ? 'a' : event.key
  konamiStep = key === KONAMI[konamiStep] ? konamiStep + 1 : key === KONAMI[0] ? 1 : 0
  if (konamiStep === KONAMI.length) {
    konamiStep = 0
    ui.toggleBlueprint()
  }
}

function greetInConsole() {
  const accent = 'color:#6f8cff;font-weight:600'
  const plain = 'color:inherit'
  console.log(
    t('%cПривет, коллега.%c\nРаз уж вы здесь: на странице есть консоль (клавиша ~) и палитра команд (⌘K / Ctrl+K).\nА если ищете фронтендера — пишите: https://t.me/web_dev_ill',
      '%cHi there, fellow dev.%c\nSince you\'re here: the page has a console (the ~ key) and a command palette (⌘K / Ctrl+K).\nAnd if you\'re looking for a frontend developer, message me: https://t.me/web_dev_ill'),
    accent,
    plain,
  )
}

onMounted(() => {
  ui.syncTheme()
  ui.syncPet()
  ui.syncSnow()
  window.addEventListener('keydown', onKeydown)
  greetInConsole()
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  blueprint.value = false
})
</script>

<template>
  <div class="home">
    <HomeHeader />

    <main>
      <HomeFilm />

      <HomeSection id="works" index="01" :title="t('Выполненные работы', 'Client work')">
        <HomeWorks />
      </HomeSection>

      <HomeSection id="experience" index="02" :title="t('Опыт', 'Experience')">
        <HomeExperience />
      </HomeSection>

      <HomeSection id="projects" index="03" :title="t('Проекты', 'Projects')">
        <HomeProjects />
      </HomeSection>

      <HomeSection id="skills" index="04" :title="t('Навыки', 'Skills')">
        <HomeSkills />
      </HomeSection>

      <HomeContact />
    </main>

    <HomeCommandPalette />
    <HomeTerminal />
    <ClientOnly>
      <HomeClickSpark />
      <HomePixelSnow v-if="snow" />
    </ClientOnly>

    <div v-if="blueprint" class="blueprint-grid" aria-hidden="true">
      <div class="shell blueprint-grid__cols">
        <span v-for="i in 12" :key="i" />
      </div>
    </div>

    <Transition name="toast">
      <p v-if="toastText" class="toast" role="status">
        {{ toastText }}
      </p>
    </Transition>
  </div>
</template>
