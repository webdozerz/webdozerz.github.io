<script lang="ts" setup>
import { CH_ORIG, chAges, chContacts, chImg, chLabels, chAud, chPath, chSearch, chSections, chTel } from '~/utils/cleverhobby'
import { useChUi } from '~/composables/useCleverhobby'
import ChIcon from '~/components/redesign/cleverhobby/ChIcon.vue'
import ChLogo from '~/components/redesign/cleverhobby/ChLogo.vue'

const route = useRoute()
const router = useRouter()
const ui = useChUi()

useSeoMeta({
  title: 'Клевер — наборы для творчества от производителя | Концепт редизайна',
  description:
    'Концепт редизайна cleverhobby.ru: 611 наборов для творчества в 17 техниках — оригами, аппликация, бисер, фетр, шейкеры. Производство в Москве с 2003 года, опт по прайсу, розница на маркетплейсах.',
  ogTitle: 'Клевер — концепт редизайна',
  ogDescription: 'Выберите возраст — и упаковки наборов лягут на раскройный коврик в настоящем размере. 611 наборов в 17 техниках, прайс для оптовиков.',
  ogImage: 'https://andryushov.me/redesign/cleverhobby/og.jpg',
  ogType: 'website',
  robots: 'noindex, nofollow',
})
useHead({
  htmlAttrs: { lang: 'ru' },
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Comfortaa:wght@500&family=Nunito+Sans:opsz,wght@6..12,400;6..12,500;6..12,600;6..12,700&display=swap' },
  ],
})

const year = new Date().getFullYear()
// Верхнее меню оригинала — их словами
const menu = [
  { to: '/about', n: 'О компании' },
  { to: '/news', n: 'Новости' },
  { to: '/catalog', n: 'Каталог продукции' },
  { to: '/opt', n: 'Оптовикам' },
  { to: '/where', n: 'Где купить' },
  { to: '/contacts', n: 'Контакты' },
]
const isOn = (to: string) => route.path.replace(/\/$/, '').startsWith(chPath(to).replace(/\/$/, ''))
const bandOn = (k: string, v: string) => route.path.includes('/catalog') && route.query[k] === v

// Липкая шапка: белая строка с почтой и телефоном уезжает, строка «знак · меню · поиск · прайс» остаётся
const strip = ref<HTMLElement | null>(null)
const stick = ref(0)
const measure = () => {
  stick.value = strip.value?.offsetHeight ?? 0
}

// Поиск с подсказками (у оригинала — поле без подсказок, результаты списком)
const q = ref('')
const qInput = ref<HTMLInputElement | null>(null)
const found = computed(() => (q.value.trim().length > 1 ? chSearch(q.value) : []))
const openSearch = () => {
  ui.menu.value = false
  ui.search.value = !ui.search.value
  if (ui.search.value) nextTick(() => qInput.value?.focus())
}
const submitSearch = () => {
  const s = q.value.trim()
  if (!s) return
  ui.search.value = false
  router.push({ path: chPath('/search'), query: { q: s } })
}

watch(
  () => route.fullPath,
  () => {
    ui.menu.value = false
    ui.search.value = false
    ui.filters.value = false
    if (import.meta.client && document.activeElement instanceof HTMLElement) document.activeElement.blur()
  },
)
watch([ui.menu, ui.filters, ui.zoom], ([m, f, z]) => {
  if (import.meta.client) document.documentElement.classList.toggle('ch-lock', !!m || !!f || !!z)
})
const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    ui.menu.value = false
    ui.search.value = false
    ui.filters.value = false
    ui.zoom.value = ''
  }
}
onMounted(() => {
  measure()
  window.addEventListener('resize', measure)
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', measure)
  window.removeEventListener('keydown', onKey)
  document.documentElement.classList.remove('ch-lock')
})
</script>

