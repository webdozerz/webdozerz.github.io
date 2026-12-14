<script lang="ts" setup>
import { MG_ORIG, mgAsset, mgContacts, mgPath, mgRub, mgSearch, mgSections, mgSection, mgTel, mgSectionImg, mgShort } from '~/utils/mbgreen'
import { useMgShop, useMgUi } from '~/composables/useMbgreen'
import MgIcon from '~/components/redesign/mbgreen/MgIcon.vue'
import MgPhone from '~/components/redesign/mbgreen/MgPhone.vue'

const route = useRoute()
const router = useRouter()
const shop = useMgShop()
const ui = useMgUi()

useSeoMeta({
  title: 'Green Mebel — двухъярусные кровати от производителя в Москве | Концепт редизайна',
  description:
    'Концепт редизайна mbgreen.ru: кровати из массива сосны для хостелов, гостиниц и дома, матрасы, текстиль, шкафы и сейфы. Склад в Москве, доставка по Москве и России, гарантия 12 месяцев.',
  ogTitle: 'Green Mebel — концепт редизайна',
  ogDescription: 'Укажите, сколько мест в хостеле, — расчёт подберёт кровати их моделей и покажет сумму и цену за спальное место. 405 товаров, 135 фото установок.',
  ogImage: 'https://andryushov.me/redesign/mbgreen/og.jpg',
  ogType: 'website',
  robots: 'noindex, nofollow',
})
useHead({
  htmlAttrs: { lang: 'ru' },
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600;700&display=swap' },
  ],
})

const year = new Date().getFullYear()
// Меню «О нас» оригинала (зелёная плашка в левой колонке) — их словами в верхней строке
const about = [
  { to: '/works', n: 'Наши работы' },
  { to: '/press', n: 'Пресса и видео' },
  { to: '/garanty', n: 'Гарантии и доставка' },
  { to: '/opt', n: 'Для хостелов и оптовиков' },
  { to: '/price', n: 'Прайс-лист' },
  { to: '/contacts', n: 'Контакты' },
]
const isOn = (to: string) => route.path.replace(/\/$/, '') === mgPath(to).replace(/\/$/, '')

// Липкая шапка: белая строка «О нас · телефоны» уезжает, строка «знак · Каталог · поиск · корзина» остаётся
const strip = ref<HTMLElement | null>(null)
const stick = ref(0)
const measure = () => {
  stick.value = strip.value?.offsetHeight ?? 0
}

// Каталог: панель на десктопе, выезжающее меню на телефоне
const hover = ref(mgSections[0].slug)
const hoverSec = computed(() => mgSection(hover.value) ?? mgSections[0])
const toggleCatalog = () => {
  ui.search.value = false
  if (window.matchMedia('(max-width: 989px)').matches) {
    ui.menu.value = !ui.menu.value
    ui.catalog.value = false
  } else ui.catalog.value = !ui.catalog.value
}
const openSec = ref<string | null>('krovati')

// Поиск с подсказками
const q = ref('')
const qFocus = ref(false)
const qInput = ref<HTMLInputElement | null>(null)
const found = computed(() => (q.value.trim().length > 1 ? mgSearch(q.value) : []))
const submitSearch = () => {
  const s = q.value.trim()
  if (!s) return
  qFocus.value = false
  ui.search.value = false
  qInput.value?.blur()
  router.push({ path: mgPath('/search'), query: { q: s } })
}
const openSearch = () => {
  ui.menu.value = false
  ui.catalog.value = false
  ui.search.value = !ui.search.value
  if (ui.search.value) nextTick(() => qInput.value?.focus())
}
const blurSearch = () => setTimeout(() => (qFocus.value = false), 150)

// Окно «Заказать звонок» (как попап оригинала: имя, телефон, строка согласия)
const callName = ref('')
const callPhone = ref('')
const callSent = ref(false)
const callErr = ref('')
watch(
  () => ui.call.value,
  () => {
    callSent.value = false
    callErr.value = ''
  },
)
const sendCall = () => {
  if (!callName.value.trim()) return (callErr.value = 'Напишите, как к вам обращаться')
  if (callPhone.value.replace(/\D/g, '').length < 11) return (callErr.value = 'Проверьте номер телефона')
  callErr.value = ''
  callSent.value = true
}

// Тост «В корзине: … · Оформить»
const toastOn = ref(false)
let tId: ReturnType<typeof setTimeout> | undefined
watch(shop.toast, (t) => {
  if (!t) return
  toastOn.value = true
  clearTimeout(tId)
  tId = setTimeout(() => (toastOn.value = false), 3400)
})

watch(
  () => route.fullPath,
  () => {
    ui.menu.value = false
    ui.catalog.value = false
    ui.search.value = false
    if (import.meta.client && document.activeElement instanceof HTMLElement) document.activeElement.blur()
  },
)
watch([ui.menu, ui.call], ([m, c]) => {
  if (import.meta.client) document.documentElement.classList.toggle('mg-lock', !!m || !!c)
})
const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    ui.menu.value = false
    ui.catalog.value = false
    ui.search.value = false
    ui.call.value = ''
  }
}
onMounted(() => {
  shop.persist()
  measure()
  window.addEventListener('resize', measure)
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', measure)
  window.removeEventListener('keydown', onKey)
  document.documentElement.classList.remove('mg-lock')
})
</script>

