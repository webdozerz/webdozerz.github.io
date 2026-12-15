<script lang="ts" setup>
// План кухни сверху в масштабе: стены по «Размер по задней стенке 1/2/3» из параметров проекта, шкафы глубиной 600 мм вдоль стен
const props = defineProps<{ walls: number[]; shape: string }>()
const D = 600
const fmt = (n: number) => n.toLocaleString('ru-RU')

const plan = computed(() => {
  const w = props.walls.filter((x) => x > 0)
  const [a = 2400, b = 0, c = 0] = w
  const runs: { x: number; y: number; w: number; h: number }[] = []
  const wallsL: string[] = []
  const dims: { x: number; y: number; t: string; v?: boolean }[] = []
  let maxX = 0
  let maxY = 0
  const shape = props.shape === 'Островная' ? 'island' : w.length >= 3 || props.shape === 'П-образная' ? 'u' : w.length === 2 || props.shape === 'Угловая' ? 'l' : 'line'
  if (shape === 'u') {
    const top = b || a
    runs.push({ x: 0, y: 0, w: D, h: a }, { x: 0, y: 0, w: top, h: D }, { x: top - D, y: 0, w: D, h: c || a })
    wallsL.push(`M0 ${a} V0 H${top} V${c || a}`)
    dims.push({ x: -1, y: a / 2, t: fmt(a), v: true }, { x: top / 2, y: -1, t: fmt(top) }, { x: top + 1, y: (c || a) / 2, t: fmt(c || a), v: true })
    maxX = top
    maxY = Math.max(a, c || a)
  } else if (shape === 'l') {
    runs.push({ x: 0, y: 0, w: a, h: D }, { x: 0, y: 0, w: D, h: b })
    wallsL.push(`M${a} 0 H0 V${b}`)
    dims.push({ x: a / 2, y: -1, t: fmt(a) }, { x: -1, y: b / 2, t: fmt(b), v: true })
    maxX = a
    maxY = b
  } else if (shape === 'island') {
    const isl = b || 1200
    runs.push({ x: 0, y: 0, w: a, h: D }, { x: (a - isl) / 2, y: D + 1100, w: isl, h: 900 })
    wallsL.push(`M0 0 H${a}`)
    dims.push({ x: a / 2, y: -1, t: fmt(a) }, { x: a / 2, y: D + 1100 + 900 + 1, t: fmt(isl) })
    maxX = a
    maxY = D + 2000
  } else {
    runs.push({ x: 0, y: 0, w: a, h: D })
    wallsL.push(`M0 0 H${a}`)
    dims.push({ x: a / 2, y: -1, t: fmt(a) })
    maxX = a
    maxY = D
  }
  const ext = Math.max(maxX, maxY, 1800)
  const fs = ext / 11
  const pad = fs * 1.9
  // подписи: -1 / max+1 — «снаружи стены»
  const lab = dims.map((d) => ({
    x: d.x === -1 ? -pad * 0.55 : d.x > maxX ? maxX + pad * 0.55 : d.x,
    y: d.y === -1 ? -pad * 0.45 : d.y > maxY ? maxY + pad * 0.62 : d.y,
    t: d.t,
    v: d.v,
  }))
  return { runs, wallsL, lab, fs, view: `${-pad} ${-pad} ${maxX + pad * 2} ${maxY + pad * 2}`, sw: ext / 90 }
})
</script>

<template>
  <svg class="dn-plan" :viewBox="plan.view" role="img" :aria-label="`План сверху: ${walls.join(' × ')} мм`">
    <rect v-for="(r, i) in plan.runs" :key="i" :x="r.x" :y="r.y" :width="r.w" :height="r.h" class="dn-plan__run" :stroke-width="plan.sw / 2.4" />
    <path v-for="(p, i) in plan.wallsL" :key="`w${i}`" :d="p" class="dn-plan__wall" :stroke-width="plan.sw" />
    <text
      v-for="(l, i) in plan.lab"
      :key="`t${i}`"
      :x="l.x"
      :y="l.y"
      :font-size="plan.fs"
      text-anchor="middle"
      dominant-baseline="middle"
      class="dn-plan__dim"
      :transform="l.v ? `rotate(-90 ${l.x} ${l.y})` : undefined"
    >
      {{ l.t }}
    </text>
  </svg>
</template>
