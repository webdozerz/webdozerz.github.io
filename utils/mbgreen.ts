// Концепт редизайна mbgreen.ru (Green Mebel — ООО «Мебель Грин», Москва). Данные — utils/mbgreen.data.ts (выборка с сайта, декабрь 2026).
// Тексты условий, адреса и телефоны — с их страниц «Гарантии и доставка», «Контакты», «О нас», «Для хостелов и оптовиков», «Рассрочка».
import { mgProducts, type MgProduct } from '~/utils/mbgreen.data'

export const MG_ORIG = 'https://mbgreen.ru/'
export const mgPath = (p = '') => `/redesign/mbgreen${p.startsWith('/') || !p ? p : `/${p}`}`.replace(/\/?$/, '/')
export const mgAsset = (f: string) => (f ? `/redesign/mbgreen/img/${f}` : '')

const nbsp = ' '
export const mgRub = (v: number) => `${Math.round(v).toLocaleString('ru-RU').replace(/\s/g, nbsp)}${nbsp}₽`
export const mgPlural = (n: number, one: string, few: string, many: string) => {
  const a = n % 10
  const b = n % 100
  return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many
}
export const mgGoods = (n: number) => `${n}${nbsp}${mgPlural(n, 'товар', 'товара', 'товаров')}`
export const mgTiersText = (t: number) => (t === 3 ? '3 яруса' : t === 2 ? '2 яруса' : t === 1 ? '1 ярус' : '')
export const mgPerPlace = (p: MgProduct) => (p.tiers >= 2 ? Math.round(p.price / p.tiers) : 0)
export const mgShort = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).replace(/[\s,.;:]+\S*$/, '')}…` : s)

export interface MgSub {
  slug: string
  n: string
  count: number
}
export interface MgSection {
  slug: string
  n: string
  short: string
  count: number
  subs: MgSub[]
}

// Разделы и подразделы их каталога с настоящим числом товаров (пустые «Диваны и кресла», «Столы», «Хранение вещей» не переносим)
export const mgSections: MgSection[] = [
  {
    slug: 'krovati',
    n: 'Кровати',
    short: 'Кровати',
    count: 235,
    subs: [
      { slug: 'dvuhyarusnye-krovati', n: 'Двухъярусные', count: 74 },
      { slug: 'trehyarusnye-krovati', n: 'Трёхъярусные', count: 14 },
      { slug: 'odnoyarusnye-krovati', n: 'Одноярусные', count: 97 },
      { slug: 'krovati-dlya-hostelov', n: 'Для хостелов', count: 161 },
      { slug: 'detskie-krovati', n: 'Детские', count: 154 },
      { slug: 'podrostkovie-krovati', n: 'Подростковые', count: 77 },
      { slug: 'krovati-cherdaki', n: 'Кровати-чердаки', count: 21 },
      { slug: 'krovati-s-baldahinom', n: 'С балдахином', count: 13 },
      { slug: 'krovati-s-karkasom-dlya-shtor', n: 'С каркасом для штор', count: 10 },
      { slug: 'podkrovatnye-yashchiki', n: 'Подкроватные ящики', count: 3 },
    ],
  },
  { slug: 'matrasy', n: 'Матрасы', short: 'Матрасы', count: 113, subs: [] },
  { slug: 'odeyala-podushki', n: 'Одеяла, подушки', short: 'Одеяла, подушки', count: 20, subs: [] },
  { slug: 'shkafy-i-tumbochki', n: 'Шкафы и тумбочки', short: 'Шкафы и тумбочки', count: 11, subs: [] },
  { slug: 'taburety-banketki', n: 'Табуреты, стулья', short: 'Табуреты, стулья', count: 5, subs: [] },
  { slug: 'lokery', n: 'Локеры для хостелов и гостиниц', short: 'Локеры и сейфы', count: 14, subs: [] },
  { slug: 'mebel-loft', n: 'Мебель лофт', short: 'Мебель лофт', count: 6, subs: [] },
]
export const mgSection = (slug: string) => mgSections.find((s) => s.slug === slug)
export const mgSub = (slug: string) => mgSections[0].subs.find((s) => s.slug === slug)
export const mgSectionImg = (slug: string) => mgAsset(mgProducts.find((p) => p.sec === slug && p.img)?.img ?? '')

export const mgProduct = (id: string) => mgProducts.find((p) => p.id === id)
// Другие размеры той же модели — у оригинала каждый размер отдельным товаром
export const mgSizes = (p: MgProduct) =>
  mgProducts
    .filter((q) => q.m === p.m && q.sec === p.sec && q.size)
    .sort((a, b) => {
      const [aw, al] = a.size.split('×').map(Number)
      const [bw, bl] = b.size.split('×').map(Number)
      return aw - bw || al - bl
    })
export const mgSizeCount = (p: MgProduct) => (p.size ? mgSizes(p).length : 0)
// Одна карточка на модель в полках главной
export const mgOnePerModel = (list: MgProduct[]) => {
  const seen = new Set<string>()
  return list.filter((p) => (seen.has(p.m) ? false : (seen.add(p.m), true)))
}
export const mgAttr = (p: MgProduct, k: string) => p.attrs.find(([a]) => a.startsWith(k))?.[1] ?? ''

export const mgSearch = (q: string) => {
  const words = q.toLowerCase().replace(/ё/g, 'е').replace(/[хx×]/g, 'х').split(/\s+/).filter(Boolean)
  return mgProducts.filter((p) => {
    const s = `${p.n} ${mgSection(p.sec)?.n ?? ''}`.toLowerCase().replace(/ё/g, 'е').replace(/[хx×]/g, 'х')
    return words.every((w) => s.includes(w))
  })
}

// Модели для расчёта «Хостел на N мест»: по ярусам, только из раздела «Для хостелов»
export const mgHookModels = (tiers: number) => {
  const names = tiers === 3 ? ['Трехъярусная кровать Т3', 'Трехъярусная кровать 3А'] : tiers === 2 ? ['Двухъярусная кровать Т2', 'Двухъярусная кровать Дюна', 'Двухъярусная кровать с каркасом для штор'] : ['Односпальная кровать Т1', 'Односпальная кровать Светлячок', 'Кровать Фрида']
  return names.filter((m) => mgProducts.some((p) => p.m === m))
}
export const mgModelSizes = (m: string) => mgSizes(mgProducts.find((p) => p.m === m)!)
export const mgModelShort = (m: string) => m.replace(/^(Двухъярусная|Трехъярусная|Трёхъярусная)\s+кровать\s+/i, '').replace(/^(Односпальная )?[Кк]ровать\s+/, '').replace(/^с /, 'С ')

export const mgContacts = {
  phones: ['8 (800) 550-56-14', '+7 (499) 643-43-73'],
  email: 'req@mbgreen.ru',
  office: 'Москва, 3-й проезд Марьиной рощи, д. 40, стр. 1, 6 этаж, пом. 30',
  officeNote: 'Центральный офис и шоу-рум, метро «Марьина роща»',
  store: 'Москва, Центросоюзный пер., д. 21А, строение 29',
  storeNote: 'Склад и самовывоз',
  hours: 'Офис пн–пт 10:00–19:00',
  pickupHours: 'Самовывоз по будням с 9:00 до 17:30',
  online: 'Заказ на сайте — круглосуточно',
  vk: 'https://vk.com/krovatioptom',
  legal: 'ООО «Мебель Грин», ОГРН 1207700009549, ИНН 9715374561',
}
export const mgTel = (p: string) => `tel:+${p.replace(/\D/g, '').replace(/^8(?=\d{10}$)/, '7')}`

// Доставка — их правила со страницы «Гарантии и доставка»
export const MG_DELIVERY = 1900
export const MG_PER_KM = 40
export const MG_LIFT = 500
export const MG_FLOOR = 200
export const MG_FLOOR3 = 400
export const mgDeliveryCost = (km: number) => MG_DELIVERY + Math.max(0, Math.round(km)) * MG_PER_KM
// Подъём: на лифте 500 ₽ за кровать; без лифта 200 ₽ за этаж (трёхъярусные — 400 ₽), считая с первого этажа
export const mgLiftCost = (beds: { tiers: number; n: number }[], floor: number, lift: boolean) =>
  beds.reduce((s, b) => s + b.n * (lift ? MG_LIFT : Math.max(1, floor) * (b.tiers === 3 ? MG_FLOOR3 : MG_FLOOR)), 0)

export const mgShipping = [
  { id: 'pickup', n: 'Самовывоз со склада', note: 'Центросоюзный пер., 21А, стр. 29 · по будням 9:00–17:30', cost: 0 },
  { id: 'moscow', n: 'Доставка по Москве и области', note: `${mgRub(MG_DELIVERY)} в пределах МКАД, за МКАД +${MG_PER_KM} ₽/км · до подъезда`, cost: MG_DELIVERY },
  { id: 'tk', n: 'Транспортная компания «Деловые линии»', note: 'По России · отгрузка после 100 % предоплаты, доставку ТК оплачиваете при получении', cost: 0 },
]

export const mgVideos = [
  { id: 'uXGsVO1UUz8', t: 'Видео о компании Green Mebel' },
  { id: 'ChjmBrluUDQ', t: 'Кровати для хостелов: критерии выбора кроватей' },
  { id: 'DgQ8vlz92xo', t: 'Двухъярусная кровать для хостела из дерева: а выдержит ли большой вес?' },
  { id: 'IyvqzOfe_VM', t: 'Отзыв о работе с Green Mebel: Илья, специалист по открытию хостелов' },
]