<template>
  <div class="mg" :style="{ '--mg-stick': `${stick}px` }">
    <div class="mg-concept">
      Концепт редизайна. Это не официальный сайт магазина, заказы здесь никуда не отправляются.
      <a :href="MG_ORIG" target="_blank" rel="noopener">Оригинал</a>
    </div>

    <header class="mg-head" :style="{ top: `-${stick}px` }">
      <div ref="strip" class="mg-strip">
        <div class="mg-wrap mg-strip__in">
          <nav class="mg-strip__links" aria-label="О нас">
            <NuxtLink v-for="l in about" :key="l.to" :to="mgPath(l.to)" :class="{ 'is-on': isOn(l.to) }">{{ l.n }}</NuxtLink>
          </nav>
          <div class="mg-strip__tel">
            <a :href="mgTel(mgContacts.phones[0])" class="mg-strip__free">{{ mgContacts.phones[0] }}</a>
            <a :href="mgTel(mgContacts.phones[1])">{{ mgContacts.phones[1] }}</a>
            <button type="button" class="mg-strip__call" @click="ui.call.value = 'call'">Заказать звонок</button>
          </div>
        </div>
      </div>

      <div class="mg-bar">
        <div class="mg-wrap mg-bar__in">
          <button type="button" class="mg-bar__burger" aria-label="Меню" @click="ui.menu.value = true"><MgIcon name="menu" /></button>
          <NuxtLink :to="mgPath()" class="mg-logo" aria-label="Green Mebel — на главную">
            <span class="mg-logo__tile"><img :src="mgAsset('logo.png')" alt="Green Mebel" width="132" height="55" /></span>
            <span class="mg-logo__txt">Экомебель<br />из массива</span>
          </NuxtLink>
          <button type="button" class="mg-btn mg-btn--main mg-bar__cat" :aria-expanded="ui.catalog.value" @click="toggleCatalog">
            <MgIcon :name="ui.catalog.value ? 'close' : 'grid'" />
            Каталог
          </button>
          <form class="mg-find" :class="{ 'is-open': ui.search.value }" role="search" @submit.prevent="submitSearch">
            <MgIcon name="search" />
            <input
              ref="qInput"
              v-model="q"
              type="search"
              placeholder="Кровать 80х190, матрас, сейф…"
              aria-label="Поиск по каталогу"
              @focus="qFocus = true"
              @blur="blurSearch"
            />
            <button type="submit" class="mg-find__go">Найти</button>
            <div v-if="qFocus && q.trim().length > 1" class="mg-find__drop">
              <template v-if="found.length">
                <NuxtLink v-for="p in found.slice(0, 6)" :key="p.id" :to="mgPath(`/product/${p.id}`)" class="mg-find__item">
                  <img :src="mgAsset(p.img)" alt="" width="48" height="48" />
                  <span>{{ mgShort(p.n, 60) }}</span>
                  <b>{{ mgRub(p.price) }}</b>
                </NuxtLink>
                <button type="submit" class="mg-find__all">Все результаты: {{ found.length }}</button>
              </template>
              <p v-else class="mg-find__none">Ничего не нашлось. Попробуйте «кровать 80х190» или «матрас».</p>
            </div>
          </form>
          <div class="mg-acts">
            <button type="button" class="mg-act mg-act--search" aria-label="Поиск" @click="openSearch"><MgIcon name="search" /></button>
            <NuxtLink :to="mgPath('/compare')" class="mg-act mg-act--cmp" aria-label="Сравнение товаров">
              <MgIcon name="compare" />
              <span class="mg-act__txt">Сравнение</span>
              <i v-if="shop.compare.value.length">{{ shop.compare.value.length }}</i>
            </NuxtLink>
            <NuxtLink :to="mgPath(shop.user.value ? '/account' : '/login')" class="mg-act mg-act--user" :aria-label="shop.user.value ? 'Личный кабинет' : 'Войти'">
              <MgIcon name="user" />
              <span class="mg-act__txt">{{ shop.user.value ? 'Кабинет' : 'Войти' }}</span>
            </NuxtLink>
            <NuxtLink :to="mgPath('/cart')" class="mg-act mg-act--cart" aria-label="Корзина">
              <MgIcon name="cart" />
              <span class="mg-act__sum">{{ shop.count.value ? mgRub(shop.total.value) : 'Корзина' }}</span>
              <i v-if="shop.count.value">{{ shop.count.value }}</i>
            </NuxtLink>
          </div>
        </div>

        <div v-if="ui.catalog.value" class="mg-mega" @mouseleave="ui.catalog.value = false">
          <div class="mg-wrap mg-mega__in">
            <ul class="mg-mega__list">
              <li v-for="s in mgSections" :key="s.slug">
                <NuxtLink :to="mgPath(`/catalog/${s.slug}`)" :class="{ 'is-on': hover === s.slug }" @mouseenter="hover = s.slug" @focus="hover = s.slug">
                  <span>{{ s.n }}</span>
                  <small>{{ s.count }}</small>
                </NuxtLink>
              </li>
            </ul>
            <div class="mg-mega__side">
              <template v-if="hoverSec.subs.length">
                <h3>{{ hoverSec.n }}</h3>
                <ul class="mg-mega__subs">
                  <li v-for="s in hoverSec.subs" :key="s.slug">
                    <NuxtLink :to="mgPath(`/catalog/${s.slug}`)">
                      {{ s.n }} <small>{{ s.count }}</small>
                    </NuxtLink>
                  </li>
                </ul>
              </template>
              <NuxtLink v-else :to="mgPath(`/catalog/${hoverSec.slug}`)" class="mg-mega__card">
                <img :src="mgSectionImg(hoverSec.slug)" alt="" width="200" height="200" />
                <span>
                  <b>{{ hoverSec.n }}</b>
                  <small>Все товары раздела: {{ hoverSec.count }}</small>
                </span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </header>

    <nav class="mg-lane" aria-label="Разделы каталога">
      <div class="mg-wrap mg-lane__in">
        <NuxtLink v-for="s in mgSections" :key="s.slug" :to="mgPath(`/catalog/${s.slug}`)" :class="{ 'is-on': route.path.includes(`/catalog/${s.slug}`) }">
          {{ s.short }}
        </NuxtLink>
      </div>
    </nav>

    <main class="mg-main">
      <NuxtPage />
    </main>

    <footer class="mg-foot">
      <div class="mg-wrap">
        <div class="mg-foot__grid">
          <div class="mg-foot__brand">
            <NuxtLink :to="mgPath()" class="mg-logo">
              <span class="mg-logo__tile"><img :src="mgAsset('logo.png')" alt="Green Mebel" width="132" height="55" /></span>
              <span class="mg-logo__txt mg-logo__txt--on">Экомебель<br />из массива</span>
            </NuxtLink>
            <p>Производим кровати из массива сосны для хостелов, гостиниц, общежитий и дома. Склад и самовывоз в Москве.</p>
          </div>
          <div>
            <h3>Каталог</h3>
            <ul class="mg-foot__list">
              <li v-for="s in mgSections" :key="s.slug">
                <NuxtLink :to="mgPath(`/catalog/${s.slug}`)">{{ s.n }}</NuxtLink>
              </li>
            </ul>
          </div>
          <div>
            <h3>О нас</h3>
            <ul class="mg-foot__list">
              <li><NuxtLink :to="mgPath('/about')">О нас</NuxtLink></li>
              <li v-for="l in about" :key="l.to">
                <NuxtLink :to="mgPath(l.to)">{{ l.n }}</NuxtLink>
              </li>
              <li><NuxtLink :to="mgPath('/reviews')">Отзывы</NuxtLink></li>
              <li><NuxtLink :to="mgPath('/rassrochka')">Рассрочка на 6 месяцев</NuxtLink></li>
              <li><NuxtLink :to="mgPath('/consent')">Обработка ПД</NuxtLink></li>
            </ul>
          </div>
          <div class="mg-foot__contacts">
            <h3>Звоните прямо сейчас!</h3>
            <a v-for="p in mgContacts.phones" :key="p" :href="mgTel(p)" class="mg-foot__tel">{{ p }}</a>
            <a :href="`mailto:${mgContacts.email}`">{{ mgContacts.email }}</a>
            <p>{{ mgContacts.storeNote }}: {{ mgContacts.store }}</p>
            <p>{{ mgContacts.pickupHours }}. {{ mgContacts.online }}</p>
            <a :href="mgContacts.vk" target="_blank" rel="noopener" class="mg-foot__vk" aria-label="Группа ВКонтакте">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M13.16 18c-5.47 0-8.6-3.75-8.73-10h2.74c.09 4.58 2.11 6.52 3.71 6.92V8h2.58v3.95c1.58-.17 3.24-1.97 3.8-3.95h2.58a7.62 7.62 0 0 1-3.51 4.98A7.9 7.9 0 0 1 20.45 18h-2.84a4.94 4.94 0 0 0-4.13-3.58V18h-.32Z"
                />
              </svg>
              ВКонтакте
            </a>
          </div>
        </div>
        <div class="mg-foot__bottom">
          <p>© {{ year }} {{ mgContacts.legal }}. <NuxtLink :to="mgPath('/policy')">Политика конфиденциальности</NuxtLink></p>
          <p>Концепт редизайна. Тексты, цены, фотографии и логотип принадлежат ООО «Мебель Грин» и взяты с сайта mbgreen.ru для демонстрации.</p>
        </div>
      </div>
    </footer>

    <!-- M19: нижняя панель на телефоне -->
    <nav class="mg-tab" aria-label="Быстрые действия">
      <button type="button" @click="toggleCatalog"><MgIcon name="grid" /><span>Каталог</span></button>
      <NuxtLink :to="mgPath('/opt')"><MgIcon name="bed" /><span>Хостелам</span></NuxtLink>
      <a :href="mgTel(mgContacts.phones[0])"><MgIcon name="phone" /><span>Позвонить</span></a>
      <NuxtLink :to="mgPath('/cart')" class="mg-tab__cart" :class="{ 'is-full': shop.count.value }">
        <MgIcon name="cart" />
        <span>{{ shop.count.value ? mgRub(shop.total.value) : 'Корзина' }}</span>
      </NuxtLink>
    </nav>

    <!-- Выезжающее меню -->
    <div v-if="ui.menu.value" class="mg-drawer" @click.self="ui.menu.value = false">
      <div class="mg-drawer__panel" role="dialog" aria-label="Меню">
        <div class="mg-drawer__top">
          <b>Меню</b>
          <button type="button" aria-label="Закрыть" @click="ui.menu.value = false"><MgIcon name="close" /></button>
        </div>
        <ul class="mg-drawer__cats">
          <li v-for="s in mgSections" :key="s.slug">
            <div class="mg-drawer__row">
              <NuxtLink :to="mgPath(`/catalog/${s.slug}`)">{{ s.n }} <small>{{ s.count }}</small></NuxtLink>
              <button v-if="s.subs.length" type="button" :aria-expanded="openSec === s.slug" aria-label="Подразделы" @click="openSec = openSec === s.slug ? null : s.slug">
                <MgIcon name="down" />
              </button>
            </div>
            <ul v-if="s.subs.length && openSec === s.slug" class="mg-drawer__subs">
              <li v-for="x in s.subs" :key="x.slug">
                <NuxtLink :to="mgPath(`/catalog/${x.slug}`)">{{ x.n }} <small>{{ x.count }}</small></NuxtLink>
              </li>
            </ul>
          </li>
        </ul>
        <ul class="mg-drawer__about">
          <li v-for="l in about" :key="l.to">
            <NuxtLink :to="mgPath(l.to)">{{ l.n }}</NuxtLink>
          </li>
          <li><NuxtLink :to="mgPath('/reviews')">Отзывы</NuxtLink></li>
          <li><NuxtLink :to="mgPath('/compare')">Сравнение товаров ({{ shop.compare.value.length }})</NuxtLink></li>
          <li><NuxtLink :to="mgPath(shop.user.value ? '/account' : '/login')">{{ shop.user.value ? 'Личный кабинет' : 'Вход и регистрация' }}</NuxtLink></li>
        </ul>
        <div class="mg-drawer__tel">
          <a v-for="p in mgContacts.phones" :key="p" :href="mgTel(p)">{{ p }}</a>
          <button type="button" class="mg-btn mg-btn--line" @click="ui.call.value = 'call'">Заказать звонок</button>
        </div>
      </div>
    </div>

    <!-- Заказать звонок -->
    <div v-if="ui.call.value" class="mg-modal" @click.self="ui.call.value = ''">
      <div class="mg-modal__box" role="dialog" aria-modal="true" :aria-label="ui.call.value === 'sale' ? 'Скидка от 10 штук' : 'Заказать звонок'">
        <button type="button" class="mg-modal__x" aria-label="Закрыть" @click="ui.call.value = ''"><MgIcon name="close" /></button>
        <template v-if="!callSent">
          <h2>{{ ui.call.value === 'sale' ? 'Скидка от 10 штук' : 'Заказать звонок' }}</h2>
          <p v-if="ui.call.value === 'sale'" class="mg-modal__lead">При единовременном заказе от 10 шт. действует индивидуальная система скидок. Оставьте телефон — менеджер посчитает.</p>
          <p v-else class="mg-modal__lead">Перезвоним в рабочее время: пн–пт с 10:00 до 19:00.</p>
          <form class="mg-form" novalidate @submit.prevent="sendCall">
            <label class="mg-field">
              <span>Имя *</span>
              <input v-model="callName" type="text" autocomplete="name" required />
            </label>
            <label class="mg-field">
              <span>Телефон *</span>
              <MgPhone v-model="callPhone" />
            </label>
            <p v-if="callErr" class="mg-form__err">{{ callErr }}</p>
            <button type="submit" class="mg-btn mg-btn--main mg-btn--wide">Перезвоните мне</button>
            <p class="mg-form__note">
              Нажимая на кнопку «Перезвоните мне», вы даёте согласие на <NuxtLink :to="mgPath('/consent')">обработку персональных данных</NuxtLink>.
            </p>
          </form>
        </template>
        <div v-else class="mg-done">
          <MgIcon name="check" />
          <h2>Спасибо, {{ callName.trim() }}!</h2>
          <p>Менеджер перезвонит на номер {{ callPhone }}. Это демо: заявка никуда не отправлена.</p>
          <button type="button" class="mg-btn mg-btn--line" @click="ui.call.value = ''">Закрыть</button>
        </div>
      </div>
    </div>

    <Transition name="mg-fade">
      <div v-if="toastOn && shop.toast.value" class="mg-toast" role="status">
        <MgIcon name="check" />
        <span>{{ shop.toast.value.to === 'compare' ? shop.toast.value.text : `В корзине: ${shop.toast.value.text}` }}</span>
        <NuxtLink :to="mgPath(shop.toast.value.to === 'compare' ? '/compare' : '/cart')">{{ shop.toast.value.to === 'compare' ? 'Сравнить' : 'Оформить' }}</NuxtLink>
      </div>
    </Transition>
  </div>
