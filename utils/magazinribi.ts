// Концепт редизайна magazinribi.ru («Рыбная Лавка», Москва). Данные — utils/magazinribi.data.ts (выборка с сайта, декабрь 2026).
// Картинки товаров — по адресам оригинала; плитки разделов, слайды и логотип — их файлы, сохранены в public/redesign/magazinribi/img.
import { rlProducts, type RlProduct } from '~/utils/magazinribi.data'

export const RL_ORIG = 'https://magazinribi.ru/'
export const rlPath = (p = '') => `/redesign/magazinribi${p.startsWith('/') || !p ? p : `/${p}`}`.replace(/\/?$/, '/')
export const rlAsset = (f: string) => `/redesign/magazinribi/img/${f}`

const nbsp = ' '
export const rlRub = (v: number, cents = false) => {
  const s = cents
    ? v.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : Math.round(v).toLocaleString('ru-RU')
  return `${s.replace(/\s/g, nbsp)}${nbsp}₽`
}
export const rlQtyText = (p: RlProduct, n: number) =>
  p.u === 'kg' ? `${n.toLocaleString('ru-RU', { maximumFractionDigits: 2 })}${nbsp}кг` : `${n}${nbsp}шт.`
export const rlGoods = (n: number) => {
  const a = n % 10, b = n % 100
  const w = a === 1 && b !== 11 ? 'товар' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'товара' : 'товаров'
  return `${n}${nbsp}${w}`
}
export const rlUnit = (p: RlProduct) => (p.u === 'kg' ? 'за 1 кг' : 'за 1 шт.')

// Цена за килограмм у коробок и банок рыбы, икры и морепродуктов: у оригинала видна только цена «за 1 шт.»
export const rlPerKg = (p: RlProduct) => {
  if (p.u !== 'pc' || !p.pack || !['riba', 'ikra', 'moreprod'].includes(p.sec)) return ''
  if (p.pack < 1) return `≈${nbsp}${rlRub(p.price / p.pack / 10)} за 100${nbsp}г`
  return `≈${nbsp}${rlRub(p.price / p.pack)} за кг · ${p.pack.toLocaleString('ru-RU')}${nbsp}кг`
}
export const rlOff = (p: RlProduct) => (p.old > p.price ? Math.round((1 - p.price / p.old) * 100) : 0)

