import { msBulk, msGood, msKg, msMoney, msPlural, type MsGood, type MsTare } from '~/utils/22bee2'

const KEY = 'ms-concept-order'
// Пример на поддоне, пока покупатель ничего не выбрал: 5 куботейнеров, до цены от 200 кг не хватает одного
const DEMO: Record<string, number> = { 'raznotravie:34': 2, 'gornyj:34': 1, 'dyagilevyj:34': 1, 'grechishnyj:34': 1 }

export interface MsLine {
  key: string
  good: MsGood
  tare: MsTare
  qty: number
  kg: number
  price: number
  sum: number
}
export const msKey = (g: MsGood, t: MsTare) => `${g.id}:${t.kg}`

// Вес мёда общий на все сорта: набралось 200 кг, и вторая цена действует на каждый
export const msCount = (items: Record<string, number>) => {
  const packs = Object.entries(items).flatMap(([key, qty]) => {
    const [id, w] = key.split(':')
    const good = msGood(id)
    const tare = good?.tares.find((t) => t.kg === Number(w))
    return good && tare && qty > 0 ? [{ key, good, tare, qty, kg: qty * tare.kg }] : []
  })
  const honeyKg = packs.reduce((n, p) => n + (p.good.honey ? p.kg : 0), 0)
  const bulk = honeyKg >= msBulk
  const cost = (p: (typeof packs)[number], on: boolean) => {
    const { good: g, tare: t } = p
    const second = g.tiers.length > 1 && (g.honey ? on : p.kg >= g.tiers[1][0])
    return g.tiers[second ? 1 : 0][1] + t.add
  }
  const amount = (p: (typeof packs)[number], price: number) => price * (p.good.unit === 'кг' ? p.kg : p.qty)
  const lines: MsLine[] = packs.map((p) => {
    const price = cost(p, bulk)
    return { ...p, price, sum: amount(p, price) }
  })
  const total = lines.reduce((n, l) => n + l.sum, 0)
  return {
    lines,
    kg: packs.reduce((n, p) => n + p.kg, 0),
    honeyKg,
    bulk,
    left: Math.max(0, msBulk - honeyKg),
    total,
    saved: packs.reduce((n, p) => n + amount(p, cost(p, false)), 0) - total,
    approx: packs.some((p) => p.good.id === 'soty'),
  }
}

export const useMedSoty = () => {
  const items = useState<Record<string, number>>('ms-items', () => ({}))
  // false — на поддоне показан пример, заявка ещё пустая
  const started = useState('ms-started', () => false)
  const form = useState('ms-form', () => ({ name: '', phone: '', via: 'MAX', city: '', comment: '' }))
  const modal = useState('ms-modal', () => false)
  const gallery = useState<{ items: { img: string; title: string }[]; index: number } | null>('ms-gallery', () => null)

  const order = computed(() => msCount(items.value))
  const pallet = computed(() => (started.value ? items.value : DEMO))
  const shown = computed(() => msCount(pallet.value))
  const count = computed(() => order.value.lines.length)

  const qtyOf = (g: MsGood, t: MsTare) => items.value[msKey(g, t)] ?? 0
  const setQty = (g: MsGood, t: MsTare, qty: number) => {
    started.value = true
    const key = msKey(g, t)
    const next = { ...items.value }
    const n = Math.min(Math.max(0, Math.floor(qty)), 999)
    if (n) next[key] = n
    else Reflect.deleteProperty(next, key)
    items.value = next
  }
  // «+» с нуля сразу ставит минимальный заказ, «−» ниже минимума убирает строку
  const add = (g: MsGood, t: MsTare) => setQty(g, t, Math.max(g.min, qtyOf(g, t) + 1))
  const sub = (g: MsGood, t: MsTare) => setQty(g, t, qtyOf(g, t) - 1 < g.min ? 0 : qtyOf(g, t) - 1)
  // Пример на поддоне становится заявкой, как только его тронули
  const take = () => {
    if (!started.value) items.value = { ...DEMO }
    started.value = true
  }
  const clear = () => {
    started.value = true
    items.value = {}
  }

  const text = computed(() => {
    const o = order.value
    const f = form.value
    const rows = o.lines.map((l, i) => {
      const what = l.good.unit === 'банка' || l.good.id === 'pylca' ? `${l.qty} ${msPlural(l.qty, l.tare.forms)}` : `${l.qty} ${msPlural(l.qty, l.tare.forms)}, ${msKg(l.kg)}`
      return `${i + 1}. ${l.good.title}: ${what} по ${msMoney(l.price)}${l.good.unit === 'кг' ? '/кг' : ''}, ${msMoney(l.sum)}`
    })
    return [
      'Здравствуйте! Хочу заказать:',
      '',
      ...rows,
      '',
      `Всего ${o.approx ? 'примерно ' : ''}${msKg(o.kg)} на ${msMoney(o.total)}`,
      `Город доставки: ${f.city || 'уточню'}`,
      f.name ? `Имя: ${f.name}` : null,
      f.phone ? `Телефон: ${f.phone} (${f.via})` : null,
      f.comment ? `Комментарий: ${f.comment}` : null,
    ]
      .filter((x) => x !== null)
      .join('\n')
  })

  // Один раз в оболочке: вернуть сохранённое и записывать изменения
  const persist = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null')
      if (s?.items && Object.keys(s.items).length) {
        items.value = s.items
        started.value = true
      }
      if (s?.form) form.value = { ...form.value, ...s.form }
    } catch {
      /* хранилище недоступно */
    }
    watch(
      [items, form],
      () => {
        try {
          localStorage.setItem(KEY, JSON.stringify({ items: items.value, form: form.value }))
        } catch {
          /* хранилище недоступно */
        }
      },
      { deep: true },
    )
  }
  return { items, started, form, modal, gallery, order, pallet, shown, count, qtyOf, setQty, add, sub, take, clear, text, persist }
}
