<script lang="ts" setup>
import { EF_ORIG, EF_TERMS, efImg, efPath, efSearch, efSections, efTel, efWh, efWhList } from '~/utils/tkelf'
import { useEfStock, useEfUi } from '~/composables/useTkelf'
import EfIcon from '~/components/redesign/tkelf/EfIcon.vue'
import EfViewer from '~/components/redesign/tkelf/EfViewer.vue'

const route = useRoute()
const router = useRouter()
const stock = useEfStock()
const ui = useEfUi()

useSeoMeta({
  title: 'Торговая Компания «Эльф» — постельные принадлежности оптом | Концепт редизайна',
  description:
    'Концепт редизайна tkelf.ru: постельное бельё, одеяла, подушки, пледы и полотенца «Эльф» оптом для магазинов. Остатки по 15 складам на каждом дизайне, 17 представительств.',
  ogTitle: 'Торговая Компания «Эльф» — концепт редизайна',
  ogDescription: 'Выберите склад, и стена дизайнов покажет, сколько комплектов осталось в вашем городе. Постельное бельё, одеяла и подушки «Эльф» оптом.',
  ogImage: 'https://andryushov.me/redesign/tkelf/og.jpg',
  ogType: 'website',
  robots: 'noindex, nofollow',
})
useHead({
  htmlAttrs: { lang: 'ru' },
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600&family=Tenor+Sans&display=swap' },
  ],
})

const year = new Date().getFullYear()
// Меню оригинала его словами (картинки-кнопки «Главная … Полезные советы»)
const menu = [
  { to: '/', n: 'Главная' },
  { to: '/catalog', n: 'Каталог' },
  { to: '/news', n: 'Новости' },
  { to: '/tkani', n: 'Ткани' },
  { to: '/about', n: 'О компании' },
  { to: '/sovety', n: 'Полезные советы' },
  { to: '/contacts', n: 'Контакты' },
]
const isOn = (to: string) => {
  const p = route.path.replace(/\/$/, '')
  const t = efPath(to).replace(/\/$/, '')
  if (to === '/') return p === t
  if (to === '/catalog') return p.startsWith(t) || p.startsWith(efPath('/collection').replace(/\/$/, ''))
  return p.startsWith(t)
}

// Липкая шапка: белая строка условий уезжает, строка «логотип · меню · поиск · склад» остаётся
const strip = ref<HTMLElement | null>(null)
const stick = ref(0)
const measure = () => {
  stick.value = strip.value?.offsetHeight ?? 0
}

// Поиск по каталогу выборки
const q = ref('')
const qInput = ref<HTMLInputElement | null>(null)
const found = computed(() => efSearch(q.value))
const openSearch = () => {
  ui.menu.value = false
  ui.whPick.value = false
  ui.search.value = !ui.search.value
  if (ui.search.value) nextTick(() => qInput.value?.focus())
}
const goHit = (h: { to: string; design?: string }) => {
  ui.search.value = false
  router.push(h.design ? { path: efPath(h.to), query: { d: h.design } } : efPath(h.to))
}

const pickWh = (id: string) => {
  stock.setWh(id)
  ui.whPick.value = false
}
const toggleWh = () => {
  ui.search.value = false
  ui.menu.value = false
  ui.whPick.value = !ui.whPick.value
}
const toggleMenu = () => {
  ui.search.value = false
  ui.whPick.value = false
  ui.menu.value = !ui.menu.value
}

watch(
  () => route.fullPath,
  () => {
    ui.menu.value = false
    ui.search.value = false
    ui.whPick.value = false
    if (import.meta.client && document.activeElement instanceof HTMLElement) document.activeElement.blur()
  },
)
watch([ui.menu, ui.search, ui.whPick], ([a, b, c]) => {
  if (import.meta.client) document.documentElement.classList.toggle('ef-lock-menu', a || b || c)
})
const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    ui.menu.value = false
    ui.search.value = false
    ui.whPick.value = false
  }
}
const showUp = ref(false)
const onScroll = () => {
  showUp.value = window.scrollY > 900
}
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
onMounted(() => {
  stock.persist()
  measure()
  window.addEventListener('resize', measure)
  window.addEventListener('keydown', onKey)
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', measure)
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('scroll', onScroll)
  document.documentElement.classList.remove('ef-lock', 'ef-lock-menu')
})
</script>