// Название в карточке: до ~78 знаков по словам, полное — на странице товара
export const rlShort = (n: string, max = 78) => {
  if (n.length <= max) return n
  const cut = n.slice(0, max)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,(\s]+$/, '')}…`
}

export interface RlSub {
  n: string
  count: number
  kids?: RlSub[]
}
export interface RlSection {
  slug: string
  n: string
  count: number
  img: string
  subs: RlSub[]
}
// Разделы, подразделы и число товаров — как в каталоге оригинала
export const rlSections: RlSection[] = [
  {
    slug: 'riba',
    n: 'Рыба',
    count: 100,
    img: rlAsset('sec-riba.jpg'),
    subs: [
      {
        n: 'Замороженная',
        count: 100,
        kids: [
          ['Голец', 1], ['Горбуша', 5], ['Дорадо', 2], ['Зубатка', 5], ['Камбала', 4], ['Кета', 5], ['Лосось', 3], ['Менек', 2],
          ['Минтай', 4], ['Мойва', 1], ['Навага', 2], ['Нерка', 1], ['Окунь', 4], ['Палтус', 6], ['Пикша', 9], ['Сайда', 4],
          ['Салака', 1], ['Семга', 6], ['Сибас', 2], ['Скумбрия', 4], ['Судак', 1], ['Терпуг', 2], ['Треска', 15], ['Тунец', 2],
          ['Форель', 7], ['Хек', 2], ['Хоки', 1], ['Щука', 2],
        ].map(([n, count]) => ({ n: n as string, count: count as number })),
      },
      { n: 'Слабосоленая', count: 4 },
      { n: 'Холодного копчения', count: 4 },
    ],
  },
  {
    slug: 'ikra',
    n: 'Икра',
    count: 9,
    img: rlAsset('sec-ikra.jpg'),
    subs: [{ n: 'Горбуша', count: 4 }, { n: 'Кета', count: 4 }, { n: 'Нерки', count: 1 }],
  },
  {
    slug: 'moreprod',
    n: 'Морепродукты',
    count: 38,
    img: rlAsset('sec-moreprod.jpg'),
    subs: [
      { n: 'Креветки', count: 9 }, { n: 'Кальмары', count: 6 }, { n: 'Деликатесы', count: 6 }, { n: 'Полуфабрикаты', count: 12 },
      { n: 'Готовая Продукция', count: 7 }, { n: 'Мидии', count: 1 }, { n: 'Печень трески', count: 2 },
    ],
  },
  {
    slug: 'fresh-meet',
    n: 'Мясо',
    count: 12,
    img: rlAsset('sec-fresh-meet.jpg'),
    subs: [
      { n: 'Фермерское Мясо', count: 10 },
      { n: 'Колбасы', count: 2, kids: [{ n: 'Сырокопченые колбасы', count: 2 }] },
      { n: 'Продукты из мяса сырокопченые', count: 2 },
    ],
  },
  {
    slug: 'konservy',
    n: 'Консервы',
    count: 41,
    img: rlAsset('sec-konservy.jpg'),
    subs: [{ n: 'Рыбные', count: 17 }, { n: 'Мясные', count: 7 }, { n: 'Фруктовые и овощные', count: 16 }, { n: 'Молочные консервы', count: 1 }],
  },
  {
    slug: 'bakaleya',
    n: 'Бакалея',
    count: 3,
    img: '',
    subs: [{ n: 'Масло', count: 1, kids: [{ n: 'Масло Сливочное', count: 1 }] }, { n: 'Соусы и заправки', count: 2 }],
  },
  {
    slug: 'berries-and-vegetables',
    n: 'Ягоды и овощи',
    count: 18,
    img: '',
    subs: [{ n: 'Ягоды и фрукты', count: 10 }, { n: 'Овощи', count: 7 }, { n: 'Салаты и смеси', count: 3 }],
  },
]
// Картинки двух разделов без своей плитки у оригинала — обрезанные фото их товаров (масло, малина)
rlSections[5].img = rlAsset('sec-bakaleya.jpg')
rlSections[6].img = rlAsset('sec-yagody.jpg')

// Две выделенные плашки оригинала: «Акции и скидки» (красная) и «Постные продукты» (зелёная)
export const RL_SALE = { slug: 'sale', n: 'Акции и скидки', count: 13 }
export const RL_LENT = { slug: 'postnie-product', n: 'Постные продукты', count: 61 }

export const rlSection = (slug: string) => rlSections.find((s) => s.slug === slug)
export const rlProduct = (id: string) => rlProducts.find((p) => p.id === id)
export const rlSubNames = (s: RlSub): string[] => [s.n, ...(s.kids ?? []).flatMap(rlSubNames)]

export const rlSearch = (q: string) => {
  // «треска» находит и «трески», «тресковые»: у длинных слов отрезаем окончание
  const words = q
    .toLowerCase()
    .replace(/ё/g, 'е')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => (w.length >= 5 ? w.slice(0, -1) : w))
  if (!words.length) return []
  return rlProducts.filter((p) => {
    const s = `${p.n} ${p.sub} ${p.man?.[1] ?? ''}`.toLowerCase().replace(/ё/g, 'е')
    return words.every((w) => s.includes(w))
  })
}

// Доставка — их таблица тарифов. Зона 1: Москва и четыре города юга, зона 2: остальная область до 30 км от МКАД
export interface RlZone {
  id: 'msk' | 'mo'
  n: string
  fee: number
  free: number
}
export const RL_MIN = 2000
export const rlZones: RlZone[] = [
  { id: 'msk', n: 'Москва; Домодедово, Щербинка, Видное, Подольск', fee: 300, free: 3000 },
  { id: 'mo', n: 'Остальная Московская область в пределах 30 км от МКАД', fee: 600, free: 10000 },
]
export const rlZone = (id: string) => rlZones.find((z) => z.id === id) ?? rlZones[0]
export const rlFee = (z: RlZone, sum: number) => (sum >= z.free ? 0 : z.fee)

// Точки карты доставки: километры от центра Москвы (x — восток, y — юг), из координат городов
export interface RlPlace {
  n: string
  zone: 'msk' | 'mo'
  x: number
  y: number
}
export const rlPlaces: RlPlace[] = [
  { n: 'Москва', zone: 'msk', x: 0, y: 0 },
  { n: 'Видное', zone: 'msk', x: 5.6, y: 22.1 },
  { n: 'Щербинка', zone: 'msk', x: -3.4, y: 27.5 },
  { n: 'Подольск', zone: 'msk', x: -4.7, y: 35.4 },
  { n: 'Домодедово', zone: 'msk', x: 9.3, y: 34.7 },
  { n: 'Химки', zone: 'mo', x: -11, y: -15.4 },
  { n: 'Мытищи', zone: 'mo', x: 7.3, y: -17.9 },
  { n: 'Пушкино', zone: 'mo', x: 14.2, y: -29 },
  { n: 'Балашиха', zone: 'mo', x: 19.9, y: -5.1 },
  { n: 'Люберцы', zone: 'mo', x: 17.1, y: 8.2 },
  { n: 'Красногорск', zone: 'mo', x: -18.2, y: -9 },
  { n: 'Одинцово', zone: 'mo', x: -21.4, y: 8 },
]
export const RL_SHOP = { x: 2.5, y: 18.3 }

export const rlContacts = {
  phones: ['+7 (926) 643-09-12', '+7 (916) 819-97-74'],
  mail: 'info@magazinribi.ru',
  hours: 'Операторы ежедневно 09:00–21:00',
  hoursShort: '09:00–21:00',
  address: 'Москва, Западное Бирюлёво, ул. Булатниковская, д. 14, м. «Аннино»',
  legal: {
    n: 'ООО «Сальма»',
    ogrn: '1055901643137',
    inn: '5904125098',
    kpp: '772201001',
    address: '109052, г. Москва, Нижегородская ул., д. 29–33, стр. 7, помещ. V, этаж 2, ком. 9а',
  },
  map: { lat: 55.5853, lon: 37.6596 },
}
export const rlTel = (p: string) => `tel:${p.replace(/[^\d+]/g, '')}`

// Слайды главной — их баннеры и подписи
export const rlSlides = [
  { img: rlAsset('slide-ikra.jpg'), t: 'Красная икра', s: 'Икра для любимых блюд и праздничного стола.', to: '/catalog/ikra' },
  { img: rlAsset('slide-fish.jpg'), t: 'Рыба', s: 'Выберите рыбу для домашней кухни.', to: '/catalog/riba' },
  { img: rlAsset('slide-crab.jpg'), t: 'Морепродукты', s: 'Креветки, кальмары и другие продукты в каталоге.', to: '/catalog/moreprod' },
  { img: rlAsset('slide-sea.jpg'), t: 'Рыбная Лавка. Море вкуса на вашем столе', s: 'Рыба, морепродукты и деликатесы для семейного ужина и особых поводов.', to: '/catalog' },
]

// Четыре товара первого экрана: из них собирается заказ до минимума и бесплатной доставки
export const RL_HOOK = ['204', '162', '340', '211']
export const RL_RECOMMEND = ['707', '64', '162', '742', '424', '215']
