<script lang="ts" setup>
import PzIcon from '~/components/redesign/svoyapaseka/PzIcon.vue'
import PzLogo from '~/components/redesign/svoyapaseka/PzLogo.vue'
import PzDialog from '~/components/redesign/svoyapaseka/PzDialog.vue'

const route = useRoute()
const router = useRouter()
const { count, total, fav, cmp, city, persist, toast, dialog } = usePz()

useSeoMeta({
  title: 'Пасека Здоровья Букиных | Концепт редизайна',
  description: 'Концепт редизайна магазина семейной пасеки Букиных: мёд по сортам и весу, маточное молочко, перга, прополис, подарочные наборы.',
  ogTitle: 'Пасека Здоровья Букиных — концепт редизайна',
  ogDescription: 'Выберите сорт и вес, и мёд в вазе поднимется до отметки с ценой.',
  ogImage: 'https://andryushov.me/redesign/svoyapaseka/og.jpg',
  ogType: 'website',
  robots: 'noindex, nofollow',
})
useHead({
  htmlAttrs: { lang: 'ru' },
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Sofia+Sans:wght@400..600&display=swap' },
  ],
})

const year = new Date().getFullYear()
const isOn = (to: string) => route.path.startsWith(pzPath(to))
const menu = ref(false)
const cat = ref(false)
const find = ref(false)
const q = ref('')
const qEl = ref<HTMLInputElement | null>(null)
const hits = computed(() => (q.value.trim().length > 1 ? pzSearch(q.value).slice(0, 5) : []))
const shut = () => {
  menu.value = false
  cat.value = false
  find.value = false
}
const open = (what: 'menu' | 'cat' | 'find') => {
  const r = { menu, cat, find }[what]
  const next = !r.value
  shut()
  r.value = next
  if (what === 'find' && next) nextTick(() => qEl.value?.focus())
}
const search = () => {
  if (q.value.trim()) router.push({ path: pzPath('/search'), query: { q: q.value.trim() } })
}

// Верхняя строка уезжает, строка с меню остаётся
const strip = ref<HTMLElement | null>(null)
const stick = ref(0)
const measure = () => (stick.value = strip.value?.offsetHeight ?? 0)
watch(
  () => route.fullPath,
  () => {
    shut()
    toast.value = null
    dialog.value = null
  },
)
watch(menu, (m) => import.meta.client && document.documentElement.classList.toggle('pz-lock', m))
let hide: ReturnType<typeof setTimeout> | undefined
watch(
  () => toast.value?.id,
  () => {
    clearTimeout(hide)
    hide = setTimeout(() => (toast.value = null), 3500)
  },
)
const onKey = (e: KeyboardEvent) => e.key === 'Escape' && shut()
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
  document.documentElement.classList.remove('pz-lock')
})
</script>

