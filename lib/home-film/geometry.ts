import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Кирпичики сцены. Ось Z смотрит вверх, у каждого предмета основание стоит на z = 0.
// Цвет лежит в вершинах: предметы одного материала склеиваются в один вызов отрисовки.

export type Point = [number, number, number]

/** Скруглённый прямоугольник против часовой стрелки, по (seg + 1) точек на угол. */
function outline(w: number, h: number, r: number, seg: number) {
  const radius = Math.max(0.0001, Math.min(r, w / 2 - 0.0001, h / 2 - 0.0001))
  const points: [number, number][] = []
  const corners = [[1, 1], [-1, 1], [-1, -1], [1, -1]] as const
  corners.forEach(([sx, sy], q) => {
    for (let i = 0; i <= seg; i++) {
      const a = (q + i / seg) * Math.PI / 2
      points.push([sx * (w / 2 - radius) + Math.cos(a) * radius, sy * (h / 2 - radius) + Math.sin(a) * radius])
    }
  })
  return points
}

function writeBox(out: Float32Array, w: number, h: number, d: number, r: number, bevel: number, seg: number, bevelSeg: number) {
  let at = 0
  const ring = (inset: number, z: number) => {
    for (const [x, y] of outline(w - 2 * inset, h - 2 * inset, r - inset, seg)) {
      out[at++] = x
      out[at++] = y
      out[at++] = z
    }
  }
  for (let i = 0; i <= bevelSeg; i++) {
    const a = i / bevelSeg * Math.PI / 2
    ring(bevel * (1 - Math.sin(a)), bevel * (1 - Math.cos(a)))
  }
  for (let i = 0; i <= bevelSeg; i++) {
    const a = i / bevelSeg * Math.PI / 2
    ring(bevel * (1 - Math.cos(a)), d - bevel * (1 - Math.sin(a)))
  }
  // Крышки — отдельные кольца: у них своя нормаль, поэтому плоскость остаётся плоской.
  ring(bevel, 0)
  ring(bevel, d)
}

/** Коробка со скруглёнными углами и фаской. */
export function roundedBox(w: number, h: number, d: number, r: number, bevel = Math.min(d * 0.45, r * 0.8, 0.05), seg = 4, bevelSeg = 2) {
  const n = 4 * (seg + 1)
  const rings = 2 * (bevelSeg + 1)
  const position = new Float32Array((rings + 2) * n * 3)
  const normal = new Float32Array(position.length)
  writeBox(position, w, h, d, r, bevel, seg, bevelSeg)

  let at = 0
  for (let k = 0; k < rings + 2; k++) {
    const a = (k % (bevelSeg + 1)) / bevelSeg * Math.PI / 2
    const [side, up] = k === rings
      ? [0, -1]
      : k === rings + 1
        ? [0, 1]
        : k <= bevelSeg
          ? [Math.sin(a), -Math.cos(a)]
          : [Math.cos(a), Math.sin(a)]
    for (let q = 0; q < 4; q++) {
      for (let i = 0; i <= seg; i++) {
        const dir = (q + i / seg) * Math.PI / 2
        normal[at++] = Math.cos(dir) * side
        normal[at++] = Math.sin(dir) * side
        normal[at++] = up
      }
    }
  }

  const index: number[] = []
  for (let k = 0; k < rings - 1; k++) {
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      index.push(k * n + i, k * n + j, (k + 1) * n + j, k * n + i, (k + 1) * n + j, (k + 1) * n + i)
    }
  }
  for (let i = 1; i < n - 1; i++) {
    index.push(rings * n, rings * n + i + 1, rings * n + i)
    index.push((rings + 1) * n, (rings + 1) * n + i, (rings + 1) * n + i + 1)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3))
  geometry.setAttribute('normal', new THREE.BufferAttribute(normal, 3))
  geometry.setIndex(index)
  return geometry
}

const PLATE = { bevel: 0.05, seg: 10, bevelSeg: 5 }

/** Пластина, которую можно плавно превратить из ноутбука в телефон: меняются только координаты. */
export function plate(w: number, h: number, d: number, r: number) {
  return roundedBox(w, h, d, r, PLATE.bevel, PLATE.seg, PLATE.bevelSeg)
}

export function reshapePlate(geometry: THREE.BufferGeometry, w: number, h: number, d: number, r: number) {
  const position = geometry.getAttribute('position') as THREE.BufferAttribute
  writeBox(position.array as Float32Array, w, h, d, r, PLATE.bevel, PLATE.seg, PLATE.bevelSeg)
  position.needsUpdate = true
}

const FACE_SEG = 10

/** Плоскость экрана со скруглёнными углами; картинка растянута на весь прямоугольник. */
export function face(w: number, h: number, r: number) {
  const n = 4 * (FACE_SEG + 1)
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3))
  geometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2))
  geometry.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3).map((_, i) => (i % 3 === 2 ? 1 : 0)), 3))
  const index: number[] = []
  for (let i = 1; i < n - 1; i++)
    index.push(0, i, i + 1)
  geometry.setIndex(index)
  reshapeFace(geometry, w, h, r)
  return geometry
}

export function reshapeFace(geometry: THREE.BufferGeometry, w: number, h: number, r: number) {
  const position = geometry.getAttribute('position') as THREE.BufferAttribute
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute
  outline(w, h, r, FACE_SEG).forEach(([x, y], i) => {
    position.setXYZ(i, x, y, 0)
    uv.setXY(i, x / w + 0.5, y / h + 0.5)
  })
  position.needsUpdate = true
  uv.needsUpdate = true
}

export function cylinder(r: number, d: number, segments = 32) {
  return new THREE.CylinderGeometry(r, r, d, segments).rotateX(Math.PI / 2).translate(0, 0, d / 2)
}

export function lathe(profile: [number, number][], segments = 64) {
  return new THREE.LatheGeometry(profile.map(([r, z]) => new THREE.Vector2(r, z)), segments).rotateX(Math.PI / 2)
}

/** Трубка по ломаной. */
export function wire(points: Point[], r: number) {
  const path = new THREE.CurvePath<THREE.Vector3>()
  for (let i = 1; i < points.length; i++)
    path.add(new THREE.LineCurve3(new THREE.Vector3(...points[i - 1]!), new THREE.Vector3(...points[i]!)))
  return new THREE.TubeGeometry(path, Math.max(points.length * 3, 12), r, 6)
}

/** Дуга кольца в плоскости XY. */
export function arc(radius: number, r: number, from: number, length: number) {
  return new THREE.TorusGeometry(radius, r, 10, 48, length).rotateZ(from)
}

export function paint(geometry: THREE.BufferGeometry, color: string, at: Point = [0, 0, 0]) {
  const { r, g, b } = new THREE.Color(color)
  const count = geometry.getAttribute('position').count
  const colors = new Float32Array(count * 3)
  for (let i = 0; i < count; i++)
    colors.set([r, g, b], i * 3)
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  geometry.deleteAttribute('uv')
  return geometry.translate(...at)
}

export function merge(parts: THREE.BufferGeometry[]) {
  const geometry = mergeGeometries(parts)
  parts.forEach(part => part.dispose())
  return geometry
}