<template>
  <div class="ch" :style="{ '--ch-stick': `${stick}px` }">
    <div class="ch-concept">
      Концепт редизайна. Это не официальный сайт компании, заявки здесь никуда не отправляются.
      <a :href="CH_ORIG" target="_blank" rel="noopener">Оригинал</a>
    </div>

    <header class="ch-head" :style="{ top: `-${stick}px` }">
      <div ref="strip" class="ch-strip">
        <div class="ch-wrap ch-strip__in">
          <span class="ch-strip__about">Производитель наборов для творчества. Москва, с 2003 года</span>
          <div class="ch-strip__links">
            <a :href="chContacts.telegram" target="_blank" rel="noopener" class="ch-strip__tg">Telegram</a>
            <a :href="`mailto:${chContacts.email}`" class="ch-strip__mail">{{ chContacts.email }}</a>
            <a :href="chTel(chContacts.phone)" class="ch-strip__tel">{{ chContacts.phone }}</a>
          </div>
        </div>
      </div>

      <div class="ch-bar">
        <div class="ch-wrap ch-bar__in">
          <button type="button" class="ch-bar__icon ch-bar__burger" aria-label="Меню" @click="ui.menu.value = true"><ChIcon name="menu" /></button>
          <NuxtLink :to="chPath()" class="ch-logo" aria-label="Клевер — на главную">
            <ChLogo />
          </NuxtLink>
          <nav class="ch-nav" aria-label="Разделы сайта">
            <NuxtLink v-for="l in menu" :key="l.to" :to="chPath(l.to)" :class="{ 'is-on': isOn(l.to) }">{{ l.n }}</NuxtLink>
          </nav>
          <button type="button" class="ch-bar__icon ch-bar__find" :aria-expanded="ui.search.value" aria-label="Поиск" @click="openSearch">
            <ChIcon :name="ui.search.value ? 'close' : 'search'" />
          </button>
          <NuxtLink :to="chPath('/opt#letter')" class="ch-btn ch-btn--main ch-bar__price">Запросить прайс</NuxtLink>
        </div>
      </div>

      <div v-if="ui.search.value" class="ch-find">
        <form class="ch-wrap ch-find__in" role="search" @submit.prevent="submitSearch">
          <div class="ch-find__field">
            <ChIcon name="search" />
            <input ref="qInput" v-model="q" type="search" placeholder="Название, артикул или техника: «фонарик», «АА 05-605», «фетр»" aria-label="Поиск по сайту" />
            <button type="submit" class="ch-btn ch-btn--main">Найти</button>
          </div>
          <div v-if="q.trim().length > 1" class="ch-find__drop">
            <template v-if="found.length">
              <NuxtLink v-for="p in found.slice(0, 6)" :key="p.id" :to="chPath(`/nabor/${p.id}`)" class="ch-find__item">
                <img :src="chImg(p.img)" alt="" width="40" height="52" />
                <span>{{ p.n }}</span>
                <small>{{ p.art }}</small>
              </NuxtLink>
              <button type="submit" class="ch-find__all">Все результаты: {{ found.length }}</button>
            </template>
            <p v-else class="ch-find__none">Ничего не нашлось. Попробуйте «оригами», «браслет» или артикул.</p>
          </div>
        </form>
      </div>
    </header>

    <!-- Розовое меню оригинала: «Новинки / Хиты продаж / Спецпредложение», девочки и мальчики -->
    <div class="ch-band">
      <div class="ch-wrap ch-band__in">
        <NuxtLink
          v-for="l in chLabels"
          :key="l.v"
          :to="chPath(`/catalog?lab=${l.v}`)"
          class="ch-band__pill"
          :class="{ 'is-on': bandOn('lab', l.v) }"
        >
          {{ l.n }} <small>{{ l.count }}</small>
        </NuxtLink>
        <span class="ch-band__sep" />
        <NuxtLink v-for="a in chAud" :key="a.v" :to="chPath(`/catalog?aud=${a.v}`)" class="ch-band__link" :class="[`is-${a.v}`, { 'is-on': bandOn('aud', a.v) }]">
          {{ a.n }}
        </NuxtLink>
        <NuxtLink :to="chPath('/special')" class="ch-band__link ch-band__special">Спецзаказы, редизайн, СТМ</NuxtLink>
      </div>
    </div>

    <main class="ch-main">
      <NuxtPage />
    </main>

    <footer class="ch-foot">
      <div class="ch-wrap ch-foot__grid">
        <div class="ch-foot__brand">
          <NuxtLink :to="chPath()" class="ch-logo" aria-label="Клевер — на главную"><ChLogo /></NuxtLink>
          <p>Производим наборы для творчества в Москве с 2003 года. В каждом наборе — всё, что нужно для готового изделия.</p>
        </div>
        <nav aria-label="Меню в подвале">
          <h3>Компания</h3>
          <NuxtLink v-for="l in menu" :key="l.to" :to="chPath(l.to)">{{ l.n }}</NuxtLink>
          <NuxtLink :to="chPath('/special')">Спецзаказы, редизайн, СТМ</NuxtLink>
        </nav>
        <nav aria-label="Каталог в подвале">
          <h3>Каталог</h3>
          <NuxtLink v-for="l in chLabels" :key="l.v" :to="chPath(`/catalog?lab=${l.v}`)">{{ l.n }}</NuxtLink>
          <NuxtLink v-for="a in chAges.slice(0, 3)" :key="a.v" :to="chPath(`/catalog?age=${a.v}`)">Для детей {{ a.n }}</NuxtLink>
        </nav>
        <div class="ch-foot__contacts">
          <h3>Контакты</h3>
          <a :href="chTel(chContacts.phone)" class="ch-foot__tel">{{ chContacts.phone }}</a>
          <a :href="`mailto:${chContacts.email}`">{{ chContacts.email }}</a>
          <span>{{ chContacts.address }}</span>
          <span class="ch-foot__soc">
            <a :href="chContacts.telegram" target="_blank" rel="noopener">Telegram</a>
            <a :href="chContacts.vk" target="_blank" rel="noopener">ВКонтакте</a>
          </span>
        </div>
      </div>
      <div class="ch-wrap ch-foot__low">
        <span>© 2003–{{ year }} {{ chContacts.legal }}</span>
        <NuxtLink :to="chPath('/docs')">Защита персональных данных и сертификаты</NuxtLink>
        <span>Концепт редизайна. Тексты, изображения и товарные знаки принадлежат ООО «Клевер».</span>
      </div>
    </footer>

    <!-- M20: нижняя панель на телефоне -->
    <nav class="ch-tabs" aria-label="Быстрые ссылки">
      <NuxtLink :to="chPath('/catalog')" :class="{ 'is-on': isOn('/catalog') }"><ChIcon name="grid" />Каталог</NuxtLink>
      <NuxtLink :to="chPath('/where')" :class="{ 'is-on': isOn('/where') }"><ChIcon name="bag" />Где купить</NuxtLink>
      <NuxtLink :to="chPath('/opt')" :class="{ 'is-on': isOn('/opt') }"><ChIcon name="mail" />Прайс</NuxtLink>
      <a :href="chTel(chContacts.phone)"><ChIcon name="phone" />Позвонить</a>
    </nav>

    <!-- Меню на телефоне -->
    <Transition name="ch-fade">
      <div v-if="ui.menu.value" class="ch-drawer" @click.self="ui.menu.value = false">
        <div class="ch-drawer__panel" role="dialog" aria-label="Меню">
          <div class="ch-drawer__top">
            <b>Меню</b>
            <button type="button" class="ch-bar__icon" aria-label="Закрыть" @click="ui.menu.value = false"><ChIcon name="close" /></button>
          </div>
          <nav class="ch-drawer__menu">
            <NuxtLink v-for="l in menu" :key="l.to" :to="chPath(l.to)">{{ l.n }}</NuxtLink>
          </nav>
          <h3>Наборы по техникам</h3>
          <nav class="ch-drawer__secs">
            <NuxtLink v-for="s in chSections" :key="s.slug" :to="chPath(`/catalog/${s.slug}`)">
              <i class="ch-clover" :style="{ color: s.color }" />{{ s.n }}<small>{{ s.count }}</small>
            </NuxtLink>
          </nav>
          <h3>Наборы по возрастам</h3>
          <div class="ch-drawer__ages">
            <NuxtLink v-for="a in chAges" :key="a.v" :to="chPath(`/catalog?age=${a.v}`)" class="ch-pill">{{ a.short }}</NuxtLink>
          </div>
          <div class="ch-drawer__contacts">
            <a :href="chTel(chContacts.phone)">{{ chContacts.phone }}</a>
            <a :href="`mailto:${chContacts.email}`">{{ chContacts.email }}</a>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Увеличенное фото («Увеличить упаковку» оригинала) -->
    <Transition name="ch-fade">
      <div v-if="ui.zoom.value" class="ch-zoom" role="dialog" aria-label="Фото набора" @click="ui.zoom.value = ''">
        <img :src="ui.zoom.value" alt="" />
        <button type="button" class="ch-zoom__x" aria-label="Закрыть"><ChIcon name="close" /></button>
      </div>
    </Transition>
  </div>
