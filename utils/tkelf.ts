// Концепт редизайна tkelf.ru (Торговая Компания «Эльф», Москва): опт постельных принадлежностей для магазинов.
// Цен, корзины и форм у оригинала нет — заказ звонком или письмом менеджеру, поэтому в концепте их тоже нет.
// Данные — utils/tkelf.data.ts (выборка с сайта, декабрь 2026), картинки — public/redesign/tkelf/img.
import { efCounts, efFiller, efKpb, efOffices, efPledCols, efPledy, efTowels, efWarehouses } from '~/utils/tkelf.data'

export const EF_ORIG = 'https://tkelf.ru/'
export const efPath = (p = '') => `/redesign/tkelf${p.startsWith('/') || !p ? p : `/${p}`}`.replace(/\/?$/, '/')
export const efImg = (f: string) => `/redesign/tkelf/img/${f}`

const nbsp = ' '
export const efNum = (n: number) => n.toLocaleString('ru-RU').replace(/\s/g, nbsp)
const plural = (n: number, one: string, few: string, many: string) => {
  const a = n % 10
  const b = n % 100
  return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many
}
export const efSets = (n: number) => `${efNum(n)}${nbsp}${plural(n, 'комплект', 'комплекта', 'комплектов')}`
export const efSetsWord = (n: number) => plural(n, 'комплект', 'комплекта', 'комплектов')
export const efDesignsWord = (n: number) => `${efNum(n)}${nbsp}${plural(n, 'дизайн', 'дизайна', 'дизайнов')}`
export const efColsWord = (n: number) => `${efNum(n)}${nbsp}${plural(n, 'коллекция', 'коллекции', 'коллекций')}`
export const efPcs = (n: number) => `${efNum(n)}${nbsp}${plural(n, 'позиция', 'позиции', 'позиций')}`

export type EfKpb = (typeof efKpb)[number]
export type EfDesign = EfKpb['designs'][number] & { col: string; colSlug: string }
export type EfFiller = (typeof efFiller)[number]
export type EfWarehouse = (typeof efWarehouses)[number]

export const EF_TERMS = {
  delivery: 'Доставка по Москве и области бесплатная при заказе от 20 000 ₽',
  entry: 'Въезд на территорию бесплатный, при условии перегрузки товара',
  hours: 'пн–чт 9:00–17:00, пт до 16:00',
  phone: '+7 (499) 709-75-41',
  address: 'Москва, ул. Годовикова, д. 9, стр. 13, БЦ «Калибр»',
  metro: 'м. Алексеевская, 5 минут пешком',
}
export const efTel = (phone: string, ext?: string) => `tel:+${phone.replace(/\D/g, '').replace(/^8/, '7')}${ext ? `,${ext}` : ''}`

// Разделы каталога — как в аккордеоне оригинала
export const efSections = [
  { slug: 'postel', n: 'Постельное бельё', count: efCounts.postel, label: efDesignsWord(efCounts.postel) },
  { slug: 'odeyala', n: 'Одеяла', count: efCounts.odeyala, label: efColsWord(efCounts.odeyala) },
  { slug: 'podushki', n: 'Подушки', count: efCounts.podushki, label: efColsWord(efCounts.podushki) },
  { slug: 'matrasy', n: 'Матрасы и наматрасники', count: efCounts.matrasy, label: efColsWord(efCounts.matrasy) },
  { slug: 'pledy', n: 'Пледы и покрывала', count: efCounts.pledy, label: efPcs(efCounts.pledy) },
  { slug: 'polotenca', n: 'Полотенца и простыни', count: efCounts.polotenca, label: efPcs(efCounts.polotenca) },
]
export const efSection = (slug: string) => efSections.find((s) => s.slug === slug)

// Все дизайны КПБ выборки — плоским списком
export const efDesigns: EfDesign[] = efKpb.flatMap((c) => c.designs.map((d) => ({ ...d, col: c.n, colSlug: c.slug })))
export const efLeft = (d: { wh: Record<string, number> }, wh: string) => (wh === 'all' ? Object.values(d.wh).reduce((a, b) => a + b, 0) : d.wh[wh] ?? 0)
export const efColLeft = (c: EfKpb, wh: string) => c.designs.reduce((s, d) => s + efLeft(d, wh), 0)