<template>
  <div class="pz">
    <div class="pz-concept">
      Концепт редизайна. Это не официальный сайт магазина, заказы здесь никуда не отправляются.
      <a :href="PZ_ORIG" target="_blank" rel="noopener">Оригинал</a>
    </div>

    <header class="pz-head" :style="{ top: `-${stick}px` }">
      <div ref="strip" class="pz-strip">
        <div class="pz-wrap pz-strip__in">
          <span>Ваш город: <button type="button" @click="dialog = { kind: 'city' }">{{ city }}</button></span>
          <span class="pz-strip__free">Доставка по Москве бесплатно от 3 000 ₽</span>
          <span class="pz-strip__right">
            <NuxtLink :to="pzPath('/compare')">Сравнение{{ cmp.length ? ` ${cmp.length}` : '' }}</NuxtLink>
            <NuxtLink :to="pzPath('/account')">Войти</NuxtLink>
            <NuxtLink :to="pzPath('/contacts#write')">Отправить сообщение</NuxtLink>
            <a :href="pzContacts.tel" class="pz-strip__tel">{{ pzContacts.phone }}</a>
          </span>
        </div>
      </div>
      <div class="pz-bar">
        <div class="pz-wrap pz-bar__in">
          <NuxtLink :to="pzPath()" class="pz-bar__logo" aria-label="Пасека Здоровья Букиных, на главную"><PzLogo /></NuxtLink>
          <button type="button" class="pz-btn pz-btn--soft pz-bar__cat" :aria-expanded="cat" @click="open('cat')"><PzIcon :name="cat ? 'close' : 'catalog'" />Все товары</button>
          <nav class="pz-nav" aria-label="Меню">
            <NuxtLink v-for="m in pzMenu" :key="m.to" :to="pzPath(m.to)" :class="{ on: isOn(m.to) }">{{ m.n }}</NuxtLink>
          </nav>
          <button type="button" class="pz-round" aria-label="Поиск" :aria-expanded="find" @click="open('find')"><PzIcon :name="find ? 'close' : 'search'" /></button>
          <NuxtLink :to="pzPath('/favorites')" class="pz-round pz-bar__fav" aria-label="Список желаний"><PzIcon name="heart" /><i v-if="fav.length">{{ fav.length }}</i></NuxtLink>
          <NuxtLink :to="pzPath('/cart')" class="pz-btn pz-btn--main pz-bar__cart"><PzIcon name="cart" /><span>{{ count ? pzRub(total) : 'Корзина' }}</span></NuxtLink>
          <button type="button" class="pz-round pz-bar__burger" aria-label="Меню" :aria-expanded="menu" @click="open('menu')"><PzIcon :name="menu ? 'close' : 'menu'" /></button>
        </div>

        <div v-if="find" class="pz-drop">
          <div class="pz-wrap">
            <form class="pz-find" role="search" @submit.prevent="search">
              <input ref="qEl" v-model="q" class="pz-input" type="search" placeholder="Например, гречишный мёд" aria-label="Поиск по сайту" />
              <button type="submit" class="pz-btn pz-btn--main">Найти</button>
            </form>
            <ul v-if="hits.length" class="pz-hits">
              <li v-for="p in hits" :key="p.id">
                <NuxtLink :to="pzPath(`/product/${p.id}`)"><img :src="pzPhoto(p)" alt="" width="56" height="56" /><span>{{ p.n }}</span><b>{{ pzMin(p) ? `${p.v.length > 1 ? 'от ' : ''}${pzRub(pzMin(p))}` : 'по запросу' }}</b></NuxtLink>
              </li>
              <li><button type="button" class="pz-link" @click="search">Показать все совпадения</button></li>
            </ul>
            <p v-else-if="q.trim().length > 1" class="pz-muted pz-hits__none">Ничего не нашли. Попробуйте «липовый», «перга» или «набор».</p>
          </div>
        </div>

        <div v-if="cat" class="pz-drop">
          <div class="pz-wrap pz-mega">
            <div v-for="c in pzSections" :key="c.id" class="pz-mega__sec">
              <NuxtLink :to="pzPath(`/catalog/${c.id}`)">{{ c.n }}</NuxtLink>
              <NuxtLink v-for="x in c.sub" :key="x.id" :to="{ path: pzPath(`/catalog/${c.id}`), query: { sub: x.id } }" class="pz-mega__sub">{{ x.n }}</NuxtLink>
            </div>
          </div>
        </div>

        <nav v-if="menu" class="pz-drawer" aria-label="Меню">
          <div class="pz-wrap">
            <div class="pz-drawer__main"><NuxtLink v-for="m in pzMenu" :key="m.to" :to="pzPath(m.to)">{{ m.n }}</NuxtLink></div>
            <p class="pz-drawer__h">Все товары</p>
            <div class="pz-drawer__cats"><NuxtLink v-for="c in pzSections" :key="c.id" :to="pzPath(`/catalog/${c.id}`)">{{ c.n }}</NuxtLink></div>
            <div class="pz-drawer__sub">
              <button type="button" @click="((menu = false), (dialog = { kind: 'city' }))">Ваш город: {{ city }}</button>
              <NuxtLink :to="pzPath('/account')">Личный кабинет</NuxtLink>
              <NuxtLink :to="pzPath('/favorites')">Список желаний{{ fav.length ? `, ${fav.length}` : '' }}</NuxtLink>
              <NuxtLink :to="pzPath('/compare')">Сравнение{{ cmp.length ? `, ${cmp.length}` : '' }}</NuxtLink>
              <NuxtLink v-for="m in pzFoot" :key="m.to" :to="pzPath(m.to)">{{ m.n }}</NuxtLink>
              <a :href="pzContacts.tel">{{ pzContacts.phone }}</a>
            </div>
          </div>
        </nav>
      </div>
    </header>

    <main class="pz-main"><NuxtPage /></main>

    <footer class="pz-foot">
      <div class="pz-wrap pz-foot__in">
        <div class="pz-foot__about">
          <PzLogo />
          <p>{{ pzContacts.address }}</p>
          <p>ООО «Пасека Здоровья», ИНН 5032213265, ОГРН 1155032008878</p>
        </div>
        <nav aria-label="Товары"><NuxtLink v-for="c in pzSections" :key="c.id" :to="pzPath(`/catalog/${c.id}`)">{{ c.n }}</NuxtLink></nav>
        <nav aria-label="Информация"><NuxtLink v-for="m in [...pzMenu, ...pzFoot]" :key="m.to" :to="pzPath(m.to)">{{ m.n }}</NuxtLink></nav>
        <div class="pz-foot__contacts">
          <a :href="pzContacts.tel" class="pz-foot__tel">{{ pzContacts.phone }}</a>
          <span>Ежедневно с 9:00 до 21:00</span>
          <a :href="pzContacts.tel2">{{ pzContacts.phone2 }}</a>
          <span>Бесплатно по России</span>
          <a :href="`mailto:${pzContacts.mail}`">{{ pzContacts.mail }}</a>
          <a :href="pzContacts.vk" target="_blank" rel="noopener">ВКонтакте</a>
          <a :href="pzContacts.ok" target="_blank" rel="noopener">Одноклассники</a>
          <a :href="pzContacts.youtube" target="_blank" rel="noopener">YouTube</a>
        </div>
      </div>
      <p class="pz-wrap pz-foot__legal">
        © {{ year }} Концепт редизайна. Тексты, цены и фотографии принадлежат владельцу
        <a :href="PZ_ORIG" target="_blank" rel="noopener">svoyapaseka.ru</a> и показаны для демонстрации.
      </p>
    </footer>

    <nav class="pz-tabs" aria-label="Быстрые действия">
      <NuxtLink :to="pzPath('/catalog')">Товары</NuxtLink>
      <NuxtLink :to="pzPath('/favorites')">Желания</NuxtLink>
      <a :href="pzContacts.tel">Позвонить</a>
      <NuxtLink :to="pzPath('/cart')" class="pz-tabs__cart">{{ count ? pzRub(total) : 'Корзина' }}</NuxtLink>
    </nav>

    <div v-if="toast" class="pz-toast" role="status"><span>{{ toast.text }}</span><NuxtLink v-if="toast.to" :to="pzPath(toast.to)">Открыть</NuxtLink></div>
    <PzDialog />
  </div>