</template>

<style lang="scss">
html.ch-lock {
  overflow: hidden;
}
html:has(.ch) {
  scroll-padding-top: 96px;
}

.ch {
  --ch-ink: #10301e;
  --ch-muted: #5b6a61;
  --ch-berry: #b5157a;
  --ch-berry-d: #950f63;
  --ch-pale: #fbf0f6;
  --ch-line: #eedfe8;
  --ch-green: #1f9a4c;
  --ch-r: 20px;
  --ch-panel: 32px;
  --ch-s: 12px;
  font-family: 'Nunito Sans', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.55;
  color: var(--ch-ink);
  background: #fff;
  min-height: 100vh;
  overflow-x: clip;

  :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote, dl, dd) {
    margin: 0;
  }
  :where(ul, ol) {
    padding: 0;
    list-style: none;
  }
  :where(a) {
    color: inherit;
    text-decoration: none;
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
    color: inherit;
  }
  :where(h1, h2, h3) {
    font-weight: 600;
    color: var(--ch-ink);
    line-height: 1.15;
    letter-spacing: -0.015em;
  }
  * {
    box-sizing: border-box;
  }
  scrollbar-color: #e2bcd3 transparent;
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  ::-webkit-scrollbar-thumb {
    background: #e2bcd3;
    border-radius: 3px;
  }

  .ch-wrap {
    max-width: 1360px;
    margin: 0 auto;
    padding-left: 32px;
    padding-right: 32px;
  }
  .ch-icon {
    width: 20px;
    height: 20px;
    flex: none;
  }

  /* Клеверный маркер техники — как цветные «пуговки» в меню оригинала */
  .ch-clover {
    display: inline-block;
    width: 14px;
    height: 14px;
    flex: none;
    background: currentColor;
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M10 9.2C8.6 6.6 4.2 6 4.2 3.6 4.2 1.9 6.6 1 8 2.4c.8.8 2 2.6 2 6.8ZM10.8 10c2.6-1.4 3.2-5.8 5.6-5.8 1.7 0 2.6 2.4 1.2 3.8-.8.8-2.6 2-6.8 2ZM10 10.8c1.4 2.6 5.8 3.2 5.8 5.6 0 1.7-2.4 2.6-3.8 1.2-.8-.8-2-2.6-2-6.8ZM9.2 10c-2.6 1.4-3.2 5.8-5.6 5.8C1.9 15.8 1 13.4 2.4 12c.8-.8 2.6-2 6.8-2Z'/%3E%3C/svg%3E")
      center / contain no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M10 9.2C8.6 6.6 4.2 6 4.2 3.6 4.2 1.9 6.6 1 8 2.4c.8.8 2 2.6 2 6.8ZM10.8 10c2.6-1.4 3.2-5.8 5.6-5.8 1.7 0 2.6 2.4 1.2 3.8-.8.8-2.6 2-6.8 2ZM10 10.8c1.4 2.6 5.8 3.2 5.8 5.6 0 1.7-2.4 2.6-3.8 1.2-.8-.8-2-2.6-2-6.8ZM9.2 10c-2.6 1.4-3.2 5.8-5.6 5.8C1.9 15.8 1 13.4 2.4 12c.8-.8 2.6-2 6.8-2Z'/%3E%3C/svg%3E")
      center / contain no-repeat;
  }

  /* кнопки */
  .ch-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 48px;
    padding: 0 24px;
    border-radius: 999px;
    border: 1px solid transparent;
    font-size: 15px;
    font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
    background: none;
    transition:
      background 0.15s,
      color 0.15s,
      border-color 0.15s;

    &--main {
      background: var(--ch-berry);
      color: #fff;
      &:hover {
        background: var(--ch-berry-d);
      }
    }
    &--line,
    &--line:focus,
    &--line:active {
      border-color: #d9c3d0;
      background: #fff;
      color: var(--ch-ink);
    }
    &--line:hover {
      border-color: var(--ch-berry);
      color: var(--ch-berry);
    }
    &--white {
      background: #fff;
      color: var(--ch-berry);
      &:hover {
        background: var(--ch-pale);
      }
    }
    &--sm {
      min-height: 40px;
      padding: 0 18px;
      font-size: 14px;
    }
  }
  .ch-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 38px;
    padding: 0 16px;
    border-radius: 999px;
    border: 1px solid #e3cfdb;
    background: #fff;
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
    cursor: pointer;
    transition:
      border-color 0.15s,
      background 0.15s,
      color 0.15s;
    small {
      font-size: 12px;
      color: var(--ch-muted);
    }
    &:hover {
      border-color: var(--ch-berry);
    }
    &.is-on {
      background: var(--ch-berry);
      border-color: var(--ch-berry);
      color: #fff;
      small {
        color: rgba(255, 255, 255, 0.8);
      }
    }
  }
  .ch-link {
    color: var(--ch-berry);
    font-weight: 600;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
    &:hover {
      color: var(--ch-berry-d);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }

  /* баннер концепта */
  .ch-concept {
    padding: 8px 32px;
    background: var(--ch-ink);
    color: #fff;
    font-size: 13px;
    text-align: center;
    a {
      color: #ffc2e7;
      text-decoration: underline;
      margin-left: 4px;
    }
  }

  /* H26: шапка */
  .ch-head {
    position: sticky;
    z-index: 40;
    background: #fff;
  }
  .ch-strip {
    border-bottom: 1px solid var(--ch-line);
    font-size: 13px;
    &__in {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      min-height: 38px;
    }
    &__about {
      color: var(--ch-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    &__links {
      display: flex;
      align-items: center;
      gap: 24px;
      white-space: nowrap;
      a:hover {
        color: var(--ch-berry);
      }
    }
    &__tel {
      font-weight: 600;
    }
  }
  .ch-bar {
    border-bottom: 1px solid var(--ch-line);
    &__in {
      display: flex;
      align-items: center;
      gap: clamp(16px, 2vw, 32px);
      min-height: 76px;
    }
    &__icon {
      display: inline-grid;
      place-items: center;
      width: 46px;
      height: 46px;
      flex: none;
      border-radius: 999px;
      border: 1px solid var(--ch-line);
      background: #fff;
      cursor: pointer;
      &:hover {
        border-color: var(--ch-berry);
        color: var(--ch-berry);
      }
    }
    &__burger {
      display: none;
    }
    &__find {
      margin-left: auto;
    }
  }
  .ch-logo {
    flex: none;
    display: block;
  }
  .ch-nav {
    display: flex;
    flex: none;
    gap: 4px;
    a {
      padding: 10px 14px;
      border-radius: 999px;
      font-size: 15px;
      font-weight: 500;
      white-space: nowrap;
      transition:
        background 0.15s,
        color 0.15s;
      &:hover {
        color: var(--ch-berry);
      }
      &.is-on {
        background: var(--ch-pale);
        color: var(--ch-berry);
      }
    }
  }
  .ch-find {
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    background: #fff;
    border-bottom: 1px solid var(--ch-line);
    box-shadow:
      0 2px 6px rgba(16, 48, 30, 0.06),
      0 22px 54px rgba(16, 48, 30, 0.14);
    &__in {
      padding-top: 18px;
      padding-bottom: 22px;
    }
    &__field {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 6px 6px 6px 20px;
      border: 1px solid #d9c3d0;
      border-radius: 999px;
      input {
        flex: 1;
        min-width: 0;
        width: 0;
        border: 0;
        outline: 0;
        background: none;
        font-size: 16px;
        height: 44px;
      }
    }
    &__drop {
      margin-top: 12px;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4px 24px;
    }
    &__item {
      display: grid;
      grid-template-columns: 40px minmax(0, 1fr) auto;
      align-items: center;
      gap: 14px;
      padding: 8px 12px;
      border-radius: 14px;
      img {
        width: 40px;
        height: 52px;
        object-fit: contain;
      }
      span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      small {
        color: var(--ch-muted);
        white-space: nowrap;
      }
      &:hover {
        background: var(--ch-pale);
      }
    }
    &__all {
      grid-column: 1 / -1;
      justify-self: start;
      margin: 8px 12px 0;
      border: 0;
      background: none;
      color: var(--ch-berry);
      font-weight: 600;
      cursor: pointer;
      padding: 0;
    }
    &__none {
      grid-column: 1 / -1;
      padding: 8px 12px;
      color: var(--ch-muted);
    }
  }

  /* розовое меню оригинала */
  .ch-band {
    &__in {
      display: flex;
      align-items: center;
      gap: 10px;
      padding-top: 14px;
      padding-bottom: 14px;
      overflow-x: auto;
      scrollbar-width: none;
      &::-webkit-scrollbar {
        display: none;
      }
    }
    &__pill {
      display: inline-flex;
      align-items: baseline;
      gap: 6px;
      flex: none;
      padding: 8px 16px;
      border-radius: 999px;
      border: 1.5px solid var(--ch-berry);
      color: var(--ch-berry);
      font-size: 14px;
      font-weight: 600;
      white-space: nowrap;
      transition:
        background 0.15s,
        color 0.15s;
      small {
        font-size: 12px;
        font-weight: 500;
        opacity: 0.8;
      }
      &:hover,
      &.is-on {
        background: var(--ch-berry);
        color: #fff;
      }
    }
    &__sep {
      width: 1px;
      height: 22px;
      flex: none;
      background: var(--ch-line);
      margin: 0 8px;
    }
    &__link {
      flex: none;
      padding: 8px 10px;
      font-size: 14px;
      font-weight: 600;
      white-space: nowrap;
      &:hover,
      &.is-on {
        text-decoration: underline;
        text-underline-offset: 4px;
      }
    }
    &__special {
      margin-left: auto;
      color: var(--ch-ink);
    }
  }

  .ch-main {
    min-height: 60vh;
  }

  /* общие секции */
  .ch-sec {
    padding-top: 112px;
  }
  .ch-sec--first {
    padding-top: 24px;
  }
  .ch-head2 {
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
      color: var(--ch-muted);
      max-width: 620px;
    }
  }
  .ch-panel {
    background: var(--ch-pale);
    border-radius: var(--ch-panel);
    padding: 56px;
  }
  .ch-page {
    padding-top: 24px;
    h1 {
      font-size: 48px;
    }
  }
  .ch-lead {
    font-size: 18px;
    color: var(--ch-muted);
    max-width: 720px;
    margin-top: 16px;
  }
  .ch-crumbs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 10px;
    font-size: 14px;
    color: var(--ch-muted);
    margin-bottom: 20px;
    a:hover {
      color: var(--ch-berry);
    }
    span::before {
      content: '/';
      margin-right: 10px;
      color: #cdb6c3;
    }
  }
  .ch-prose {
    max-width: 760px;
    p + p,
    p + ul,
    ul + p {
      margin-top: 14px;
    }
    ul.ch-prose__list {
      display: grid;
      gap: 6px;
      li {
        position: relative;
        padding-left: 22px;
        &::before {
          content: '';
          position: absolute;
          left: 4px;
          top: 0.7em;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--ch-berry);
        }
      }
    }
  }

  /* K34 «Коробка на полке» */
  .ch-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
    gap: 40px 24px;
  }
  .ch-card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    &__ph {
      position: relative;
      display: block;
      aspect-ratio: 3 / 4;
      border-radius: var(--ch-r);
      background: var(--ch-pale);
      overflow: hidden;
      margin-bottom: 14px;
      img {
        position: absolute;
        inset: 9%;
        width: 82%;
        height: 82%;
        object-fit: contain;
        mix-blend-mode: multiply;
        transition: transform 0.25s;
      }
    }
    &:hover &__ph img {
      transform: scale(1.04);
    }
    &__lab {
      position: absolute;
      left: 12px;
      top: 12px;
      padding: 3px 10px;
      border-radius: 999px;
      border: 1px solid var(--ch-berry);
      background: #fff;
      color: var(--ch-berry);
      font-size: 12px;
      font-weight: 600;
    }
    &__art {
      font-size: 13px;
      color: var(--ch-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    &__n {
      margin-top: 4px;
      font-size: 16px;
      font-weight: 600;
      line-height: 1.3;
      min-height: 2.6em;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    &:hover &__n {
      color: var(--ch-berry);
    }
    &__meta {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 12px;
      margin-top: 8px;
      font-size: 13px;
      color: var(--ch-muted);
      b {
        color: var(--ch-ink);
      }
    }
  }

  .ch-shops {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 16px;
  }
  .ch-shop {
    display: grid;
    place-items: center;
    height: 104px;
    padding: 16px 20px;
    border-radius: var(--ch-r);
    border: 1px solid var(--ch-line);
    background: #fff;
    font-size: 17px;
    font-weight: 600;
    text-align: center;
    transition: border-color 0.15s;
    img {
      max-width: 100%;
      max-height: 56px;
      width: auto;
      height: auto;
      object-fit: contain;
      border-radius: 8px;
    }
    &:hover {
      border-color: var(--ch-berry);
      color: var(--ch-berry);
    }
  }

  @media (max-width: 1199px) {
    .ch-shops {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  @media (max-width: 768px) {
    .ch-shops {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
    .ch-shop {
      height: 84px;
      padding: 12px 14px;
      font-size: 15px;
      img {
        max-height: 44px;
      }
    }
  }

  /* полка лентой со стрелками */
  .ch-shelf {
    position: relative;
    &__track {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: calc((100% - 4 * 24px) / 5);
      gap: 24px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
      &::-webkit-scrollbar {
        display: none;
      }
      > * {
        scroll-snap-align: start;
      }
    }
    &__nav {
      display: flex;
      gap: 8px;
    }
  }

  /* поля форм */
  .ch-field {
    display: grid;
    gap: 6px;
    font-size: 14px;
    font-weight: 600;
    :where(input, select, textarea) {
      width: 100%;
      min-height: 50px;
      padding: 12px 16px;
      border: 1px solid #dccbd5;
      border-radius: 14px;
      background: #fff;
      font-size: 16px;
      font-weight: 400;
      outline: 0;
      &:focus {
        border-color: var(--ch-berry);
      }
    }
    &.is-bad :where(input, select) {
      border-color: var(--ch-berry);
      box-shadow: 0 0 0 1px var(--ch-berry);
    }
    textarea {
      min-height: 110px;
      resize: vertical;
    }
    select {
      appearance: none;
      padding-right: 44px;
      background: #fff
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2310301e' stroke-width='1.8'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")
        right 16px center / 18px no-repeat;
    }
  }

  /* подвал */
  .ch-foot {
    margin-top: 128px;
    border-top: 1px solid var(--ch-line);
    padding-top: 64px;
    padding-bottom: 32px;
    &__grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
      gap: 40px;
    }
    &__brand p {
      margin-top: 18px;
      max-width: 320px;
      color: var(--ch-muted);
      font-size: 14px;
    }
    h3 {
      font-size: 16px;
      margin-bottom: 14px;
    }
    nav,
    &__contacts {
      display: grid;
      align-content: start;
      gap: 8px;
      font-size: 15px;
      a:hover {
        color: var(--ch-berry);
      }
    }
    &__tel {
      font-size: 20px;
      font-weight: 600;
    }
    &__soc {
      display: flex;
      gap: 18px;
      margin-top: 4px;
      a {
        color: var(--ch-berry);
        font-weight: 600;
      }
    }
    &__low {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 28px;
      margin-top: 56px;
      padding-top: 24px;
      border-top: 1px solid var(--ch-line);
      font-size: 13px;
      color: var(--ch-muted);
      a {
        text-decoration: underline;
        text-underline-offset: 3px;
      }
    }
  }

  .ch-tabs {
    display: none;
  }

  /* меню на телефоне */
  .ch-drawer {
    position: fixed;
    inset: 0;
    z-index: 80;
    background: rgba(16, 48, 30, 0.35);
    &__panel {
      width: min(400px, 100%);
      height: 100%;
      overflow-y: auto;
      background: #fff;
      padding: 16px 20px 40px;
    }
    &__top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
      b {
        font-size: 20px;
      }
    }
    &__menu {
      display: grid;
      a {
        padding: 12px 0;
        font-size: 18px;
        font-weight: 600;
        border-bottom: 1px solid var(--ch-line);
      }
    }
    h3 {
      font-size: 15px;
      color: var(--ch-muted);
      font-weight: 600;
      margin: 28px 0 10px;
    }
    &__secs {
      display: grid;
      a {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 9px 0;
        small {
          margin-left: auto;
          color: var(--ch-muted);
        }
      }
    }
    &__ages {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    &__contacts {
      display: grid;
      gap: 6px;
      margin-top: 28px;
      font-weight: 600;
    }
  }
  .ch-fade-enter-active,
  .ch-fade-leave-active {
    transition: opacity 0.2s;
  }
  .ch-fade-enter-from,
  .ch-fade-leave-to {
    opacity: 0;
  }
  .ch-zoom {
    position: fixed;
    inset: 0;
    z-index: 90;
    display: grid;
    place-items: center;
    padding: 40px;
    background: rgba(16, 48, 30, 0.92);
    cursor: zoom-out;
    img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }
    &__x {
      position: absolute;
      top: 20px;
      right: 20px;
      display: grid;
      place-items: center;
      width: 48px;
      height: 48px;
      border-radius: 999px;
      border: 1px solid var(--ch-line);
      background: #fff;
      cursor: pointer;
    }
  }

  @media (max-width: 1400px) {
    .ch-nav a {
      padding: 10px 10px;
      font-size: 14px;
    }
  }
  @media (max-width: 1199px) {
    .ch-nav {
      display: none;
    }
    .ch-bar__burger {
      display: inline-grid;
    }
    .ch-shelf__track {
      grid-auto-columns: calc((100% - 3 * 24px) / 3.6);
    }
    .ch-foot__grid {
      grid-template-columns: 1fr 1fr;
    }
  }
  @media (max-width: 989px) {
    .ch-strip__about {
      display: none;
    }
    .ch-strip__in {
      justify-content: flex-end;
    }
    .ch-sec {
      padding-top: 88px;
    }
    .ch-panel {
      padding: 40px;
    }
  }
  @media (max-width: 768px) {
    .ch-wrap {
      padding-left: 20px;
      padding-right: 20px;
    }
    .ch-concept {
      padding: 8px 20px;
      font-size: 12px;
    }
    .ch-strip__tg,
    .ch-strip__mail {
      display: none;
    }
    .ch-strip__in {
      justify-content: space-between;
      min-height: 34px;
    }
    .ch-strip__links {
      width: 100%;
      justify-content: space-between;
    }
    .ch-strip__tel::before {
      content: 'Отдел продаж ';
      font-weight: 400;
      color: var(--ch-muted);
    }
    .ch-bar__in {
      min-height: 64px;
      gap: 10px;
    }
    .ch-bar__price {
      display: none;
    }
    .ch-find__drop {
      grid-template-columns: minmax(0, 1fr);
    }
    .ch-find__item small {
      display: none;
    }
    .ch-band__special {
      margin-left: 0;
    }
    .ch-sec {
      padding-top: 64px;
    }
    .ch-sec--first {
      padding-top: 8px;
    }
    .ch-panel {
      padding: 28px 20px;
      border-radius: 24px;
    }
    .ch-head2 {
      flex-direction: column;
      align-items: start;
      margin-bottom: 24px;
      h2 {
        font-size: 28px;
      }
    }
    .ch-page h1 {
      font-size: 34px;
    }
    .ch-lead {
      font-size: 16px;
    }
    .ch-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 28px 14px;
    }
    .ch-card__n {
      font-size: 15px;
    }
    .ch-shelf__track {
      grid-auto-columns: calc((100% - 14px) / 2.25);
      gap: 14px;
    }
    .ch-shelf__nav {
      display: none;
    }
    .ch-foot {
      margin-top: 88px;
      padding-bottom: 96px;
      &__grid {
        grid-template-columns: minmax(0, 1fr);
        gap: 28px;
      }
    }
    .ch-tabs {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 45;
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      background: #fff;
      border-top: 1px solid var(--ch-line);
      padding: 6px 4px calc(6px + env(safe-area-inset-bottom));
      a {
        display: grid;
        justify-items: center;
        gap: 2px;
        padding: 4px 0;
        font-size: 12px;
        font-weight: 600;
        color: var(--ch-muted);
        &.is-on {
          color: var(--ch-berry);
        }
      }
      .ch-icon {
        width: 22px;
        height: 22px;
      }
    }
  }
  @media (max-width: 375px) {
    .ch-wrap {
      padding-left: 16px;
      padding-right: 16px;
    }
    .ch-strip__tel::before {
      content: '';
    }
  }
}
.ch .ch-pros {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px 32px;
  &__item {
    padding-top: 20px;
    border-top: 2px solid var(--ch-berry);
    h3 {
      font-size: 20px;
      margin-bottom: 10px;
    }
    p {
      color: var(--ch-muted);
      font-size: 15px;
    }
  }
}
.ch .ch-req {
  max-width: 820px;
  border-top: 1px solid var(--ch-line);
  > div {
    display: grid;
    grid-template-columns: 260px minmax(0, 1fr);
    gap: 16px;
    padding: 14px 0;
    border-bottom: 1px solid var(--ch-line);
  }
  dt {
    color: var(--ch-muted);
  }
  a:hover {
    color: var(--ch-berry);
  }
}
.ch .ch-sec--mid {
  padding-top: 72px;
}
.ch ul.ch-prose__list {
  display: grid;
  gap: 6px;
  li {
    position: relative;
    padding-left: 22px;
    &::before {
      content: '';
      position: absolute;
      left: 4px;
      top: 0.7em;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--ch-berry);
    }
  }
}
@media (max-width: 768px) {
  .ch .ch-req > div {
    grid-template-columns: minmax(0, 1fr);
    gap: 2px;
  }
  .ch .ch-sec--mid {
    padding-top: 48px;
  }
}
</style>
