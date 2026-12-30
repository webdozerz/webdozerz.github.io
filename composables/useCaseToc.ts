// Содержание кейса: активен последний раздел, чей заголовок прошёл верхнюю треть экрана.
// Раздел «Что сделали» продолжается парами скриншотов, поэтому смотрим на начала разделов, а не на их видимость.
export function useCaseToc(toc: { id: string, label: string }[]) {
  const ui = useHomeUi()
  const active = ref(toc[0].id)

  // После клика по пункту держим его подсвеченным, пока идёт плавная прокрутка:
  // короткие последние разделы иначе подсветились бы соседним.
  let lockUntil = 0

  function pick(id: string) {
    active.value = id
    lockUntil = Date.now() + 1000
  }

  // Меньше десятка замеров на событие — дёшево, считаем прямо в обработчике прокрутки.
  function updateActive() {
    if (Date.now() < lockUntil)
      return
    const line = window.innerHeight * 0.3
    let current = toc[0].id
    for (const item of toc) {
      const el = document.getElementById(item.id)
      if (el && el.getBoundingClientRect().top <= line)
        current = item.id
    }
    // У низа страницы последний раздел может не дойти до линии — подсвечиваем его.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4)
      current = toc[toc.length - 1].id
    active.value = current
  }

  onMounted(() => {
    ui.syncTheme()
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', updateActive)
    window.removeEventListener('resize', updateActive)
  })

  return { active, pick }
}
