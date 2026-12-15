// Помощники концепта cleverhobby (ООО «Клевер», наборы для творчества). Данные — utils/cleverhobby.data.ts.
import { chBanners, chProductsData, chSectionsData, chTotals } from './cleverhobby.data'

export { chTotals, chNews, chDocs } from './cleverhobby.data'

export const CH_ORIG = 'https://cleverhobby.ru/'
export const CH_BASE = '/redesign/cleverhobby'

export type ChProduct = (typeof chProductsData)[number] & { wh: number[] | null; age: number | null; type: string | null }
export type ChSection = (typeof chSectionsData)[number]

export const chProducts = chProductsData as ChProduct[]
export const chSections = chSectionsData as ChSection[]
export const chSection = (slug?: string | null) => chSections.find((s) => s.slug === slug)
export const chProduct = (id?: string | null) => chProducts.find((p) => p.id === id)

export const chPath = (p = '/') => `${CH_BASE}${p === '/' ? '/' : p.endsWith('/') || p.includes('?') || p.includes('#') ? p : `${p}/`}`
export const chAsset = (f: string) => `${CH_BASE}/${f}`
export const chImg = (f: string) => `${CH_BASE}/img/p/${f}`

export const chContacts = {
  phone: '+7 (495) 933-27-67',
  email: 'info@cleverhobby.ru',
  address: 'Москва, ул. Заморёнова, д. 25/5',
  legal: 'ООО «Клевер»',
  post: '123376, Москва, ул. Заморёнова, дом 25/5, строение 1',
  legalAddress: '123022, Москва, ул. Заморёнова, дом 25/5, строение 1',
  telegram: 'https://t.me/cleverhobby',
  vk: 'https://vk.com/cleverhobby_ru',
  metro: ['Краснопресненская', 'Улица 1905 года'],
}
export const chTel = (s: string) => `tel:+${s.replace(/\D/g, '')}`

// Возрастные группы, как в левом меню оригинала; числа — с сайта
export const chAges = [
  { v: 3, short: '3+', n: 'старше 3 лет', count: chTotals.byAge['старше 3 лет'] },
  { v: 5, short: '5+', n: 'старше 5 лет', count: chTotals.byAge['старше 5 лет'] },
  { v: 8, short: '8+', n: 'старше 8 лет', count: chTotals.byAge['старше 8 лет'] },
  { v: 10, short: '10+', n: 'старше 10 лет', count: chTotals.byAge['старше 10 лет'] },
  { v: 12, short: '12+', n: 'старше 12 лет и взрослые', count: chTotals.byAge['старше 12 лет и взрослые'] },
]
export const chAgeShort = (a?: number | null) => (a ? `${a}+` : '')

// «Наборы по виду изделия» оригинала
export const chTypes = [
  { v: 'patch', n: 'Патчи', count: chTotals.byType['Патчи'] },
  { v: 'bracelet', n: 'Браслеты', count: chTotals.byType['Браслеты'] },
  { v: 'figure', n: 'Фигурки', count: chTotals.byType['Фигурки'] },
  { v: 'pendant', n: 'Кулоны', count: chTotals.byType['Кулоны'] },
  { v: 'card', n: 'Открытки', count: chTotals.byType['Открытки'] },
  { v: 'badge', n: 'Значки', count: chTotals.byType['Значки'] },
  { v: 'picture', n: 'Картины', count: chTotals.byType['Картины'] },
  { v: 'tree', n: 'Бисерные деревья', count: chTotals.byType['Бисерные деревья'] },
  { v: 'bout', n: 'Бутоньерки', count: chTotals.byType['Бутоньерки'] },
  { v: 'jewel', n: 'Комплекты украшений', count: chTotals.byType['Комплекты украшений'] },
  { v: 'panno', n: 'Панно', count: chTotals.byType['Панно'] },
  { v: 'lamp', n: 'Фонарики', count: chTotals.byType['Фонарики'] },
  { v: 'decor', n: 'Декор для дома', count: chTotals.byType['Декор для дома'] },
  { v: 'box', n: 'Подарочные коробочки', count: chTotals.byType['Подарочные коробочки'] },
  { v: 'ball', n: 'Шары', count: chTotals.byType['Шары'] },
]

// Розовое меню оригинала: «НОВИНКИ / ХИТЫ ПРОДАЖ / СПЕЦПРЕДЛОЖЕНИЕ»
export const chLabels = [
  { v: 'new', n: 'Новинки', one: 'Новинка', count: chTotals.filters['Новинки'] },
  { v: 'hit', n: 'Хиты продаж', one: 'Хит продаж', count: chTotals.filters['Хиты продаж'] },
  { v: 'spec', n: 'Спецпредложение', one: 'Спецпредложение', count: chTotals.filters['Спецпредложение'] },
]
export const chAud = [
  { v: 'girls', n: 'Для девочек', count: chTotals.filters['для девочек'] },
  { v: 'boys', n: 'Для мальчиков', count: chTotals.filters['для мальчиков'] },
]

