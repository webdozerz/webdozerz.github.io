import type { Ref } from 'vue'

// Поэкранная прокрутка фильма: один жест — один экран. Источник правды — обычный scrollY,
// поэтому полоса прокрутки, якоря и поиск по странице работают как всегда.
// Мышь и трекпад перехватываем только внутри фильма; на тач-экранах то же делает CSS scroll-snap.

const STEP_MS = 1300
const GESTURE_GAP = 160 // пауза между событиями колеса, после которой это уже новый жест

export function useFilmScroll(root: Ref<HTMLElement | undefined>, count: number, options: {
  blocked: () => boolean
  onProgress: (progress: number, animating: boolean) => void
}) {
  const last = count - 1
  let top = 0
  let size = 1
  let raf = 0
  let animating = false
  let reduced = false
  let touching = false
  let lastWheel = 0
  let lastDelta = 0
  let gestureUsed = false
  let gestureFromBelow = false
  let settleTimer: ReturnType<typeof setTimeout> | undefined
  let resizeObserver: ResizeObserver | undefined

  const progress = () => (window.scrollY - top) / size

  function measure() {
    const el = root.value
    if (!el)
      return
    top = el.getBoundingClientRect().top + window.scrollY
    size = el.offsetHeight / count
    onScroll()
  }

  function stop() {
    cancelAnimationFrame(raf)
    animating = false
  }

  function goTo(step: number) {
    const target = Math.max(0, Math.min(last, step))
    const to = Math.round(top + target * size)
    stop()
    document.documentElement.classList.remove('film-snap')
    if (reduced) {
      window.scrollTo({ top: to, behavior: 'instant' })
      return
    }
    const from = window.scrollY
    const distance = Math.abs(to - from) / size
    if (distance < 0.002)
      return
    const duration = distance <= 1 ? STEP_MS * Math.sqrt(distance) : STEP_MS + (distance - 1) * 450
    let start = 0
    animating = true
    const tick = (now: number) => {
      start ||= now
      const x = Math.min(1, (now - start) / duration)
      const eased = x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2
      window.scrollTo({ top: from + (to - from) * eased, behavior: 'instant' })
      if (x < 1)
        raf = requestAnimationFrame(tick)
      else
        animating = false
    }
    raf = requestAnimationFrame(tick)
  }

  function step(direction: 1 | -1) {
    const p = progress()
    goTo(direction > 0 ? Math.floor(p + 0.02) + 1 : Math.ceil(p - 0.02) - 1)
  }

  function onWheel(event: WheelEvent) {
    if (event.ctrlKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY) || options.blocked())
      return
    const now = performance.now()
    const delta = Math.abs(event.deltaY)
    const p = progress()
    // Инерция трекпада затухает; заметный рост скорости после анимации — новый жест.
    if (now - lastWheel > GESTURE_GAP || (gestureUsed && !animating && delta > lastDelta * 1.6 && delta > 12)) {
      gestureUsed = false
      gestureFromBelow = p > last + 0.02
    }
    lastWheel = now
    lastDelta = delta

    if (animating || (gestureUsed && p <= last + 0.02)) {
      event.preventDefault()
      return
    }
    const direction = event.deltaY > 0 ? 1 : -1
    // За пределами фильма прокрутка обычная.
    if (p > last + 0.02 || (direction > 0 && p >= last - 0.02) || (direction < 0 && p <= 0.002))
      return
    event.preventDefault()
    gestureUsed = true
    if (gestureFromBelow)
      goTo(last)
    else
      step(direction)
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || options.blocked())
      return
    const target = event.target as HTMLElement
    if (target.closest('input, textarea, select, [contenteditable]'))
      return
    if (event.key === ' ' && target.closest('a, button'))
      return
    const down = event.key === 'ArrowDown' || event.key === 'PageDown' || (event.key === ' ' && !event.shiftKey)
    const up = event.key === 'ArrowUp' || event.key === 'PageUp' || (event.key === ' ' && event.shiftKey)
    if (!down && !up)
      return
    const p = progress()
    if (p > last + 0.02 || (down && p >= last - 0.02) || (up && p <= 0.002))
      return
    event.preventDefault()
    if (!animating)
      step(down ? 1 : -1)
  }

  function onScroll() {
    const p = progress()
    options.onProgress(Math.max(0, Math.min(last, p)), animating)
    if (reduced)
      return
    settle()
  }

  // Остановились между экранами (потянули полосу прокрутки, вернулись снизу) — мягко доводим до ближайшего.
  function settle() {
    clearTimeout(settleTimer)
    const p = progress()
    if (animating || touching || p <= 0 || p >= last)
      return
    settleTimer = setTimeout(() => !animating && !touching && !options.blocked() && goTo(Math.round(progress())), 450)
  }

  // Прилипание включаем только на время жеста: иначе оно перехватывало бы переходы по ссылкам к разделам ниже.
  function onTouchStart() {
    touching = true
    stop()
    // С последнего экрана страница листается свободно: ниже прилипать не к чему.
    document.documentElement.classList.toggle('film-snap', progress() < last - 0.05 && !options.blocked())
  }

  function onTouchEnd(event: TouchEvent) {
    touching = event.touches.length > 0
    settle()
  }

  onMounted(() => {
    reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    measure()
    resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(root.value!)
    window.addEventListener('scroll', onScroll, { passive: true })
    if (!reduced) {
      window.addEventListener('wheel', onWheel, { passive: false })
      window.addEventListener('keydown', onKeydown)
      window.addEventListener('touchstart', onTouchStart, { passive: true })
      window.addEventListener('touchend', onTouchEnd, { passive: true })
      window.addEventListener('touchcancel', onTouchEnd, { passive: true })
    }
  })

  onBeforeUnmount(() => {
    stop()
    clearTimeout(settleTimer)
    resizeObserver?.disconnect()
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('wheel', onWheel)
    window.removeEventListener('keydown', onKeydown)
    window.removeEventListener('touchstart', onTouchStart)
    window.removeEventListener('touchend', onTouchEnd)
    window.removeEventListener('touchcancel', onTouchEnd)
    document.documentElement.classList.remove('film-snap')
  })

  return { goTo }
}
