<script lang="ts" setup>
import { RL_LENT, RL_MIN, RL_ORIG, rlGoods, RL_SALE, rlAsset, rlContacts, rlPath, rlRub, rlSearch, rlSections, rlShort, rlSubNames, rlTel, rlUnit } from '~/utils/magazinribi'
import { useRlShop, useRlUi } from '~/composables/useMagazinribi'
import RlIcon from '~/components/redesign/magazinribi/RlIcon.vue'

const route = useRoute()
const router = useRouter()
const shop = useRlShop()
const ui = useRlUi()

useSeoMeta({
  title: 'Рыбная Лавка — рыба, икра и морепродукты с доставкой по Москве | Концепт редизайна',
  description:
    'Концепт редизайна magazinribi.ru: рыба, красная икра, морепродукты, фермерское мясо и консервы с доставкой по Москве и области до 30 км от МКАД, заказ от 2 000 ₽, оплата при получении.',
  ogTitle: 'Рыбная Лавка — концепт редизайна',
  ogDescription: 'Выберите город на карте доставки — шкала корзины покажет минимум заказа и порог бесплатной доставки. 193 товара, 900 отзывов.',
  ogImage: 'https://andryushov.me/redesign/magazinribi/og.jpg',
  ogType: 'website',
  robots: 'noindex, nofollow',
})
useHead({
  htmlAttrs: { lang: 'ru' },
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Lobster&family=Onest:wght@400;500;600;700&display=swap' },
  ],
})

const year = new Date().getFullYear()
const ribbon = [...rlSections.map((s) => ({ to: `/catalog/${s.slug}`, n: s.n }))]
const links = [
  { to: '/delivery', n: 'Доставка и оплата' },
  { to: '/reviews', n: 'Отзывы' },
  { to: '/makers', n: 'Производители' },
  { to: '/contacts', n: 'Контакты' },
]
const isOn = (to: string) => route.path.replace(/\/$/, '') === rlPath(to).replace(/\/$/, '')

// Липкая шапка: белая строка условий уезжает, строка «знак · Каталог · поиск · корзина» остаётся
const strip = ref<HTMLElement | null>(null)
const stick = ref(0)
const measure = () => {
  stick.value = strip.value?.offsetHeight ?? 0
}

// Каталог: панель на десктопе, выезжающее меню на телефоне
const hover = ref(rlSections[0].slug)
const hoverSec = computed(() => rlSections.find((s) => s.slug === hover.value) ?? rlSections[0])
const toggleCatalog = () => {
  ui.search.value = false
  if (window.matchMedia('(max-width: 989px)').matches) {
    ui.menu.value = !ui.menu.value
    ui.catalog.value = false
  } else ui.catalog.value = !ui.catalog.value
}
const openSub = ref<string | null>(null)
const subTo = (slug: string, sub?: string) => (sub ? { path: rlPath(`/catalog/${slug}`), query: { sub } } : rlPath(`/catalog/${slug}`))

// Поиск с подсказками: название, цена, единица и «Найдено товаров»
const q = ref('')
const qFocus = ref(false)
const qInput = ref<HTMLInputElement | null>(null)
const found = computed(() => (q.value.trim().length > 2 ? rlSearch(q.value) : []))
const submitSearch = () => {
  const s = q.value.trim()
  if (!s) return
  qFocus.value = false
  ui.search.value = false
  qInput.value?.blur()
  router.push({ path: rlPath('/catalog'), query: { q: s } })
}
const openSearch = () => {
  ui.menu.value = false
  ui.catalog.value = false
  ui.search.value = !ui.search.value
  if (ui.search.value) nextTick(() => qInput.value?.focus())
}
const blurSearch = () => setTimeout(() => (qFocus.value = false), 150)

// Тост «В корзине: … · Оформить»
const toastOn = ref(false)
let tId: ReturnType<typeof setTimeout> | undefined
watch(shop.toast, (t) => {
  if (!t) return
  toastOn.value = true
  clearTimeout(tId)
  tId = setTimeout(() => (toastOn.value = false), 3200)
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
watch(ui.menu, (v) => {
  if (import.meta.client) document.documentElement.classList.toggle('rl-lock', v)
})
const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    ui.menu.value = false
    ui.catalog.value = false
    ui.search.value = false
  }
}
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
  shop.persist()
  measure()
  window.addEventListener('resize', measure)
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', measure)
  window.removeEventListener('keydown', onKey)
  document.documentElement.classList.remove('rl-lock')
})
</script>