// Сезонные подборки оригинала (их страницы-баннеры)
export const chSeasons = [
  { v: 'new_year_collection_25_26', n: 'Новогодняя коллекция', note: 'Подарки и сувениры для встречи 2026 года своими руками', total: 44 },
  { v: 'banner_loshad_simvol_2026', n: 'Символ 2026 года своими руками', note: 'Лошадки и пони в разных техниках', total: 22 },
  { v: 'o_lybvi', n: 'О любви', note: 'Открытки, сердца и подарки ко Дню всех влюблённых', total: 22 },
  { v: 'pasha', n: 'Праздник Пасхи', note: 'Подарки и сувениры к Пасхе своими руками', total: 16 },
]
export const chSeason = (v?: string | null) => chSeasons.find((s) => s.v === v)

// Баннеры серий с главной оригинала → раздел каталога концепта
const bannerSec: Record<string, string> = {
  Banner_CTC_Glavniy_ITOG: 'licenziya_CTC',
  Banner_Perishki_Site_ITOG: 'dekor_ukrasheniy',
  Glavn_banner_VKUSNIY_patch_NEW: 'dekor_ukrasheniy',
  Glavn_banner_Brasleti_MRK: 'biceropletenie',
  Glavn_banner_AMIGURUMI: 'biceropletenie',
  Glav_banner_ZOLOTIE_Patchi: 'dekor_ukrasheniy',
  Glavn_banner_PROSTIE_figurki_bis_ITOG: 'biceropletenie',
  Glavn_banner_3_Brasleta: 'biceropletenie',
  Kukolki_Glavniy_Banner: 'dekor_shitie',
  Raskopki_bunner_Glavniy_Masha: 'dekor_applikatsiya',
  Glavn_banner_LUMIPARK_ITOG: 'dekor_applikatsiya',
  Antistress_EVA_Banner_Glavniy: 'antistress',
}
const bannerAlt: Record<string, string> = {
  Banner_CTC_Glavniy_ITOG: 'Лицензионная продукция по сериалу «Отель у овечек»',
  Banner_Perishki_Site_ITOG: 'Вышивка бисером по фетру. Модный патч',
  Glavn_banner_VKUSNIY_patch_NEW: 'Вкусный патч — новинка',
  Glavn_banner_Brasleti_MRK: 'Три дизайнерских браслета',
  Glavn_banner_AMIGURUMI: 'Амигуруми — игрушка из бисера',
  Glav_banner_ZOLOTIE_Patchi: 'Золотые патчи',
  Glavn_banner_PROSTIE_figurki_bis_ITOG: 'Первые шаги в бисерном плетении',
  Glavn_banner_3_Brasleta: 'Набор браслетов для любого настроения',
  Kukolki_Glavniy_Banner: 'Куколки в технике шитья «на 2 стежка»',
  Raskopki_bunner_Glavniy_Masha: 'Раскопки: картина и брелок со светящимися элементами',
  Glavn_banner_LUMIPARK_ITOG: 'Люмипарк: двусторонние фигурки, светятся в темноте',
  Antistress_EVA_Banner_Glavniy: 'Творчество-антистресс: стикеры на фигурку из ЭВА',
}
export const chBannerList = chBanners.map((f) => {
  const k = f.replace(/\.jpg$/, '')
  return { img: `${CH_BASE}/img/b/${f}`, sec: bannerSec[k] ?? 'licenziya_CTC', alt: bannerAlt[k] ?? '' }
})

