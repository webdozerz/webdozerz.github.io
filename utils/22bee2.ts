// «Мёд и Соты», версия 2.0: 12 позиций и цены сняты с https://22bee.ru/ 31.12.2026.
// Документы, отзывы и фото общие с первой версией (utils/22bee.ts), картинки товаров — рендеры в public/redesign/22bee-2/r/.

export interface MsTare {
  kg: number
  add: number
  // подпись упаковки: «куботейнер 34 кг»
  name: string
  forms: [string, string, string]
}
export interface MsGood {
  id: string
  title: string
  short: string
  // мёд и соты набирают общий вес до 200 кг, у остального своя цена
  honey: boolean
  stock: boolean
  tares: MsTare[]
  // [от скольких кг, цена]
  tiers: [number, number][]
  unit: 'кг' | 'банка'
  min: number
  note?: string
}

export const msBulk = 200
const cubeForms: MsTare['forms'] = ['куботейнер', 'куботейнера', 'куботейнеров']
const cube: MsTare = { kg: 34, add: 0, name: 'Куботейнер 34 кг', forms: cubeForms }
const small: MsTare = { kg: 15, add: 10, name: 'Куботейнер 15 кг', forms: cubeForms }

const honey = (id: string, short: string, a: number, b: number, stock = true, tares = [cube]): MsGood => ({
  id,
  title: `Мёд «${short}»`,
  short,
  honey: true,
  stock,
  tares,
  tiers: [
    [34, a],
    [msBulk, b],
  ],
  unit: 'кг',
  min: 1,
})

export const msHoney: MsGood[] = [
  honey('raznotravie', 'Разнотравье', 270, 260, true, [cube, small]),
  honey('raznotravie-stepnoe', 'Разнотравье степное', 250, 240, true, [cube, small]),
  honey('gornyj', 'Горный', 410, 390),
  honey('raznotravie-temnoe', 'Разнотравье тёмное', 250, 230),
  honey('dyagilevyj', 'Дягилевый', 490, 480),
  honey('grechishnyj', 'Гречишный', 260, 250),
  honey('donnikovyj', 'Донниковый', 530, 520, false),
  honey('taezhnyj', 'Таёжный', 320, 300, false),
]
export const msMore: MsGood[] = [
  {
    id: 'soty',
    title: 'Мёд в сотах',
    short: 'В сотах',
    honey: true,
    stock: true,
    tares: [{ kg: 20, add: 0, name: 'Ящик, 10 рамок', forms: ['ящик', 'ящика', 'ящиков'] }],
    tiers: [
      [20, 430],
      [msBulk, 420],
    ],
    unit: 'кг',
    min: 1,
    note: 'Минимальный заказ 10 рамок. Ящик весит примерно 20 кг, точную сумму назовём перед отправкой.',
  },
  {
    id: 'pylca',
    title: 'Пыльца',
    short: 'Пыльца',
    honey: false,
    stock: true,
    tares: [{ kg: 1, add: 0, name: 'На вес', forms: ['кг', 'кг', 'кг'] }],
    tiers: [
      [2, 1800],
      [15, 1600],
    ],
    unit: 'кг',
    min: 2,
    note: 'Минимальный заказ 2 кг.',
  },
  {
    id: 'vosk',
    title: 'Воск пчелиный',
    short: 'Воск',
    honey: false,
    stock: true,
    tares: [{ kg: 10, add: 0, name: 'По 10 кг', forms: ['место', 'места', 'мест'] }],
    tiers: [[10, 700]],
    unit: 'кг',
    min: 1,
    note: 'Продаём от 10–20 кг.',
  },
  {
    id: 'banka',
    title: 'Мёд в банке 4,5 кг',
    short: 'Банка 4,5 кг',
    honey: false,
    stock: true,
    tares: [{ kg: 4.5, add: 0, name: 'Банка 4,5 кг', forms: ['банка', 'банки', 'банок'] }],
    tiers: [[1, 1900]],
    unit: 'банка',
    min: 1,
    note: 'Дягилевый, горный, цветочный, гречишный, разнотравье. Без куботейнера мёда продаём от 2 банок, вместе с куботейнером можно одну.',
  },
]
export const msGoods = [...msHoney, ...msMore]
export const msGood = (id: string) => msGoods.find((g) => g.id === id)
// Сорта, которые можно поставить на поддон
export const msShelf = [...msHoney.filter((g) => g.stock), msMore[0]]
export const msMinPrice = Math.min(...msHoney.map((g) => g.tiers[1][1]))

export const MS_ORIG = 'https://22bee.ru/'
export const msPath = (p = '') => `/redesign/22bee-2${p || '/'}`
export const msGoodPath = (id: string) => msPath(`/tovar/${id}`)
export const msPic = (id: string) => `/redesign/22bee-2/r/${id}.webp`

const rub = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 })
export const msMoney = (n: number) => `${rub.format(Math.round(n))}\u00a0₽`
export const msKg = (n: number) => `${rub.format(n)}\u00a0кг`
export const msPlural = (n: number, f: [string, string, string]) => {
  const a = Math.abs(n) % 100
  const b = a % 10
  if (a > 10 && a < 20) return f[2]
  return b === 1 ? f[0] : b > 1 && b < 5 ? f[1] : f[2]
}

export const msContacts = {
  phone: '+7 962 822-82-20',
  tel: 'tel:+79628228220',
  wa: 'https://wa.me/79628228220',
  mail: 'med22bee@yandex.ru',
  hours: 'Ежедневно с 8:00 до 19:00',
  legal: 'ИП Чурсин Александр Викторович, ИНН 226600036784, ОГРНИП 312226108100010',
  address: '658540, Алтайский край, с. Ребриха',
}

// Меню — словами оригинала
export const msMenu = [
  { n: 'Мёд весовой', hash: '#med' },
  { n: 'Оплата и доставка', hash: '#dostavka' },
  { n: 'Документы', hash: '#dokumenty' },
  { n: 'Прайс', hash: '#prajs' },
]

// Цитаты дословно со скриншотов переписки; shot — номер скриншота среди отзывов
export const msQuotes = [
  { shot: 11, t: 'Большое спасибо за настоящий гречневый мёд. У нас в Приморском крае гречиху, с которой пчёлы мёд несут, не садят. У меня самого пчёлы.', n: 'Пчеловод из Приморского края' },
  { shot: 16, t: 'Мёд сегодня получил. Кадеты мои уже попробовали, всем понравился, и вкус, и аромат. Большое спасибо.', n: 'Николай Петрович' },
  { shot: 0, t: 'Мёд очень хорош, только доставка получилась дороговата, но качество компенсирует!', n: 'Галина, Нижний Новгород' },
  { shot: 19, t: 'Сегодня забрали мёд, открыли один контейнер. Мёд очень понравился, ароматный, насыщенный, с лёгкой горчинкой.', n: 'Покупатель, имя скрыто' },
]
