// Помощники концепта medpolyana: пути, контакты, сорта для набора, галерея
import { mpProducts } from './medpolyana.data'
import type { MpProduct } from './medpolyana.data'

export const MP_ORIG = 'https://медоваяполяна.рф/'
export const mpPath = (p = '') => `/redesign/medpolyana${p}${p.endsWith('/') ? '' : '/'}`
export const mpImgDir = '/redesign/medpolyana/jar'
export const mpImg = (n: string) => `/redesign/medpolyana/img/${n}.jpg`

export const mpContacts = {
  phone: '+7 905 352-99-94',
  tel: 'tel:+79053529994',
  mail: 'mumka@mail.ru',
  place: 'ТЦ «Центральный»',
  address: 'Уфа, ул. Цюрупы, 97 к. 6',
  hours: 'Ежедневно с 9:00 до 21:00',
  calls: 'Звонки принимаем с 9:00 до 20:00, Пн–Пт',
  tg: 'https://t.me/medovaya_polyana',
  wa: 'https://wa.me/79053529994',
  vk: 'https://vk.com/medpolyana',
  map: 'https://yandex.ru/maps/?pt=55.957667,54.736546&z=17&l=map',
  frame: 'https://yandex.ru/map-widget/v1/?ll=55.957667%2C54.736546&z=16&pt=55.957667,54.736546,pm2gnm',
}

export const mpMenu = [
  { to: '/about', n: 'О нас' },
  { to: '/products', n: 'Продукты' },
  { to: '/prices', n: 'Цены' },
  { to: '/delivery', n: 'Оплата и доставка' },
  { to: '/reviews', n: 'Отзывы' },
  { to: '/photo', n: 'Фотогалерея' },
  { to: '/contacts', n: 'Контакты' },
]

export const mpCats = [
  { id: 'honey', n: 'Мёд' },
  { id: 'bee', n: 'Продукты пчеловодства' },
  { id: 'keeper', n: 'Товары для пчеловодов' },
] as const

export const mpProduct = (id: string): MpProduct | undefined => mpProducts.find((p) => p.id === id)
export const mpByCat = (cat: string) => mpProducts.filter((p) => p.cat === cat)

// Сорта для башни: цвет — с их фото набора, сверху вниз от гречишного до липового
export const mpSorts = [
  { id: 'grechishnyy', n: 'Гречишный', color: '#4a1d12' },
  { id: 'tsvetochnyy', n: 'Цветочный', color: '#c4541a' },
  { id: 'lugovoy', n: 'Луговой', color: '#f0a01c' },
  { id: 'lipovyy', n: 'Липовый', color: '#efcf62' },
]

export const mpPrices = [
  {
    n: 'Мёд',
    rows: [
      ['Мёд липовый, 1 кг', 'от 1 000 ₽', 'lipovyy'],
      ['Мёд липовый в рамке, 1 кг веса. Рамка весит в среднем 1,8–2 кг', '2 000 ₽', 'v-ramke'],
      ['Мёд цветочный, 1 кг', 'от 800 ₽', 'tsvetochnyy'],
      ['Мёд луговой, подсолнух и липа, 1 кг', 'от 700 ₽', 'lugovoy'],
      ['Мёд гречишный, 1 кг', '700 ₽', 'grechishnyy'],
    ],
  },
  {
    n: 'Продукты пчеловодства',
    rows: [
      ['Пыльца, 100 г', '400 ₽', 'pyltsa'],
      ['Прополис, 10 г', '100 ₽', 'propolis'],
      ['Перга, 100 г', '550 ₽', 'perga'],
      ['Воск, 100 г', '250 ₽', 'vosk'],
    ],
  },
  {
    n: 'Товары для пчеловодов',
    rows: [
      ['Пчелопакет на 4 рамки: 3 с расплодом и 1 кормовая', '4 500 ₽', 'pchelopaket'],
      ['Пчеломатка плодная, 1 шт.', '1 000 ₽', 'pchelomatki'],
      ['Пчеломатка неплодная, 1 шт.', '500 ₽', 'pchelomatki'],
    ],
  },
]

export const mpAlbums = [
  {
    n: 'Фото пасеки',
    items: [
      ['aerial', 'Медовая поляна с высоты птичьего полёта', 1061, 593],
      ['sunset', 'Медовая поляна на закате', 1280, 960],
      ['field', '', 1920, 1440],
      ['forest', '', 1200, 900],
      ['pollen-bee', 'Запасы несёт', 1200, 873],
      ['hole', '', 1200, 900],
      ['mallow', 'Пчелиная попка))', 901, 1200],
      ['mallow-bush', '', 901, 1200],
      ['family', 'Александр и Полина', 1050, 1400],
      ['leaves', 'Скрытое наблюдение', 1200, 900],
      ['entrance', 'Истребители летят', 1200, 900],
      ['moss', 'На водопое))', 1200, 914],
      ['tool', '', 900, 1200],
      ['frame-bees', '', 900, 1200],
      ['under', '', 729, 1200],
    ],
  },
  {
    n: 'Наша продукция',
    items: [
      ['linden', 'Аж светится', 969, 1200],
      ['pour', 'Липовый мёд', 1280, 853],
      ['cheese', 'С днём рождения шампанского))', 800, 1200],
      ['zabrus', 'Все любят забрус', 1200, 960],
      ['comb', '', 1400, 1050],
    ],
  },
] as { n: string; items: [string, string, number, number][] }[]
