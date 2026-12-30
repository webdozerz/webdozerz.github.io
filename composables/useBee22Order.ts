// явно: автоимпорт Nuxt пропускает часть экспортов этого файла, и пререндер падает
import { bzBulk, bzTaresOf, bzSort, bzMoney, bzKg, bzPacks, bzPriceOf, type BzSort, type BzTare } from '~/utils/22bee'

const STORAGE_KEY = 'bz-concept-order-2'

export interface BzForm {
  name: string
  phone: string
  messenger: 'MAX' | 'WhatsApp' | 'Звонок'
  city: string
  comment: string
}

export interface BzLine {
  key: string
  sort: BzSort
  tare: BzTare
  qty: number
  kg: number
  price: number
  sum: number
}

// Заявка концепта «Мёд и Соты»: «сорт:вес тары» -> число упаковок (куботейнеры 34 и 15 кг, у сотов — ящики по 20 кг).
// Корзины у оригинала нет — оптовики оставляют телефон в форме, поэтому заявка превращается в готовое письмо на их почту.
// Хранится только в браузере, никуда не отправляется.
export const useBee22Order = () => {
  const items = useState<Record<string, number>>('bz-items', () => ({}))
  const form = useState<BzForm>('bz-form', () => ({ name: '', phone: '', messenger: 'MAX', city: '', comment: '' }))
  // Выбранная тара сорта: общая для прайса и страницы сорта
  const tares = useState<Record<string, number>>('bz-tares', () => ({}))

  const keyOf = (s: BzSort, t: BzTare) => `${s.id}:${t.kg}`
  const packs = computed(() =>
    Object.entries(items.value).flatMap(([key, qty]) => {
      const [id, w] = key.split(':')
      const sort = bzSort(id)
      const tare = sort && bzTaresOf(sort).find((t) => t.kg === Number(w))
      return sort && tare ? [{ key, sort, tare, qty, kg: qty * tare.kg }] : []
    }),
  )
  // Ступень цены — по общему весу заявки: 6 разных сортов по куботейнеру (204 кг) уже дают цену «от 200 кг» на всё.
  // Ящики сот идут в этот вес по примерным 20 кг.
  const kg = computed(() => packs.value.reduce((n, p) => n + p.kg, 0))
  const bulk = computed(() => kg.value >= bzBulk)
  const toBulk = computed(() => Math.max(0, bzBulk - kg.value))

  const lines = computed<BzLine[]>(() =>
    packs.value.map((p) => {
      const price = bzPriceOf(p.sort, p.tare, bulk.value)
      return { ...p, price, sum: p.kg * price }
    }),
  )
  const count = computed(() => new Set(lines.value.map((l) => l.sort.id)).size)
  const total = computed(() => lines.value.reduce((n, l) => n + l.sum, 0))
  const hasBoxes = computed(() => lines.value.some((l) => l.tare.box))

  const tareOf = (s: BzSort) => bzTaresOf(s).find((t) => t.kg === tares.value[s.id]) ?? bzTaresOf(s)[0]
  const setTare = (s: BzSort, t: BzTare) => {
    tares.value = { ...tares.value, [s.id]: t.kg }
  }
  const lineOf = (s: BzSort, t: BzTare) => lines.value.find((l) => l.key === keyOf(s, t)) ?? null
  const hasSort = (s: BzSort) => lines.value.some((l) => l.sort.id === s.id)
  const qtyOf = (s: BzSort, t: BzTare) => items.value[keyOf(s, t)] ?? 0
  const setQty = (s: BzSort, t: BzTare, qty: number) => {
    const n = Math.min(Math.floor(Number(qty) || 0), 999)
    const key = keyOf(s, t)
    const rest = Object.fromEntries(Object.entries(items.value).filter(([k]) => k !== key))
    // у уже добавленной строки место в списке не меняется
    items.value = n < 1 ? rest : { ...items.value, [key]: n }
  }
  const add = (s: BzSort, t: BzTare) => setQty(s, t, qtyOf(s, t) + 1)
  const sub = (s: BzSort, t: BzTare) => setQty(s, t, qtyOf(s, t) - 1)
  const remove = (s: BzSort, t: BzTare) => setQty(s, t, 0)
  const clear = () => {
    items.value = {}
  }

  const text = computed(() => bzLetter(lines.value, form.value, kg.value, total.value, hasBoxes.value))

  // Вызывается один раз в оболочке: подтягивает сохранённое и следит за изменениями.
  const persist = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (saved?.items) items.value = saved.items
      if (saved?.form) form.value = { ...form.value, ...saved.form }
    } catch {
      /* localStorage может быть недоступен */
    }
    watch(
      [items, form],
      () => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: items.value, form: form.value }))
        } catch {
          /* ignore */
        }
      },
      { deep: true },
    )
  }

  return { items, form, lines, count, kg, bulk, toBulk, total, hasBoxes, tareOf, setTare, lineOf, hasSort, qtyOf, setQty, add, sub, remove, clear, text, persist }
}

// Письмо так, как его написал бы закупщик: сорт, куботейнеры и вес, цена за кг, сумма.
export const bzLetter = (lines: BzLine[], form: BzForm, kg: number, total: number, approx: boolean) => {
  const rows = lines.map((l, i) => {
    const pack = l.tare.box ? `${bzPacks(l.tare, l.qty)}, примерно ${bzKg(l.kg)}` : `${bzPacks(l.tare, l.qty)} по ${l.tare.kg} кг, ${bzKg(l.kg)}`
    return `${i + 1}. ${l.sort.title} — ${pack} × ${bzMoney(l.price)}/кг = ${bzMoney(l.sum)}`
  })
  const out = ['Здравствуйте! Хочу заказать мёд по ценам с сайта:', '', ...rows, '']
  if (kg) out.push(`Всего: ${approx ? 'примерно ' : ''}${bzKg(kg)} на ${bzMoney(total)}`)
  out.push(`Доставка транспортной компанией в: ${form.city || 'город уточню'}`)
  if (form.name) out.push(`Имя / организация: ${form.name}`)
  if (form.phone) out.push(`Телефон: ${form.phone} (${form.messenger})`)
  if (form.comment) out.push(`Комментарий: ${form.comment}`)
  return out.join('\n')
}

export const useBee22Ui = () => {
  const toast = useState<string | null>('bz-toast', () => null)
  // Лайтбокс: набор кадров и номер открытого
  const gallery = useState<{ items: { img: string; title: string }[]; index: number } | null>('bz-gallery', () => null)
  const menu = useState<boolean>('bz-menu', () => false)
  const priceModal = useState<boolean>('bz-price', () => false)
  let timer: ReturnType<typeof setTimeout> | undefined
  const say = (text: string) => {
    toast.value = text
    clearTimeout(timer)
    timer = setTimeout(() => (toast.value = null), 3600)
  }
  const open = (items: { img: string; title: string }[], index: number) => {
    gallery.value = { items, index }
  }
  return { toast, gallery, menu, priceModal, say, open }
}
