<script lang="ts" setup>
import { MP_ORIG, mpCats, mpContacts, mpMenu, mpPath } from '~/utils/medpolyana'
import { useMpForm } from '~/composables/useMedpolyana'
import MpIcon from '~/components/redesign/medpolyana/MpIcon.vue'
import MpForm from '~/components/redesign/medpolyana/MpForm.vue'

const route = useRoute()
const router = useRouter()
const { open, text, ask } = useMpForm()

useSeoMeta({
  title: 'Семейная пасека «Медовая поляна», Уфа | Концепт редизайна',
  description: 'Концепт редизайна сайта семейной пасеки «Медовая поляна»: башкирский мёд, соты, подарочные наборы и продукты пчеловодства.',
  ogTitle: 'Медовая поляна — концепт редизайна',
  ogDescription: 'Соберите подарочную башню из четырёх сортов мёда прямо на первом экране.',
  ogImage: 'https://andryushov.me/redesign/medpolyana/og.jpg',
  ogType: 'website',
  robots: 'noindex, nofollow',
})
useHead({
  htmlAttrs: { lang: 'ru' },
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Geologica:wght@300..600&display=swap' },
  ],
})

const year = new Date().getFullYear()
const isOn = (to: string) => route.path.startsWith(mpPath(to))
const menu = ref(false)
const quiet = ref(false)
const find = ref(false)
const q = ref('')
const qEl = ref<HTMLInputElement | null>(null)
const dialog = ref<HTMLElement | null>(null)

const toggleFind = () => {
  find.value = !find.value
  menu.value = false
  if (find.value) nextTick(() => qEl.value?.focus())
}
const search = () => {
  if (q.value.trim()) router.push({ path: mpPath('/search'), query: { q: q.value.trim() } })
}
const askFromMenu = () => {
  menu.value = false
  ask()
}

// Белая верхняя строка уезжает, строка с меню остаётся
const strip = ref<HTMLElement | null>(null)
const stick = ref(0)
const measure = () => (stick.value = strip.value?.offsetHeight ?? 0)

watch(
  () => route.fullPath,
  () => {
    menu.value = false
    find.value = false
    open.value = false
    quiet.value = true
    if (import.meta.client && document.activeElement instanceof HTMLElement) document.activeElement.blur()
  },
)
watch([menu, open], ([m, o]) => {
  if (import.meta.client) document.documentElement.classList.toggle('mp-lock', m || o)
})
watch(open, (o) => o && nextTick(() => dialog.value?.focus()))
const onKey = (e: KeyboardEvent) => {
  if (e.key !== 'Escape') return
  menu.value = false
  open.value = false
  find.value = false
}
onMounted(() => {
  measure()
  window.addEventListener('resize', measure)
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', measure)
  window.removeEventListener('keydown', onKey)
  document.documentElement.classList.remove('mp-lock')
})
</script>

