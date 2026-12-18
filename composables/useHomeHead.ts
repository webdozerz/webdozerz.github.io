import type { Ref } from 'vue'
import { themeBootScript } from '~/composables/useHomeUi'
import { siteUrl } from '~/data/profile'

// Оформление страниц в стиле главной: класс на <html> для токенов темы,
// класс на <body> и скрипт, который ставит тему до отрисовки.
export function useHomeHead(options: { blueprint?: Ref<boolean> } = {}) {
  const { en } = useLocale()
  useHead({
    htmlAttrs: { lang: en.value ? 'en' : 'ru', class: 'home-root' },
    bodyAttrs: {
      class: computed(() => (options.blueprint?.value ? 'home-page is-blueprint' : 'home-page')),
    },
    script: [{ innerHTML: themeBootScript, tagPosition: 'head' }],
  })

  // Превью ссылки в Telegram, LinkedIn и т. п. Картинку снимали с карточки 1200×630.
  useSeoMeta({
    ogSiteName: en.value ? 'Ilya Andryushov' : 'Илья Андрюшов',
    ogLocale: en.value ? 'en_US' : 'ru_RU',
    ogImage: `${siteUrl}/og.png`,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: en.value ? 'Ilya Andryushov — Frontend Developer. Vue 3, Nuxt, TypeScript' : 'Илья Андрюшов — Frontend-разработчик. Vue 3, Nuxt, TypeScript',
    twitterCard: 'summary_large_image',
  })
}
