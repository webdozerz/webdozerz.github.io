<script lang="ts" setup>
import { KL_ORIG, klContacts, klMenu, klMore, klPath, klRub, klStrip } from '~/utils/pchelaru'
import { useKlCart } from '~/composables/usePchelaru'
import KlIcon from '~/components/redesign/pchelaru/KlIcon.vue'

const route = useRoute()
const router = useRouter()
const { count, total, persist, toast } = useKlCart()

useSeoMeta({
  title: 'Пасека Дмитрия Калёнова в Гаврилово | Концепт редизайна',
  description: 'Концепт редизайна сайта пасеки Дмитрия Калёнова: пчеломатки, пчелопакеты, маточное молочко, книги и семинары по пчеловодству.',
  ogTitle: 'Пасека Калёнова — концепт редизайна',
  ogDescription: 'Путь матки на прививочной рамке: от молочка до плодной матки, с ценами на каждой стадии.',
  ogImage: 'https://andryushov.me/redesign/pchelaru/og.jpg',
  ogType: 'website',
  robots: 'noindex, nofollow',
})
useHead({
  htmlAttrs: { lang: 'ru' },
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Geist:wght@400..600&display=swap' },
  ],
})

const year = new Date().getFullYear()
const isOn = (to: string) => route.path.startsWith(klPath(to)) || (to === '/shop' && route.path.startsWith(klPath('/product')))
const menu = ref(false)
const find = ref(false)
const q = ref('')
const qEl = ref<HTMLInputElement | null>(null)
const toggleFind = () => {
  find.value = !find.value
  menu.value = false
  if (find.value) nextTick(() => qEl.value?.focus())
}
const search = () => {
  if (q.value.trim()) router.push({ path: klPath('/search'), query: { q: q.value.trim() } })
}

// Верхняя строка уезжает, строка с меню остаётся
const strip = ref<HTMLElement | null>(null)
const stick = ref(0)
const measure = () => (stick.value = strip.value?.offsetHeight ?? 0)
watch(
  () => route.fullPath,
  () => {
    menu.value = false
    find.value = false
    if (toast.value) toast.value = null
  },
)
watch(menu, (m) => import.meta.client && document.documentElement.classList.toggle('kl-lock', m))
let hide: ReturnType<typeof setTimeout> | undefined
watch(
  () => toast.value?.id,
  () => {
    clearTimeout(hide)
    hide = setTimeout(() => (toast.value = null), 3500)
  },
)
const onKey = (e: KeyboardEvent) => {
  if (e.key !== 'Escape') return
  menu.value = false
  find.value = false
}
onMounted(() => {
  persist()
  measure()
  window.addEventListener('resize', measure)
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  clearTimeout(hide)
  window.removeEventListener('resize', measure)
  window.removeEventListener('keydown', onKey)
  document.documentElement.classList.remove('kl-lock')
})
</script>