<template>
  <div class="mp">
    <div class="mp-concept">
      Концепт редизайна. Это не официальный сайт пасеки, заказы здесь никуда не отправляются.
      <a :href="MP_ORIG" target="_blank" rel="noopener">Оригинал</a>
    </div>

    <header class="mp-head" :style="{ top: `-${stick}px` }">
      <div ref="strip" class="mp-strip">
        <div class="mp-wrap mp-strip__in">
          <span>{{ mpContacts.place }}, {{ mpContacts.address }}</span>
          <span>{{ mpContacts.hours }}</span>
          <span class="mp-strip__right">
            <a :href="mpContacts.tg" target="_blank" rel="noopener">Telegram</a>
            <a :href="mpContacts.vk" target="_blank" rel="noopener">ВКонтакте</a>
            <NuxtLink :to="mpPath('/account')">Регистрация</NuxtLink>
          </span>
        </div>
      </div>
      <div class="mp-bar">
        <div class="mp-wrap mp-bar__in">
          <NuxtLink :to="mpPath()" class="mp-logo" aria-label="Медовая поляна, на главную"><img src="/redesign/medpolyana/logo.png" alt="Медовая поляна" width="480" height="238" /></NuxtLink>
          <nav class="mp-nav" :class="{ 'is-quiet': quiet }" aria-label="Меню" @mouseleave="quiet = false">
            <span v-for="m in mpMenu" :key="m.to" class="mp-nav__item">
              <NuxtLink :to="mpPath(m.to)" :class="{ on: isOn(m.to) || (m.to === '/products' && isOn('/product')) }">{{ m.n }}</NuxtLink>
              <span v-if="m.to === '/products'" class="mp-nav__sub">
                <NuxtLink v-for="c in mpCats" :key="c.id" :to="{ path: mpPath('/products'), hash: `#${c.id}` }">{{ c.n }}</NuxtLink>
              </span>
            </span>
          </nav>
          <button type="button" class="mp-round" aria-label="Поиск" :aria-expanded="find" @click="toggleFind"><MpIcon :name="find ? 'close' : 'search'" /></button>
          <a :href="mpContacts.tel" class="mp-bar__tel">{{ mpContacts.phone }}</a>
          <button type="button" class="mp-btn mp-btn--main mp-bar__ask" @click="ask()">Оставить заявку</button>
          <button type="button" class="mp-round mp-bar__burger" aria-label="Меню" :aria-expanded="menu" @click="menu = !menu"><MpIcon :name="menu ? 'close' : 'menu'" /></button>
        </div>
        <form v-if="find" class="mp-wrap mp-find" role="search" @submit.prevent="search">
          <input ref="qEl" v-model="q" type="search" placeholder="Например, перга" aria-label="Поиск по сайту" />
          <button type="submit" class="mp-btn mp-btn--main">Найти</button>
        </form>
        <nav v-if="menu" class="mp-drawer" aria-label="Меню">
          <template v-for="m in mpMenu" :key="m.to">
            <NuxtLink :to="mpPath(m.to)">{{ m.n }}</NuxtLink>
            <span v-if="m.to === '/products'" class="mp-drawer__sub">
              <NuxtLink v-for="c in mpCats" :key="c.id" :to="{ path: mpPath('/products'), hash: `#${c.id}` }">{{ c.n }}</NuxtLink>
            </span>
          </template>
          <NuxtLink :to="mpPath('/account')">Регистрация</NuxtLink>
          <button type="button" class="mp-btn mp-btn--main" @click="askFromMenu">Оставить заявку</button>
          <p>{{ mpContacts.place }}, {{ mpContacts.address }}<br />{{ mpContacts.hours }}</p>
          <p class="mp-drawer__soc">
            <a :href="mpContacts.tg" target="_blank" rel="noopener">Telegram</a>
            <a :href="mpContacts.vk" target="_blank" rel="noopener">ВКонтакте</a>
          </p>
        </nav>
      </div>
    </header>

    <main class="mp-main"><NuxtPage /></main>

    <footer class="mp-foot">
      <div class="mp-wrap mp-foot__in">
        <div>
          <img class="mp-foot__logo" src="/redesign/medpolyana/logo.png" alt="Медовая поляна" width="480" height="238" loading="lazy" />
          <p>Семейная пасека. Республика Башкортостан, Караидельский район</p>
        </div>
        <nav aria-label="Разделы">
          <NuxtLink v-for="m in mpMenu" :key="m.to" :to="mpPath(m.to)">{{ m.n }}</NuxtLink>
          <NuxtLink :to="mpPath('/account')">Регистрация</NuxtLink>
        </nav>
        <div class="mp-foot__contacts">
          <a :href="mpContacts.tel" class="mp-foot__tel">{{ mpContacts.phone }}</a>
          <a :href="`mailto:${mpContacts.mail}`">{{ mpContacts.mail }}</a>
          <a :href="mpContacts.wa" target="_blank" rel="noopener">WhatsApp</a>
          <a :href="mpContacts.tg" target="_blank" rel="noopener">Telegram</a>
          <a :href="mpContacts.vk" target="_blank" rel="noopener">ВКонтакте</a>
        </div>
      </div>
      <p class="mp-wrap mp-foot__legal">
        © {{ year }} Концепт редизайна. Тексты, цены и фотографии принадлежат владельцам
        <a :href="MP_ORIG" target="_blank" rel="noopener">медоваяполяна.рф</a> и показаны для демонстрации.
        <NuxtLink :to="mpPath('/policy')">Политика конфиденциальности</NuxtLink>
      </p>
    </footer>

    <nav class="mp-tabs" aria-label="Быстрые действия">
      <NuxtLink :to="mpPath('/products')">Мёд</NuxtLink>
      <NuxtLink :to="mpPath('/prices')">Цены</NuxtLink>
      <a :href="mpContacts.tel">Позвонить</a>
      <button type="button" @click="ask()">Заявка</button>
    </nav>

    <div v-if="open" class="mp-modal" @mousedown.self="open = false">
      <div ref="dialog" class="mp-modal__in" role="dialog" aria-modal="true" aria-label="Оставить заявку" tabindex="-1">
        <button type="button" class="mp-round" aria-label="Закрыть" @click="open = false"><MpIcon name="close" /></button>
        <h2>Оставить заявку</h2>
        <MpForm :text="text" tabs />
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.mp-lock {
  overflow: hidden;
}
html:has(.mp) {
  scroll-padding-top: 104px;
}
.mp {
  --mp-ink: #172427;
  --mp-muted: #586a6d;
  --mp-pale: #edf5f4;
  --mp-line: #dce8e6;
  --mp-main: #0a727b;
  --mp-main-2: #075860;
  --mp-panel: 36px;
  --mp-r: 24px;
  --mp-gap: 120px;
  min-height: 100vh;
  overflow-x: clip;
  background: #fff;
  color: var(--mp-ink);
  font: 350 16px/1.55 'Geologica', system-ui, sans-serif;

  * {
    box-sizing: border-box;
  }
  :where(h1, h2, h3, p, ul, figure, blockquote, pre) {
    margin: 0;
  }
  :where(h1, h2, h3) {
    font-weight: 450;
    line-height: 1.1;
    letter-spacing: -0.025em;
    color: var(--mp-ink);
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
    outline: 3px solid #5cc9b4;
    outline-offset: 2px;
  }

  .mp-wrap {
    max-width: 1360px;
    margin-left: auto;
    margin-right: auto;
    padding-left: 32px;
    padding-right: 32px;
  }
  .mp-icon {
    width: 22px;
    height: 22px;
    flex: none;
  }
  .mp-h1 {
    font-size: clamp(38px, 4.4vw, 64px);
  }
  .mp-h2 {
    font-size: clamp(30px, 3.2vw, 46px);
  }
  .mp-lead {
    font-size: 18px;
    color: var(--mp-muted);
    max-width: 60ch;
  }
  .mp-link {
    color: var(--mp-main);
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
    &:hover {
      color: var(--mp-main-2);
    }
  }
  .mp-sec {
    margin-top: var(--mp-gap);
  }
  .mp-sec__head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 40px;
  }
  .mp-page {
    padding-top: 56px;
  }
  .mp-page__head {
    margin-bottom: 48px;
    .mp-lead {
      margin-top: 20px;
    }
  }

  .mp-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 52px;
    padding: 0 28px;
    border: 0;
    border-radius: 999px;
    font-weight: 450;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    transition: background 0.2s;
  }
  .mp-btn--main {
    background: var(--mp-main);
    color: #fff;
    &:hover {
      background: var(--mp-main-2);
    }
  }
  .mp-btn--soft {
    background: var(--mp-pale);
    &:hover {
      background: var(--mp-line);
    }
  }
  .mp-btn--white {
    background: #fff;
    color: var(--mp-ink);
    &:hover {
      background: var(--mp-pale);
    }
  }
  .mp-round {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    flex: none;
    border: 0;
    border-radius: 50%;
    background: var(--mp-pale);
    cursor: pointer;
    &:hover {
      background: var(--mp-line);
    }
  }

  .mp-concept {
    padding: 9px 32px;
    background: var(--mp-pale);
    font-size: 13px;
    line-height: 1.4;
    text-align: center;
    color: var(--mp-muted);
  }

  /* шапка */
  .mp-head {
    position: sticky;
    z-index: 30;
    background: #fff;
  }
  .mp-strip {
    font-size: 14px;
    color: var(--mp-muted);
  }
  .mp-strip__in {
    display: flex;
    gap: 28px;
    padding-top: 12px;
    a {
      text-decoration: none;
      &:hover {
        color: var(--mp-main);
      }
    }
  }
  .mp-strip__right {
    display: flex;
    gap: 24px;
    margin-left: auto;
  }
  .mp-bar {
    position: relative;
  }
  .mp-bar__in {
    display: flex;
    align-items: center;
    gap: 16px;
    padding-top: 12px;
    padding-bottom: 12px;
  }
  .mp-logo {
    flex: none;
    img {
      width: 122px;
      height: auto;
    }
  }
  .mp-nav {
    display: flex;
    gap: 24px;
    margin: 0 auto;
    a {
      text-decoration: none;
      white-space: nowrap;
      &:hover,
      &.on {
        color: var(--mp-main);
      }
    }
  }
  .mp-nav__item {
    position: relative;
    padding: 12px 0;
  }
  .mp-nav__sub {
    position: absolute;
    top: 100%;
    left: -24px;
    display: none;
    padding: 12px;
    border: 1px solid var(--mp-line);
    border-radius: var(--mp-r);
    background: #fff;
    box-shadow:
      0 2px 6px rgb(23 36 39 / 6%),
      0 22px 54px rgb(23 36 39 / 16%);
    a {
      display: block;
      padding: 10px 16px;
      border-radius: 12px;
      &:hover {
        background: var(--mp-pale);
      }
    }
  }
  .mp-nav:not(.is-quiet) .mp-nav__item:hover .mp-nav__sub,
  .mp-nav:not(.is-quiet) .mp-nav__item:focus-within .mp-nav__sub {
    display: block;
  }
  .mp-bar__tel {
    font-weight: 450;
    text-decoration: none;
    white-space: nowrap;
  }
  .mp-bar__ask {
    min-height: 46px;
    padding: 0 22px;
  }
  .mp-round.mp-bar__burger {
    display: none;
  }
  .mp-find {
    display: flex;
    gap: 12px;
    padding-bottom: 16px;
    input {
      flex: 1;
      min-width: 0;
    }
  }
  .mp-drawer {
    display: none;
  }

  /* поля */
  :where(input, textarea) {
    width: 100%;
    min-height: 52px;
    padding: 13px 20px;
    border: 1px solid var(--mp-line);
    border-radius: 16px;
    background: #fff;
    resize: vertical;
  }
  .mp-form {
    display: grid;
    gap: 16px;
    label {
      display: grid;
      gap: 6px;
      font-size: 14px;
      color: var(--mp-muted);
    }
    input,
    textarea {
      font-size: 16px;
      color: var(--mp-ink);
    }
  }
  .mp-form__err {
    color: #b3322b;
  }
  .mp-form__note a {
    white-space: nowrap;
  }
  .mp-form__note {
    font-size: 13px;
    color: var(--mp-muted);
  }
  .mp-form__done {
    display: grid;
    gap: 12px;
    justify-items: start;
    pre {
      width: 100%;
      padding: 16px 20px;
      border-radius: 16px;
      background: var(--mp-pale);
      font: inherit;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
  }
  .mp-seg {
    display: flex;
    gap: 4px;
    padding: 4px;
    border-radius: 999px;
    background: var(--mp-pale);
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
        font-weight: 450;
      }
    }
  }

  /* карточка */
  .mp-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 48px 24px;
  }
  .mp-card {
    display: flex;
    flex-direction: column;
    text-decoration: none;
  }
  .mp-card__pic {
    display: grid;
    place-items: center;
    aspect-ratio: 4 / 3;
    margin-bottom: 20px;
    border-radius: var(--mp-r);
    overflow: hidden;
    background: var(--mp-pale);
    .mp-tower {
      width: 82%;
      transition: transform 0.3s;
    }
    &.photo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s;
    }
    .mp-card__bee {
      width: 72px;
      opacity: 0.85;
    }
  }
  .mp-card:hover .mp-tower,
  .mp-card:hover .photo img {
    transform: scale(1.03);
  }
  .mp-card__name {
    font-size: 22px;
    font-weight: 450;
    line-height: 1.2;
    letter-spacing: -0.015em;
  }
  .mp-card__short {
    margin-top: 6px;
    color: var(--mp-muted);
  }
  .mp-card__price {
    margin-top: 12px;
    color: var(--mp-muted);
    b {
      font-size: 18px;
      color: var(--mp-ink);
    }
  }

  /* строки «название — цена» */
  ul.mp-rows {
    list-style: none;
    margin: 0;
    padding: 0;
    li {
      border-top: 1px solid var(--mp-line);
    }
    li:last-child {
      border-bottom: 1px solid var(--mp-line);
    }
    a {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 24px;
      padding: 18px 0;
      text-decoration: none;
      &:hover {
        color: var(--mp-main);
      }
    }
    b {
      font-weight: 450;
      text-align: right;
      white-space: nowrap;
    }
    small {
      display: block;
      font-size: 14px;
      color: var(--mp-muted);
    }
    b small {
      font-weight: 350;
      text-align: right;
    }
  }

  /* условия доставки */
  .mp-solid {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: 48px;
    align-items: end;
    padding: 56px;
    border-radius: var(--mp-panel);
    background: var(--mp-main);
    color: #fff;
    h2 {
      color: #fff;
    }
    p + p {
      margin-top: 12px;
    }
    .mp-btn {
      margin-top: 28px;
    }
  }
  .mp-map {
    position: relative;
    min-height: 420px;
    border-radius: var(--mp-r);
    overflow: hidden;
    background: var(--mp-pale);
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
  .mp-foot {
    margin-top: var(--mp-gap);
    padding: 64px 0 40px;
    background: var(--mp-pale);
  }
  .mp-foot__in {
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
        color: var(--mp-main);
      }
    }
    p {
      margin-top: 16px;
      max-width: 32ch;
      color: var(--mp-muted);
    }
  }
  .mp-foot__logo {
    width: 160px;
    height: auto;
  }
  .mp-foot__contacts {
    display: grid;
    gap: 8px;
    align-content: start;
    justify-items: start;
  }
  .mp-foot__tel {
    font-size: 22px;
    font-weight: 450;
    white-space: nowrap;
  }
  p.mp-foot__legal {
    margin-top: 48px;
    font-size: 13px;
    color: var(--mp-muted);
  }
  .mp-tabs {
    display: none;
  }

  .mp-modal {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: grid;
    padding: 24px;
    overflow-y: auto;
    background: rgb(12 26 28 / 55%);
  }
  .mp-modal__in {
    position: relative;
    width: min(100%, 520px);
    margin: auto;
    padding: 40px;
    border-radius: var(--mp-panel);
    background: #fff;
    outline: 0;
    h2 {
      margin-bottom: 24px;
      padding-right: 48px;
      font-size: 30px;
    }
    > .mp-round {
      position: absolute;
      top: 28px;
      right: 28px;
    }
  }
}