<template>
  <div class="ef" :style="{ '--ef-stick': `${stick}px` }">
    <div class="ef-concept">
      Концепт редизайна. Это не официальный сайт компании, заказы здесь никуда не отправляются.
      <a :href="EF_ORIG" target="_blank" rel="noopener">Оригинал</a>
    </div>

    <header class="ef-head" :style="{ top: `-${stick}px` }">
      <div ref="strip" class="ef-strip">
        <div class="ef-wrap ef-strip__in">
          <p class="ef-strip__terms">
            <span class="ef-strip__long">Оптом для магазинов, {{ EF_TERMS.delivery.replace('Доставка по Москве и области бесплатная при заказе', 'доставка по Москве и МО бесплатно') }}</span>
            <span class="ef-strip__short">Опт, доставка по МО от 20 000 ₽ бесплатно</span>
          </p>
          <p class="ef-strip__right">
            <span class="ef-strip__hours">{{ EF_TERMS.hours }}</span>
            <a :href="efTel(EF_TERMS.phone)">{{ EF_TERMS.phone }}</a>
          </p>
        </div>
      </div>
      <div class="ef-bar">
        <div class="ef-wrap ef-bar__in ef-header__row">
          <button type="button" class="ef-bar__icon ef-bar__burger" aria-label="Меню" :aria-expanded="ui.menu.value" @click="toggleMenu">
            <EfIcon :name="ui.menu.value ? 'close' : 'menu'" />
          </button>
          <NuxtLink :to="efPath()" class="ef-logo" aria-label="Эльф — на главную">
            <img :src="efImg('logo-elf.png')" alt="Эльф" width="415" height="164" />
            <span>Торговая компания<br />Текстиль для дома</span>
          </NuxtLink>
          <nav class="ef-nav" aria-label="Меню">
            <NuxtLink v-for="m in menu" :key="m.to" :to="efPath(m.to)" :class="{ on: isOn(m.to) }">{{ m.n }}</NuxtLink>
          </nav>
          <div class="ef-bar__tools">
            <button type="button" class="ef-bar__icon" aria-label="Поиск" :aria-expanded="ui.search.value" @click="openSearch"><EfIcon name="search" /></button>
            <button type="button" class="ef-whbtn" :aria-expanded="ui.whPick.value" @click="toggleWh">
              <EfIcon name="box" />
              <span><small>Склад</small>{{ efWh(stock.wh.value).n }}</span>
              <EfIcon name="down" />
            </button>
          </div>
        </div>

        <!-- Выбор склада -->
        <div v-if="ui.whPick.value" class="ef-pop ef-whpop" role="dialog" aria-label="Выбор склада">
          <div class="ef-wrap">
            <div class="ef-whpop__box">
              <div class="ef-whpop__head">
                <p>Склад для остатков на всём сайте</p>
                <button type="button" class="ef-bar__icon" aria-label="Закрыть" @click="ui.whPick.value = false"><EfIcon name="close" /></button>
              </div>
              <div class="ef-whpop__list" role="radiogroup" aria-label="Склад">
                <button v-for="w in efWhList" :key="w.id" type="button" role="radio" :aria-checked="stock.wh.value === w.id" :class="{ on: stock.wh.value === w.id }" @click="pickWh(w.id)">
                  {{ w.n }}<EfIcon v-if="stock.wh.value === w.id" name="check" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Поиск -->
        <div v-if="ui.search.value" class="ef-pop ef-spop" role="dialog" aria-label="Поиск">
          <div class="ef-wrap">
            <div class="ef-spop__box">
              <label class="ef-spop__field">
                <EfIcon name="search" />
                <input ref="qInput" v-model="q" type="search" placeholder="Дизайн, коллекция или артикул" aria-label="Поиск по каталогу" />
                <button type="button" class="ef-bar__icon" aria-label="Закрыть поиск" @click="ui.search.value = false"><EfIcon name="close" /></button>
              </label>
              <p v-if="q.trim().length > 1 && !found.length" class="ef-spop__none">Ничего не нашлось. Попробуйте «Аквилон», «Бамбук» или «Felicita».</p>
              <p v-else-if="q.trim().length < 2" class="ef-spop__none">Например: Аквилон, Sateen De Luxe, Бамбук, 641</p>
              <ul v-else class="ef-spop__list">
                <li v-for="h in found" :key="h.n + h.sub + h.to">
                  <button type="button" @click="goHit(h)">
                    <img v-if="h.img" :src="efImg(h.img)" alt="" width="64" height="40" loading="lazy" />
                    <span v-else class="ef-spop__noimg" />
                    <span><b>{{ h.n }}</b><small>{{ h.sub }}</small></span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>

    <main class="ef-main">
      <NuxtPage />
    </main>

    <footer class="ef-foot">
      <div class="ef-wrap ef-foot__in">
        <div class="ef-foot__brand">
          <img :src="efImg('logo-elf.png')" alt="Эльф" width="415" height="164" />
          <p>Торговая марка «Эльф» больше 25 лет поставляет постельные принадлежности магазинам по всей России.</p>
        </div>
        <nav class="ef-foot__col" aria-label="Каталог">
          <p>Каталог</p>
          <NuxtLink v-for="s in efSections" :key="s.slug" :to="efPath(`/catalog/${s.slug}`)">{{ s.n }}</NuxtLink>
        </nav>
        <nav class="ef-foot__col" aria-label="Компания">
          <p>Компания</p>
          <NuxtLink v-for="m in menu.slice(2)" :key="m.to" :to="efPath(m.to)">{{ m.n }}</NuxtLink>
        </nav>
        <div class="ef-foot__col">
          <p>Головной офис</p>
          <a :href="efTel(EF_TERMS.phone)" class="ef-foot__tel">{{ EF_TERMS.phone }}</a>
          <span>{{ EF_TERMS.hours }}</span>
          <span>{{ EF_TERMS.address }}</span>
          <a href="mailto:kacheeva@elftl.ru">kacheeva@elftl.ru</a>
        </div>
      </div>
      <div class="ef-wrap">
        <p class="ef-foot__rights">
          © {{ year }} Концепт редизайна. Тексты, фотографии и данные об остатках принадлежат владельцу
          <a :href="EF_ORIG" target="_blank" rel="noopener">tkelf.ru</a> и показаны для демонстрации.
        </p>
      </div>
    </footer>

    <!-- Телефон: нижняя панель -->
    <nav class="ef-tabs" aria-label="Быстрые действия">
      <NuxtLink :to="efPath('/catalog')" :class="{ on: isOn('/catalog') }"><EfIcon name="grid" />Каталог</NuxtLink>
      <button type="button" :class="{ on: ui.whPick.value }" @click="toggleWh"><EfIcon name="box" /><span class="ef-tabs__wh">{{ efWh(stock.wh.value).id === 'ork' ? 'ОРК' : efWh(stock.wh.value).n }}</span></button>
      <NuxtLink :to="efPath('/news')" :class="{ on: isOn('/news') }"><EfIcon name="news" />Новости</NuxtLink>
      <a :href="efTel(EF_TERMS.phone)"><EfIcon name="phone" />Позвонить</a>
    </nav>

    <!-- Меню на планшете и телефоне -->
    <div v-if="ui.menu.value" class="ef-drawer" @click.self="ui.menu.value = false">
      <div class="ef-drawer__in" role="dialog" aria-modal="true" aria-label="Меню">
        <div class="ef-drawer__head">
          <b>Меню</b>
          <button type="button" class="ef-bar__icon" aria-label="Закрыть" @click="ui.menu.value = false"><EfIcon name="close" /></button>
        </div>
        <NuxtLink v-for="m in menu" :key="m.to" :to="efPath(m.to)" class="ef-drawer__link" :class="{ on: isOn(m.to) }">{{ m.n }}</NuxtLink>
        <p class="ef-drawer__sub">Каталог</p>
        <NuxtLink v-for="s in efSections" :key="s.slug" :to="efPath(`/catalog/${s.slug}`)" class="ef-drawer__sec">{{ s.n }}<em>{{ s.label }}</em></NuxtLink>
        <div class="ef-drawer__contacts">
          <a :href="efTel(EF_TERMS.phone)">{{ EF_TERMS.phone }}</a>
          <span>{{ EF_TERMS.hours }}</span>
        </div>
      </div>
    </div>

    <button v-if="showUp" type="button" class="ef-up" aria-label="Наверх" @click="toTop"><EfIcon name="up" /></button>

    <EfViewer />
  </div>