export const EF_ALL = { id: 'all', n: 'Все склады' }
export const efWh = (id: string) => (id === 'all' ? EF_ALL : (efWarehouses.find((w) => w.id === id) ?? efWarehouses[0]))
export const efWhList = [EF_ALL, ...efWarehouses]
// Падеж склада для фраз «на складе в Москве»
const loc: Record<string, string> = {
  Москва: 'в Москве',
  'Санкт-Петербург': 'в Санкт-Петербурге',
  Воронеж: 'в Воронеже',
  'Ростов-на-Дону': 'в Ростове-на-Дону',
  Краснодар: 'в Краснодаре',
  Волгоград: 'в Волгограде',
  Самара: 'в Самаре',
  Казань: 'в Казани',
  Уфа: 'в Уфе',
  Пермь: 'в Перми',
  Екатеринбург: 'в Екатеринбурге',
  Челябинск: 'в Челябинске',
  Магнитогорск: 'в Магнитогорске',
  Новосибирск: 'в Новосибирске',
  ork: 'на региональном оптовом (ОРК)',
  all: 'на всех складах',
}
export const efWhIn = (id: string) => loc[id] ?? ''

// Менеджер для склада: представительство того же города, ОРК — региональные менеджеры головного офиса
export interface EfManager {
  title: string
  phone: string
  ext?: string
  email: string
  note?: string
}
const cleanEmail = (e: string) => e.split(/[,;(]/)[0].trim()
const firstPhone = (p: string) => p.split(';')[0].replace(/\s*\((?!\d)[^)]*\)/g, '').trim()
export const efManager = (wh: string): EfManager[] => {
  if (wh === 'Москва') return [{ title: 'Отдел «Москва и МО»', phone: EF_TERMS.phone, ext: '105', email: 'kacheeva@elftl.ru', note: 'доб. 105, 223' }]
  if (wh === 'ork' || wh === 'all')
    return [
      { title: 'Бочарова Ирина, региональные клиенты', phone: EF_TERMS.phone, ext: '121', email: 'bi@elftl.ru', note: 'доб. 121' },
      { title: 'Кулакова Ольга, региональные клиенты', phone: EF_TERMS.phone, ext: '134', email: 'olga80@elftl.ru', note: 'доб. 134' },
    ]
  const o = efOffices.find((x) => x.city === wh)
  return o ? [{ title: `Представительство ${efWhIn(wh)}`, phone: firstPhone(o.phone), email: cleanEmail(o.email) }] : []
}
export const efMail = (email: string, subject: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}`

export const efFillers = (sec: string) => efFiller.filter((f) => f.sec === sec)
export const efCollection = (slug: string) => efKpb.find((c) => c.slug === slug) ?? null
export const efFillerCol = (slug: string) => efFiller.find((c) => c.slug === slug) ?? null

// Поиск по каталогу выборки: дизайны КПБ, коллекции одеял/подушек, пледы, полотенца
export interface EfHit {
  n: string
  sub: string
  img: string
  to: string
  design?: string
}
export const efSearch = (q: string): EfHit[] => {
  const s = q.trim().toLowerCase().replace(/ё/g, 'е')
  if (s.length < 2) return []
  const has = (t: string) => t.toLowerCase().replace(/ё/g, 'е').includes(s)
  const out: EfHit[] = []
  for (const c of efSections) if (has(c.n)) out.push({ n: c.n, sub: `Раздел каталога, ${c.label}`, img: '', to: `/catalog/${c.slug}` })
  for (const c of efKpb) if (has(c.n)) out.push({ n: c.n, sub: `Постельное бельё, ${efDesignsWord(c.total)}`, img: c.designs[0].img, to: `/collection/${c.slug}` })
  for (const d of efDesigns) if (has(d.n)) out.push({ n: d.n, sub: d.col, img: d.img, to: `/collection/${d.colSlug}`, design: d.id })
  for (const f of efFiller) if (has(f.n) || f.arts.some((a) => a === s)) out.push({ n: f.n, sub: efSection(f.sec)?.n ?? '', img: f.img, to: `/collection/${f.slug}` })
  for (const p of efPledy) if (has(p.n) || has(p.col)) out.push({ n: `${p.col}, ${p.n.toLowerCase()}`, sub: 'Пледы и покрывала', img: p.img, to: '/catalog/pledy' })
  for (const c of efPledCols) if (has(c.n)) out.push({ n: c.n, sub: 'Пледы и покрывала', img: '', to: '/catalog/pledy' })
  for (const t of efTowels) if (has(t.full)) out.push({ n: t.n, sub: 'Полотенца', img: t.img, to: '/catalog/polotenca' })
  return out.slice(0, 40)
}

// Остатки дизайна по складам для окна просмотра: по порядку складов, «Все склады» первой строкой
export const efWarehousesSorted = (d: { wh: Record<string, number> }) => [
  { id: 'all', name: 'Все склады', n: efLeft(d, 'all') },
  ...efWarehouses.map((w) => ({ id: w.id, name: w.id === 'ork' ? 'ОРК (региональный)' : w.n, n: d.wh[w.id] ?? 0 })),
]
