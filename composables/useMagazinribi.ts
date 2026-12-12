import { RL_MIN, rlFee, rlProduct, rlQtyText, rlShort, rlZone } from '~/utils/magazinribi'
import type { RlProduct } from '~/utils/magazinribi.data'

const KEY = 'rl-concept'

export interface RlLine {
  p: RlProduct
  n: number
  sum: number
}

// Корзина как у оригинала: товар → количество (кг дробью, шт. целыми), хранится только в браузере — это демо
export const useRlShop = () => {
  const cart = useState<Record<string, number>>('rl-cart', () => ({}))
  const zoneId = useState<string>('rl-zone', () => 'msk')
  const place = useState<string>('rl-place', () => 'Москва')
  const consent = useState<'' | 'yes' | 'no'>('rl-consent', () => '')
  const loaded = useState('rl-loaded', () => false)
  const toast = useState<{ text: string; id: number } | null>('rl-toast', () => null)

  const save = () => {
    if (!import.meta.client) return
    try {
      localStorage.setItem(KEY, JSON.stringify({ cart: cart.value, zone: zoneId.value, place: place.value, consent: consent.value }))
    } catch {
      /* приватный режим — живём без памяти */
    }
  }
  // Однократная загрузка: страница может позвать раньше оболочки
  const persist = () => {
    if (!import.meta.client || loaded.value) return
    loaded.value = true
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || '{}')
      if (s.cart && typeof s.cart === 'object') cart.value = { ...s.cart, ...cart.value }
      if (s.zone === 'msk' || s.zone === 'mo') zoneId.value = s.zone
      if (typeof s.place === 'string') place.value = s.place
      if (s.consent === 'yes' || s.consent === 'no') consent.value = s.consent
    } catch {
      /* битые данные — с чистого листа */
    }
  }

  const lines = computed<RlLine[]>(() =>
    Object.entries(cart.value).flatMap(([id, n]) => {
      const p = rlProduct(id)
      return p && n > 0 ? [{ p, n, sum: Math.round(p.price * n * 100) / 100 }] : []
    }),
  )
  const count = computed(() => lines.value.length)
  const total = computed(() => lines.value.reduce((s, l) => s + l.sum, 0))
  const zone = computed(() => rlZone(zoneId.value))
  const lack = computed(() => Math.max(0, RL_MIN - total.value))
  const fee = computed(() => rlFee(zone.value, total.value))
  const toFree = computed(() => Math.max(0, zone.value.free - total.value))

  const norm = (p: RlProduct, n: number) => (p.u === 'kg' ? Math.round(Math.min(99, n) * 10) / 10 : Math.round(Math.min(99, n)))
  const qtyOf = (id: string) => cart.value[id] ?? 0
  const set = (p: RlProduct, n: number) => {
    const next = { ...cart.value }
    const v = norm(p, n)
    if (v > 0) next[p.id] = v
    else delete next[p.id]
    cart.value = next
    save()
  }
  const say = (text: string) => {
    toast.value = { text, id: Date.now() }
  }
  const add = (p: RlProduct, n = 1) => {
    set(p, qtyOf(p.id) + n)
    say(`${rlShort(p.n.replace(/,?\s*1\s?кг\.?$/, ''), 60)} · ${rlQtyText(p, n)}`)
  }
  const clear = () => {
    cart.value = {}
    save()
  }
  const setPlace = (n: string, z: string) => {
    place.value = n
    zoneId.value = z
    save()
  }
  const setConsent = (v: 'yes' | 'no' | '') => {
    consent.value = v
    save()
  }

  return { cart, zoneId, zone, place, consent, toast, lines, count, total, lack, fee, toFree, persist, qtyOf, set, add, clear, setPlace, setConsent, say }
}

export const useRlUi = () => {
  const menu = useState('rl-menu', () => false)
  const catalog = useState('rl-catalog', () => false)
  const search = useState('rl-search', () => false)
  return { menu, catalog, search }
}