<template>
  <div class="rl" :style="{ '--rl-stick': `${stick}px` }">
    <div class="rl-concept">
      Концепт редизайна. Это не официальный сайт магазина, заказы здесь никуда не отправляются.
      <a :href="RL_ORIG" target="_blank" rel="noopener">Оригинал</a>
    </div>

    <header class="rl-head" :style="{ top: `-${stick}px` }">
      <div ref="strip" class="rl-strip">
        <div class="rl-wrap rl-strip__in">
          <p class="rl-strip__terms">
            <RlIcon name="truck" />
            <span class="rl-strip__long">Доставка по Москве и области до 30 км от МКАД · заказ от {{ rlRub(RL_MIN) }}</span>
            <span class="rl-strip__short">Москва и МО до 30 км · от {{ rlRub(RL_MIN) }}</span>
          </p>
          <nav class="rl-strip__links" aria-label="Покупателям">
            <NuxtLink v-for="l in links" :key="l.to" :to="rlPath(l.to)" :class="{ on: isOn(l.to) }">{{ l.n }}</NuxtLink>
          </nav>
          <div class="rl-strip__tel">
            <a v-for="p in rlContacts.phones" :key="p" :href="rlTel(p)">{{ p }}</a>
            <span>{{ rlContacts.hoursShort }}</span>
          </div>
        </div>
      </div>

      <div class="rl-bar">
        <div class="rl-wrap rl-bar__in rl-header__row">
          <NuxtLink :to="rlPath()" class="rl-logo" aria-label="Рыбная Лавка — на главную">
            <img :src="rlAsset('logo.png')" alt="" width="142" height="142" />
            <span>
              <b>Рыбная Лавка</b>
              <small>Интернет-магазин рыбы и морепродуктов</small>
            </span>
          </NuxtLink>
          <button type="button" class="rl-btn rl-btn--main rl-bar__cat" :aria-expanded="ui.catalog.value || ui.menu.value" @click="toggleCatalog">
            <RlIcon :name="ui.catalog.value ? 'close' : 'grid'" />Каталог
          </button>
          <form class="rl-search" :class="{ open: ui.search.value }" role="search" @submit.prevent="submitSearch">
            <RlIcon name="search" />
            <input
              ref="qInput"
              v-model="q"
              type="search"
              maxlength="100"
              placeholder="Хек, треска, икра горбуши…"
              aria-label="Поиск по каталогу"
              autocomplete="off"
              @focus="qFocus = true"
              @blur="blurSearch"
            />
            <button type="submit" class="rl-search__go">Найти</button>
            <div v-if="qFocus && q.trim().length > 2" class="rl-search__hints">
              <p class="rl-search__count">Найдено товаров: {{ found.length }}</p>
              <NuxtLink v-for="p in found.slice(0, 6)" :key="p.id" :to="rlPath(`/product/${p.id}`)" class="rl-search__hint">
                <img :src="p.img" alt="" width="44" height="44" />
                <span>{{ rlShort(p.n, 64) }}</span>
                <b>{{ rlRub(p.price) }}<small>{{ rlUnit(p) }}</small></b>
              </NuxtLink>
              <button v-if="found.length > 6" type="button" class="rl-search__all" @mousedown.prevent="submitSearch">Показать все</button>
              <p v-if="!found.length" class="rl-search__none">В выборке концепта такого нет. Попробуйте «треска» или «креветка»</p>
            </div>
          </form>
          <a :href="rlTel(rlContacts.phones[0])" class="rl-bar__tel">
            <RlIcon name="phone" />
            <span>{{ rlContacts.phones[0] }}<small>{{ rlContacts.hours }}</small></span>
          </a>
          <button type="button" class="rl-bar__icon rl-bar__find" aria-label="Поиск" @click="openSearch"><RlIcon name="search" /></button>
          <a :href="rlTel(rlContacts.phones[0])" class="rl-bar__icon rl-bar__call" aria-label="Позвонить"><RlIcon name="phone" /></a>
          <NuxtLink :to="rlPath('/cart')" class="rl-bar__cart" :class="{ full: shop.count.value }">
            <RlIcon name="cart" />
            <span class="rl-bar__sum">{{ shop.count.value ? rlRub(shop.total.value) : 'Корзина' }}</span>
            <i v-if="shop.count.value">{{ shop.count.value }}</i>
          </NuxtLink>
        </div>

        <div v-if="ui.catalog.value" class="rl-mega">
          <div class="rl-wrap rl-mega__in">
            <ul class="rl-mega__secs">
              <li>
                <NuxtLink :to="rlPath(`/catalog/${RL_SALE.slug}`)" class="rl-flag rl-flag--sale"><RlIcon name="percent" />{{ RL_SALE.n }}<em>{{ RL_SALE.count }}</em></NuxtLink>
              </li>
              <li>
                <NuxtLink :to="rlPath(`/catalog/${RL_LENT.slug}`)" class="rl-flag rl-flag--lent"><RlIcon name="leaf" />{{ RL_LENT.n }}<em>{{ RL_LENT.count }}</em></NuxtLink>
              </li>
              <li v-for="s in rlSections" :key="s.slug">
                <NuxtLink :to="rlPath(`/catalog/${s.slug}`)" :class="{ on: hover === s.slug }" @mouseenter="hover = s.slug" @focus="hover = s.slug">
                  <img :src="s.img" alt="" width="48" height="32" />{{ s.n }}<em>{{ s.count }}</em><RlIcon name="right" />
                </NuxtLink>
              </li>
            </ul>
            <div class="rl-mega__subs">
              <NuxtLink :to="rlPath(`/catalog/${hoverSec.slug}`)" class="rl-mega__title">{{ hoverSec.n }} <span>{{ rlGoods(hoverSec.count) }}</span></NuxtLink>
              <div v-for="sub in hoverSec.subs" :key="sub.n" class="rl-mega__group">
                <NuxtLink :to="subTo(hoverSec.slug, sub.n)" class="rl-mega__sub">{{ sub.n }} <span>{{ sub.count }}</span></NuxtLink>
                <div v-if="sub.kids" class="rl-mega__kids">
                  <NuxtLink v-for="k in sub.kids" :key="k.n" :to="subTo(hoverSec.slug, k.n)">{{ k.n }}</NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <nav class="rl-ribbon" aria-label="Разделы каталога">
      <div class="rl-wrap rl-ribbon__in">
        <NuxtLink :to="rlPath(`/catalog/${RL_SALE.slug}`)" class="rl-flag rl-flag--sale" :class="{ on: isOn(`/catalog/${RL_SALE.slug}`) }">
          <RlIcon name="percent" />{{ RL_SALE.n }}<em>{{ RL_SALE.count }}</em>
        </NuxtLink>
        <NuxtLink :to="rlPath(`/catalog/${RL_LENT.slug}`)" class="rl-flag rl-flag--lent" :class="{ on: isOn(`/catalog/${RL_LENT.slug}`) }">
          <RlIcon name="leaf" />{{ RL_LENT.n }}<em>{{ RL_LENT.count }}</em>
        </NuxtLink>
        <span class="rl-ribbon__sep" aria-hidden="true" />
        <NuxtLink v-for="r in ribbon" :key="r.to" :to="rlPath(r.to)" class="rl-ribbon__link" :class="{ on: isOn(r.to) }">{{ r.n }}</NuxtLink>
      </div>
    </nav>

    <main class="rl-main">
      <NuxtPage />
    </main>

    <footer class="rl-foot">
      <div class="rl-wrap rl-foot__in">
        <div class="rl-foot__brand">
          <NuxtLink :to="rlPath()" class="rl-logo">
            <img :src="rlAsset('logo.png')" alt="" width="142" height="142" />
            <span><b>Рыбная Лавка</b><small>Из нашей лавки — к вашему столу</small></span>
          </NuxtLink>
          <p>Заявки на сайте принимаем круглосуточно. Операторы перезванивают ежедневно с 09:00 до 21:00 и подтверждают вес, сумму и день доставки.</p>
        </div>
        <div>
          <h3>Каталог</h3>
          <ul class="rl-foot__list">
            <li><NuxtLink :to="rlPath(`/catalog/${RL_SALE.slug}`)">{{ RL_SALE.n }}</NuxtLink></li>
            <li><NuxtLink :to="rlPath(`/catalog/${RL_LENT.slug}`)">{{ RL_LENT.n }}</NuxtLink></li>
            <li v-for="s in rlSections" :key="s.slug"><NuxtLink :to="rlPath(`/catalog/${s.slug}`)">{{ s.n }}</NuxtLink></li>
          </ul>
        </div>
        <div>
          <h3>Покупателям</h3>
          <ul class="rl-foot__list">
            <li v-for="l in links" :key="l.to"><NuxtLink :to="rlPath(l.to)">{{ l.n }}</NuxtLink></li>
            <li><NuxtLink :to="rlPath('/terms')">Условия заказа</NuxtLink></li>
            <li><NuxtLink :to="rlPath('/privacy')">Политика конфиденциальности</NuxtLink></li>
          </ul>
        </div>
        <div class="rl-foot__contacts">
          <h3>Контакты</h3>
          <a v-for="p in rlContacts.phones" :key="p" :href="rlTel(p)" class="rl-foot__tel">{{ p }}</a>
          <a :href="`mailto:${rlContacts.mail}`">{{ rlContacts.mail }}</a>
          <p>{{ rlContacts.hours }}</p>
          <p>{{ rlContacts.address }}</p>
        </div>
      </div>
      <div class="rl-wrap rl-foot__legal">
        <p>
          {{ rlContacts.legal.n }} · ОГРН {{ rlContacts.legal.ogrn }} · ИНН {{ rlContacts.legal.inn }} · КПП {{ rlContacts.legal.kpp }}
        </p>
        <button type="button" class="rl-foot__consent" @click="shop.setConsent('')">Настройки аналитики</button>
        <p>
          © {{ year }} Концепт редизайна. Тексты, цены и изображения принадлежат владельцу
          <a :href="RL_ORIG" target="_blank" rel="noopener">magazinribi.ru</a> и показаны для демонстрации.
        </p>
      </div>
    </footer>

    <!-- Телефон: нижняя панель -->
    <nav class="rl-tabs" aria-label="Быстрые действия">
      <button type="button" :class="{ on: ui.menu.value }" @click="toggleCatalog"><RlIcon name="grid" />Каталог</button>
      <NuxtLink :to="rlPath(`/catalog/${RL_SALE.slug}`)" class="rl-tabs__sale" :class="{ on: isOn(`/catalog/${RL_SALE.slug}`) }">
        <RlIcon name="percent" />Акции<i>{{ RL_SALE.count }}</i>
      </NuxtLink>
      <a :href="rlTel(rlContacts.phones[0])"><RlIcon name="phone" />Позвонить</a>
      <NuxtLink :to="rlPath('/cart')" class="rl-tabs__cart" :class="{ full: shop.count.value }">
        <RlIcon name="cart" /><span>{{ shop.count.value ? rlRub(shop.total.value) : 'Корзина' }}</span>
      </NuxtLink>
    </nav>

    <!-- Телефон: каталог аккордеоном и меню -->
    <div v-if="ui.menu.value" class="rl-drawer" @click.self="ui.menu.value = false">
      <div class="rl-drawer__in" role="dialog" aria-modal="true" aria-label="Каталог">
        <div class="rl-drawer__head">
          <b>Каталог</b>
          <button type="button" class="rl-bar__icon" aria-label="Закрыть" @click="ui.menu.value = false"><RlIcon name="close" /></button>
        </div>
        <NuxtLink :to="rlPath(`/catalog/${RL_SALE.slug}`)" class="rl-flag rl-flag--sale"><RlIcon name="percent" />{{ RL_SALE.n }}<em>{{ RL_SALE.count }}</em></NuxtLink>
        <NuxtLink :to="rlPath(`/catalog/${RL_LENT.slug}`)" class="rl-flag rl-flag--lent"><RlIcon name="leaf" />{{ RL_LENT.n }}<em>{{ RL_LENT.count }}</em></NuxtLink>
        <div v-for="s in rlSections" :key="s.slug" class="rl-drawer__sec">
          <div class="rl-drawer__row">
            <NuxtLink :to="rlPath(`/catalog/${s.slug}`)"><img :src="s.img" alt="" width="48" height="32" />{{ s.n }}<em>{{ s.count }}</em></NuxtLink>
            <button type="button" :aria-expanded="openSub === s.slug" :aria-label="`Подкатегории: ${s.n}`" @click="openSub = openSub === s.slug ? null : s.slug">
              <RlIcon name="down" />
            </button>
          </div>
          <div v-if="openSub === s.slug" class="rl-drawer__subs">
            <NuxtLink v-for="sub in s.subs.flatMap(rlSubNames)" :key="sub" :to="subTo(s.slug, sub)">{{ sub }}</NuxtLink>
          </div>
        </div>
        <div class="rl-drawer__links">
          <NuxtLink v-for="l in links" :key="l.to" :to="rlPath(l.to)">{{ l.n }}</NuxtLink>
          <a v-for="p in rlContacts.phones" :key="p" :href="rlTel(p)">{{ p }}</a>
          <span>{{ rlContacts.hours }}</span>
        </div>
      </div>
    </div>

    <div v-if="toastOn && shop.toast.value" :key="shop.toast.value.id" class="rl-toast" role="status">
      <RlIcon name="check" />
      <span>В корзине: {{ shop.toast.value.text }}</span>
      <NuxtLink :to="rlPath('/cart')">Оформить</NuxtLink>
    </div>

    <div v-if="mounted && !shop.consent.value" class="rl-cookie" role="dialog" aria-label="Аналитика">
      <p>Разрешить Яндекс Метрику и Google Analytics? Они помогают понять, как покупатели пользуются сайтом. Без согласия статистика не собирается.</p>
      <div>
        <button type="button" class="rl-btn rl-btn--main" @click="shop.setConsent('yes')">Разрешить</button>
        <button type="button" class="rl-btn rl-btn--line" @click="shop.setConsent('no')">Отклонить</button>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.rl {
  --rl-navy: #151d68;
  --rl-navy-2: #0f1550;
  --rl-ink: #1b1d29;
  --rl-muted: #686c80;
  --rl-ice: #f1f3f8;
  --rl-sky: #e6eaf5;
  --rl-line: #e6e8ef;
  --rl-coral: #e0574a;
  --rl-coral-dark: #c43b2f;
  --rl-coral-soft: #fdecea;
  --rl-green: #23684a;
  --rl-green-soft: #e4f1e9;
  --rl-r: 20px;
  --rl-panel: 36px;
  font-family: 'Onest', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.5;
  color: var(--rl-ink);
  background: #fff;
  min-height: 100vh;
  overflow-x: clip;
  padding-bottom: 0;

  :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) {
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
    font-weight: 500;
    color: var(--rl-ink);
    line-height: 1.12;
    letter-spacing: -0.02em;
  }
  * {
    box-sizing: border-box;
  }
  scrollbar-color: #b8bfdc transparent;
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  ::-webkit-scrollbar-thumb {
    background: #b8bfdc;
    border-radius: 3px;
  }

  .rl-wrap {
    max-width: 1360px;
    margin: 0 auto;
    padding-left: 32px;
    padding-right: 32px;
  }
  .rl-icon {
    width: 20px;
    height: 20px;
    flex: none;
  }

  /* кнопки */
  .rl-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 48px;
    padding: 12px 24px;
    border: 1px solid transparent;
    border-radius: 999px;
    font-size: 15px;
    font-weight: 500;
    line-height: 1.2;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
    .rl-icon {
      width: 19px;
      height: 19px;
    }
    &--main {
      background: var(--rl-navy);
      color: #fff;
      &:hover {
        background: var(--rl-navy-2);
      }
    }
    &--line,
    &--line:focus,
    &--line:active {
      background: #fff;
      color: var(--rl-ink);
      border: 1px solid var(--rl-line);
      &:hover {
        border-color: var(--rl-navy);
      }
    }
    &--soft {
      background: var(--rl-ice);
      color: var(--rl-navy);
      &:hover {
        background: var(--rl-navy);
        color: #fff;
      }
    }
    &:disabled {
      opacity: 0.5;
      cursor: default;
    }
  }
  .rl-unit {
    display: inline-block;
    padding: 1px 8px;
    border: 1px solid var(--rl-line);
    border-radius: 999px;
    font-size: 12px;
    font-weight: 500;
    color: var(--rl-muted);
    white-space: nowrap;
  }
  .rl-flag {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    min-height: 36px;
    padding: 6px 14px;
    border: 1px solid var(--rl-line);
    border-radius: 999px;
    background: #fff;
    color: var(--rl-ink);
    font-size: 14px;
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    .rl-icon {
      width: 17px;
      height: 17px;
    }
    em {
      font-style: normal;
      font-size: 12px;
      font-weight: 600;
      color: var(--rl-muted);
    }
    &--sale .rl-icon {
      color: var(--rl-coral-dark);
    }
    &--lent .rl-icon {
      color: var(--rl-green);
    }
    &:hover,
    &.on {
      border-color: var(--rl-ink);
    }
  }

  /* баннер концепта */
  .rl-concept {
    padding: 8px 16px;
    background: var(--rl-navy);
    color: #e7eaff;
    font-size: 13px;
    text-align: center;
    a {
      color: #fff;
      font-weight: 600;
      margin-left: 6px;
    }
  }

  /* шапка */
  .rl-head {
    position: sticky;
    z-index: 40;
    background: #fff;
  }
  .rl-strip {
    border-bottom: 1px solid var(--rl-line);
    font-size: 13px;
    color: var(--rl-muted);
    &__in {
      display: flex;
      align-items: center;
      gap: 20px;
      min-height: 40px;
    }
    &__terms {
      display: flex;
      align-items: center;
      gap: 8px;
      white-space: nowrap;
      .rl-icon {
        width: 17px;
        height: 17px;
        color: var(--rl-coral);
      }
    }
    &__short {
      display: none;
    }
    &__links {
      display: flex;
      gap: 18px;
      margin-left: auto;
      a {
        text-decoration: none;
        white-space: nowrap;
        &:hover,
        &.on {
          color: var(--rl-navy);
        }
        &.on {
          font-weight: 500;
        }
      }
    }
    &__tel {
      display: flex;
      gap: 14px;
      white-space: nowrap;
      a {
        font-weight: 500;
        color: var(--rl-ink);
        text-decoration: none;
      }
    }
  }
  .rl-bar {
    position: relative;
    border-bottom: 1px solid var(--rl-line);
    &__in {
      display: flex;
      align-items: center;
      gap: 16px;
      min-height: 76px;
    }
    &__cat {
      flex: none;
    }
    &__tel {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: none;
      text-decoration: none;
      .rl-icon {
        color: var(--rl-navy);
      }
      span {
        display: grid;
        font-weight: 600;
        font-size: 15px;
        white-space: nowrap;
      }
      small {
        font-weight: 400;
        font-size: 12px;
        color: var(--rl-muted);
      }
    }
    &__icon {
      display: none;
      place-items: center;
      width: 42px;
      height: 42px;
      flex: none;
      border: 0;
      border-radius: 12px;
      background: var(--rl-ice);
      color: var(--rl-navy);
      cursor: pointer;
    }
    &__cart {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 150px;
      flex: none;
      min-height: 46px;
      border-radius: 12px;
      background: var(--rl-sky);
      color: var(--rl-navy);
      font-weight: 600;
      text-decoration: none;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      i {
        position: absolute;
        top: -6px;
        right: -6px;
        min-width: 20px;
        height: 20px;
        padding: 0 5px;
        border-radius: 12px;
        background: var(--rl-coral-dark);
        color: #fff;
        font-size: 11.5px;
        font-style: normal;
        line-height: 20px;
        text-align: center;
      }
      &.full {
        background: var(--rl-navy);
        color: #fff;
      }
    }
  }
  .rl-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    flex: none;
    text-decoration: none;
    img {
      width: 50px;
      height: 50px;
    }
    span {
      display: grid;
    }
    b {
      font-family: 'Lobster', cursive;
      font-weight: 400;
      font-size: 27px;
      line-height: 1.1;
      color: var(--rl-navy);
      padding-bottom: 2px;
    }
    small {
      font-size: 11.5px;
      color: var(--rl-muted);
      white-space: nowrap;
    }
  }
  .rl-search {
    position: relative;
    display: flex;
    align-items: center;
    flex: 1;
    min-width: 0;
    height: 46px;
    padding-left: 14px;
    border: 1.5px solid #cfd5ea;
    border-radius: 12px;
    background: #fff;
    &:focus-within {
      border-color: var(--rl-navy);
    }
    > .rl-icon {
      color: var(--rl-muted);
    }
    input {
      flex: 1;
      min-width: 0;
      height: 100%;
      padding: 0 10px;
      border: 0;
      outline: none;
      background: transparent;
      font-size: 15px;
      &::-webkit-search-cancel-button {
        display: none;
      }
    }
    &__go {
      height: 36px;
      margin-right: 4px;
      padding: 0 14px;
      border: 0;
      border-radius: 12px;
      background: var(--rl-ice);
      color: var(--rl-navy);
      font-weight: 500;
      cursor: pointer;
    }
    &__hints {
      position: absolute;
      top: calc(100% + 6px);
      left: 0;
      right: 0;
      z-index: 50;
      padding: 8px;
      border: 1px solid var(--rl-line);
      border-radius: 20px;
      background: #fff;
      box-shadow: 0 2px 6px rgba(21, 29, 104, 0.08), 0 22px 54px rgba(21, 29, 104, 0.18);
    }
    &__count {
      padding: 4px 8px 8px;
      font-size: 12.5px;
      color: var(--rl-muted);
    }
    &__hint {
      display: grid;
      grid-template-columns: 44px minmax(0, 1fr) auto;
      gap: 12px;
      align-items: center;
      padding: 6px 8px;
      border-radius: 12px;
      text-decoration: none;
      font-size: 14px;
      img {
        width: 44px;
        height: 44px;
        object-fit: contain;
      }
      b {
        display: grid;
        text-align: right;
        white-space: nowrap;
      }
      small {
        font-weight: 400;
        font-size: 11.5px;
        color: var(--rl-muted);
      }
      &:hover {
        background: var(--rl-ice);
      }
    }
    &__all {
      width: 100%;
      margin-top: 4px;
      padding: 10px;
      border: 0;
      border-radius: 12px;
      background: var(--rl-ice);
      color: var(--rl-navy);
      font-weight: 500;
      cursor: pointer;
    }
    &__none {
      padding: 6px 8px 8px;
      font-size: 14px;
    }
  }

  /* каталог-панель */
  .rl-mega {
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    z-index: 45;
    background: #fff;
    border-bottom: 1px solid var(--rl-line);
    box-shadow: 0 22px 54px rgba(21, 29, 104, 0.16);
    &__in {
      display: grid;
      grid-template-columns: 300px minmax(0, 1fr);
      gap: 32px;
      padding-top: 20px;
      padding-bottom: 28px;
      max-height: calc(100vh - 140px);
      overflow: auto;
    }
    ul.rl-mega__secs {
      display: grid;
      gap: 4px;
      margin: 0;
      padding: 0;
      list-style: none;
      align-content: start;
      .rl-flag {
        width: 100%;
      }
      a:not(.rl-flag) {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 6px 10px;
        border-radius: 12px;
        text-decoration: none;
        font-weight: 500;
        img {
          width: 48px;
          height: 32px;
          object-fit: contain;
        }
        em {
          margin-left: auto;
          font-style: normal;
          font-size: 12.5px;
          color: var(--rl-muted);
        }
        .rl-icon {
          width: 16px;
          height: 16px;
          color: var(--rl-muted);
        }
        &.on {
          background: var(--rl-ice);
          color: var(--rl-navy);
        }
      }
    }
    &__title {
      display: block;
      margin-bottom: 14px;
      font-size: 22px;
      font-weight: 600;
      text-decoration: none;
      span {
        font-size: 14px;
        font-weight: 400;
        color: var(--rl-muted);
      }
    }
    &__group {
      margin-bottom: 14px;
    }
    &__sub {
      font-weight: 600;
      text-decoration: none;
      color: var(--rl-navy);
      span {
        font-weight: 400;
        font-size: 13px;
        color: var(--rl-muted);
      }
    }
    &__kids {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 4px 16px;
      margin-top: 8px;
      a {
        padding: 3px 0;
        font-size: 14px;
        text-decoration: none;
        white-space: nowrap;
        &:hover {
          color: var(--rl-coral-dark);
        }
      }
    }
  }

  /* лента разделов */
  .rl-ribbon {
    border-bottom: 1px solid var(--rl-line);
    &__in {
      display: flex;
      align-items: center;
      gap: 6px;
      min-height: 56px;
      overflow-x: auto;
      scrollbar-width: none;
      &::-webkit-scrollbar {
        display: none;
      }
    }
    &__sep {
      width: 1px;
      height: 24px;
      margin: 0 8px;
      background: var(--rl-line);
      flex: none;
    }
    &__link {
      padding: 8px 12px;
      border-radius: 999px;
      font-weight: 500;
      text-decoration: none;
      white-space: nowrap;
      &:hover {
        color: var(--rl-navy);
        background: var(--rl-ice);
      }
      &.on {
        color: var(--rl-navy);
        background: var(--rl-ice);
      }
    }
  }

  .rl-main {
    min-height: 50vh;
    padding-bottom: 120px;
  }

  /* подвал */
  .rl-foot {
    background: var(--rl-ice);
    padding-top: 48px;
    font-size: 14px;
    &__in {
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
      gap: 32px;
    }
    &__brand p {
      margin-top: 14px;
      max-width: 340px;
      color: var(--rl-muted);
    }
    h3 {
      font-size: 15px;
      margin-bottom: 12px;
    }
    ul.rl-foot__list {
      display: grid;
      gap: 7px;
      margin: 0;
      padding: 0;
      list-style: none;
      a {
        text-decoration: none;
        &:hover {
          color: var(--rl-navy);
        }
      }
    }
    &__contacts {
      display: grid;
      gap: 6px;
      align-content: start;
      a {
        text-decoration: none;
      }
      p {
        color: var(--rl-muted);
      }
    }
    &__tel {
      font-size: 17px;
      font-weight: 600;
    }
    &__legal {
      display: grid;
      gap: 6px;
      justify-items: start;
      margin-top: 36px;
      padding-top: 20px;
      padding-bottom: 28px;
      border-top: 1px solid #d6dbea;
      font-size: 12.5px;
      color: var(--rl-muted);
    }
    &__consent {
      padding: 0;
      border: 0;
      background: none;
      color: var(--rl-navy);
      text-decoration: underline;
      cursor: pointer;
      font-size: 12.5px;
    }
  }

  /* нижняя панель */
  .rl-tabs {
    display: none;
  }

  .rl-drawer {
    position: fixed;
    inset: 0;
    z-index: 70;
    background: rgba(15, 21, 80, 0.35);
    &__in {
      position: absolute;
      inset: 0 auto 0 0;
      width: min(400px, 92vw);
      display: grid;
      align-content: start;
      gap: 6px;
      padding: 14px 16px 90px;
      overflow-y: auto;
      background: #fff;
      .rl-flag {
        min-height: 44px;
      }
    }
    &__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 6px;
      b {
        font-size: 20px;
      }
      .rl-bar__icon {
        display: grid;
      }
    }
    &__row {
      display: flex;
      align-items: center;
      border-bottom: 1px solid var(--rl-line);
      a {
        display: flex;
        align-items: center;
        gap: 12px;
        flex: 1;
        min-height: 52px;
        text-decoration: none;
        font-weight: 500;
        img {
          width: 48px;
          height: 32px;
          object-fit: contain;
        }
        em {
          font-style: normal;
          font-size: 12.5px;
          color: var(--rl-muted);
        }
      }
      button {
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        border: 0;
        background: none;
        color: var(--rl-muted);
        cursor: pointer;
        &[aria-expanded='true'] .rl-icon {
          transform: rotate(180deg);
        }
      }
    }
    &__subs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2px 12px;
      padding: 8px 0 12px 60px;
      a {
        padding: 5px 0;
        font-size: 14px;
        text-decoration: none;
      }
    }
    &__links {
      display: grid;
      gap: 4px;
      margin-top: 14px;
      a {
        padding: 8px 0;
        text-decoration: none;
        font-weight: 500;
      }
      span {
        font-size: 13px;
        color: var(--rl-muted);
      }
    }
  }

  .rl-toast {
    position: fixed;
    left: 50%;
    bottom: 24px;
    z-index: 80;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 10px;
    width: max-content;
    max-width: calc(100vw - 24px);
    padding: 12px 16px;
    border-radius: 20px;
    background: var(--rl-ink);
    color: #fff;
    font-size: 14px;
    box-shadow: 0 12px 32px rgba(15, 21, 80, 0.3);
    .rl-icon {
      color: #8fd6ae;
    }
    span {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    a {
      flex: none;
      color: #fff;
      font-weight: 600;
    }
  }
  .rl-cookie {
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 60;
    width: min(420px, calc(100vw - 24px));
    padding: 16px;
    border: 1px solid var(--rl-line);
    border-radius: 20px;
    background: #fff;
    box-shadow: 0 2px 6px rgba(21, 29, 104, 0.08), 0 22px 54px rgba(21, 29, 104, 0.2);
    font-size: 13.5px;
    div {
      display: flex;
      gap: 8px;
      margin-top: 12px;
    }
    .rl-btn {
      min-height: 40px;
      flex: 1;
    }
  }


  /* шкала корзины и итог — первый экран, корзина, оформление */
  .rl-scale {
    margin-top: 16px;
    &__head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      font-size: 14px;
      color: var(--rl-muted);
      b {
        font-size: 20px;
        color: var(--rl-ink);
        font-variant-numeric: tabular-nums;
      }
    }
    &__track {
      position: relative;
      height: 10px;
      margin: 10px 0 34px;
      border-radius: 6px;
      background: var(--rl-ice);
      i {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: 6px;
        background: var(--rl-navy);
        transition: width 0.35s ease;
      }
    }
    &__mark {
      position: absolute;
      top: -3px;
      width: 2px;
      height: 16px;
      background: #aab1cf;
      border-radius: 1px;
      em,
      small {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        white-space: nowrap;
        font-style: normal;
      }
      em {
        top: 19px;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--rl-ink);
      }
      small {
        top: 34px;
        font-size: 11px;
        color: var(--rl-muted);
        display: none;
      }
      &.done {
        background: var(--rl-navy);
      }
      &--free {
        transform: translateX(-2px);
      }
    }
    &__state {
      display: flex;
      gap: 6px;
      align-items: flex-start;
      font-size: 13.5px;
      line-height: 1.45;
      color: var(--rl-muted);
      .rl-icon {
        flex: none;
        width: 18px;
        height: 18px;
        color: var(--rl-green);
      }
    }
    &.is-ok .rl-scale__state,
    &.is-free .rl-scale__state {
      color: var(--rl-ink);
    }
    &.is-free .rl-scale__track i {
      background: var(--rl-green);
    }
  }


  .rl-sum {
    position: sticky;
    top: 96px;
    padding: 22px;
    border-radius: 20px;
    background: var(--rl-ice);
    h2 {
      font-size: 22px;
    }
    &__zones {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
      margin-top: 14px;
      button {
        display: grid;
        gap: 2px;
        align-content: start;
        padding: 10px 12px;
        border: 1.5px solid transparent;
        border-radius: 12px;
        background: #fff;
        text-align: left;
        cursor: pointer;
        b {
          font-size: 14px;
        }
        small {
          font-size: 12px;
          color: var(--rl-muted);
          line-height: 1.35;
        }
        &.on {
          border-color: var(--rl-navy);
        }
      }
    }
    .rl-scale__track {
      background: #fff;
      margin-bottom: 30px;
    }
    dl.rl-sum__rows {
      display: grid;
      gap: 8px;
      margin: 0;
      div {
        display: flex;
        justify-content: space-between;
        gap: 12px;
      }
      dt {
        color: var(--rl-muted);
      }
      dd {
        margin: 0;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
    }
    &__msg {
      display: flex;
      gap: 6px;
      margin-top: 14px;
      font-size: 14px;
      font-weight: 500;
      color: var(--rl-green);
      .rl-icon {
        width: 18px;
        height: 18px;
      }
      &.is-warn {
        color: var(--rl-coral-dark);
      }
    }
    &__note {
      margin-top: 8px;
      font-size: 13px;
      color: var(--rl-muted);
    }
    &__go {
      width: 100%;
      margin-top: 16px;
      min-height: 50px;
    }
  }

  /* общее для страниц */
  .rl-crumbs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding-top: 20px;
    font-size: 13px;
    color: var(--rl-muted);
    a {
      text-decoration: none;
      &:hover {
        color: var(--rl-navy);
      }
    }
  }
  .rl-title {
    margin-top: 16px;
    font-size: clamp(32px, 3.6vw, 48px);
  }
  .rl-lead {
    margin-top: 14px;
    max-width: 680px;
    color: var(--rl-muted);
    font-size: 17px;
  }
  .rl-sec {
    padding-top: 112px;
  }
  .rl-sec-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 32px;
    h2 {
      font-size: clamp(28px, 3vw, 36px);
    }
    a {
      flex: none;
      color: var(--rl-navy);
      font-weight: 500;
      text-decoration: none;
      white-space: nowrap;
    }
  }
  .rl-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(232px, 1fr));
    gap: 40px 24px;
  }
  .rl-empty {
    padding: 40px 24px;
    border-radius: var(--rl-r);
    background: var(--rl-ice);
    text-align: center;
    p {
      color: var(--rl-muted);
      margin-top: 6px;
    }
    .rl-btn {
      margin-top: 16px;
    }
  }
  .rl-note {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    padding: 12px 14px;
    border-radius: 12px;
    background: var(--rl-ice);
    font-size: 14px;
    color: var(--rl-muted);
  }

  /* карточка */
  .rl-card {
    display: grid;
    grid-template-rows: auto 1fr;
    height: 100%;
    gap: 16px;
    &__pic {
      position: relative;
      display: block;
      aspect-ratio: 1;
      border-radius: var(--rl-r);
      background: var(--rl-ice);
      overflow: hidden;
      img {
        position: absolute;
        inset: 10%;
        width: 80%;
        height: 80%;
        object-fit: contain;
        mix-blend-mode: multiply;
        transition: transform 0.25s;
      }
      &:hover img {
        transform: scale(1.04);
      }
    }
    &__off {
      position: absolute;
      top: 12px;
      left: 12px;
      padding: 3px 10px;
      border-radius: 999px;
      background: var(--rl-coral-dark);
      color: #fff;
      font-size: 13px;
      font-weight: 600;
    }
    &__body {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 0 2px;
    }
    &__unit {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    &__lent {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      font-size: 12px;
      color: var(--rl-green);
      .rl-icon {
        width: 14px;
        height: 14px;
      }
    }
    &__name {
      min-height: 4.2em;
      font-size: 15px;
      line-height: 1.4;
      text-decoration: none;
      &:hover {
        color: var(--rl-navy);
      }
    }
    &__perkg {
      margin-top: -4px;
      font-size: 12.5px;
      color: var(--rl-muted);
    }
    &__buy {
      display: grid;
      gap: 10px;
      margin-top: auto;
    }
    &__price {
      display: flex;
      align-items: baseline;
      gap: 8px;
      b {
        font-size: 21px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
      }
      s {
        font-size: 14px;
        color: var(--rl-muted);
      }
    }
    &__add {
      width: 100%;
    }
    &__in {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 44px;
      > span {
        font-size: 14px;
        font-weight: 600;
        color: var(--rl-navy);
        white-space: nowrap;
      }
    }
  }

  /* счётчик */
  .rl-qty {
    display: inline-flex;
    align-items: center;
    height: 40px;
    border-radius: 999px;
    background: var(--rl-sky);
    button {
      width: 36px;
      height: 100%;
      border: 0;
      background: none;
      color: var(--rl-navy);
      font-size: 20px;
      line-height: 1;
      cursor: pointer;
    }
    label {
      display: flex;
      align-items: baseline;
      gap: 2px;
      padding: 0 2px;
    }
    input {
      padding: 0;
      border: 0;
      outline: none;
      background: transparent;
      text-align: center;
      font-weight: 600;
      font-size: 15px;
      color: var(--rl-ink);
    }
    span {
      font-size: 13px;
      color: var(--rl-muted);
      padding-right: 2px;
    }
    &--big {
      height: 48px;
      button {
        width: 44px;
      }
      input {
        font-size: 17px;
      }
    }
  }

  /* формы */
  .rl-form {
    display: grid;
    gap: 14px;
    align-items: start;
  }
  .rl-field {
    display: grid;
    gap: 8px;
    align-content: start;
    font-size: 14px;
    font-weight: 500;
    input,
    textarea,
    select {
      width: 100%;
      min-height: 46px;
      padding: 10px 14px;
      border: 1.5px solid #cfd5ea;
      border-radius: 12px;
      background: #fff;
      font-size: 15px;
      font-weight: 400;
      color: var(--rl-ink);
      outline: none;
      &:focus {
        border-color: var(--rl-navy);
      }
    }
    select {
      appearance: none;
      background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%23151d68' stroke-width='1.8'%3E%3Cpath d='M1 1l5 5 5-5'/%3E%3C/svg%3E") no-repeat right 14px center;
      padding-right: 38px;
    }
    textarea {
      min-height: 110px;
      resize: vertical;
    }
    small {
      font-weight: 400;
      color: var(--rl-muted);
      font-size: 12.5px;
    }
    i {
      font-style: normal;
      color: var(--rl-coral-dark);
    }
  }
  .rl-check {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    font-size: 13.5px;
    line-height: 1.45;
    color: var(--rl-muted);
    cursor: pointer;
    input {
      flex: none;
      width: 18px;
      height: 18px;
      min-height: 0;
      margin: 1px 0 0;
      padding: 0;
      accent-color: var(--rl-navy);
    }
    a {
      color: var(--rl-navy);
    }
  }
  .rl-check-p__err {
    color: var(--rl-coral-dark);
    font-weight: 500;
  }
  .rl-doc {
    margin-top: 16px;
  }
  .rl-lead + .rl-empty {
    margin-top: 20px;
  }
  .rl-nw {
    white-space: nowrap;
  }
  .rl-trap {
    position: absolute;
    left: -9999px;
    width: 1px;
    height: 1px;
    overflow: hidden;
  }

  /* отзыв */
  .rl-review {
    display: grid;
    gap: 12px;
    align-content: start;
    padding: 28px;
    border-radius: 28px;
    background: var(--rl-ice);
    &__head {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      font-size: 13px;
      color: var(--rl-muted);
      b {
        font-size: 15px;
        color: var(--rl-ink);
      }
    }
    &__stars {
      display: flex;
      gap: 2px;
      color: #e9a23b;
      .rl-icon {
        width: 16px;
        height: 16px;
      }
      .off {
        color: #cdd2e4;
      }
    }
    p {
      font-size: 14.5px;
    }
  }

  /* лента товаров со стрелками */
  .rl-shelf {
    position: relative;
    &__track {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: calc((100% - 4 * 16px) / 4.3);
      gap: 16px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      padding-bottom: 4px;
      scrollbar-width: none;
      &::-webkit-scrollbar {
        display: none;
      }
      > * {
        scroll-snap-align: start;
      }
    }
    &__arrow {
      position: absolute;
      top: 38%;
      z-index: 2;
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      border: 1px solid var(--rl-line);
      border-radius: 50%;
      background: #fff;
      color: var(--rl-navy);
      box-shadow: 0 6px 18px rgba(21, 29, 104, 0.14);
      cursor: pointer;
      &--l {
        left: -18px;
      }
      &--r {
        right: -18px;
      }
    }
  }

  /* таблица тарифов */
  .rl-tariffs {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    border: 1px solid var(--rl-line);
    border-radius: var(--rl-r);
    overflow: hidden;
    font-size: 14.5px;
    th,
    td {
      padding: 12px 16px;
      text-align: left;
      border-bottom: 1px solid var(--rl-line);
      vertical-align: top;
    }
    th {
      background: var(--rl-ice);
      font-weight: 600;
      font-size: 13px;
      color: var(--rl-muted);
    }
    tr:last-child td {
      border-bottom: 0;
    }
    b {
      white-space: nowrap;
    }
    .free {
      color: var(--rl-green);
      font-weight: 600;
    }
  }

  /* описание товара и документы */
  .rl-prose {
    font-size: 15.5px;
    line-height: 1.6;
    max-width: 760px;
    h3 {
      margin: 24px 0 12px;
      font-size: 18px;
    }
    p + p {
      margin-top: 10px;
    }
    ul {
      margin: 0;
      padding-left: 20px;
      display: grid;
      gap: 6px;
    }
    strong {
      font-weight: 600;
    }
  }

  @media (max-width: 1520px) {
    .rl-strip__links {
      gap: 14px;
    }
  }
  @media (max-width: 1400px) {
    .rl-strip__long {
      display: none;
    }
    .rl-strip__short {
      display: inline;
    }
    .rl-bar__tel span small {
      display: none;
    }
  }
  @media (max-width: 1199px) {
    .rl-wrap {
      padding-left: 24px;
      padding-right: 24px;
    }
    .rl-strip__tel span {
      display: none;
    }
    .rl-bar__tel {
      display: none;
    }
    .rl-bar__icon.rl-bar__call {
      display: grid;
    }
    .rl-logo small {
      display: none;
    }
    .rl-shelf__track {
      grid-auto-columns: calc((100% - 2 * 16px) / 3.2);
    }
    .rl-foot__in {
      grid-template-columns: 1fr 1fr;
    }
  }
  @media (max-width: 989px) {
    .rl-sum {
      position: static;
    }
    .rl-strip__links {
      display: none;
    }
    .rl-strip__tel {
      margin-left: auto;
      a + a {
        display: none;
      }
    }
    .rl-bar__in {
      min-height: 64px;
      gap: 10px;
    }
    .rl-bar__cat {
      display: none;
    }
    .rl-search {
      display: none;
      position: absolute;
      left: 16px;
      right: 16px;
      top: calc(100% + 8px);
      z-index: 50;
      box-shadow: 0 12px 32px rgba(21, 29, 104, 0.18);
      &.open {
        display: flex;
      }
    }
    .rl-bar__icon.rl-bar__find {
      display: grid;
      margin-left: auto;
    }
    .rl-bar__cart {
      width: 46px;
      .rl-bar__sum {
        display: none;
      }
    }
    .rl-logo img {
      width: 42px;
      height: 42px;
    }
    .rl-logo b {
      font-size: 24px;
    }
    .rl-tabs {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 55;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr 1.25fr;
      gap: 4px;
      padding: 6px 8px calc(6px + env(safe-area-inset-bottom));
      border-top: 1px solid var(--rl-line);
      background: #fff;
      > * {
        position: relative;
        display: grid;
        justify-items: center;
        align-content: center;
        gap: 2px;
        min-height: 50px;
        padding: 4px 2px;
        border: 0;
        border-radius: 12px;
        background: none;
        color: var(--rl-muted);
        font-size: 11.5px;
        font-weight: 500;
        text-decoration: none;
        white-space: nowrap;
        cursor: pointer;
        &.on {
          color: var(--rl-navy);
          background: var(--rl-ice);
        }
      }
      i {
        position: absolute;
        top: 2px;
        left: calc(50% + 6px);
        padding: 0 5px;
        border-radius: 12px;
        background: var(--rl-coral-soft);
        color: var(--rl-coral-dark);
        font-size: 10.5px;
        font-style: normal;
        font-weight: 600;
      }
      &__sale {
        color: var(--rl-coral-dark) !important;
      }
      &__cart.full {
        background: var(--rl-navy);
        color: #fff;
        font-variant-numeric: tabular-nums;
      }
    }
    .rl-main {
      padding-bottom: 48px;
    }
    .rl-foot {
      padding-bottom: 66px;
    }
    .rl-toast {
      bottom: 76px;
    }
    .rl-cookie {
      right: 12px;
      bottom: 76px;
    }
    .rl-mega {
      display: none;
    }
  }
  @media (max-width: 768px) {
    .rl-sec {
      padding-top: 64px;
    }
    .rl-shelf__track {
      grid-auto-columns: calc((100% - 16px) / 2.2);
      gap: 12px;
    }
    .rl-shelf__arrow {
      display: none;
    }
  }
  @media (max-width: 576px) {
    .rl-strip__tel {
      display: none;
    }
    .rl-bar__in {
      gap: 8px;
    }
    .rl-bar__icon.rl-bar__call {
      display: none;
    }
    .rl-sum {
      padding: 18px 14px;
    }
    .rl-sum__zones {
      grid-template-columns: minmax(0, 1fr);
    }
    .rl-wrap {
      padding-left: 16px;
      padding-right: 16px;
    }
    .rl-concept {
      font-size: 12px;
      padding: 6px 12px;
    }
    .rl-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
    .rl-card {
      &__body {
        padding: 0 10px 10px;
      }
      &__name {
        font-size: 13.5px;
        min-height: 5.6em;
      }
      &__price b {
        font-size: 18px;
      }
      &__perkg {
        font-size: 11.5px;
      }
      &__add {
        padding: 8px 6px;
        font-size: 14px;
        .rl-icon {
          display: none;
        }
      }
      &__in {
        flex-direction: column;
        align-items: stretch;
        > span {
          text-align: center;
        }
        .rl-qty {
          justify-content: space-between;
        }
      }
    }
    .rl-foot__in {
      grid-template-columns: 1fr;
      gap: 24px;
    }
    .rl-logo small {
      display: none;
    }
    .rl-tariffs {
      font-size: 14px;
      thead {
        display: none;
      }
      tr {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 4px 12px;
        padding: 12px 14px;
        border-bottom: 1px solid var(--rl-line);
      }
      tr:last-child {
        border-bottom: 0;
      }
      th,
      td {
        padding: 0;
        border: 0;
      }
      td:first-child {
        grid-column: 1 / -1;
        font-weight: 600;
      }
    }
  }
  @media (max-width: 375px) {
    .rl-logo b {
      font-size: 21px;
    }
    .rl-logo img {
      width: 36px;
      height: 36px;
    }
    .rl-strip__short {
      font-size: 12px;
    }
    .rl-grid {
      gap: 8px;
    }
  }
}
html.rl-lock {
  overflow: hidden;
}
</style>
