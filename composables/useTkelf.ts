import { efDesigns, efWhList, type EfDesign } from '~/utils/tkelf'

const KEY = 'ef-concept'

// Выбранный склад — один на весь сайт (у оригинала выбор склада на каждой странице коллекции с перезагрузкой).
// Хранится только в браузере: это демо.
export const useEfStock = () => {
  const wh = useState<string>('ef-wh', () => 'Москва')
  const loaded = useState('ef-loaded', () => false)
  const persist = () => {
    if (!import.meta.client || loaded.value) return
    loaded.value = true
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || '{}')
      if (typeof s.wh === 'string' && efWhList.some((w) => w.id === s.wh)) wh.value = s.wh
    } catch {
      /* приватный режим */
    }
  }
  const setWh = (id: string) => {
    wh.value = id
    if (!import.meta.client) return
    try {
      localStorage.setItem(KEY, JSON.stringify({ wh: id }))
    } catch {
      /* приватный режим */
    }
  }
  return { wh, persist, setWh }
}

// Окна: просмотр дизайна, выбор склада, меню, поиск
export const useEfUi = () => {
  const view = useState<{ list: string[]; id: string } | null>('ef-view', () => null)
  const whPick = useState('ef-whpick', () => false)
  const menu = useState('ef-menu', () => false)
  const search = useState('ef-search', () => false)
  const openDesign = (id: string, list?: string[]) => {
    view.value = { id, list: list?.length ? list : [id] }
  }
  const viewed = computed<EfDesign | null>(() => (view.value ? (efDesigns.find((d) => d.id === view.value!.id) ?? null) : null))
  return { view, viewed, whPick, menu, search, openDesign }
}