<template>
  <div class="kl">
    <div class="kl-concept">
      Концепт редизайна. Это не официальный сайт пасеки, заказы здесь никуда не отправляются.
      <a :href="KL_ORIG" target="_blank" rel="noopener">Оригинал</a>
    </div>

    <header class="kl-head" :style="{ top: `-${stick}px` }">
      <div ref="strip" class="kl-strip">
        <div class="kl-wrap kl-strip__in">
          <NuxtLink v-for="m in klStrip" :key="m.to" :to="klPath(m.to)">{{ m.n }}</NuxtLink>
          <span class="kl-strip__right">
            <a :href="klContacts.sponsr" target="_blank" rel="noopener">Проект «Пчеловодство» на Sponsr</a>
            <a :href="klContacts.tel2">{{ klContacts.phone2 }}</a>
            <NuxtLink :to="klPath('/account')">Войти</NuxtLink>
          </span>
        </div>
      </div>
      <div class="kl-bar">
        <div class="kl-wrap kl-bar__in">
          <NuxtLink :to="klPath()" class="kl-logo" aria-label="RUS Пчела, на главную"><img src="/redesign/pchelaru/logo.png" alt="RUS Пчела" width="270" height="93" /></NuxtLink>
          <nav class="kl-nav" aria-label="Меню">
            <span v-for="m in klMenu" :key="m.to" class="kl-nav__item"><NuxtLink :to="klPath(m.to)" :class="{ on: isOn(m.to) }">{{ m.n }}</NuxtLink></span>
          </nav>
          <button type="button" class="kl-round" aria-label="Поиск" :aria-expanded="find" @click="toggleFind"><KlIcon :name="find ? 'close' : 'search'" /></button>
          <a :href="klContacts.tel" class="kl-bar__tel">{{ klContacts.phone }}</a>
          <NuxtLink :to="klPath('/cart')" class="kl-btn kl-btn--main kl-bar__cart"><KlIcon name="cart" /><span>{{ count ? klRub(total) : 'Корзина' }}</span></NuxtLink>
          <button type="button" class="kl-round kl-bar__burger" aria-label="Меню" :aria-expanded="menu" @click="menu = !menu"><KlIcon :name="menu ? 'close' : 'menu'" /></button>
        </div>
        <form v-if="find" class="kl-wrap kl-find" role="search" @submit.prevent="search">
          <input ref="qEl" v-model="q" type="search" placeholder="Например, роение" aria-label="Поиск по сайту" />
          <button type="submit" class="kl-btn kl-btn--main">Найти</button>
        </form>
        <nav v-if="menu" class="kl-drawer" aria-label="Меню">
          <NuxtLink v-for="m in klMenu" :key="m.to" :to="klPath(m.to)">{{ m.n }}</NuxtLink>
          <span class="kl-drawer__sub">
            <NuxtLink v-for="m in [...klStrip, ...klMore]" :key="m.to" :to="klPath(m.to)">{{ m.n }}</NuxtLink>
            <a :href="klContacts.sponsr" target="_blank" rel="noopener">Проект «Пчеловодство» на Sponsr</a>
          </span>
          <a :href="klContacts.tel">{{ klContacts.phone }}</a>
          <a :href="klContacts.tel2">{{ klContacts.phone2 }}</a>
        </nav>
      </div>
    </header>

    <main class="kl-main"><NuxtPage /></main>

    <footer class="kl-foot">
      <div class="kl-wrap kl-foot__in">
        <div>
          <img class="kl-foot__logo" src="/redesign/pchelaru/logo.png" alt="RUS Пчела" width="270" height="93" loading="lazy" />
          <p>Пасека Дмитрия Калёнова. {{ klContacts.index }}, {{ klContacts.address }}</p>
        </div>
        <nav aria-label="Разделы">
          <NuxtLink v-for="m in [...klMenu, ...klStrip, ...klMore]" :key="m.to" :to="klPath(m.to)">{{ m.n }}</NuxtLink>
        </nav>
        <div class="kl-foot__contacts">
          <a :href="klContacts.tel" class="kl-foot__tel">{{ klContacts.phone }}</a>
          <a :href="klContacts.tel2" class="kl-foot__tel">{{ klContacts.phone2 }}</a>
          <a :href="`mailto:${klContacts.mail}`">{{ klContacts.mail }}</a>
          <a :href="klContacts.sponsr" target="_blank" rel="noopener">Sponsr</a>
          <a :href="klContacts.boosty" target="_blank" rel="noopener">Boosty</a>
          <a :href="klContacts.dzen" target="_blank" rel="noopener">Дзен</a>
          <a :href="klContacts.youtube" target="_blank" rel="noopener">YouTube</a>
        </div>
      </div>
      <p class="kl-wrap kl-foot__legal">
        © {{ year }} Концепт редизайна. Тексты, цены и фотографии принадлежат владельцу
        <a :href="KL_ORIG" target="_blank" rel="noopener">pchelaru.ru</a> и показаны для демонстрации.
        <NuxtLink :to="klPath('/policy')">Согласие на обработку персональных данных</NuxtLink>
      </p>
    </footer>

    <nav class="kl-tabs" aria-label="Быстрые действия">
      <NuxtLink :to="klPath('/shop')">Магазин</NuxtLink>
      <NuxtLink :to="klPath('/books')">Книги</NuxtLink>
      <a :href="klContacts.tel">Позвонить</a>
      <NuxtLink :to="klPath('/cart')">{{ count ? klRub(total) : 'Корзина' }}</NuxtLink>
    </nav>

    <div v-if="toast" class="kl-toast" role="status">{{ toast.text }}<NuxtLink :to="klPath('/cart')">Открыть</NuxtLink></div>
  </div>
