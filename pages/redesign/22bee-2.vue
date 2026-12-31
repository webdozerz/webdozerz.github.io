<script lang="ts" setup>
import { MS_ORIG, msContacts, msKg, msMenu, msPath } from '~/utils/22bee2'
import { useMedSoty } from '~/composables/useMedSoty'
import MsIcon from '~/components/redesign/22bee-2/MsIcon.vue'
import MsForm from '~/components/redesign/22bee-2/MsForm.vue'

const route = useRoute()
const { order, modal, gallery, persist } = useMedSoty()

useSeoMeta({
  title: 'Мёд оптом с пасек Алтая, «Мёд и Соты» | Концепт редизайна',
  description: 'Концепт редизайна сайта 22bee.ru, версия 2.0: соберите поддон из куботейнеров, вес и оптовая цена считаются сразу.',
  ogTitle: 'Мёд и Соты — концепт редизайна',
  ogDescription: 'Поддон на шесть куботейнеров прямо на первом экране: с 200 кг цена снижается на все сорта.',
  ogImage: 'https://andryushov.me/redesign/22bee-2/og.jpg',
  ogType: 'website',
  robots: 'noindex, nofollow',
})
useHead({
  htmlAttrs: { lang: 'ru' },
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Wix+Madefor+Display:wght@400..600&display=swap' },
  ],
})

const year = new Date().getFullYear()
const menu = ref(false)
const cookie = ref(false)
const dialog = ref<HTMLElement | null>(null)

// Покупатели из Москвы пишут вечером, когда на Алтае уже ночь
const now = ref('')
const tick = () => (now.value = new Intl.DateTimeFormat('ru-RU', { timeZone: 'Asia/Barnaul', hour: 'numeric', minute: '2-digit' }).format(new Date()))

const strip = ref<HTMLElement | null>(null)
const stick = ref(0)
const measure = () => (stick.value = strip.value?.offsetHeight ?? 0)

const shot = computed(() => gallery.value?.items[gallery.value.index])
const step = (d: number) => {
  const g = gallery.value
  if (g) gallery.value = { ...g, index: (g.index + d + g.items.length) % g.items.length }
}
// Плашка ждёт первой прокрутки, чтобы не закрывать ряд сортов
const top = ref(true)
let asked = false
const onScroll = () => {
  top.value = window.scrollY < 400
  if (top.value || asked) return
  asked = true
  try {
    cookie.value = !localStorage.getItem('ms-cookie')
  } catch {
    cookie.value = false
  }
}
const okCookie = () => {
  cookie.value = false
  try {
    localStorage.setItem('ms-cookie', '1')
  } catch {
    /* хранилище недоступно */
  }
}
const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    menu.value = false
    modal.value = false
    gallery.value = null
  }
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
}
watch(
  () => route.fullPath,
  () => {
    menu.value = false
    modal.value = false
    gallery.value = null
  },
)
watch([menu, modal, gallery], (v) => document.documentElement.classList.toggle('ms-lock', v.some(Boolean)))
watch([modal, gallery], ([m, g]) => (m || g) && nextTick(() => dialog.value?.focus()))

let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  persist()
  tick()
  timer = setInterval(tick, 20_000)
  measure()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', measure)
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  clearInterval(timer)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', measure)
  window.removeEventListener('keydown', onKey)
  document.documentElement.classList.remove('ms-lock')
})
</script>