</template>

<style lang="scss">
html.mg-lock {
  overflow: hidden;
}
html:has(.mg) {
  scroll-padding-top: 96px;
}

.mg {
  --mg-green: #00843d;
  --mg-green-d: #006b31;
  --mg-ink: #14261c;
  --mg-muted: #5c6b62;
  --mg-pale: #eff4f0;
  --mg-line: #dde6df;
  --mg-wood: #14261c;
  --mg-yellow: #f4de68;
  --mg-r: 20px;
  --mg-panel: 32px;
  --mg-s: 12px;
  font-family: 'Golos Text', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.5;
  color: var(--mg-ink);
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
    font-weight: 500;
    color: var(--mg-ink);
    line-height: 1.15;
    letter-spacing: -0.02em;
  }
  * {
    box-sizing: border-box;
  }
  scrollbar-color: #b9cbbf transparent;
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  ::-webkit-scrollbar-thumb {
    background: #b9cbbf;
    border-radius: 3px;
  }

  .mg-wrap {
    max-width: 1360px;
    margin: 0 auto;
    padding-left: 32px;
    padding-right: 32px;
  }
  .mg-icon {
    width: 20px;
    height: 20px;
    flex: none;
  }

  /* кнопки */
  .mg-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 46px;
    padding: 0 22px;
    border-radius: 999px;
    border: 1px solid transparent;
    font-size: 15px;
    font-weight: 500;
    white-space: nowrap;
    cursor: pointer;
    transition:
      background 0.15s,
      color 0.15s,
      border-color 0.15s;
    text-decoration: none;

    &--main {
      background: var(--mg-green);
      color: #fff;
      &:hover {
        background: var(--mg-green-d);
      }
    }
    &--line,
    &--line:focus,
    &--line:active {
      background: #fff;
      border: 1px solid var(--mg-line);
      color: var(--mg-ink);
    }
    &--line:hover {
      border-color: var(--mg-green);
      color: var(--mg-green);
    }
    &--soft {
      background: var(--mg-pale);
      color: var(--mg-ink);
      &:hover {
        color: var(--mg-green);
      }
    }
    &--wide {
      width: 100%;
    }
    &:disabled {
      opacity: 0.5;
      cursor: default;
    }
  }
  .mg-link {
    color: var(--mg-green);
    font-weight: 500;
    &:hover {
      text-decoration: underline;
    }
  }

  /* сегменты и чипы */
  .mg-seg {
    display: inline-flex;
    gap: 4px;
    padding: 4px;
    background: var(--mg-pale);
    border-radius: 999px;
    max-width: 100%;

    button {
      border: 0;
      background: none;
      padding: 9px 16px;
      border-radius: 999px;
      font-size: 15px;
      white-space: nowrap;
      cursor: pointer;
      color: var(--mg-ink);
      &:hover {
        color: var(--mg-green);
      }
      &.is-on {
        background: #fff;
        color: var(--mg-ink);
        box-shadow: 0 1px 3px rgb(20 38 28 / 12%);
      }
    }
  }
  .mg-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    &--scroll {
      flex-wrap: nowrap;
      overflow-x: auto;
      scrollbar-width: none;
      mask-image: linear-gradient(90deg, #000 88%, transparent);
      padding-right: 24px;
      &::-webkit-scrollbar {
        display: none;
      }
    }
  }
  .mg-chip {
    flex: none;
    border: 1px solid var(--mg-line);
    background: #fff;
    border-radius: 999px;
    padding: 7px 14px;
    font-size: 14px;
    line-height: 1.3;
    white-space: nowrap;
    cursor: pointer;
    color: var(--mg-ink);
    text-decoration: none;
    &:hover {
      border-color: var(--mg-green);
    }
    &.is-on,
    &.router-link-exact-active {
      border-color: var(--mg-green);
      background: var(--mg-green);
      color: #fff;
    }
    small {
      color: inherit;
      opacity: 0.65;
      margin-left: 4px;
      font-size: 13px;
    }
  }

  /* счётчик */
  .mg-qty {
    display: inline-flex;
    align-items: center;
    background: var(--mg-pale);
    border-radius: 999px;
    height: 46px;
    padding: 0 4px;
    flex: none;

    &__btn {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: 0;
      background: #fff;
      display: grid;
      place-items: center;
      cursor: pointer;
      color: var(--mg-ink);
      &:hover {
        color: var(--mg-green);
      }
      svg {
        width: 18px;
        height: 18px;
        stroke: currentColor;
        stroke-width: 1.8;
        stroke-linecap: round;
        fill: none;
      }
    }
    &__val {
      display: flex;
      align-items: baseline;
      gap: 3px;
      padding: 0 8px;
      font-size: 15px;
      input {
        border: 0;
        background: none;
        text-align: center;
        font-weight: 600;
        padding: 0;
        min-width: 1.6ch;
        font-variant-numeric: tabular-nums;
        &:focus {
          outline: none;
          color: var(--mg-green);
        }
      }
      span {
        color: var(--mg-muted);
        font-size: 14px;
      }
    }
    &--lg {
      height: 52px;
      .mg-qty__btn {
        width: 44px;
        height: 44px;
      }
    }
  }

  /* карточка K33 */
  .mg-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(232px, 1fr));
    gap: 28px 20px;
  }
  .mg-card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    height: 100%;

    &__photo {
      position: relative;
      display: block;
      aspect-ratio: 1;
      border-radius: var(--mg-r);
      border: 1px solid var(--mg-line);
      background: #fff;
      overflow: hidden;
      img {
        position: absolute;
        inset: 6%;
        width: 88%;
        height: 88%;
        object-fit: contain;
        transition: transform 0.3s;
      }
      &:hover img {
        transform: scale(1.04);
      }
    }
    &__body {
      display: flex;
      flex-direction: column;
      flex: 1;
      padding-top: 14px;
      min-width: 0;
    }
    &__meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 13px;
      color: var(--mg-muted);
      min-height: 30px;
    }
    &__cmp {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 0;
      background: none;
      display: grid;
      place-items: center;
      cursor: pointer;
      color: var(--mg-muted);
      flex: none;
      &:hover {
        color: var(--mg-green);
      }
      &.is-on {
        background: var(--mg-pale);
        color: var(--mg-green);
      }
      .mg-icon {
        width: 18px;
        height: 18px;
      }
    }
    &__name {
      font-size: 16px;
      line-height: 1.35;
      min-height: calc(1.35em * 2);
      margin-top: 2px;
      &:hover {
        color: var(--mg-green);
      }
    }
    &__sizes {
      font-size: 13px;
      color: var(--mg-green);
      margin-top: 4px;
      width: fit-content;
      &:hover {
        text-decoration: underline;
      }
    }
    &__foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-top: auto;
      padding-top: 14px;
      flex-wrap: wrap;
    }
    &__price {
      display: grid;
      min-width: 0;
      b {
        font-size: 20px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      span {
        font-size: 13px;
        color: var(--mg-muted);
        white-space: nowrap;
      }
    }
    &__buy {
      padding: 0 18px;
    }
    &--row {
      flex-direction: row;
      gap: 20px;
      .mg-card__photo {
        width: 160px;
        flex: none;
      }
      .mg-card__name {
        min-height: 0;
      }
    }
  }

  /* секции */
  .mg-sec {
    padding-top: 104px;
  }
  .mg-sec__head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px 24px;
    margin-bottom: 32px;
    flex-wrap: wrap;
    h2 {
      font-size: clamp(28px, 2.6vw, 36px);
    }
    p {
      color: var(--mg-muted);
      margin-top: 10px;
      max-width: 620px;
    }
  }
  .mg-page {
    padding-top: 32px;
    &__head {
      margin-bottom: 36px;
      h1 {
        font-size: clamp(30px, 3.2vw, 44px);
      }
      p {
        color: var(--mg-muted);
        margin-top: 12px;
        max-width: 720px;
        font-size: 17px;
      }
    }
  }
  .mg-crumbs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    font-size: 13px;
    color: var(--mg-muted);
    margin-bottom: 18px;
    a:hover {
      color: var(--mg-green);
    }
    span::before {
      content: '/';
      margin-right: 6px;
      opacity: 0.5;
    }
  }
  .mg-panel {
    background: var(--mg-pale);
    border-radius: var(--mg-panel);
    padding: 48px;
  }
  .mg-prose {
    max-width: 760px;
    display: grid;
    gap: 14px;
    font-size: 16px;
    line-height: 1.65;
    h2 {
      font-size: 26px;
      margin-top: 22px;
    }
    h3 {
      font-size: 20px;
      margin-top: 14px;
    }
    ul.mg-prose__list {
      display: grid;
      gap: 6px;
      padding-left: 20px;
      list-style: disc;
    }
    a {
      color: var(--mg-green);
    }
  }
  .mg-facts {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }
  .mg-fact {
    background: var(--mg-pale);
    border-radius: var(--mg-r);
    padding: 28px;
    display: grid;
    gap: 8px;
    align-content: start;
    b {
      font-size: 30px;
      font-weight: 600;
      line-height: 1.1;
    }
    p {
      color: var(--mg-muted);
      font-size: 15px;
    }
  }

  /* полка с прокруткой */
  .mg-shelf {
    position: relative;
    &__track {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: calc((100% - 4 * 20px) / 4.4);
      gap: 20px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
      padding-bottom: 4px;
      &::-webkit-scrollbar {
        display: none;
      }
      > * {
        scroll-snap-align: start;
      }
    }
    &__arrows {
      display: flex;
      gap: 8px;
    }
    &__arrow {
      width: 46px;
      height: 46px;
      border-radius: 50%;
      border: 1px solid var(--mg-line);
      background: #fff;
      display: grid;
      place-items: center;
      cursor: pointer;
      color: var(--mg-ink);
      &:hover {
        border-color: var(--mg-green);
        color: var(--mg-green);
      }
    }
  }

  /* отзывы */
  .mg-revs {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }
  .mg-rev {
    background: var(--mg-pale);
    border-radius: var(--mg-r);
    padding: 28px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    &__stars {
      display: flex;
      gap: 2px;
      color: var(--mg-green);
      .mg-icon {
        width: 16px;
        height: 16px;
      }
      .is-off {
        color: var(--mg-line);
      }
    }
    h3 {
      font-size: 17px;
      font-weight: 600;
      letter-spacing: 0;
    }
    p {
      font-size: 15px;
      line-height: 1.6;
    }
    &__who {
      margin-top: auto;
      font-size: 13px;
      color: var(--mg-muted);
    }
  }

  /* наши работы */
  .mg-works {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
    button {
      border: 0;
      padding: 0;
      background: none;
      cursor: zoom-in;
      border-radius: var(--mg-s);
      overflow: hidden;
      aspect-ratio: 1;
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s;
    }
    button:hover img {
      transform: scale(1.04);
    }
  }
  .mg-light {
    position: fixed;
    inset: 0;
    z-index: 80;
    background: rgb(10 20 14 / 88%);
    display: grid;
    place-items: center;
    padding: 24px;
    figure {
      display: grid;
      gap: 12px;
      justify-items: center;
      max-width: min(92vw, 720px);
    }
    img {
      max-height: 78vh;
      border-radius: var(--mg-s);
    }
    figcaption {
      color: #fff;
      font-size: 15px;
      text-align: center;
    }
    &__nav {
      display: flex;
      gap: 10px;
      align-items: center;
      color: #fff;
      font-size: 14px;
      button {
        width: 46px;
        height: 46px;
        border-radius: 50%;
        border: 0;
        background: rgb(255 255 255 / 14%);
        color: #fff;
        display: grid;
        place-items: center;
        cursor: pointer;
        &:hover {
          background: rgb(255 255 255 / 26%);
        }
      }
    }
  }

  /* формы */
  .mg-form {
    display: grid;
    gap: 16px;
    align-items: start;
    &__grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
      align-items: start;
    }
    &__err {
      color: #b3261e;
      font-size: 14px;
    }
    &__note {
      font-size: 13px;
      color: var(--mg-muted);
      a {
        color: var(--mg-green);
        text-decoration: underline;
      }
    }
  }
  .mg-field {
    display: grid;
    gap: 6px;
    align-content: start;
    font-size: 14px;
    min-width: 0;
    > span {
      color: var(--mg-muted);
    }
    input,
    select,
    textarea {
      width: 100%;
      min-height: 48px;
      border: 1px solid var(--mg-line);
      border-radius: var(--mg-s);
      background: #fff;
      padding: 10px 14px;
      font-size: 16px;
      &:focus {
        outline: 2px solid rgb(0 132 61 / 25%);
        border-color: var(--mg-green);
      }
    }
    textarea {
      min-height: 110px;
      resize: vertical;
    }
    select {
      appearance: none;
      padding-right: 40px;
      background: #fff
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2314261c' stroke-width='1.8' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")
        no-repeat right 14px center / 18px;
    }
    &--wide {
      grid-column: 1 / -1;
    }
  }
  .mg-check {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    font-size: 14px;
    line-height: 1.45;
    cursor: pointer;
    input {
      width: 18px;
      height: 18px;
      min-height: 0;
      padding: 0;
      margin: 1px 0 0;
      accent-color: var(--mg-green);
      flex: none;
    }
    a {
      color: var(--mg-green);
      text-decoration: underline;
    }
  }
  .mg-done {
    display: grid;
    gap: 12px;
    justify-items: start;
    > .mg-icon {
      width: 40px;
      height: 40px;
      color: var(--mg-green);
    }
    h2 {
      font-size: 26px;
    }
    p {
      color: var(--mg-muted);
    }
  }
  .mg-empty {
    padding: 48px;
    border-radius: var(--mg-panel);
    background: var(--mg-pale);
    display: grid;
    gap: 14px;
    justify-items: start;
    h2 {
      font-size: 26px;
    }
    p {
      color: var(--mg-muted);
    }
  }
  .mg-pager {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    margin-top: 32px;
    button {
      min-width: 44px;
      height: 44px;
      border-radius: 999px;
      border: 1px solid var(--mg-line);
      background: #fff;
      cursor: pointer;
      padding: 0 14px;
      &.is-on {
        background: var(--mg-green);
        border-color: var(--mg-green);
        color: #fff;
      }
      &:hover:not(.is-on) {
        border-color: var(--mg-green);
      }
    }
  }
  .mg-video {
    position: relative;
    aspect-ratio: 16 / 9;
    border-radius: var(--mg-r);
    overflow: hidden;
    background: var(--mg-ink);
    iframe,
    button {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
    }
    button {
      cursor: pointer;
      padding: 0;
      background: none;
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.85;
      }
      span {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        width: 68px;
        height: 68px;
        border-radius: 50%;
        background: #fff;
        color: var(--mg-green);
        display: grid;
        place-items: center;
        .mg-icon {
          width: 26px;
          height: 26px;
          margin-left: 3px;
        }
      }
    }
  }
  .mg-map {
    position: relative;
    min-height: 360px;
    border-radius: var(--mg-r);
    overflow: hidden;
    background: var(--mg-pale);
    display: grid;
    place-items: center;
    text-align: center;
    padding: 24px;
    iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
    }
  }

  /* баннер концепта */
  .mg-concept {
    padding: 8px 16px;
    background: var(--mg-ink);
    color: #dbe7df;
    font-size: 13px;
    text-align: center;
    a {
      color: #fff;
      font-weight: 600;
      margin-left: 6px;
      text-decoration: underline;
    }
  }

  /* шапка H25 */
  .mg-head {
    position: sticky;
    z-index: 40;
    background: #fff;
  }
  .mg-strip {
    border-bottom: 1px solid var(--mg-line);
    font-size: 14px;
    &__in {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      min-height: 44px;
    }
    &__links {
      display: flex;
      gap: 22px;
      white-space: nowrap;
      a {
        color: var(--mg-muted);
        &:hover,
        &.is-on {
          color: var(--mg-green);
        }
      }
    }
    &__tel {
      display: flex;
      align-items: center;
      gap: 18px;
      white-space: nowrap;
      a {
        font-weight: 500;
        &:hover {
          color: var(--mg-green);
        }
      }
    }
    &__call {
      border: 0;
      background: none;
      padding: 0 0 1px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      color: var(--mg-ink);
      box-shadow: inset 0 -3px 0 var(--mg-yellow);
      &:hover {
        color: var(--mg-green);
      }
    }
  }
  .mg-bar {
    position: relative;
    border-bottom: 1px solid var(--mg-line);
    &__in {
      display: flex;
      align-items: center;
      gap: 16px;
      min-height: 80px;
    }
    &__burger {
      display: none;
      width: 44px;
      height: 44px;
      border: 0;
      background: none;
      padding: 0;
      cursor: pointer;
      place-items: center;
      margin-left: -10px;
      .mg-icon {
        width: 24px;
        height: 24px;
      }
    }
    &__cat {
      flex: none;
    }
  }
  .mg-logo {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: none;
    &__tile {
      display: grid;
      place-items: center;
      background: var(--mg-green);
      border-radius: 14px;
      padding: 6px 10px;
      img {
        width: 98px;
        height: auto;
      }
    }
    &__txt {
      font-size: 13px;
      line-height: 1.25;
      color: var(--mg-muted);
    }
  }
  .mg-find {
    position: relative;
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    height: 48px;
    border-radius: 999px;
    background: var(--mg-pale);
    padding: 0 4px 0 16px;
    gap: 10px;
    > .mg-icon {
      color: var(--mg-muted);
    }
    input {
      flex: 1;
      min-width: 0;
      border: 0;
      background: none;
      font-size: 15px;
      height: 100%;
      &:focus {
        outline: none;
      }
    }
    &__go {
      border: 0;
      background: #fff;
      border-radius: 999px;
      height: 40px;
      padding: 0 18px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      &:hover {
        color: var(--mg-green);
      }
    }
    &:focus-within {
      outline: 2px solid rgb(0 132 61 / 25%);
    }
    &__drop {
      position: absolute;
      top: calc(100% + 8px);
      left: 0;
      right: 0;
      background: #fff;
      border: 1px solid var(--mg-line);
      border-radius: var(--mg-r);
      box-shadow:
        0 2px 6px rgb(20 38 28 / 8%),
        0 22px 54px rgb(20 38 28 / 18%);
      padding: 8px;
      z-index: 5;
    }
    &__item {
      display: grid;
      grid-template-columns: 48px minmax(0, 1fr) auto;
      gap: 12px;
      align-items: center;
      padding: 6px 10px;
      border-radius: var(--mg-s);
      font-size: 14px;
      img {
        width: 48px;
        height: 48px;
        object-fit: contain;
      }
      b {
        font-weight: 600;
        white-space: nowrap;
      }
      &:hover {
        background: var(--mg-pale);
      }
    }
    &__all {
      width: 100%;
      border: 0;
      background: none;
      padding: 10px;
      color: var(--mg-green);
      font-weight: 500;
      cursor: pointer;
      text-align: left;
    }
    &__none {
      padding: 12px;
      color: var(--mg-muted);
      font-size: 14px;
    }
  }
  .mg-acts {
    display: flex;
    align-items: center;
    gap: 4px;
    flex: none;
  }
  .mg-act {
    position: relative;
    display: flex;
    align-items: center;
    gap: 8px;
    height: 48px;
    padding: 0 12px;
    border-radius: 999px;
    border: 0;
    background: none;
    cursor: pointer;
    font-size: 14px;
    white-space: nowrap;
    &:hover {
      color: var(--mg-green);
    }
    i {
      position: absolute;
      top: 4px;
      left: 24px;
      min-width: 18px;
      height: 18px;
      border-radius: 9px;
      background: var(--mg-green);
      color: #fff;
      font-style: normal;
      font-size: 11px;
      font-weight: 600;
      display: grid;
      place-items: center;
      padding: 0 5px;
    }
    &--search {
      display: none;
    }
    &--cart {
      background: var(--mg-pale);
      padding: 0 18px;
      width: 152px;
      justify-content: center;
      i {
        left: 30px;
      }
    }
    &__sum {
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
  }
  .mg-mega {
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    background: #fff;
    border-bottom: 1px solid var(--mg-line);
    box-shadow: 0 22px 54px rgb(20 38 28 / 14%);
    &__in {
      display: grid;
      grid-template-columns: 320px minmax(0, 1fr);
      gap: 40px;
      padding-top: 24px;
      padding-bottom: 32px;
    }
    &__list {
      display: grid;
      gap: 4px;
      a {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        padding: 11px 16px;
        border-radius: var(--mg-s);
        font-size: 16px;
        small {
          color: var(--mg-muted);
          font-size: 13px;
        }
        &.is-on {
          background: var(--mg-pale);
          color: var(--mg-green);
        }
      }
    }
    &__side {
      h3 {
        font-size: 22px;
        margin-bottom: 16px;
      }
    }
    &__subs {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4px 24px;
      a {
        display: block;
        padding: 9px 0;
        border-bottom: 1px solid var(--mg-line);
        small {
          color: var(--mg-muted);
          margin-left: 6px;
        }
        &:hover {
          color: var(--mg-green);
        }
      }
    }
    &__card {
      display: flex;
      align-items: center;
      gap: 24px;
      img {
        width: 180px;
        height: 180px;
        object-fit: contain;
        border: 1px solid var(--mg-line);
        border-radius: var(--mg-r);
        padding: 12px;
      }
      span {
        display: grid;
        gap: 6px;
      }
      b {
        font-size: 22px;
        font-weight: 500;
      }
      small {
        color: var(--mg-muted);
        font-size: 14px;
      }
      &:hover b {
        color: var(--mg-green);
      }
    }
  }
  .mg-lane {
    &__in {
      display: flex;
      gap: 28px;
      overflow-x: auto;
      scrollbar-width: none;
      white-space: nowrap;
      padding-top: 14px;
      padding-bottom: 14px;
      font-size: 15px;
      &::-webkit-scrollbar {
        display: none;
      }
      a {
        color: var(--mg-ink);
        &:hover,
        &.is-on {
          color: var(--mg-green);
        }
      }
    }
  }

  /* подвал */
  .mg-main {
    min-height: 50vh;
  }
  .mg-foot {
    margin-top: 120px;
    background: var(--mg-pale);
    padding: 64px 0 28px;
    font-size: 15px;
    &__grid {
      display: grid;
      grid-template-columns: 1.3fr 1fr 1fr 1.2fr;
      gap: 40px;
    }
    h3 {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 14px;
      letter-spacing: 0;
    }
    &__brand {
      display: grid;
      gap: 18px;
      align-content: start;
      p {
        color: var(--mg-muted);
        max-width: 300px;
      }
    }
    ul.mg-foot__list {
      display: grid;
      gap: 8px;
      a:hover {
        color: var(--mg-green);
      }
    }
    &__contacts {
      display: grid;
      gap: 8px;
      align-content: start;
      p {
        color: var(--mg-muted);
        font-size: 14px;
      }
      a:hover {
        color: var(--mg-green);
      }
    }
    &__tel {
      font-size: 20px;
      font-weight: 600;
    }
    &__vk {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-top: 6px;
      svg {
        width: 28px;
        height: 28px;
        padding: 4px;
        border-radius: 8px;
        background: #0077ff;
        fill: #fff;
      }
    }
    &__bottom {
      margin-top: 48px;
      padding-top: 20px;
      border-top: 1px solid var(--mg-line);
      display: grid;
      gap: 6px;
      font-size: 13px;
      color: var(--mg-muted);
      a {
        text-decoration: underline;
      }
    }
  }
  .mg-logo__txt--on {
    color: var(--mg-muted);
  }

  /* нижняя панель M19 */
  .mg-tab {
    display: none;
  }

  /* выезжающее меню */
  .mg-drawer {
    position: fixed;
    inset: 0;
    z-index: 70;
    background: rgb(10 20 14 / 40%);
    &__panel {
      width: min(400px, 92vw);
      height: 100%;
      background: #fff;
      overflow-y: auto;
      padding: 16px 20px 32px;
      display: grid;
      align-content: start;
      gap: 18px;
    }
    &__top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      b {
        font-size: 20px;
        font-weight: 600;
      }
      button {
        width: 44px;
        height: 44px;
        border: 0;
        background: var(--mg-pale);
        border-radius: 50%;
        display: grid;
        place-items: center;
        cursor: pointer;
      }
    }
    ul.mg-drawer__cats {
      display: grid;
      gap: 2px;
    }
    &__row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      a {
        flex: 1;
        padding: 11px 0;
        font-size: 17px;
      }
      small {
        color: var(--mg-muted);
        font-size: 13px;
        margin-left: 4px;
      }
      button {
        width: 40px;
        height: 40px;
        border: 0;
        background: none;
        display: grid;
        place-items: center;
        cursor: pointer;
        &[aria-expanded='true'] .mg-icon {
          transform: rotate(180deg);
        }
      }
    }
    ul.mg-drawer__subs {
      display: grid;
      gap: 2px;
      padding: 0 0 8px 14px;
      border-left: 2px solid var(--mg-line);
      a {
        display: block;
        padding: 7px 0;
        font-size: 15px;
      }
      small {
        color: var(--mg-muted);
        margin-left: 4px;
      }
    }
    ul.mg-drawer__about {
      display: grid;
      gap: 2px;
      padding-top: 14px;
      border-top: 1px solid var(--mg-line);
      a {
        display: block;
        padding: 8px 0;
        color: var(--mg-muted);
      }
    }
    &__tel {
      display: grid;
      gap: 10px;
      justify-items: start;
      padding-top: 14px;
      border-top: 1px solid var(--mg-line);
      a {
        font-size: 18px;
        font-weight: 600;
      }
    }
  }

  /* окно */
  .mg-modal {
    position: fixed;
    inset: 0;
    z-index: 75;
    background: rgb(10 20 14 / 45%);
    display: grid;
    place-items: center;
    padding: 16px;
    &__box {
      position: relative;
      width: min(460px, 100%);
      max-height: calc(100vh - 32px);
      overflow-y: auto;
      background: #fff;
      border-radius: 28px;
      padding: 40px;
      h2 {
        font-size: 28px;
        padding-right: 40px;
      }
    }
    &__lead {
      color: var(--mg-muted);
      margin: 10px 0 24px;
    }
    &__x {
      position: absolute;
      top: 16px;
      right: 16px;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 0;
      background: var(--mg-pale);
      display: grid;
      place-items: center;
      cursor: pointer;
    }
  }
  .mg-toast {
    position: fixed;
    left: 50%;
    bottom: 24px;
    transform: translateX(-50%);
    z-index: 60;
    display: flex;
    align-items: center;
    gap: 12px;
    background: var(--mg-ink);
    color: #fff;
    border-radius: 999px;
    padding: 12px 14px 12px 18px;
    font-size: 14px;
    box-shadow: 0 12px 32px rgb(10 20 14 / 25%);
    max-width: calc(100vw - 32px);
    > span {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .mg-icon {
      color: #7fd3a1;
    }
    a {
      background: #fff;
      color: var(--mg-ink);
      border-radius: 999px;
      padding: 8px 16px;
      font-weight: 500;
      white-space: nowrap;
      flex: none;
    }
  }
  .mg-fade-enter-active,
  .mg-fade-leave-active {
    transition: opacity 0.2s;
  }
  .mg-fade-enter-from,
  .mg-fade-leave-to {
    opacity: 0;
  }

  /* вход, регистрация, кабинет */
  .mg-auth {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.8fr);
    gap: 32px;
    align-items: start;
    max-width: 1000px;
    &__box {
      display: grid;
      gap: 20px;
      h1 {
        font-size: clamp(28px, 3vw, 38px);
      }
    }
    &__lead {
      color: var(--mg-muted);
    }
    &__side {
      background: var(--mg-pale);
      border-radius: var(--mg-r);
      padding: 32px;
      display: grid;
      gap: 14px;
      justify-items: start;
      h2 {
        font-size: 22px;
      }
      p {
        color: var(--mg-muted);
      }
    }
    .mg-form {
      max-width: 440px;
    }
  }
  .mg-reg {
    max-width: 860px;
    gap: 28px;
    fieldset {
      border: 0;
      padding: 0 0 28px;
      margin: 0;
      border-bottom: 1px solid var(--mg-line);
      min-width: 0;
    }
    legend {
      font-size: 22px;
      font-weight: 500;
      margin-bottom: 18px;
      padding: 0;
    }
    &__submit {
      justify-self: start;
    }
  }
  .mg-acc {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
    &__card {
      background: var(--mg-pale);
      border-radius: var(--mg-r);
      padding: 28px;
      display: grid;
      gap: 10px;
      justify-items: start;
      align-content: start;
      h2 {
        font-size: 22px;
      }
      p {
        color: var(--mg-muted);
      }
    }
  }

  .mg-stars {
    display: flex;
    gap: 4px;
    button {
      border: 0;
      background: none;
      padding: 2px;
      cursor: pointer;
      color: #c9d6cd;
      .mg-icon {
        width: 28px;
        height: 28px;
      }
      &.is-on {
        color: var(--mg-green);
      }
    }
  }

  /* итог заказа и доставка: корзина и оформление */
  .mg-sum {
    position: sticky;
    top: 112px;
    display: grid;
    gap: 16px;
    background: var(--mg-pale);
    border-radius: var(--mg-r);
    padding: 28px;
    h2 {
      font-size: 22px;
    }
    &__rows {
      display: grid;
      gap: 10px;
      padding-top: 16px;
      border-top: 1px solid var(--mg-line);
      div {
        display: flex;
        justify-content: space-between;
        gap: 12px;
      }
      dt {
        color: var(--mg-muted);
      }
      dd {
        font-weight: 600;
        white-space: nowrap;
      }
    }
    &__total {
      padding-top: 10px;
      dt {
        color: var(--mg-ink) !important;
        font-size: 18px;
      }
      dd {
        font-size: 24px;
        font-weight: 700 !important;
      }
    }
  }
  .mg-ship {
    display: grid;
    gap: 8px;
    &__opt {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      background: #fff;
      border: 1px solid var(--mg-line);
      border-radius: var(--mg-s);
      padding: 14px;
      cursor: pointer;
      input {
        width: 18px;
        height: 18px;
        margin: 2px 0 0;
        accent-color: var(--mg-green);
        flex: none;
      }
      span {
        display: grid;
        gap: 2px;
      }
      b {
        font-weight: 500;
        font-size: 15px;
      }
      small {
        color: var(--mg-muted);
        font-size: 13px;
        line-height: 1.4;
      }
      &.is-on {
        border-color: var(--mg-green);
      }
    }
    &__calc {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      align-items: start;
      .mg-form__note {
        grid-column: 1 / -1;
      }
    }
  }

  /* ширины */
  @media (max-width: 1520px) {
    .mg-strip__links {
      gap: 18px;
    }
  }
  @media (max-width: 1400px) {
    .mg-logo__txt {
      display: none;
    }
    .mg-foot .mg-logo__txt {
      display: block;
    }
    .mg-strip__free {
      display: none;
    }
  }
  @media (max-width: 1199px) {
    .mg-act__txt {
      display: none;
    }
    .mg-act {
      padding: 0 10px;
    }
    .mg-act i {
      left: 22px;
    }
    .mg-act--cart {
      width: auto;
      i {
        left: 26px;
      }
    }
    .mg-strip__links a:nth-child(2) {
      display: none;
    }
    .mg-shelf__track {
      grid-auto-columns: calc((100% - 2 * 20px) / 3.3);
    }
    .mg-revs {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .mg-foot__grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .mg-mega__in {
      grid-template-columns: 280px minmax(0, 1fr);
    }
    .mg-sum {
      position: static;
    }
  }
  @media (max-width: 989px) {
    .mg-strip__links {
      display: none;
    }
    .mg-strip__in {
      justify-content: flex-end;
    }
    .mg-bar__burger {
      display: grid;
    }
    .mg-bar__cat {
      display: none;
    }
    .mg-lane {
      display: none;
    }
    .mg-act--cmp {
      display: none;
    }
    .mg-facts {
      grid-template-columns: minmax(0, 1fr);
    }
    .mg-auth,
    .mg-acc {
      grid-template-columns: minmax(0, 1fr);
    }
    .mg-works {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .mg-mega {
      display: none;
    }
  }
  @media (max-width: 768px) {
    .mg-wrap {
      padding-left: 16px;
      padding-right: 16px;
    }
    .mg-strip {
      display: none;
    }
    .mg-bar__in {
      min-height: 64px;
      gap: 8px;
    }
    .mg-logo__tile {
      padding: 5px 8px;
      border-radius: 12px;
      img {
        width: 80px;
      }
    }
    .mg-find {
      display: none;
      position: absolute;
      left: 16px;
      right: 16px;
      top: calc(100% + 8px);
      background: #fff;
      border: 1px solid var(--mg-line);
      box-shadow: 0 12px 32px rgb(20 38 28 / 14%);
      &.is-open {
        display: flex;
      }
    }
    .mg-acts {
      margin-left: auto;
    }
    .mg-act--search {
      display: flex;
    }
    .mg-act--user {
      display: none;
    }
    .mg-act--cart {
      display: none;
    }
    .mg-sec {
      padding-top: 64px;
    }
    .mg-sec__head {
      margin-bottom: 22px;
    }
    .mg-panel {
      padding: 28px 20px;
      border-radius: 24px;
    }
    .mg-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 24px 12px;
    }
    .mg-card__foot {
      flex-direction: column;
      align-items: stretch;
      > .mg-btn,
      > .mg-qty {
        width: 100%;
        justify-content: space-between;
      }
      > .mg-btn {
        justify-content: center;
      }
    }
    .mg-card__photo {
      border-radius: 16px;
    }
    .mg-card--row {
      flex-direction: column;
      .mg-card__photo {
        width: 100%;
      }
    }
    .mg-shelf__track {
      grid-auto-columns: calc((100% - 12px) / 2.2);
      gap: 12px;
    }
    .mg-shelf__arrows {
      display: none;
    }
    .mg-revs {
      grid-template-columns: minmax(0, 1fr);
    }
    .mg-works {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .mg-form__grid {
      grid-template-columns: minmax(0, 1fr);
    }
    .mg-modal__box {
      padding: 28px 20px;
      border-radius: 22px;
      h2 {
        font-size: 24px;
      }
    }
    .mg-empty {
      padding: 28px 20px;
    }
    .mg-foot {
      margin-top: 72px;
      padding-bottom: 96px;
    }
    .mg-foot__grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
    }
    .mg-toast {
      bottom: 84px;
    }
    .mg-tab {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 45;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr)) minmax(0, 1.3fr);
      background: #fff;
      border-top: 1px solid var(--mg-line);
      padding: 6px 8px calc(6px + env(safe-area-inset-bottom));
      gap: 4px;
      > * {
        display: grid;
        justify-items: center;
        gap: 2px;
        border: 0;
        background: none;
        padding: 6px 2px;
        font-size: 12px;
        color: var(--mg-ink);
        cursor: pointer;
        border-radius: 14px;
        min-width: 0;
        span {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 100%;
        }
      }
      .mg-tab__cart.is-full {
        background: var(--mg-green);
        color: #fff;
        font-weight: 600;
      }
    }
  }
  @media (max-width: 576px) {
    .mg-card__name {
      font-size: 15px;
    }
    .mg-card__price b {
      font-size: 18px;
    }
    .mg-fact {
      padding: 22px;
    }
  }
  @media (max-width: 375px) {
    .mg-grid {
      gap: 20px 10px;
    }
    .mg-concept {
      font-size: 12px;
    }
  }
}
</style>