@media (max-width: 1400px) {
  .mp .mp-nav {
    gap: 18px;
  }
  .mp .mp-bar__in {
    gap: 14px;
  }
}
@media (max-width: 1199px) {
  .mp {
    .mp-nav,
    .mp-strip {
      display: none;
    }
    .mp-bar__in > .mp-round:not(.mp-bar__burger) {
      margin-left: auto;
    }
    .mp-round.mp-bar__burger {
      display: grid;
    }
    .mp-drawer {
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
      box-shadow: 0 30px 60px rgb(23 36 39 / 18%);
      > a {
        padding: 9px 0;
        font-size: 22px;
        font-weight: 450;
        text-decoration: none;
      }
      > .mp-btn {
        margin: 16px 0;
      }
      p {
        color: var(--mp-muted);
      }
    }
    .mp-drawer__sub {
      display: grid;
      padding-bottom: 8px;
      a {
        padding: 7px 0;
        color: var(--mp-muted);
        text-decoration: none;
      }
    }
    .mp-drawer__soc {
      display: flex;
      gap: 20px;
      margin-top: 8px;
    }
  }
}
@media (max-width: 989px) {
  .mp {
    --mp-gap: 88px;
    .mp-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .mp-solid {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
      padding: 40px;
    }
    .mp-foot__in {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }
  }
}
@media (max-width: 768px) {
  .mp {
    --mp-gap: 72px;
    --mp-panel: 28px;
    --mp-r: 20px;
    padding-bottom: 76px;
    .mp-wrap {
      padding-left: 16px;
      padding-right: 16px;
    }
    .mp-concept {
      padding: 8px 16px;
      font-size: 12px;
    }
    .mp-bar__tel,
    .mp-btn.mp-bar__ask {
      display: none;
    }
    .mp-bar__in {
      gap: 8px;
    }
    .mp-logo img {
      width: 108px;
    }
    .mp-drawer {
      padding: 8px 16px 96px;
    }
    .mp-page {
      padding-top: 28px;
    }
    .mp-page__head {
      margin-bottom: 32px;
    }
    .mp-sec__head {
      flex-direction: column;
      gap: 12px;
      margin-bottom: 28px;
    }
    .mp-grid {
      gap: 32px 12px;
    }
    .mp-card__pic {
      aspect-ratio: 1;
      margin-bottom: 14px;
      .mp-tower {
        width: 96%;
      }
    }
    .mp-card__name {
      font-size: 18px;
    }
    .mp-card__short {
      font-size: 14px;
      line-height: 1.4;
    }
    .mp-card__price {
      margin-top: auto;
      padding-top: 10px;
      font-size: 14px;
    }
    .mp-solid {
      padding: 32px 24px;
    }
    .mp-foot {
      padding: 48px 0 32px;
    }
    .mp-foot__in {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
    }
    .mp-tabs {
      position: fixed;
      left: 8px;
      right: 8px;
      bottom: 8px;
      z-index: 40;
      display: grid;
      grid-template-columns: 1fr 1fr 1.4fr 1.3fr;
      padding: 5px;
      border-radius: 999px;
      background: #fff;
      box-shadow:
        0 0 0 1px var(--mp-line),
        0 10px 34px rgb(23 36 39 / 20%);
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
        font-weight: 450;
        text-decoration: none;
      }
      button {
        background: var(--mp-main);
        color: #fff;
      }
    }
    .mp-modal {
      padding: 12px;
    }
    .mp-modal__in {
      padding: 28px 20px;
      > .mp-round {
        top: 18px;
        right: 16px;
      }
    }
    .mp-seg button {
      padding: 0 8px;
      font-size: 14px;
    }
  }
}
</style>