<template>
  <div class="ms">
    <div class="ms-concept">
      Концепт редизайна. Это не официальный сайт магазина, заказы здесь никуда не отправляются.
      <a :href="MS_ORIG" target="_blank" rel="noopener">Оригинал</a>
    </div>

    <header class="ms-head" :style="{ top: `-${stick}px` }">
      <div ref="strip" class="ms-strip">
        <div class="ms-wrap ms-strip__in">
          <span>Барнаул<template v-if="now">, сейчас {{ now }}</template></span>
          <span>{{ msContacts.hours }}</span>
          <a :href="`mailto:${msContacts.mail}`">{{ msContacts.mail }}</a>
        </div>
      </div>
      <div class="ms-wrap ms-bar ms-header__row">
        <NuxtLink :to="msPath()" class="ms-logo" aria-label="Мёд и Соты, на главную"><img src="/redesign/22bee/img/logo.png" alt="Мёд и Соты" width="402" height="273" /></NuxtLink>
        <nav class="ms-nav" aria-label="Меню">
          <NuxtLink v-for="m in msMenu" :key="m.hash" :to="{ path: msPath(), hash: m.hash }">{{ m.n }}</NuxtLink>
        </nav>
        <a :href="msContacts.tel" class="ms-bar__tel">{{ msContacts.phone }}</a>
        <NuxtLink :to="msPath('/zayavka')" class="ms-btn ms-btn--main ms-bar__order">Заявка{{ order.kg ? `\u00a0${msKg(order.kg)}` : '' }}</NuxtLink>
        <button type="button" class="ms-round ms-bar__burger" aria-label="Меню" :aria-expanded="menu" @click="menu = !menu"><MsIcon :name="menu ? 'close' : 'menu'" /></button>
      </div>
      <nav v-if="menu" class="ms-drawer" aria-label="Меню">
        <NuxtLink v-for="m in msMenu" :key="m.hash" :to="{ path: msPath(), hash: m.hash }" @click="menu = false">{{ m.n }}</NuxtLink>
        <a :href="msContacts.tel">{{ msContacts.phone }}</a>
        <a :href="msContacts.wa" target="_blank" rel="noopener">WhatsApp</a>
        <p>{{ msContacts.hours }} по Алтаю (МСК+4)</p>
      </nav>
    </header>

    <main class="ms-main"><NuxtPage /></main>

    <footer class="ms-foot">
      <div class="ms-wrap">
        <div class="ms-foot__in">
          <img class="ms-foot__logo" src="/redesign/22bee/img/logo.png" alt="Мёд и Соты" width="402" height="273" loading="lazy" />
          <nav aria-label="Разделы">
            <NuxtLink v-for="m in msMenu" :key="m.hash" :to="{ path: msPath(), hash: m.hash }">{{ m.n }}</NuxtLink>
          </nav>
          <div class="ms-foot__contacts">
            <a :href="msContacts.tel" class="ms-foot__tel">{{ msContacts.phone }}</a>
            <a :href="msContacts.wa" target="_blank" rel="noopener">WhatsApp</a>
            <a :href="`mailto:${msContacts.mail}`">{{ msContacts.mail }}</a>
            <span>{{ msContacts.hours }}</span>
          </div>
        </div>
        <p class="ms-foot__legal">{{ msContacts.legal }}. {{ msContacts.address }}</p>
        <p class="ms-foot__legal">
          © {{ year }} Концепт редизайна. Тексты, цены, фотографии и документы принадлежат владельцу <a :href="MS_ORIG" target="_blank" rel="noopener">22bee.ru</a> и показаны для демонстрации. Картинки товаров нарисованы
          по фотографиям с сайта. <NuxtLink :to="msPath('/policy')">Обработка персональных данных</NuxtLink>
        </p>
      </div>
    </footer>

    <nav class="ms-tabs" :class="{ 'is-off': top && route.path === msPath() }" aria-label="Быстрые действия">
      <NuxtLink :to="{ path: msPath(), hash: '#med' }">Цены</NuxtLink>
      <a :href="msContacts.tel">Позвонить</a>
      <NuxtLink :to="msPath('/zayavka')">Заявка{{ order.kg ? `\u00a0${msKg(order.kg)}` : '' }}</NuxtLink>
    </nav>

    <div v-if="modal" class="ms-modal" @mousedown.self="modal = false">
      <div ref="dialog" class="ms-modal__in" role="dialog" aria-modal="true" aria-label="Получить прайс" tabindex="-1">
        <button type="button" class="ms-round" aria-label="Закрыть" @click="modal = false"><MsIcon name="close" /></button>
        <h2>Прайс на мёд оптом</h2>
        <MsForm />
      </div>
    </div>

    <div v-if="shot && gallery" ref="dialog" class="ms-box" role="dialog" aria-modal="true" :aria-label="shot.title" tabindex="-1" @click.self="gallery = null">
      <img :src="shot.img" :alt="shot.title" />
      <p>{{ shot.title }}, {{ gallery.index + 1 }} из {{ gallery.items.length }}</p>
      <button type="button" class="ms-round ms-box__x" aria-label="Закрыть" @click="gallery = null"><MsIcon name="close" /></button>
      <button type="button" class="ms-round ms-box__l" aria-label="Предыдущий" @click="step(-1)"><MsIcon name="left" /></button>
      <button type="button" class="ms-round ms-box__r" aria-label="Следующий" @click="step(1)"><MsIcon name="right" /></button>
    </div>

    <div v-if="cookie" class="ms-cookie" role="region" aria-label="Cookie">
      <p>Сайт использует cookie-файлы. Продолжая работу с сайтом, вы разрешаете их использование.</p>
      <button type="button" class="ms-btn ms-btn--soft" @click="okCookie">Хорошо</button>
    </div>
  </div>