</template>

<style lang="scss">
.kl-lock {
  overflow: hidden;
}
html:has(.kl) {
  scroll-padding-top: 104px;
}
.kl {
  --kl-ink: #1a2027;
  --kl-muted: #5a6673;
  --kl-pale: #edf3fa;
  --kl-line: #dbe5ef;
  --kl-main: #0b63b8;
  --kl-main-2: #084c8f;
  --kl-panel: 32px;
  --kl-r: 24px;
  --kl-gap: 120px;
  min-height: 100vh;
  overflow-x: clip;
  background: #fff;
  color: var(--kl-ink);
  font: 400 16px/1.55 'Geist', system-ui, sans-serif;

  * {
    box-sizing: border-box;
  }
  :where(h1, h2, h3, p, ul, figure, blockquote, pre) {
    margin: 0;
  }
  :where(h1, h2, h3) {
    font-weight: 500;
    line-height: 1.1;
    letter-spacing: -0.025em;
    color: var(--kl-ink);
    text-wrap: balance;
  }
  :where(b) {
    font-weight: 500;
  }
  :where(a) {
    color: inherit;
  }
  :where(img) {
    display: block;
    max-width: 100%;
  }
  :where(button, input, textarea) {
    font: inherit;
    color: inherit;
  }
  :where(a, button, input, textarea, summary):focus-visible {
    outline: 3px solid #7db7ee;
    outline-offset: 2px;
  }

  .kl-wrap {
    max-width: 1360px;
    margin-left: auto;
    margin-right: auto;
    padding-left: 32px;
    padding-right: 32px;
  }
  .kl-icon {
    width: 22px;
    height: 22px;
    flex: none;
  }
  .kl-h1 {
    font-size: clamp(38px, 4.4vw, 64px);
  }
  .kl-h2 {
    font-size: clamp(30px, 3.2vw, 46px);
  }
  .kl-lead {
    font-size: 18px;
    color: var(--kl-muted);
    max-width: 60ch;
  }
  .kl-link {
    color: var(--kl-main);
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
    &:hover {
      color: var(--kl-main-2);
    }
  }
  .kl-sec {
    margin-top: var(--kl-gap);
  }
  .kl-sec__head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 40px;
  }
  .kl-page {
    padding-top: 56px;
  }
  .kl-page__head {
    margin-bottom: 48px;
    .kl-lead {
      margin-top: 20px;
    }
  }

  .kl-btn {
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
  }
  .kl-btn--main {
    background: var(--kl-main);
    color: #fff;
    &:hover {
      background: var(--kl-main-2);
    }
  }
  .kl-btn--soft {
    background: var(--kl-pale);
    &:hover {
      background: var(--kl-line);
    }
  }
  .kl-btn--white {
    background: #fff;
    color: var(--kl-ink);
    &:hover {
      background: var(--kl-pale);
    }
  }
  .kl-round {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    flex: none;
    border: 0;
    border-radius: 50%;
    background: var(--kl-pale);
    cursor: pointer;
    &:hover {
      background: var(--kl-line);
    }
  }

  .kl-concept {
    padding: 9px 32px;
    background: var(--kl-pale);
    font-size: 13px;
    line-height: 1.4;
    text-align: center;
    color: var(--kl-muted);
  }

  /* шапка */
  .kl-head {
    position: sticky;
    z-index: 30;
    background: #fff;
  }
  .kl-strip {
    font-size: 14px;
    color: var(--kl-muted);
  }
  .kl-strip__in {
    display: flex;
    gap: 28px;
    padding-top: 12px;
    a {
      text-decoration: none;
      &:hover {
        color: var(--kl-main);
      }
    }
  }
  .kl-strip__right {
    display: flex;
    gap: 24px;
    margin-left: auto;
  }
  .kl-bar {
    position: relative;
  }
  .kl-bar__in {
    display: flex;
    align-items: center;
    gap: 16px;
    padding-top: 12px;
    padding-bottom: 12px;
  }
  .kl-logo {
    flex: none;
    img {
      width: 150px;
      height: auto;
    }
  }
  .kl-nav {
    display: flex;
    gap: 24px;
    margin: 0 auto;
    a {
      text-decoration: none;
      white-space: nowrap;
      &:hover,
      &.on {
        color: var(--kl-main);
      }
    }
  }
  .kl-nav__item {
    position: relative;
    padding: 12px 0;
  }
  .kl-nav__sub {
    position: absolute;
    top: 100%;
    left: -24px;
    display: none;
    padding: 12px;
    border: 1px solid var(--kl-line);
    border-radius: var(--kl-r);
    background: #fff;
    box-shadow:
      0 2px 6px rgb(26 32 39 / 6%),
      0 22px 54px rgb(26 32 39 / 16%);
    a {
      display: block;
      padding: 10px 16px;
      border-radius: 12px;
      &:hover {
        background: var(--kl-pale);
      }
    }
  }
  .kl-nav:not(.is-quiet) .kl-nav__item:hover .kl-nav__sub,
  .kl-nav:not(.is-quiet) .kl-nav__item:focus-within .kl-nav__sub {
    display: block;
  }
  .kl-bar__tel {
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
  }
  .kl-bar__cart {
    min-height: 46px;
    min-width: 137px;
    padding: 0 20px;
    gap: 10px;
    font-variant-numeric: tabular-nums;
  }
  .kl-round.kl-bar__burger {
    display: none;
  }
  .kl-find {
    display: flex;
    gap: 12px;
    padding-bottom: 16px;
    input {
      flex: 1;
      min-width: 0;
    }
  }
  .kl-drawer {
    display: none;
  }

  /* поля */
  :where(input, textarea) {
    width: 100%;
    min-height: 52px;
    padding: 13px 20px;
    border: 1px solid var(--kl-line);
    border-radius: 16px;
    background: #fff;
    resize: vertical;
  }
  .kl-form {
    display: grid;
    gap: 16px;
    justify-items: start;
    label {
      width: 100%;
      display: grid;
      gap: 6px;
      font-size: 14px;
      color: var(--kl-muted);
    }
    input,
    textarea {
      font-size: 16px;
      color: var(--kl-ink);
    }
  }
  .kl-form em {
    font-style: normal;
    color: #b3322b;
  }
  .kl-form [aria-invalid='true'] {
    border-color: #b3322b;
  }
  .kl-form__note a {
    white-space: nowrap;
  }
  .kl-form__note {
    font-size: 13px;
    color: var(--kl-muted);
  }
  .kl-form__done {
    display: grid;
    gap: 12px;
    justify-items: start;
    pre {
      width: 100%;
      padding: 16px 20px;
      border-radius: 16px;
      background: var(--kl-pale);
      font: inherit;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
  }
  .kl-seg {
    display: flex;
    gap: 4px;
    padding: 4px;
    border-radius: 999px;
    background: var(--kl-pale);
    button {
      flex: 1 1 auto;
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

  /* карточка товара */
  .kl-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 48px 24px;
  }
  .kl-card {
    display: flex;
    flex-direction: column;
  }
  .kl-card__link {
    display: flex;
    flex: 1;
    flex-direction: column;
    text-decoration: none;
    &:hover .kl-card__name {
      color: var(--kl-main);
    }
  }
  .kl-card__pic {
    display: grid;
    place-items: center;
    aspect-ratio: 1;
    margin-bottom: 18px;
    border-radius: var(--kl-r);
    overflow: hidden;
    background: var(--kl-pale);
    img {
      width: 88%;
      height: auto;
      transition: transform 0.3s;
    }
    &.hang img {
      width: 96%;
      transform: translateY(6%);
    }
  }
  .kl-card__link:hover .kl-card__pic:not(.hang) img {
    transform: scale(1.03);
  }
  .kl-card__name {
    font-size: 20px;
    font-weight: 500;
    line-height: 1.25;
    letter-spacing: -0.015em;
  }
  .kl-card__short {
    margin-top: 4px;
    color: var(--kl-muted);
  }
  .kl-card__buy {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: 14px;
    .kl-round {
      color: var(--kl-main);
      svg {
        width: 22px;
        height: 22px;
      }
      &:hover {
        background: var(--kl-main);
        color: #fff;
      }
    }
  }
  .kl-card__price {
    color: var(--kl-muted);
    b {
      margin-right: 4px;
      font-size: 20px;
      color: var(--kl-ink);
      white-space: nowrap;
    }
  }
  .kl-qty {
    display: inline-grid;
    grid-template-columns: 44px 48px 44px;
    flex: none;
    height: 52px;
    border-radius: 999px;
    background: var(--kl-pale);
    button,
    input {
      width: 100%;
      min-height: 0;
      height: 52px;
      padding: 0;
      border: 0;
      background: none;
      text-align: center;
      font-variant-numeric: tabular-nums;
    }
    button {
      font-size: 20px;
      cursor: pointer;
      &:disabled {
        opacity: 0.35;
        cursor: default;
      }
    }
  }
  .kl-split {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 72px;
    align-items: start;
  }
  .kl-photo {
    width: 100%;
    height: auto;
    border-radius: var(--kl-panel);
  }
  .kl-text {
    max-width: 62ch;
    > * + * {
      margin-top: 18px;
    }
    > .kl-h2 + * {
      margin-top: 24px;
    }
    .kl-btns {
      margin-top: 28px;
    }
  }
  .kl-text > .kl-link {
    display: inline-block;
  }
  .kl-btns {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  .kl-panel {
    padding: 48px;
    border-radius: var(--kl-panel);
    background: var(--kl-pale);
  }
  .kl-panel .kl-btn--soft {
    background: #fff;
    &:hover {
      background: var(--kl-line);
    }
  }
  ul.kl-list {
    margin-bottom: 0;
    padding: 0 0 0 20px;
    list-style: disc;
    li {
      padding: 4px 0;
      &::marker {
        color: var(--kl-main);
      }
    }
  }
  a[href^='tel:'] {
    white-space: nowrap;
  }
  .kl-qa {
    padding: 28px 0;
    border-top: 1px solid var(--kl-line);
    &:last-of-type {
      border-bottom: 1px solid var(--kl-line);
    }
    h3 {
      font-size: 19px;
      line-height: 1.4;
      letter-spacing: -0.01em;
      text-wrap: pretty;
    }
    p {
      margin-top: 10px;
      max-width: 78ch;
      overflow-wrap: anywhere;
    }
    small {
      display: block;
      margin-top: 10px;
      font-size: 14px;
      color: var(--kl-muted);
    }
  }
  .kl-toast {
    position: fixed;
    left: 50%;
    bottom: 28px;
    z-index: 70;
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 12px 12px 12px 24px;
    border-radius: 999px;
    background: var(--kl-ink);
    color: #fff;
    transform: translateX(-50%);
    white-space: nowrap;
    a {
      padding: 8px 18px;
      border-radius: 999px;
      background: #fff;
      color: var(--kl-ink);
      text-decoration: none;
    }
  }

  /* строки «название — цена» */
  ul.kl-rows {
    list-style: none;
    margin: 0;
    padding: 0;
    li {
      border-top: 1px solid var(--kl-line);
    }
    li:last-child {
      border-bottom: 1px solid var(--kl-line);
    }
    a {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 24px;
      padding: 18px 0;
      text-decoration: none;
      &:hover {
        color: var(--kl-main);
      }
    }
    b {
      font-weight: 500;
      text-align: right;
      white-space: nowrap;
    }
    small {
      display: block;
      font-size: 14px;
      color: var(--kl-muted);
    }
    b small {
      font-weight: 400;
      text-align: right;
    }
  }

  /* условия доставки */
  .kl-solid {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: 48px;
    align-items: end;
    padding: 56px;
    border-radius: var(--kl-panel);
    background: var(--kl-main);
    color: #fff;
    h2 {
      color: #fff;
    }
    p + p {
      margin-top: 12px;
    }
    .kl-btn {
      margin-top: 28px;
    }
  }
  .kl-map {
    position: relative;
    min-height: 420px;
    border-radius: var(--kl-r);
    overflow: hidden;
    background: var(--kl-pale);
    iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
    }
    > a {
      position: absolute;
      inset: 0;
      display: grid;
      place-content: center;
      padding: 24px;
      text-align: center;
    }
  }

  /* подвал */
  .kl-foot {
    margin-top: var(--kl-gap);
    padding: 64px 0 40px;
    background: var(--kl-pale);
  }
  .kl-foot__in {
    display: grid;
    grid-template-columns: 1.2fr 1.4fr 1fr;
    gap: 48px;
    nav {
      columns: 2;
      a {
        display: block;
        padding: 5px 0;
      }
    }
    a {
      text-decoration: none;
      &:hover {
        color: var(--kl-main);
      }
    }
    p {
      margin-top: 16px;
      max-width: 32ch;
      color: var(--kl-muted);
    }
  }
  .kl-foot__logo {
    width: 160px;
    height: auto;
  }
  .kl-foot__contacts {
    display: grid;
    gap: 8px;
    align-content: start;
    justify-items: start;
  }
  .kl-foot__tel {
    font-size: 22px;
    font-weight: 500;
    white-space: nowrap;
  }
  p.kl-foot__legal {
    margin-top: 48px;
    font-size: 13px;
    color: var(--kl-muted);
  }
  .kl-tabs {
    display: none;
  }

  .kl-modal {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: grid;
    padding: 24px;
    overflow-y: auto;
    background: rgb(16 24 34 / 55%);
  }
  .kl-modal__in {
    position: relative;
    width: min(100%, 520px);
    margin: auto;
    padding: 40px;
    border-radius: var(--kl-panel);
    background: #fff;
    outline: 0;
    h2 {
      margin-bottom: 24px;
      padding-right: 48px;
      font-size: 30px;
    }
    > .kl-round {
      position: absolute;
      top: 28px;
      right: 28px;
    }
  }
}

@media (max-width: 1400px) {
  .kl .kl-nav {
    gap: 18px;
  }
  .kl .kl-bar__in {
    gap: 14px;
  }
}
@media (max-width: 1199px) {
  .kl {
    .kl-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .kl-nav,
    .kl-strip {
      display: none;
    }
    .kl-bar__in > .kl-round:not(.kl-bar__burger) {
      margin-left: auto;
    }
    .kl-round.kl-bar__burger {
      display: grid;
    }
    .kl-drawer {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      display: grid;
      justify-items: start;
      gap: 4px;
      max-height: calc(100dvh - 76px);
      padding: 8px 32px 32px;
      overflow-y: auto;
      background: #fff;
      box-shadow: 0 30px 60px rgb(26 32 39 / 18%);
      > a {
        padding: 9px 0;
        font-size: 22px;
        font-weight: 500;
        text-decoration: none;
      }
      > .kl-btn {
        margin: 16px 0;
      }
      p {
        color: var(--kl-muted);
      }
    }
    .kl-drawer__sub {
      display: grid;
      padding-bottom: 8px;
      a {
        padding: 7px 0;
        color: var(--kl-muted);
        text-decoration: none;
      }
    }
    .kl-drawer__soc {
      display: flex;
      gap: 20px;
      margin-top: 8px;
    }
  }
}
@media (max-width: 989px) {
  .kl {
    --kl-gap: 88px;
    .kl-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .kl-solid {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
      padding: 40px;
    }
    .kl-split {
      grid-template-columns: minmax(0, 1fr);
      gap: 40px;
    }
    .kl-foot__in {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }
  }
}
@media (max-width: 768px) {
  .kl {
    --kl-gap: 72px;
    --kl-panel: 28px;
    --kl-r: 20px;
    padding-bottom: 76px;
    .kl-wrap {
      padding-left: 16px;
      padding-right: 16px;
    }
    .kl-concept {
      padding: 8px 16px;
      font-size: 12px;
    }
    .kl-bar__tel,
    .kl-btn.kl-bar__cart {
      display: none;
    }
    .kl-bar__in {
      gap: 8px;
    }
    .kl-logo img {
      width: 122px;
    }
    .kl-drawer {
      padding: 8px 16px 96px;
    }
    .kl-page {
      padding-top: 28px;
    }
    .kl-page__head {
      margin-bottom: 32px;
    }
    .kl-sec__head {
      flex-direction: column;
      gap: 12px;
      margin-bottom: 28px;
    }
    .kl-grid {
      gap: 32px 12px;
    }
    .kl-card__pic {
      margin-bottom: 12px;
    }
    .kl-card__name {
      font-size: 17px;
    }
    .kl-card__short {
      font-size: 14px;
      line-height: 1.4;
    }
    .kl-card__buy {
      gap: 6px;
      margin-top: 10px;
    }
    .kl-card__price {
      font-size: 13px;
      line-height: 1.3;
      b {
        display: block;
        font-size: 18px;
      }
    }
    .kl-panel {
      padding: 28px 20px;
    }
    .kl-split {
      gap: 32px;
    }
    .kl-toast {
      bottom: 80px;
      left: 12px;
      right: 12px;
      justify-content: space-between;
      padding-left: 20px;
      font-size: 14px;
      line-height: 1.3;
      transform: none;
      white-space: normal;
    }
    .kl-solid {
      padding: 32px 24px;
    }
    .kl-foot {
      padding: 48px 0 32px;
    }
    .kl-foot__in {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
    }
    .kl-tabs {
      position: fixed;
      left: 8px;
      right: 8px;
      bottom: 8px;
      z-index: 40;
      display: grid;
      grid-template-columns: 1.1fr 1fr 1.3fr 1.3fr;
      padding: 5px;
      border-radius: 999px;
      background: #fff;
      box-shadow:
        0 0 0 1px var(--kl-line),
        0 10px 34px rgb(26 32 39 / 20%);
      a,
      button {
        display: grid;
        place-items: center;
        min-height: 48px;
        padding: 0;
        border: 0;
        border-radius: 999px;
        background: none;
        font-size: 15px;
        font-weight: 500;
        text-decoration: none;
      }
      a:last-child {
        background: var(--kl-main);
        color: #fff;
      }
    }
    .kl-modal {
      padding: 12px;
    }
    .kl-modal__in {
      padding: 28px 20px;
      > .kl-round {
        top: 18px;
        right: 16px;
      }
    }
    .kl-seg button {
      padding: 0 8px;
      font-size: 14px;
    }
  }
}
</style>
