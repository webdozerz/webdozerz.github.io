import { pzCities, pzProduct } from '~/utils/svoyapaseka'
import type { PzProduct } from '~/utils/svoyapaseka'

const KEY = 'pz-concept'
export interface PzLine {
  key: string
  p: PzProduct
  opt: string
  price: number
  n: number
}
type Dialog = { kind: 'city' } | { kind: 'quick' | 'ask' | 'one'; id: string; i: number } | { kind: 'one'; id: ''; i: 0 }

// Корзина, избранное, сравнение, «вы смотрели» и город. Всё хранится только в браузере, это демо
export const usePz = () => {
  const cart = useState<Record<string, number>>('pz-cart', () => ({}))
  const fav = useState<string[]>('pz-fav', () => [])
  const cmp = useState<string[]>('pz-cmp', () => [])
  const seen = useState<string[]>('pz-seen', () => [])
  const city = useState('pz-city', () => 'Москва')
  const loaded = useState('pz-loaded', () => false)
  const toast = useState<{ text: string; to?: string; id: number } | null>('pz-toast', () => null)
  const dialog = useState<Dialog | null>('pz-dialog', () => null)

  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ cart: cart.value, fav: fav.value, cmp: cmp.value, seen: seen.value, city: city.value }))
    } catch {
      /* приватный режим */
    }
  }
  const ids = (x: unknown) => (Array.isArray(x) ? x.filter((i) => typeof i === 'string' && pzProduct(i)) : [])
  const persist = () => {
    if (!import.meta.client || loaded.value) return
    loaded.value = true
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || '{}')
      cart.value = { ...(s.cart ?? {}), ...cart.value }
      fav.value = ids(s.fav)
      cmp.value = ids(s.cmp)
      seen.value = [...new Set([...seen.value, ...ids(s.seen)])].slice(0, 8)
      if (pzCities.includes(s.city)) city.value = s.city
    } catch {
      /* битые данные */
    }
  }
  const lines = computed<PzLine[]>(() =>
    Object.entries(cart.value).flatMap(([key, n]) => {
      const [id, i] = key.split('|')
      const p = pzProduct(id)
      const v = p?.v[Number(i)]
      return p && v && v.price && n > 0 ? [{ key, p, opt: v.n, price: v.price, n }] : []
    }),
  )
  const count = computed(() => lines.value.reduce((s, l) => s + l.n, 0))
  const total = computed(() => lines.value.reduce((s, l) => s + l.price * l.n, 0))
  const say = (text: string, to?: string) => (toast.value = { text, to, id: Date.now() })
  const set = (key: string, n: number) => {
    const rest = Object.entries(cart.value).filter(([k]) => k !== key || n > 0)
    cart.value = { ...Object.fromEntries(rest), ...(n > 0 ? { [key]: Math.min(99, Math.round(n)) } : {}) }
    save()
  }
  const add = (p: PzProduct, i = 0, n = 1) => {
    const key = `${p.id}|${i}`
    set(key, (cart.value[key] ?? 0) + n)
    say(`${p.n}${p.v[i].n ? `, ${p.v[i].n}` : ''}: в корзине`, '/cart')
  }
  const clear = () => {
    cart.value = {}
    save()
  }
  const flip = (list: Ref<string[]>, id: string) => {
    const on = !list.value.includes(id)
    list.value = on ? [id, ...list.value] : list.value.filter((x) => x !== id)
    save()
    return on
  }
  const toggleFav = (id: string) => flip(fav, id) && say('Добавлено в список желаний', '/favorites')
  const toggleCmp = (id: string) => flip(cmp, id) && say('Добавлено к сравнению', '/compare')
  const look = (id: string) => {
    persist() // страница монтируется раньше оболочки: без этого запись затёрла бы сохранённую корзину
    seen.value = [id, ...seen.value.filter((x) => x !== id)].slice(0, 8)
    save()
  }
  const setCity = (c: string) => {
    city.value = c
    save()
  }
  return { cart, lines, count, total, set, add, clear, fav, cmp, seen, toggleFav, toggleCmp, look, city, setCity, persist, toast, say, dialog }
}
