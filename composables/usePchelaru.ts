import { klProduct } from '~/utils/pchelaru'
import type { KlProduct } from '~/utils/pchelaru'

const KEY = 'kl-concept'
export interface KlLine {
  key: string
  p: KlProduct
  opt: string
  price: number
  n: number
}

// Корзина магазина: «товар|вариант» → количество. Хранится только в браузере, это демо
export const useKlCart = () => {
  const cart = useState<Record<string, number>>('kl-cart', () => ({}))
  const loaded = useState('kl-loaded', () => false)
  const toast = useState<{ text: string; id: number } | null>('kl-toast', () => null)

  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(cart.value))
    } catch {
      /* приватный режим */
    }
  }
  const persist = () => {
    if (!import.meta.client || loaded.value) return
    loaded.value = true
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || '{}')
      if (s && typeof s === 'object') cart.value = { ...s, ...cart.value }
    } catch {
      /* битые данные */
    }
  }
  const lines = computed<KlLine[]>(() =>
    Object.entries(cart.value).flatMap(([key, n]) => {
      const [id, i] = key.split('|')
      const p = klProduct(id)
      if (!p || !(n > 0)) return []
      const o = p.opts?.[Number(i)]
      return [{ key, p, opt: o?.n ?? (p.mark ? ['немеченая', 'меченая'][Number(i)] ?? '' : ''), price: o?.price ?? p.price, n }]
    }),
  )
  const count = computed(() => lines.value.reduce((s, l) => s + l.n, 0))
  const total = computed(() => lines.value.reduce((s, l) => s + l.price * l.n, 0))
  const set = (key: string, n: number) => {
    const next = { ...cart.value }
    if (n > 0) next[key] = Math.min(999, Math.round(n))
    else delete next[key]
    cart.value = next
    save()
  }
  const add = (p: KlProduct, i = 0, n = 1) => {
    const key = `${p.id}|${i}`
    set(key, (cart.value[key] ?? 0) + n)
    toast.value = { text: `${p.n}: добавлено в корзину`, id: Date.now() }
  }
  const clear = () => {
    cart.value = {}
    save()
  }
  return { lines, count, total, set, add, clear, persist, toast }
}