</template>

<style lang="scss">
.pz-lock {
  overflow: hidden;
}
html:has(.pz) {
  scroll-padding-top: 110px;
}
.pz {
  --pz-ink: #211d26;
  --pz-muted: #69626f;
  --pz-pale: #f5f1f5;
  --pz-line: #e5dde6;
  --pz-main: #8a2a5f;
  --pz-main-2: #6c1d49;
  --pz-panel: 36px;
  --pz-r: 22px;
  --pz-gap: 120px;
  min-height: 100vh;
  overflow-x: clip;
  background: #fff;
  color: var(--pz-ink);
  font: 400 17px/1.5 'Sofia Sans', system-ui, sans-serif;
  -webkit-tap-highlight-color: transparent;

  * {
    box-sizing: border-box;
  }
  :where(h1, h2, h3, p, ul, dl, dd, figure, blockquote) {
    margin: 0;
  }
  :where(ul) {
    padding: 0;
    list-style: none;
  }
  :where(h1, h2, h3) {
    font-weight: 500;
    line-height: 1.08;
    letter-spacing: -0.02em;
    color: var(--pz-ink);
    text-wrap: balance;
  }
  :where(b) {
    font-weight: 600;
  }
  :where(a) {
    color: inherit;
  }
  :where(img) {
    display: block;
    max-width: 100%;
    height: auto;
  }
  :where(button, input, textarea, select) {
    font: inherit;
    color: inherit;
  }
  :where(button) {
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }
  :where(a, button, input, textarea, select, summary):focus-visible {
    outline: 3px solid #d79bbd;
    outline-offset: 2px;
  }

  .pz-wrap {
    max-width: 1400px;
    margin-left: auto;
    margin-right: auto;
    padding-left: 32px;
    padding-right: 32px;
  }
  .pz-icon {
    width: 22px;
    height: 22px;
    flex: none;
  }
  .pz-h1 {
    font-size: clamp(38px, 4.3vw, 62px);
  }
  .pz-h2 {
    font-size: clamp(30px, 3.1vw, 46px);
  }
  .pz-h3 {
    font-size: 28px;
  }
  .pz-h4 {
    font-size: 22px;
  }
  .pz-lead {
    max-width: 62ch;
    font-size: 20px;
    color: var(--pz-muted);
  }
  .pz-muted {
    color: var(--pz-muted);
  }
  .pz-err {
    color: #b3261e;
  }
  .pz-link {
    color: var(--pz-main);
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
    text-align: left;
    &:hover {
      color: var(--pz-main-2);
    }
  }
  .pz-sec {
    margin-top: var(--pz-gap);
  }
  .pz-sec__head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 40px;
  }
  .pz-page {
    padding-top: 56px;
  }
  .pz-page__head {
    margin-bottom: 48px;
    .pz-lead {
      margin-top: 18px;
    }
  }
  .pz-prose {
    max-width: 760px;
    h2 {
      margin-top: 48px;
      font-size: 28px;
    }
    p,
    ul {
      margin-top: 16px;
    }
    li {
      position: relative;
      margin-top: 10px;
      padding-left: 24px;
      &::before {
        content: '';
        position: absolute;
        left: 2px;
        top: 11px;
        width: 10px;
        height: 1px;
        background: var(--pz-main);
      }
    }
  }
  .pz-two {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 460px);
    gap: 80px;
    align-items: start;
  }
  .pz-panel {
    padding: 40px;
    border-radius: var(--pz-panel);
    background: var(--pz-pale);
  }
  .pz-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0 24px;
    margin-bottom: -48px;
  }

  .pz-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 52px;
    padding: 0 28px;
    border-radius: 999px;
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    transition: background 0.2s;
    &:active {
      transform: scale(0.98);
    }
  }
  .pz-btn--main {
    background: var(--pz-main);
    color: #fff;
    &:hover {
      background: var(--pz-main-2);
    }
  }
  .pz-btn--soft {
    background: var(--pz-pale);
    &:hover {
      background: var(--pz-line);
    }
  }
  .pz-btn--sm {
    min-height: 44px;
    padding: 0 18px;
  }
  .pz-round {
    position: relative;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    flex: none;
    border-radius: 50%;
    &:hover {
      background: var(--pz-pale);
    }
    i {
      position: absolute;
      top: 2px;
      right: 0;
      min-width: 18px;
      padding: 0 5px;
      border-radius: 9px;
      background: var(--pz-main);
      color: #fff;
      font: 500 12px/18px 'Sofia Sans', sans-serif;
      text-align: center;
    }
  }
  .pz-input {
    width: 100%;
    height: 54px;
    padding: 0 22px;
    border: 1px solid var(--pz-line);
    border-radius: 999px;
    background: #fff;
    min-width: 0;
  }

  .pz-concept {
    padding: 9px 32px;
    background: var(--pz-ink);
    color: #e9e3ec;
    font-size: 14px;
    line-height: 1.4;
    text-align: center;
  }

  /* шапка */
  .pz-head {
    position: sticky;
    z-index: 30;
    background: #fff;
  }
  .pz-strip {
    font-size: 15px;
    color: var(--pz-muted);
    a {
      text-decoration: none;
    }
    a:hover,
    button:hover {
      color: var(--pz-main);
    }
    button {
      color: var(--pz-ink);
      text-decoration: underline;
      text-underline-offset: 4px;
      text-decoration-thickness: 1px;
    }
  }
  .pz-strip__in {
    display: flex;
    align-items: center;
    gap: 32px;
    padding-top: 12px;
  }
  .pz-strip__right {
    display: flex;
    align-items: center;
    gap: 24px;
    margin-left: auto;
  }
  .pz-strip__tel {
    color: var(--pz-ink);
    font-size: 17px;
    font-weight: 500;
  }
  .pz-bar {
    position: relative;
  }
  .pz-bar__in {
    display: flex;
    align-items: center;
    gap: 6px;
    padding-top: 10px;
    padding-bottom: 12px;
  }
  .pz-bar__logo {
    flex: none;
    margin-right: 22px;
  }
  .pz-logo {
    display: block;
    width: 158px;
    height: auto;
  }
  .pz-bar__cat {
    padding: 0 22px 0 18px;
    min-height: 48px;
  }
  .pz-nav {
    display: flex;
    gap: 26px;
    margin: 0 auto;
    padding: 0 16px;
    a {
      padding: 12px 0;
      text-decoration: none;
      white-space: nowrap;
      &:hover,
      &.on {
        color: var(--pz-main);
      }
    }
  }
  .pz-bar__cart {
    min-height: 48px;
    min-width: 138px;
    margin-left: 10px;
    padding: 0 20px;
    font-variant-numeric: tabular-nums;
  }
  .pz-bar__burger {
    display: none;
  }
  .pz-drop,
  .pz-drawer {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    max-height: calc(100vh - 90px);
    overflow: auto;
    padding: 24px 0 40px;
    border-top: 1px solid var(--pz-line);
    background: #fff;
    box-shadow: 0 30px 50px -20px rgb(33 29 38 / 20%);
  }
  .pz-find {
    display: flex;
    gap: 10px;
  }
  .pz-hits {
    margin-top: 16px;
    li a {
      display: grid;
      grid-template-columns: 56px minmax(0, 1fr) auto;
      gap: 16px;
      align-items: center;
      padding: 8px 0;
      text-decoration: none;
      &:hover {
        color: var(--pz-main);
      }
    }
    li button {
      margin-top: 12px;
    }
  }
  .pz-hits__none {
    margin-top: 20px;
  }
  .pz-mega {
    columns: 4;
    column-gap: 32px;
  }
  .pz-mega__sec {
    break-inside: avoid;
    display: grid;
    gap: 6px;
    padding-bottom: 20px;
    font-size: 20px;
    a {
      text-decoration: none;
      &:hover {
        color: var(--pz-main);
      }
    }
    .pz-mega__sub {
      font-size: 16px;
      color: var(--pz-muted);
    }
  }
  .pz-drawer {
    height: calc(100dvh - 70px);
    max-height: none;
    padding-bottom: 110px;
    a {
      display: block;
      text-decoration: none;
    }
  }
  .pz-drawer__main a {
    padding: 9px 0;
    font-size: 24px;
  }
  .pz-drawer__h {
    margin-top: 24px;
    color: var(--pz-muted);
  }
  .pz-drawer__cats a {
    padding: 8px 0;
    font-size: 18px;
  }
  .pz-drawer__sub {
    display: grid;
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid var(--pz-line);
    color: var(--pz-muted);
    a,
    button {
      padding: 8px 0;
      text-align: left;
    }
  }

  /* карточка */
  /* строки карточек общие на ряд: названия, фасовки и цены стоят на одной линии */
  .pz-card {
    display: grid;
    grid-row: span 5;
    grid-template-rows: subgrid;
    min-width: 0;
    padding-bottom: 48px;
  }
  .pz-card__pic {
    position: relative;
    border-radius: var(--pz-r);
    background: var(--pz-pale);
    overflow: hidden;
    img {
      width: 100%;
      aspect-ratio: 1;
      padding: 7%;
      object-fit: contain;
      mix-blend-mode: multiply;
      transition: transform 0.4s;
    }
    @media (hover: hover) {
      &:hover img {
        transform: scale(1.03);
      }
    }
  }
  .pz-card__badge {
    position: absolute;
    left: 16px;
    top: 14px;
    font-size: 15px;
    font-weight: 500;
    color: var(--pz-main);
  }
  .pz-card__tools {
    position: absolute;
    right: 8px;
    top: 6px;
    display: grid;
    button {
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      color: var(--pz-muted);
      &:hover {
        color: var(--pz-main);
      }
      &.on {
        color: var(--pz-main);
        .pz-icon {
          fill: currentColor;
        }
      }
    }
    .pz-card__more {
      opacity: 0;
      transition: opacity 0.2s;
      &.on,
      &:focus-visible {
        opacity: 1;
      }
    }
  }
  .pz-card__pic:hover .pz-card__more {
    opacity: 1;
  }
  .pz-card__pic.is-cut img {
    padding: 0;
  }
  .pz-card__body {
    display: grid;
    grid-row: span 4;
    grid-template-rows: subgrid;
    h3 {
      margin-top: 18px;
      font-size: 20px;
      line-height: 1.2;
      letter-spacing: -0.01em;
      text-wrap: wrap;
      a {
        text-decoration: none;
        &:hover {
          color: var(--pz-main);
        }
      }
    }
  }
  .pz-card__note {
    min-height: 1.5em;
    margin-top: 6px;
    color: var(--pz-muted);
    font-size: 16px;
    line-height: 1.35;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    overflow: hidden;
  }
  .pz-card__packs {
    grid-row: 3;
    display: flex;
    gap: 4px;
    margin-top: 12px;
    button {
      min-height: 36px;
      padding: 0 12px;
      border-radius: 18px;
      font-size: 15px;
      color: var(--pz-muted);
      white-space: nowrap;
      &:hover {
        color: var(--pz-ink);
      }
      &.on {
        background: var(--pz-pale);
        color: var(--pz-ink);
      }
    }
  }
  .pz-card__foot {
    grid-row: 4;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-top: 14px;
    b {
      font-size: 24px;
    }
  }
  .pz-plus {
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    flex: none;
    border-radius: 50%;
    background: var(--pz-main);
    color: #fff;
    transition: background 0.2s;
    &:hover {
      background: var(--pz-main-2);
    }
    &:active {
      transform: scale(0.94);
    }
  }

  /* покупка */
  .pz-packs {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    button {
      display: grid;
      min-width: 92px;
      padding: 10px 18px;
      border: 1px solid var(--pz-line);
      border-radius: 20px;
      text-align: left;
      line-height: 1.3;
      small {
        font-size: 15px;
        color: var(--pz-muted);
      }
      &:hover {
        border-color: var(--pz-main);
      }
      &.on {
        border-color: var(--pz-main);
        box-shadow: inset 0 0 0 1px var(--pz-main);
      }
    }
  }
  .pz-buy__price {
    display: flex;
    align-items: baseline;
    gap: 16px;
    margin-top: 28px;
    b {
      font-size: 36px;
      line-height: 1.1;
    }
    span {
      color: var(--pz-muted);
    }
  }
  .pz-buy__row {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin: 20px 0 18px;
  }
  .pz-buy > .pz-btn {
    margin-top: 20px;
  }
  .pz-buy > .pz-muted {
    margin-top: 10px;
  }
  .pz-qty {
    display: inline-grid;
    grid-template-columns: 48px 40px 48px;
    align-items: center;
    height: 52px;
    border-radius: 999px;
    background: var(--pz-pale);
    button {
      height: 100%;
      font-size: 22px;
      &:disabled {
        opacity: 0.35;
        cursor: default;
      }
    }
    input {
      width: 100%;
      border: 0;
      background: none;
      text-align: center;
      font-variant-numeric: tabular-nums;
    }
  }
  .pz-ship {
    > p {
      margin-top: 8px;
      color: var(--pz-muted);
    }
  }
  .pz-ship__rows {
    margin-top: 16px;
    li {
      display: flex;
      justify-content: space-between;
      gap: 20px;
      padding: 9px 0;
    }
    b {
      font-weight: 500;
      text-align: right;
    }
  }
  .pz-ship__zip {
    display: flex;
    gap: 8px;
    margin-top: 16px;
    input {
      flex: 1;
      min-width: 0;
      height: 52px;
      padding: 0 20px;
      border: 1px solid var(--pz-line);
      border-radius: 999px;
      background: #fff;
    }
  }

  /* формы */
  .pz-form {
    display: grid;
    gap: 18px;
  }
  .pz-field {
    display: grid;
    gap: 6px;
    label {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      font-size: 16px;
      i {
        font-style: normal;
        color: var(--pz-muted);
      }
    }
    input:not([type='file']),
    select,
    textarea {
      width: 100%;
      min-height: 54px;
      padding: 0 20px;
      border: 1px solid var(--pz-line);
      border-radius: 20px;
      background: #fff;
    }
    textarea {
      padding: 14px 20px;
      resize: vertical;
    }
    select {
      appearance: none;
      padding-right: 48px;
      background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%2369626f' stroke-width='1.6'%3E%3Cpath d='M3 6l5 5 5-5'/%3E%3C/svg%3E") no-repeat right 20px center;
    }
    &.is-bad input,
    &.is-bad textarea {
      border-color: #b3261e;
    }
    small {
      font-size: 15px;
      color: #b3261e;
    }
  }
  .pz-stars button {
    padding-right: 6px;
    font-size: 30px;
    line-height: 1.1;
    color: var(--pz-line);
    &.on {
      color: #e79a1c;
    }
  }
  .pz-form__end {
    display: grid;
    justify-items: start;
    gap: 14px;
    p {
      font-size: 15px;
      color: var(--pz-muted);
    }
  }
  .pz-done b {
    display: block;
    margin-bottom: 6px;
    font-size: 22px;
    font-weight: 500;
  }

  /* окно */
  .pz-dialog {
    width: min(560px, calc(100vw - 32px));
    max-height: calc(100dvh - 48px);
    margin: auto;
    padding: 0;
    border: 0;
    border-radius: var(--pz-panel);
    color: inherit;
    &::backdrop {
      background: rgb(33 29 38 / 55%);
    }
  }
  .pz-dialog--wide {
    width: min(980px, calc(100vw - 32px));
  }
  .pz-dialog__in {
    padding: 36px 40px 40px;
    > header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      gap: 20px;
      margin-bottom: 20px;
      .pz-round {
        margin: -6px -12px 0 0;
      }
    }
  }
  .pz-dialog__what {
    margin-bottom: 20px;
    color: var(--pz-muted);
  }
  .pz-cities {
    columns: 2;
    margin-top: 16px;
    button {
      display: block;
      width: 100%;
      padding: 8px 0;
      text-align: left;
      &:hover,
      &.on {
        color: var(--pz-main);
      }
    }
  }
  .pz-quick {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 40px;
    align-items: start;
    .pz-quick__pic {
      padding: 20px;
      border-radius: var(--pz-r);
      background: var(--pz-pale);
      overflow: hidden;
      &.is-cut {
        padding: 0;
      }
    }
    img {
      width: 100%;
      aspect-ratio: 1;
      object-fit: contain;
      mix-blend-mode: multiply;
    }
    .pz-buy {
      margin: 24px 0 16px;
    }
  }

  /* подвал */
  .pz-foot {
    margin-top: var(--pz-gap);
    padding: 64px 0 40px;
    background: var(--pz-pale);
    a {
      text-decoration: none;
      &:hover {
        color: var(--pz-main);
      }
    }
  }
  .pz-foot__in {
    display: grid;
    grid-template-columns: 1.2fr 1fr 1fr 1fr;
    gap: 48px;
    nav,
    .pz-foot__contacts {
      display: grid;
      gap: 10px;
      align-content: start;
      justify-items: start;
    }
  }
  .pz-foot__about {
    p {
      max-width: 30ch;
      margin-top: 18px;
      color: var(--pz-muted);
    }
  }
  .pz-foot__contacts span {
    margin: -8px 0 6px;
    font-size: 15px;
    color: var(--pz-muted);
  }
  .pz-foot__tel {
    font-size: 24px;
    font-weight: 500;
  }
  .pz-foot__legal {
    margin-top: 48px;
    font-size: 15px;
    color: var(--pz-muted);
    a {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }

  .pz-tabs {
    display: none;
  }
  .pz-toast {
    position: fixed;
    z-index: 50;
    left: 50%;
    bottom: 32px;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 20px;
    width: max-content;
    max-width: calc(100vw - 32px);
    padding: 16px 26px;
    border-radius: 28px;
    background: var(--pz-ink);
    color: #fff;
    a {
      color: #fff;
      text-underline-offset: 4px;
    }
  }

  @media (max-width: 1400px) {
    .pz-nav {
      gap: 20px;
    }
  }
  @media (max-width: 1199px) {
    --pz-gap: 96px;
    .pz-nav,
    .pz-strip__free {
      display: none;
    }
    .pz-bar__burger {
      display: grid;
    }
    .pz-bar__cat {
      margin-right: auto;
    }
    .pz-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .pz-two {
      grid-template-columns: minmax(0, 1fr) minmax(0, 380px);
      gap: 48px;
    }
    .pz-foot__in {
      grid-template-columns: 1fr 1fr;
    }
    .pz-mega {
      columns: 3;
    }
  }
  @media (max-width: 989px) {
    .pz-two {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @media (max-width: 768px) {
    --pz-gap: 72px;
    --pz-panel: 28px;
    --pz-r: 20px;
    padding-bottom: 76px;
    .pz-wrap {
      padding-left: 20px;
      padding-right: 20px;
    }
    .pz-concept {
      padding: 8px 20px;
      font-size: 13px;
    }
    .pz-strip__right a:not(.pz-strip__tel) {
      display: none;
    }
    .pz-strip__in {
      gap: 12px;
      padding-top: 10px;
    }
    .pz-bar__logo {
      margin-right: auto;
    }
    .pz-logo {
      width: 124px;
    }
    .pz-bar__in .pz-bar__cat,
    .pz-bar__in .pz-bar__cart,
    .pz-bar__in .pz-bar__fav {
      display: none;
    }
    .pz-lead {
      font-size: 18px;
    }
    .pz-page {
      padding-top: 32px;
    }
    .pz-page__head {
      margin-bottom: 32px;
    }
    .pz-sec__head {
      flex-direction: column;
      gap: 10px;
      margin-bottom: 28px;
    }
    .pz-panel {
      padding: 28px 24px;
    }
    .pz-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0 14px;
      margin-bottom: -36px;
    }
    .pz-card {
      padding-bottom: 36px;
    }
    .pz-card__tools .pz-card__more {
      display: none;
    }
    .pz-card__body h3 {
      font-size: 17px;
    }
    .pz-card__note {
      font-size: 15px;
    }
    .pz-card__packs {
      flex-wrap: wrap;
      gap: 0;
      button {
        padding: 0 8px;
        font-size: 14px;
      }
    }
    .pz-card__badge {
      left: 12px;
      top: 12px;
    }
    .pz-card__foot {
      b {
        font-size: 20px;
      }
      &:has(.pz-btn) {
        flex-direction: column;
        align-items: start;
        gap: 8px;
      }
    }
    .pz-mega {
      columns: 1;
    }
    .pz-quick {
      grid-template-columns: minmax(0, 1fr);
      gap: 20px;
      .pz-quick__pic {
        max-width: 220px;
      }
    }
    .pz-dialog__in {
      padding: 26px 22px 30px;
    }
    .pz-foot {
      padding: 48px 0 32px;
    }
    .pz-foot__in {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
    }
    .pz-tabs {
      position: fixed;
      z-index: 25;
      left: 12px;
      right: 12px;
      bottom: 12px;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr 1.1fr;
      padding: 5px;
      border-radius: 999px;
      background: #fff;
      box-shadow: 0 2px 8px rgb(33 29 38 / 10%), 0 16px 40px rgb(33 29 38 / 22%);
      a {
        display: grid;
        place-items: center;
        min-height: 46px;
        border-radius: 999px;
        font-size: 15px;
        text-decoration: none;
        white-space: nowrap;
      }
      .pz-tabs__cart {
        background: var(--pz-main);
        color: #fff;
        font-weight: 500;
      }
    }
    .pz-toast {
      bottom: 82px;
      padding: 13px 20px;
      font-size: 16px;
    }
  }
}
</style>