</template>

<style lang="scss">
.ms-lock {
  overflow: hidden;
}
html:has(.ms) {
  scroll-padding-top: 108px;
  scroll-behavior: smooth;
}
.ms {
  --ms-ink: #1b211a;
  --ms-muted: #5d665b;
  --ms-pale: #f1f4ee;
  --ms-line: #dfe5da;
  --ms-main: #2a7a2e;
  --ms-main-2: #1f5f24;
  --ms-panel: 36px;
  --ms-r: 24px;
  --ms-gap: 128px;
  min-height: 100vh;
  overflow-x: clip;
  background: #fff;
  color: var(--ms-ink);
  font: 400 16px/1.55 'Wix Madefor Display', system-ui, sans-serif;
  // Телефон закрашивает тёмным весь прямоугольник кнопки, у куботейнера он больше картинки. Отклик — свой, ниже
  -webkit-tap-highlight-color: transparent;

  * {
    box-sizing: border-box;
  }
  :where(h1, h2, h3, p, ul, dl, dd, figure, blockquote, pre) {
    margin: 0;
  }
  :where(ul) {
    padding: 0;
    list-style: none;
  }
  :where(h1, h2, h3) {
    font-weight: 500;
    line-height: 1.1;
    letter-spacing: -0.025em;
    text-wrap: balance;
  }
  :where(a) {
    color: inherit;
  }
  :where(img) {
    display: block;
    max-width: 100%;
    height: auto;
  }
  :where(button, input, textarea) {
    font: inherit;
    color: inherit;
  }
  :where(a, button, summary):active {
    opacity: 0.75;
  }
  :where(a, button, input, textarea, summary):focus-visible {
    outline: 3px solid #8fc98a;
    outline-offset: 2px;
  }

  .ms-wrap {
    max-width: 1440px;
    margin-left: auto;
    margin-right: auto;
    padding-left: 32px;
    padding-right: 32px;
  }
  .ms-icon {
    width: 22px;
    height: 22px;
    flex: none;
  }
  .ms-h2 {
    font-size: clamp(30px, 3.4vw, 50px);
  }
  .ms-lead {
    max-width: 56ch;
    font-size: 18px;
    color: var(--ms-muted);
  }
  .ms-link {
    padding: 0;
    border: 0;
    background: none;
    color: var(--ms-main);
    text-align: left;
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
    cursor: pointer;
    &:hover {
      color: var(--ms-main-2);
    }
  }
  .ms-sec {
    margin-top: var(--ms-gap);
  }
  .ms-sec__head {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 420px);
    gap: 48px;
    align-items: end;
    margin-bottom: 48px;
  }

  .ms-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 52px;
    padding: 0 28px;
    border: 0;
    border-radius: 999px;
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    transition: background 0.2s;
    &:disabled {
      opacity: 0.45;
      cursor: default;
    }
  }
  .ms-btn--main {
    background: var(--ms-main);
    color: #fff;
    &:not(:disabled):hover {
      background: var(--ms-main-2);
    }
  }
  .ms-btn--soft {
    background: var(--ms-pale);
    &:hover {
      background: var(--ms-line);
    }
  }
  .ms-round {
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    flex: none;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: var(--ms-pale);
    cursor: pointer;
    &:hover {
      background: var(--ms-line);
    }
  }
  .ms-qty {
    display: grid;
    grid-template-columns: 52px minmax(0, 1fr) 52px;
    align-items: center;
    min-width: 156px;
    height: 52px;
    border-radius: 999px;
    background: var(--ms-pale);
    button {
      display: grid;
      place-items: center;
      height: 52px;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background: none;
      cursor: pointer;
      &:hover {
        background: var(--ms-line);
      }
    }
    input {
      width: 100%;
      min-width: 0;
      padding: 0;
      border: 0;
      background: none;
      font-weight: 500;
      text-align: center;
    }
  }
  .ms-seg {
    display: flex;
    gap: 4px;
    padding: 4px;
    border-radius: 999px;
    background: var(--ms-pale);
    button {
      flex: 1 1 0;
      min-height: 44px;
      padding: 0 12px;
      border: 0;
      border-radius: 999px;
      background: none;
      white-space: nowrap;
      cursor: pointer;
      &.on {
        background: #fff;
        font-weight: 500;
      }
    }
  }

  .ms-concept {
    padding: 9px 32px;
    background: var(--ms-pale);
    font-size: 13px;
    line-height: 1.4;
    text-align: center;
    color: var(--ms-muted);
  }

  /* шапка */
  .ms-head {
    position: sticky;
    z-index: 40;
    background: #fff;
  }
  .ms-strip {
    font-size: 14px;
    color: var(--ms-muted);
  }
  .ms-strip__in {
    display: flex;
    gap: 28px;
    padding-top: 12px;
    a {
      margin-left: auto;
      text-decoration: none;
      &:hover {
        color: var(--ms-main);
      }
    }
  }
  .ms-bar {
    display: flex;
    align-items: center;
    gap: 28px;
    padding-top: 12px;
    padding-bottom: 12px;
  }
  .ms-logo img {
    width: auto;
    height: 58px;
  }
  .ms-nav {
    display: flex;
    gap: 32px;
    margin: 0 auto;
    a {
      padding: 12px 0;
      text-decoration: none;
      white-space: nowrap;
      &:hover {
        color: var(--ms-main);
      }
    }
  }
  .ms-bar__tel {
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
  }
  .ms-round.ms-bar__burger {
    display: none;
  }
  .ms-drawer {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    display: grid;
    gap: 4px;
    max-height: calc(100dvh - 88px);
    padding: 16px 32px 32px;
    overflow-y: auto;
    background: #fff;
    box-shadow: 0 30px 40px rgb(27 33 26 / 10%);
    a {
      padding: 12px 0;
      font-size: 22px;
      font-weight: 500;
      text-decoration: none;
    }
    p {
      margin-top: 12px;
      color: var(--ms-muted);
    }
  }

  /* поля */
  :where(input:not([type='checkbox']), textarea) {
    width: 100%;
    min-height: 54px;
    padding: 13px 20px;
    border: 1px solid var(--ms-line);
    border-radius: 16px;
    background: #fff;
    resize: vertical;
  }
  .ms-form {
    display: grid;
    gap: 16px;
    label:not(.ms-check),
    .ms-form__via {
      display: grid;
      gap: 6px;
      font-size: 14px;
      color: var(--ms-muted);
    }
    input,
    textarea,
    .ms-seg {
      font-size: 16px;
      color: var(--ms-ink);
    }
    .ms-seg {
      border: 1px solid var(--ms-line);
    }
  }
  .ms-check {
    display: flex;
    gap: 12px;
    align-items: center;
    min-height: 44px;
    font-size: 14px;
    input {
      flex: none;
      width: 22px;
      height: 22px;
      margin: 0;
      accent-color: var(--ms-main);
    }
  }
  .ms-form__err {
    color: #b3322b;
  }
  .ms-done {
    display: grid;
    gap: 16px;
    justify-items: start;
    align-content: center;
    h3 {
      font-size: 28px;
      overflow-wrap: anywhere;
    }
  }

  /* карточка товара */
  .ms-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 56px 24px;
  }
  .ms-card {
    display: flex;
    flex-direction: column;
    h3 {
      margin-top: 20px;
      font-size: 22px;
    }
  }
  .ms-card__link {
    text-decoration: none;
  }
  .ms-card__pic {
    display: block;
    border-radius: var(--ms-r);
    background: var(--ms-pale);
    overflow: hidden;
    img {
      width: 100%;
      transition: transform 0.3s;
    }
  }
  .ms-card__link:hover img {
    transform: scale(1.03);
  }
  .ms-card.is-out .ms-card__pic img {
    opacity: 0.45;
  }
  .ms-card__tiers {
    margin: 12px 0 20px;
    div {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      padding: 7px 0;
    }
    div + div {
      border-top: 1px solid var(--ms-line);
    }
    dt {
      color: var(--ms-muted);
    }
    dd {
      font-weight: 500;
      white-space: nowrap;
    }
  }
  .ms-card__buy {
    display: grid;
    gap: 8px;
    margin-top: auto;
  }
  .ms-card__out {
    display: grid;
    align-items: center;
    min-height: 52px;
    margin-top: auto;
    color: var(--ms-muted);
  }

  /* подвал */
  .ms-foot {
    margin-top: var(--ms-gap);
    padding: 64px 0 48px;
    background: var(--ms-pale);
  }
  .ms-foot__in {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 48px;
    margin-bottom: 48px;
    nav,
    .ms-foot__contacts {
      display: grid;
      gap: 10px;
      align-content: start;
      justify-items: start;
    }
    a {
      text-decoration: none;
      &:hover {
        color: var(--ms-main);
      }
    }
  }
  .ms-foot__logo {
    width: 150px;
  }
  .ms-foot__tel {
    font-size: 24px;
    font-weight: 500;
    white-space: nowrap;
  }
  .ms-foot__legal {
    max-width: 110ch;
    margin-top: 10px;
    font-size: 13px;
    color: var(--ms-muted);
  }
  .ms-tabs {
    display: none;
  }

  .ms-modal {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: grid;
    padding: 24px;
    overflow-y: auto;
    background: rgb(20 26 19 / 55%);
  }
  .ms-modal__in {
    position: relative;
    width: min(100%, 500px);
    margin: auto;
    padding: 40px;
    border-radius: var(--ms-panel);
    background: #fff;
    outline: 0;
    h2 {
      margin-bottom: 24px;
      padding-right: 56px;
      font-size: 30px;
    }
    > .ms-round {
      position: absolute;
      top: 28px;
      right: 28px;
    }
  }
  .ms-box {
    position: fixed;
    inset: 0;
    z-index: 70;
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    gap: 12px;
    justify-items: center;
    padding: 24px 88px;
    background: rgb(20 26 19 / 94%);
    color: #fff;
    outline: 0;
    img {
      width: auto;
      max-height: 100%;
      margin: auto;
      border-radius: 12px;
      pointer-events: none;
    }
    .ms-round {
      position: absolute;
      color: var(--ms-ink);
    }
    .ms-box__x {
      top: 20px;
      right: 20px;
    }
    .ms-box__l,
    .ms-box__r {
      top: calc(50% - 23px);
      left: 20px;
    }
    .ms-box__r {
      left: auto;
      right: 20px;
    }
  }
  .ms-cookie {
    position: fixed;
    left: 24px;
    bottom: 24px;
    z-index: 50;
    display: flex;
    gap: 20px;
    align-items: center;
    max-width: 480px;
    padding: 16px 16px 16px 24px;
    border-radius: var(--ms-r);
    background: #fff;
    box-shadow: 0 12px 44px rgb(27 33 26 / 18%);
    font-size: 14px;
    line-height: 1.4;
  }

  @media (max-width: 1199px) {
    --ms-gap: 96px;
    .ms-nav,
    .ms-strip__in span:nth-child(2) {
      display: none;
    }
    .ms-bar__tel {
      margin-left: auto;
    }
    .ms-round.ms-bar__burger {
      display: grid;
    }
    .ms-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  @media (max-width: 989px) {
    .ms-sec__head {
      grid-template-columns: minmax(0, 1fr);
      gap: 16px;
      margin-bottom: 32px;
    }
    .ms-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 48px 16px;
    }
  }
  @media (max-width: 768px) {
    --ms-gap: 72px;
    --ms-panel: 28px;
    --ms-r: 20px;
    .ms-foot {
      padding-bottom: 112px;
    }
    .ms-wrap {
      padding-left: 16px;
      padding-right: 16px;
    }
    .ms-concept {
      padding: 8px 16px;
      font-size: 12px;
    }
    .ms-strip__in {
      justify-content: space-between;
      font-size: 13px;
    }
    .ms-bar {
      gap: 12px;
      padding-top: 8px;
      padding-bottom: 8px;
    }
    .ms-logo img {
      height: 52px;
    }
    .ms-bar__order {
      display: none;
    }
    .ms-drawer {
      padding: 8px 16px 28px;
    }
    .ms-foot__in {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
    }
    .ms-tabs {
      position: fixed;
      left: 50%;
      bottom: 12px;
      z-index: 45;
      display: flex;
      padding: 5px;
      border-radius: 999px;
      background: #fff;
      box-shadow: 0 8px 32px rgb(27 33 26 / 22%);
      transform: translateX(-50%);
      transition:
        opacity 0.2s,
        visibility 0.2s;
      &.is-off {
        visibility: hidden;
        opacity: 0;
      }
      a {
        display: grid;
        place-items: center;
        min-height: 48px;
        padding: 0 18px;
        border-radius: 999px;
        text-decoration: none;
        white-space: nowrap;
        &:last-child {
          background: var(--ms-main);
          color: #fff;
        }
      }
    }
    .ms-modal {
      padding: 12px;
    }
    .ms-modal__in {
      padding: 28px 20px;
      > .ms-round {
        top: 20px;
        right: 16px;
      }
    }
    .ms-box {
      padding: 76px 12px 84px;
      .ms-box__l,
      .ms-box__r {
        top: auto;
        bottom: 20px;
      }
      .ms-box__l {
        left: 16px;
      }
      .ms-box__r {
        right: 16px;
      }
    }
    .ms-cookie {
      left: 12px;
      right: 12px;
      bottom: 80px;
      padding: 14px 14px 14px 18px;
      gap: 12px;
      font-size: 13px;
    }
  }
  @media (max-width: 576px) {
    .ms-card {
      h3 {
        margin-top: 14px;
        font-size: 18px;
      }
      .ms-btn {
        padding: 0 12px;
      }
      .ms-seg button {
        padding: 0 4px;
      }
      .ms-qty {
        grid-template-columns: 44px minmax(0, 1fr) 44px;
        min-width: 0;
      }
    }
    .ms-card__tiers {
      margin-bottom: 14px;
      font-size: 14px;
      div {
        gap: 4px;
      }
    }
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before {
      transition: none !important;
      animation: none !important;
    }
  }
}
</style>