</template>

<style lang="scss">
html.ef-lock,
html.ef-lock-menu {
  overflow: hidden;
}
html:has(.ef) {
  scroll-padding-top: 96px;
}
.ef {
  --ef-blue: #133999;
  --ef-blue-2: #0d2b7a;
  --ef-ink: #14182b;
  --ef-muted: #626879;
  --ef-faint: #a4a9b8;
  --ef-pale: #f0f2f8;
  --ef-line: #e5e8f0;
  --ef-line-2: #d3d8e6;
  --ef-gold: #8c6d1f;
  --ef-r: 16px;
  --ef-panel: 28px;
  --ef-head: 'Tenor Sans', 'Noto Sans', system-ui, sans-serif;
  font-family: 'Noto Sans', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.55;
  color: var(--ef-ink);
  background: #fff;
  min-height: 100vh;
  overflow-x: clip;

  :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote, dl, dd) {
    margin: 0;
  }
  :where(a) {
    color: inherit;
  }
  :where(b, strong) {
    font-weight: 600;
  }
  :where(img) {
    display: block;
    max-width: 100%;
  }
  :where(button, input, select, textarea) {
    font: inherit;
  }
  :where(h1, h2, h3) {
    font-family: var(--ef-head);
    font-weight: 400;
    color: var(--ef-ink);
    line-height: 1.15;
    letter-spacing: -0.005em;
  }
  * {
    box-sizing: border-box;
  }
  scrollbar-color: #b9c0d8 transparent;
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  ::-webkit-scrollbar-thumb {
    background: #b9c0d8;
    border-radius: 3px;
  }

  .ef-wrap {
    max-width: 1360px;
    margin: 0 auto;
    padding-left: 32px;
    padding-right: 32px;
  }
  .ef-icon {
    width: 20px;
    height: 20px;
    flex: none;
  }

  /* кнопки */
  .ef-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 48px;
    padding: 12px 22px;
    border: 1px solid transparent;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 500;
    line-height: 1.2;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
    &--main {
      background: var(--ef-blue);
      color: #fff;
      &:hover {
        background: var(--ef-blue-2);
      }
    }
    &--line,
    &--line:focus,
    &--line:active {
      background: #fff;
      color: var(--ef-ink);
      border: 1px solid var(--ef-line-2);
      &:hover {
        border-color: var(--ef-blue);
        color: var(--ef-blue);
      }
    }
  }
  .ef-link {
    color: var(--ef-blue);
    text-decoration: none;
    font-weight: 500;
    &:hover {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }

  /* баннер концепта */
  .ef-concept {
    padding: 8px 32px;
    background: var(--ef-ink);
    color: #fff;
    font-size: 13px;
    text-align: center;
    a {
      color: #fff;
      font-weight: 600;
      margin-left: 6px;
    }
  }

  /* шапка */
  .ef-head {
    position: sticky;
    z-index: 50;
    background: #fff;
  }
  .ef-strip {
    border-bottom: 1px solid var(--ef-line);
    font-size: 13px;
    color: var(--ef-muted);
    &__in {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      min-height: 38px;
    }
    &__terms,
    &__right {
      display: flex;
      gap: 20px;
      white-space: nowrap;
    }
    &__right a {
      color: var(--ef-ink);
      font-weight: 500;
      text-decoration: none;
    }
    &__short {
      display: none;
    }
  }
  .ef-bar {
    border-bottom: 1px solid var(--ef-line);
    background: #fff;
    &__in {
      display: flex;
      align-items: center;
      gap: 28px;
      min-height: 76px;
    }
    &__tools {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-left: auto;
      flex: none;
    }
    &__icon,
    &__icon:focus {
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      border: 0;
      border-radius: 12px;
      background: transparent;
      color: var(--ef-ink);
      cursor: pointer;
      &:hover {
        background: var(--ef-pale);
        color: var(--ef-blue);
      }
    }
    &__burger {
      display: none;
    }
  }
  .ef-logo {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: none;
    text-decoration: none;
    img {
      width: auto;
      height: 42px;
    }
    span {
      font-size: 12px;
      line-height: 1.3;
      color: var(--ef-muted);
    }
  }
  .ef-nav {
    display: flex;
    gap: 4px;
    flex: none;
    a {
      padding: 8px 10px;
      border-radius: 10px;
      font-size: 15px;
      text-decoration: none;
      white-space: nowrap;
      &:hover {
        color: var(--ef-blue);
      }
      &.on {
        color: var(--ef-blue);
        background: var(--ef-pale);
      }
    }
  }
  .ef-whbtn,
  .ef-whbtn:focus {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 48px;
    padding: 6px 12px 6px 14px;
    border: 1px solid var(--ef-line-2);
    border-radius: 12px;
    background: #fff;
    color: var(--ef-ink);
    text-align: left;
    cursor: pointer;
    span {
      display: grid;
      min-width: 112px;
      max-width: 170px;
      font-size: 14px;
      font-weight: 500;
      line-height: 1.2;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    small {
      font-size: 12px;
      font-weight: 400;
      color: var(--ef-muted);
    }
    .ef-icon:first-child {
      color: var(--ef-blue);
    }
    .ef-icon:last-child {
      width: 16px;
      height: 16px;
      color: var(--ef-muted);
    }
    &:hover {
      border-color: var(--ef-blue);
    }
  }

  /* всплывающие панели шапки */
  .ef-pop {
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    padding-top: 8px;
  }
  .ef-whpop__box,
  .ef-spop__box {
    margin-left: auto;
    background: #fff;
    border: 1px solid var(--ef-line);
    border-radius: 20px;
    box-shadow: 0 2px 6px rgba(20, 24, 43, 0.08), 0 22px 54px rgba(20, 24, 43, 0.18);
  }
  .ef-whpop__box {
    width: min(560px, 100%);
    padding: 20px;
  }
  .ef-whpop__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 10px;
    p {
      font-weight: 500;
    }
  }
  .ef-whpop__list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 4px;
    button {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 40px;
      padding: 8px 12px;
      border: 0;
      border-radius: 10px;
      background: transparent;
      color: var(--ef-ink);
      font-size: 15px;
      text-align: left;
      cursor: pointer;
      &:hover {
        background: var(--ef-pale);
      }
      &.on {
        background: var(--ef-pale);
        color: var(--ef-blue);
        font-weight: 500;
      }
    }
  }
  .ef-spop__box {
    width: min(720px, 100%);
    padding: 16px;
  }
  .ef-spop__field {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 4px 4px 4px 16px;
    border: 1px solid var(--ef-blue);
    border-radius: 14px;
    color: var(--ef-muted);
    input {
      flex: 1;
      width: 0;
      min-height: 46px;
      border: 0;
      outline: 0;
      background: transparent;
      color: var(--ef-ink);
      font-size: 16px;
    }
  }
  .ef-spop__none {
    padding: 16px 8px 6px;
    color: var(--ef-muted);
    font-size: 14px;
  }
  ul.ef-spop__list {
    max-height: min(60vh, 520px);
    overflow-y: auto;
    margin: 10px 0 0;
    padding: 0;
    list-style: none;
    button {
      display: flex;
      align-items: center;
      gap: 14px;
      width: 100%;
      padding: 8px;
      border: 0;
      border-radius: 12px;
      background: transparent;
      color: inherit;
      text-align: left;
      cursor: pointer;
      &:hover {
        background: var(--ef-pale);
      }
    }
    img,
    .ef-spop__noimg {
      width: 64px;
      height: 40px;
      flex: none;
      border-radius: 8px;
      object-fit: cover;
      background: var(--ef-pale);
    }
    b {
      display: block;
      font-weight: 500;
      font-size: 15px;
    }
    small {
      color: var(--ef-muted);
      font-size: 13px;
    }
  }

  /* страница */
  .ef-main {
    padding-bottom: 120px;
  }
  .ef-sec {
    padding-top: 112px;
  }
  .ef-sec__head {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 36px;
    h2 {
      font-size: 36px;
    }
    p {
      margin-top: 10px;
      color: var(--ef-muted);
      max-width: 620px;
    }
  }
  .ef-crumbs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 10px;
    padding-top: 28px;
    font-size: 14px;
    color: var(--ef-muted);
    a {
      text-decoration: none;
      &:hover {
        color: var(--ef-blue);
      }
    }
    span::before {
      content: '/';
      margin-right: 10px;
      color: var(--ef-faint);
    }
  }
  .ef-phead {
    padding: 20px 0 40px;
    h1 {
      font-size: 46px;
    }
    p {
      margin-top: 14px;
      max-width: 680px;
      color: var(--ef-muted);
    }
  }
  .ef-panel {
    padding: 48px;
    border-radius: var(--ef-panel);
    background: var(--ef-pale);
  }
  .ef-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .ef-chip {
    display: inline-flex;
    align-items: center;
    min-height: 30px;
    padding: 3px 12px;
    border: 1px solid var(--ef-line-2);
    border-radius: 999px;
    font-size: 13px;
    white-space: nowrap;
  }
  .ef-new {
    display: inline-flex;
    align-items: center;
    min-height: 24px;
    padding: 0 10px;
    border-radius: 999px;
    border: 1px solid currentColor;
    color: var(--ef-gold);
    font-size: 13px;
    font-weight: 500;
  }

  /* K32: дизайн с остатком */
  .ef-dcard {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    text-align: left;
    cursor: pointer;
    &__ph {
      display: block;
      overflow: hidden;
      margin-bottom: 8px;
      border-radius: 12px;
      background: var(--ef-line);
      img {
        width: 100%;
        height: auto;
        aspect-ratio: 16 / 10;
        object-fit: cover;
        transition: transform 0.3s, opacity 0.25s, filter 0.25s;
      }
    }
    &__n {
      font-size: 15px;
      font-weight: 500;
      line-height: 1.3;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    &__col {
      font-size: 13px;
      color: var(--ef-muted);
    }
    &__left {
      font-size: 14px;
      color: var(--ef-muted);
      b {
        font-weight: 600;
        color: var(--ef-blue);
        font-variant-numeric: tabular-nums;
      }
    }
    &:hover .ef-dcard__ph img {
      transform: scale(1.04);
    }
    &:hover .ef-dcard__n {
      color: var(--ef-blue);
    }
    &.is-out {
      .ef-dcard__ph img {
        opacity: 0.35;
        filter: grayscale(1);
      }
      .ef-dcard__n {
        color: var(--ef-muted);
      }
      .ef-dcard__left {
        color: var(--ef-faint);
      }
    }
  }
  .ef-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 32px 20px;
  }

  /* менеджер */
  .ef-mgr {
    padding: 24px;
    border-radius: 20px;
    background: var(--ef-pale);
    &__title {
      font-weight: 600;
    }
    &__row + &__row {
      margin-top: 16px;
      padding-top: 16px;
      border-top: 1px solid var(--ef-line-2);
    }
    &__row {
      margin-top: 10px;
    }
    &__who {
      font-size: 14px;
      color: var(--ef-muted);
    }
    &__line {
      display: flex;
      flex-wrap: wrap;
      gap: 2px 16px;
      margin-top: 4px;
      font-size: 15px;
    }
    &__mail {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      button {
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--ef-muted);
        cursor: pointer;
        &:hover {
          background: #fff;
          color: var(--ef-blue);
        }
        .ef-icon {
          width: 16px;
          height: 16px;
        }
      }
    }
    &__btns {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 14px;
      .ef-btn {
        flex: 1 1 140px;
      }
    }
  }

  /* подвал */
  .ef-foot {
    padding: 72px 0 40px;
    background: var(--ef-pale);
    font-size: 15px;
    &__in {
      display: grid;
      grid-template-columns: 1.4fr 1fr 1fr 1.3fr;
      gap: 40px;
    }
    &__brand {
      img {
        width: auto;
        height: 48px;
      }
      p {
        margin-top: 16px;
        max-width: 300px;
        color: var(--ef-muted);
      }
    }
    &__col {
      display: flex;
      flex-direction: column;
      gap: 8px;
      p {
        font-weight: 600;
        margin-bottom: 4px;
      }
      a {
        text-decoration: none;
        &:hover {
          color: var(--ef-blue);
        }
      }
      span {
        color: var(--ef-muted);
      }
    }
    &__tel {
      font-size: 18px;
      font-weight: 500;
    }
    &__rights {
      margin-top: 48px;
      padding-top: 24px;
      border-top: 1px solid var(--ef-line-2);
      font-size: 13px;
      color: var(--ef-muted);
    }
  }

  /* нижняя панель телефона */
  .ef-tabs {
    display: none;
  }
  .ef-drawer {
    position: fixed;
    inset: 0;
    z-index: 80;
    background: rgba(20, 24, 43, 0.45);
    &__in {
      width: min(380px, 88vw);
      height: 100%;
      overflow-y: auto;
      padding: 16px 20px 32px;
      background: #fff;
    }
    &__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
      b {
        font-family: var(--ef-head);
        font-weight: 400;
        font-size: 22px;
      }
    }
    &__link {
      display: block;
      padding: 10px 0;
      font-size: 18px;
      text-decoration: none;
      border-bottom: 1px solid var(--ef-line);
      &.on {
        color: var(--ef-blue);
      }
    }
    &__sub {
      margin: 24px 0 6px;
      font-size: 13px;
      color: var(--ef-muted);
    }
    &__sec {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      padding: 8px 0;
      text-decoration: none;
      em {
        font-style: normal;
        font-size: 13px;
        color: var(--ef-muted);
        white-space: nowrap;
      }
    }
    &__contacts {
      display: grid;
      gap: 4px;
      margin-top: 24px;
      a {
        font-size: 18px;
        font-weight: 500;
        text-decoration: none;
      }
      span {
        color: var(--ef-muted);
        font-size: 14px;
      }
    }
  }
  .ef-up {
    position: fixed;
    right: 24px;
    bottom: 24px;
    z-index: 40;
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    border: 1px solid var(--ef-line-2);
    border-radius: 14px;
    background: #fff;
    color: var(--ef-ink);
    cursor: pointer;
    &:hover {
      color: var(--ef-blue);
      border-color: var(--ef-blue);
    }
  }

  /* ===== блоки страниц (общие — здесь, чтобы не пропадали на соседних страницах) ===== */

  /* разделы каталога */
  .ef-secs {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }
  .ef-stile {
    display: grid;
    grid-template-rows: auto 1fr auto;
    gap: 8px;
    min-height: 200px;
    padding: 28px;
    border-radius: 24px;
    background: var(--ef-pale);
    text-decoration: none;
    transition: background 0.15s;
    h3 {
      font-size: 26px;
    }
    p {
      color: var(--ef-muted);
      font-size: 15px;
    }
    em {
      font-style: normal;
      font-size: 14px;
      color: var(--ef-blue);
      font-weight: 500;
    }
    &:hover {
      background: #e6e9f4;
      h3 {
        color: var(--ef-blue);
      }
    }
    &:last-child {
      grid-column: span 2;
    }
    &--photo {
      grid-row: span 3;
      padding: 0;
      overflow: hidden;
      grid-template-rows: 1fr auto;
      img {
        width: 100%;
        height: 100%;
        min-height: 240px;
        object-fit: cover;
      }
      .ef-stile__txt {
        display: grid;
        gap: 8px;
        padding: 24px 28px 28px;
      }
    }
  }

  /* цифры */
  ul.ef-facts {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px;
    margin: 0;
    padding: 0;
    list-style: none;
    li {
      padding-top: 20px;
      border-top: 1px solid var(--ef-line-2);
    }
    b {
      display: block;
      font-family: var(--ef-head);
      font-weight: 400;
      font-size: 44px;
      line-height: 1.1;
      white-space: nowrap;
      color: var(--ef-blue);
    }
    span {
      display: block;
      margin-top: 6px;
      color: var(--ef-muted);
      font-size: 15px;
    }
  }

  /* преимущества */
  .ef-adv {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 36px 64px;
    margin-top: 56px;
    h3 {
      font-size: 24px;
    }
    p {
      margin-top: 8px;
      color: var(--ef-muted);
      font-size: 15px;
    }
  }

  /* новости карточками */
  .ef-ncards {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }
  .ef-ncard {
    display: grid;
    grid-template-rows: auto auto 1fr;
    gap: 8px;
    text-decoration: none;
    img {
      width: 100%;
      height: auto;
      aspect-ratio: 4 / 3;
      object-fit: cover;
      border-radius: 20px;
      margin-bottom: 8px;
      background: var(--ef-pale);
    }
    time {
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 24px;
      font-size: 14px;
      color: var(--ef-muted);
    }
    h3 {
      font-size: 22px;
    }
    &:hover h3 {
      color: var(--ef-blue);
    }
  }

  /* представительства */
  .ef-offices {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }
  .ef-office {
    display: grid;
    align-content: start;
    gap: 6px;
    padding: 24px;
    border: 1px solid var(--ef-line);
    border-radius: 20px;
    font-size: 15px;
    h3 {
      font-size: 22px;
      margin-bottom: 4px;
    }
    p {
      color: var(--ef-muted);
    }
    a {
      text-decoration: none;
      &:hover {
        color: var(--ef-blue);
      }
    }
    &.on {
      border-color: var(--ef-blue);
    }
    &__tag {
      justify-self: start;
      font-size: 13px;
      color: var(--ef-blue);
    }
  }

  /* карточка коллекции */
  .ef-cols {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 36px 24px;
  }
  .ef-ccard {
    display: grid;
    gap: 6px;
    text-decoration: none;
    &__ph {
      overflow: hidden;
      margin-bottom: 10px;
      border-radius: 20px;
      background: var(--ef-line);
      img {
        width: 100%;
        height: auto;
        aspect-ratio: 16 / 10;
        object-fit: cover;
        transition: transform 0.3s;
      }
    }
    h3 {
      font-size: 24px;
    }
    p {
      color: var(--ef-muted);
      font-size: 15px;
    }
    p b {
      color: var(--ef-blue);
      font-weight: 600;
    }
    &:hover {
      h3 {
        color: var(--ef-blue);
      }
      img {
        transform: scale(1.03);
      }
    }
  }

  /* коллекции одеял, подушек, матрасов строками */
  .ef-frows {
    display: grid;
    gap: 16px;
  }
  .ef-frow {
    display: grid;
    grid-template-columns: 340px minmax(0, 1fr) auto;
    align-items: center;
    gap: 32px;
    padding: 16px 28px 16px 16px;
    border: 1px solid var(--ef-line);
    border-radius: 24px;
    text-decoration: none;
    transition: border-color 0.15s;
    &__ph {
      overflow: hidden;
      border-radius: 14px;
      background: #fff;
      img {
        width: 100%;
        height: auto;
        aspect-ratio: 901 / 412;
        object-fit: contain;
      }
    }
    &__noph {
      display: grid;
      place-items: center;
      aspect-ratio: 901 / 412;
      border-radius: 14px;
      background: var(--ef-pale);
      color: var(--ef-muted);
      font-size: 14px;
    }
    h3 {
      font-size: 24px;
    }
    p {
      margin-top: 6px;
      color: var(--ef-muted);
      font-size: 15px;
    }
    .ef-chips {
      margin-top: 12px;
    }
    &__arts {
      font-size: 14px;
      color: var(--ef-muted);
      text-align: right;
      white-space: nowrap;
    }
    &:hover {
      border-color: var(--ef-blue);
      h3 {
        color: var(--ef-blue);
      }
    }
  }

  /* панель инструментов коллекции */
  .ef-tools {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    margin-bottom: 28px;
    &__q {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: 1 1 260px;
      max-width: 380px;
      min-height: 48px;
      padding: 0 14px;
      border: 1px solid var(--ef-line-2);
      border-radius: 12px;
      color: var(--ef-muted);
      input {
        flex: 1;
        width: 0;
        border: 0;
        outline: 0;
        background: transparent;
        color: var(--ef-ink);
        font-size: 15px;
      }
      &:focus-within {
        border-color: var(--ef-blue);
      }
    }
    &__only {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 15px;
      cursor: pointer;
      input {
        width: 18px;
        height: 18px;
        min-height: 0;
        margin: 0;
        accent-color: var(--ef-blue);
      }
    }
    &__sum {
      margin-left: auto;
      font-size: 15px;
      color: var(--ef-muted);
      b {
        color: var(--ef-blue);
      }
    }
  }

  /* таблица комплектации */
  .ef-eq {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(260px, 100%), 1fr));
    gap: 16px;
  }
  .ef-eqc {
    padding: 22px;
    border-radius: 20px;
    background: #fff;
    font-size: 14px;
    h3 {
      font-family: inherit;
      font-size: 16px;
      font-weight: 600;
    }
    small {
      display: block;
      margin-top: 4px;
      color: var(--ef-muted);
      font-size: 13px;
    }
    ul {
      margin: 12px 0 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto auto;
      gap: 12px;
      padding: 6px 0;
      border-top: 1px solid var(--ef-line);
      em {
        font-style: normal;
        color: var(--ef-muted);
        white-space: nowrap;
      }
    }
  }

  /* текстовые страницы */
  .ef-prose {
    max-width: 760px;
    font-size: 17px;
    p + p {
      margin-top: 16px;
    }
    h2 {
      margin: 48px 0 16px;
      font-size: 30px;
    }
  }
  .ef-split {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 380px;
    gap: 64px;
    align-items: start;
  }
  .ef-aside {
    position: sticky;
    top: calc(var(--ef-bar, 77px) + 24px);
    display: grid;
    gap: 16px;
  }

  @media (max-width: 1400px) {
    .ef-nav a {
      padding: 8px 8px;
      font-size: 14px;
    }
    .ef-logo span {
      display: none;
    }
  }
  @media (max-width: 1199px) {
    .ef-bar__burger {
      display: grid;
    }
    .ef-nav {
      display: none;
    }
    .ef-bar__in {
      gap: 16px;
    }
    .ef-logo span {
      display: block;
    }
    .ef-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .ef-secs {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .ef-stile--photo {
      grid-row: auto;
      grid-column: 1 / -1;
      img {
        max-height: 320px;
      }
    }
    .ef-frow {
      grid-template-columns: 280px minmax(0, 1fr);
      .ef-frow__arts {
        grid-column: 2;
        text-align: left;
      }
    }
    .ef-split {
      grid-template-columns: minmax(0, 1fr) 320px;
      gap: 40px;
    }
    .ef-foot__in {
      grid-template-columns: 1fr 1fr;
    }
  }
  @media (max-width: 989px) {
    .ef-strip__hours {
      display: none;
    }
    .ef-ncards {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      .ef-ncard:nth-child(3) {
        display: none;
      }
    }
    .ef-offices,
    .ef-cols {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    ul.ef-facts {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .ef-split {
      grid-template-columns: minmax(0, 1fr);
    }
    .ef-aside {
      position: static;
    }
    .ef-adv {
      gap: 32px 40px;
    }
  }
  @media (max-width: 768px) {
    .ef-concept {
      padding: 8px 16px;
      font-size: 12px;
    }
    .ef-strip__long {
      display: none;
    }
    .ef-strip__short {
      display: inline;
    }
    .ef-bar__in {
      min-height: 64px;
      gap: 8px;
    }
    .ef-logo {
      margin-right: auto;
      img {
        height: 34px;
      }
      span {
        display: none;
      }
    }
    .ef-whbtn {
      display: none;
    }
    .ef-sec {
      padding-top: 72px;
    }
    .ef-sec__head {
      flex-direction: column;
      align-items: start;
      gap: 12px;
      margin-bottom: 24px;
      h2 {
        font-size: 30px;
      }
    }
    .ef-phead h1 {
      font-size: 34px;
    }
    .ef-panel {
      padding: 28px 20px;
      border-radius: 24px;
    }
    .ef-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 24px 12px;
    }
    .ef-cols {
      gap: 28px 16px;
    }
    .ef-ccard h3 {
      font-size: 20px;
    }
    .ef-adv {
      grid-template-columns: minmax(0, 1fr);
      margin-top: 40px;
    }
    .ef-frow {
      grid-template-columns: minmax(0, 1fr);
      gap: 16px;
      padding: 12px 12px 20px;
      .ef-frow__arts {
        grid-column: auto;
      }
      > div:not(.ef-frow__ph):not(.ef-frow__noph) {
        padding: 0 8px;
      }
      .ef-frow__arts {
        padding: 0 8px;
        white-space: normal;
      }
    }
    .ef-tools__sum {
      margin-left: 0;
      flex-basis: 100%;
    }
    .ef-main {
      padding-bottom: 80px;
    }
    .ef-foot {
      padding: 56px 0 104px;
    }
    .ef-tabs {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 60;
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      padding: 6px 8px calc(6px + env(safe-area-inset-bottom));
      background: #fff;
      border-top: 1px solid var(--ef-line);
      a,
      button {
        display: grid;
        justify-items: center;
        gap: 2px;
        min-width: 0;
        padding: 6px 2px;
        border: 0;
        border-radius: 12px;
        background: transparent;
        color: var(--ef-muted);
        font-size: 12px;
        text-decoration: none;
        cursor: pointer;
        &.on {
          color: var(--ef-blue);
        }
      }
      span {
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
    .ef-up {
      display: none;
    }
    .ef-pop {
      position: fixed;
      top: auto;
      bottom: 0;
      padding: 0;
      z-index: 70;
      .ef-wrap {
        padding: 0;
      }
    }
    .ef-whpop__box,
    .ef-spop__box {
      width: 100%;
      border-radius: 24px 24px 0 0;
      padding-bottom: calc(76px + env(safe-area-inset-bottom));
    }
    .ef-spop {
      top: 0;
      bottom: 0;
      background: #fff;
      .ef-spop__box {
        height: 100%;
        border: 0;
        border-radius: 0;
        box-shadow: none;
      }
      ul.ef-spop__list {
        max-height: calc(100vh - 160px);
      }
    }
  }
  @media (max-width: 576px) {
    .ef-wrap {
      padding-left: 20px;
      padding-right: 20px;
    }
    .ef-secs,
    .ef-offices,
    .ef-cols {
      grid-template-columns: minmax(0, 1fr);
    }
    .ef-ncards {
      grid-template-columns: minmax(0, 1fr);
      .ef-ncard:nth-child(3) {
        display: grid;
      }
    }
    ul.ef-facts b {
      font-size: 30px;
    }
    .ef-stile:last-child {
      grid-column: auto;
    }
    .ef-stile:not(.ef-stile--photo) {
      min-height: 0;
      padding: 24px;
    }
    .ef-stile--photo .ef-stile__txt {
      padding: 20px 24px 24px;
    }
    .ef-foot__in {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
    }
    .ef-whpop__list {
      grid-template-columns: minmax(0, 1fr);
      max-height: 60vh;
      overflow-y: auto;
      scrollbar-gutter: stable;
    }
    .ef-tools__q {
      max-width: none;
    }
  }
  // Телефон на телефоне — в нижней панели «Позвонить»
  @media (max-width: 576px) {
    .ef-strip__right a {
      display: none;
    }
  }
  @media (max-width: 375px) {
    .ef-wrap {
      padding-left: 16px;
      padding-right: 16px;
    }
    .ef-phead h1 {
      font-size: 30px;
    }
    .ef-grid {
      gap: 20px 10px;
    }
  }
}
</style>
