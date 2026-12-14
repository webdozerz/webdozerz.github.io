import { mgProduct, mgShort } from '~/utils/mbgreen'
import type { MgProduct } from '~/utils/mbgreen.data'

const KEY = 'mg-concept'

export interface MgLine {
  p: MgProduct
  n: number
  sum: number
}

// Корзина, сравнение и «вход» как у оригинала (OpenCart): хранятся только в браузере — это демо
export const useMgShop = () => {
  const cart = useState<Record<string, number>>('mg-cart', () => ({}))
  const compare = useState<string[]>('mg-compare', () => [])
  const user = useState<{ name: string; email: string } | null>('mg-user', () => null)
  const coupon = useState<string>('mg-coupon', () => '')
  const loaded = useState('mg-loaded', () => false)
  const toast = useState<{ text: string; id: number; to?: string } | null>('mg-toast', () => null)

  const save = () => {
    if (!import.meta.client) return
    try {
      localStorage.setItem(KEY, JSON.stringify({ cart: cart.value, compare: compare.value, user: user.value }))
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
      if (s.cart && typeof s.cart === 'object') {
        const c: Record<string, number> = {}
        for (const [id, n] of Object.entries(s.cart)) if (mgProduct(id) && typeof n === 'number' && n > 0) c[id] = Math.min(999, Math.round(n))
        cart.value = { ...c, ...cart.value }
      }
      if (Array.isArray(s.compare)) compare.value = [...new Set([...s.compare.filter((id: string) => mgProduct(id)), ...compare.value])].slice(0, 6)
      if (s.user && typeof s.user.email === 'string') user.value = { name: String(s.user.name || ''), email: s.user.email }
    } catch {
      /* битые данные — с чистого листа */
    }
  }

  const lines = computed<MgLine[]>(() =>
    Object.entries(cart.value).flatMap(([id, n]) => {
      const p = mgProduct(id)
      return p && n > 0 ? [{ p, n, sum: p.price * n }] : []
    }),
  )
  const count = computed(() => lines.value.reduce((s, l) => s + l.n, 0))
  const total = computed(() => lines.value.reduce((s, l) => s + l.sum, 0))

  const qtyOf = (id: string) => cart.value[id] ?? 0
  const set = (p: MgProduct, n: number) => {
    const next = { ...cart.value }
    const v = Math.max(0, Math.min(999, Math.round(n)))
    if (v > 0) next[p.id] = v
    else delete next[p.id]
    cart.value = next
    save()
  }
  const say = (text: string, to?: string) => {
    toast.value = { text, id: Date.now(), to }
  }
  const add = (p: MgProduct, n = 1) => {
    set(p, qtyOf(p.id) + n)
    say(`${mgShort(p.n, 52)} · ${n} шт.`, 'cart')
  }
  const clear = () => {
    cart.value = {}
    save()
  }
  const inCompare = (id: string) => compare.value.includes(id)
  const toggleCompare = (p: MgProduct) => {
    if (inCompare(p.id)) compare.value = compare.value.filter((x) => x !== p.id)
    else {
      compare.value = [...compare.value, p.id].slice(-6)
      say(`${mgShort(p.n, 52)} — в сравнении`, 'compare')
    }
    save()
  }
  const login = (name: string, email: string) => {
    user.value = { name, email }
    save()
  }
  const logout = () => {
    user.value = null
    save()
  }

  return { cart, compare, user, coupon, toast, lines, count, total, persist, qtyOf, set, add, clear, inCompare, toggleCompare, login, logout, say }
}

export const useMgUi = () => {
  const menu = useState('mg-menu', () => false)
  const catalog = useState('mg-catalog', () => false)
  const search = useState('mg-search', () => false)
  const call = useState<'' | 'call' | 'sale'>('mg-call', () => '')
  return { menu, catalog, search, call }
}

// Доставка, выбранная в корзине, — оформление заказа берёт её же
export const useMgShip = () =>
  useState('mg-ship', () => ({ method: 'moscow' as 'pickup' | 'moscow' | 'tk', km: 0, lift: 'none' as 'none' | 'lift' | 'stairs', floor: 1 }))