// Где купить (страница оригинала)
export type ChShop = { n: string; url: string; logo?: string }
// Логотипы — со страницы «Где купить» оригинала, у Игротрейда и Сима-ленда — с их сайтов
export const chShops: { retail: ChShop[]; opt: ChShop[] } = {
  retail: [
    { n: 'Wildberries', logo: 'wb.jpg', url: 'https://www.wildberries.ru/brands/klever' },
    { n: 'Ozon', logo: 'ozon.jpg', url: 'https://www.ozon.ru/seller/klever-hobbi/hobbi-i-tvorchestvo-13500/' },
    { n: 'Детский мир', logo: 'detskiy-mir.jpg', url: 'https://www.detmir.ru/catalog/index/name/sortforbrand/brand/74/' },
    { n: 'Лабиринт', logo: 'labirint.jpg', url: 'https://www.labirint.ru/pubhouse/512/' },
    { n: 'Канцбюро', logo: 'kanzburo.jpg', url: 'https://www.kanzburo.ru/search/' },
    { n: 'My-shop', logo: 'my-shop.jpg', url: 'https://my-shop.ru/shop/producer/3545/sort/b/page/1.html' },
  ],
  opt: [
    { n: 'Амитал', logo: 'amital.jpg', url: 'https://amital.ru/' },
    { n: 'Леонардо', logo: 'leonardo.jpg', url: 'https://leonardo.ru/ishop/brands/%D0%BA%D0%BB%D0%B5%D0%B2%D0%B5%D1%80/' },
    { n: 'Молодая гвардия', logo: 'molodaya-gvardiya.jpg', url: 'https://www.dkmg.ru/' },
    { n: 'Бубль-гум', logo: 'boobl-goom.jpg', url: 'https://boobl-goom.ru/' },
    { n: 'Алингар', logo: 'alingar.jpg', url: 'https://alingar.ru/' },
    { n: 'Гамма', logo: 'gamma.jpg', url: 'https://firma-gamma.ru/' },
    { n: 'Урал-Тойз', logo: 'ural-toys.jpg', url: 'https://ural.toys/catalog/brand/2414/' },
    { n: 'МаркерТойз', logo: 'markertoys.jpg', url: 'https://www.markertoys.ru/brands/klevep/' },
    { n: 'Игротрейд', logo: 'igrotrade.svg', url: 'https://www.igrotrade.com/brands/klever/' },
    { n: 'Сима-ленд', logo: 'simaland.png', url: 'https://www.sima-land.ru/trademark/klever/tvorchestvo/' },
  ],
}

// Название без «Набор для…»: «Картина «Овечка Белла»» → в карточке как есть, с заглавной
export const chShort = (s: string, n = 64) => (s.length > n ? `${s.slice(0, s.lastIndexOf(' ', n))}…` : s)
// Размер в мм из паспорта: «140х215х2 мм» → «140 × 215 мм»
export const chMm = (wh?: number[] | null) => (wh ? `${wh[0]} × ${wh[1]} мм` : '')
export const chPlural = (n: number, one: string, few: string, many: string) => {
  const a = n % 10
  const b = n % 100
  if (a === 1 && b !== 11) return one
  if (a >= 2 && a <= 4 && (b < 10 || b >= 20)) return few
  return many
}
export const chKits = (n: number) => `${n} ${chPlural(n, 'набор', 'набора', 'наборов')}`

export const chSearch = (q: string) => {
  const words = q.toLowerCase().replace(/ё/g, 'е').split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return chProducts.filter((p) => {
    const hay = `${p.n} ${p.t} ${p.art} ${p.series} ${chSection(p.sec)?.n ?? ''} ${p.kit ?? ''}`.toLowerCase().replace(/ё/g, 'е')
    return words.every((w) => hay.includes(w))
  })
}

export type ChFilter = { sec?: string; age?: number; type?: string; aud?: string; lab?: string; season?: string; series?: string }
export const chFilter = (f: ChFilter) =>
  chProducts.filter(
    (p) =>
      (!f.sec || p.sec === f.sec) &&
      (!f.age || p.age === f.age) &&
      (!f.type || p.type === f.type) &&
      (!f.aud || p.aud.includes(f.aud)) &&
      (!f.lab || p.lab.includes(f.lab)) &&
      (!f.season || p.seas.includes(f.season)) &&
      (!f.series || p.series === f.series),
  )

// Зацепка «Коврик для резки»: по три набора на возраст, ширина упаковок с зазорами влезает в коврик 56 × 36 см
export const CH_MAT = { w: 560, h: 360 }
const hookIds: Record<number, string[]> = {
  3: ['ab_15114_kartina_soviata', 'ov_bella_s_drakonchikom', 'ab_23500_otkritka_ogonki'],
  5: ['lumipark_dinozavr', 'koni', 'pozdravlayu'],
  8: ['sova_pompon_individ', 'lazurnay_babo4ka', 'chernii_kot'],
  10: ['piranya_patch', 'lesnie_fei', 'aa_08501_kulonsolntse_inkov'],
  12: ['ukrashenie_patch_edinorog', 'romawki', 'ponch_icy_kaw_fr'],
}
export const chHookKits = (age: number) => {
  const list = (hookIds[age] ?? []).map((id) => chProduct(id)).filter((p): p is ChProduct => !!p && !!p.wh)
  const gap = 22
  const total = list.reduce((s, p) => s + p.wh![0], 0) + gap * (list.length - 1)
  let x = (CH_MAT.w - total) / 2
  const base = 296
  return list.map((p) => {
    const [w, h] = p.wh!
    const item = { p, x, y: base - h, w, h }
    x += w + gap
    return item
  })
}
