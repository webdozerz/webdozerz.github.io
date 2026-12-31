import * as THREE from 'three'
import { arc, cylinder, face, lathe, merge, paint, plate, type Point, reshapeFace, reshapePlate, roundedBox, wire } from './geometry'

// Сцена главной: один предмет проходит пять экранов. t = 0..4 — положение прокрутки, time — секунды для жизни в покое.
// Камера смотрит вдоль +Y, ось Z — вверх. Модели строятся кодом, поэтому грузятся только картинки экранов.

export const FILM_ASPECT = 1.2 // пропорции рамки, под которую поставлена камера

export interface FilmTextures { term: THREE.Texture, phone: THREE.Texture, mob: THREE.Texture, site1: THREE.Texture, site2: THREE.Texture }

const COLOR = {
  metal: '#aeb5c4',
  dark: '#4a5160',
  pcb: '#1d2438',
  panel: '#3c4456',
  white: '#eef0f5',
  grey: '#8b93a3',
  accent: '#5f7bff',
  node: '#8fa4ff',
  up: '#25b877',
  down: '#e5554e',
  gold: '#d8a441',
}

const { sin, cos, PI, min, max } = Math
const clamp = (x: number) => max(0, min(1, x))
const smooth = (x: number) => {
  const u = clamp(x)
  return u * u * (3 - 2 * u)
}
const seg = (t: number, a: number, b: number) => smooth((t - a) / (b - a))
const mix = (a: number, b: number, x: number) => a + (b - a) * x
const rad = (deg: number) => deg * PI / 180
/** Появление с лёгким перелётом. */
const pop = (t: number, a: number, b: number) => {
  if (t <= a)
    return 0
  const u = clamp((t - a) / (b - a)) - 1
  return 1 + 2.2 * u ** 3 + 1.2 * u * u
}

// Поза предмета на каждом экране: x, y, z, наклон, вращение, поворот к зрителю, масштаб.
const POSE = [
  [0.05, 0, -0.45, 56, -26, 6, 1.12],
  [0, 0.5, -2.15, 25, -36, 0, 0.92],
  [0, 0.4, -1.75, 20, 24, 0, 1.1],
  [0.05, 0, 0, 80, 0, -24, 1.04],
  [2.55, -2.6, -0.95, 82, 0, -20, 0.6],
] as const
const GAP = [0.36, 1.62, 0, 0, 0]
const LAPTOP = { w: 6.4, h: 4, r: 0.34 }
const PHONE = { w: 2.9, h: 5.99, r: 0.46 }
const THICKNESS = [0.2, 0.13, 0.13, 0.14]

const X = new THREE.Vector3(1, 0, 0)
const Z = new THREE.Vector3(0, 0, 1)
const q1 = new THREE.Quaternion()
const q2 = new THREE.Quaternion()

/** Поворот Rz(yaw) · Rx(tilt) · Rz(spin). */
function turn(target: THREE.Quaternion, yaw: number, tilt: number, spin = 0) {
  return target.setFromAxisAngle(Z, rad(yaw)).multiply(q1.setFromAxisAngle(X, rad(tilt))).multiply(q2.setFromAxisAngle(Z, rad(spin)))
}

function setScale(object: THREE.Object3D, scale: number) {
  object.visible = scale > 0.002
  object.scale.setScalar(max(scale, 0.001))
}

/** Студийный свет для отражений: светящиеся прямоугольники вокруг предмета. */
export function createStudio() {
  const studio = new THREE.Scene()
  studio.background = new THREE.Color(0.1, 0.12, 0.2)
  const light = (at: Point, w: number, h: number, power: number, color: [number, number, number]) => {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(...color).multiplyScalar(power), side: THREE.DoubleSide })
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material)
    panel.position.set(...at)
    panel.up.set(0, 0, 1)
    panel.lookAt(0, 0, 0)
    studio.add(panel)
  }
  light([-7, -7, 10], 6, 6, 9, [1, 0.97, 0.92])
  light([9, -8, 2], 5, 8, 3, [0.75, 0.82, 1])
  light([5, 9, 6], 9, 6, 7, [0.5, 0.6, 1])
  light([-9, 5, -3], 6, 6, 4, [0.62, 0.5, 1])
  light([-3, -13, -1], 7, 4, 1.6, [0.95, 0.96, 1])
  return studio
}

export function createFilmScene(textures: FilmTextures, environment: THREE.Texture) {
  const scene = new THREE.Scene()
  scene.environment = environment
  scene.environmentIntensity = 0.85
  const world = new THREE.Group()
  scene.add(world)

  const camera = new THREE.PerspectiveCamera(rad(1), FILM_ASPECT, 4, 60)
  camera.fov = 2 * Math.atan(18 / 60 / FILM_ASPECT) * 180 / PI // объектив 60 мм
  camera.up.set(0, 0, 1)
  camera.position.set(0, -18, 0)
  camera.lookAt(0, 0, 0)
  camera.updateProjectionMatrix()

  const sun = new THREE.DirectionalLight('#fff5e8', 2.1)
  sun.position.set(-7, -7, 12)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.bias = -0.0006
  sun.shadow.normalBias = 0.03
  sun.shadow.radius = 3
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 4, far: 28 })
  const rim = new THREE.DirectionalLight('#8f9dff', 1.5)
  rim.position.set(6, 9, 5)
  scene.add(sun, rim)

  // Материалы. Их мало специально: каждый — отдельная программа для видеокарты.
  const matte = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.08 })
  const metal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 1 })
  const lit = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3 })
  // Яркие детали слегка светятся своим же цветом.
  lit.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += vColor.rgb * 0.42;')
  }
  const line = new THREE.MeshBasicMaterial({ color: '#8da2ff' })

  const mesh = (geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D, shadow = true) => {
    const object = new THREE.Mesh(geometry, material)
    object.castShadow = shadow
    object.receiveShadow = shadow
    parent.add(object)
    return object
  }
  const group = (parent: THREE.Object3D, at: Point = [0, 0, 0]) => {
    const object = new THREE.Group()
    object.position.set(...at)
    parent.add(object)
    return object
  }

  // --- четыре слоя устройства
  const rig = group(world)
  const layers = THICKNESS.map(() => group(rig))
  const plateMaterials = [
    new THREE.MeshStandardMaterial({ color: COLOR.pcb, metalness: 0.3, roughness: 0.42, emissive: '#4058d8' }),
    new THREE.MeshStandardMaterial({ color: COLOR.dark, metalness: 0.7, roughness: 0.4, emissive: '#4058d8' }),
    new THREE.MeshStandardMaterial({ color: COLOR.panel, metalness: 0.1, roughness: 0.45, emissive: '#4058d8' }),
    new THREE.MeshStandardMaterial({ color: COLOR.metal, metalness: 1, roughness: 0.3 }),
  ]
  const plates = layers.map((layer, i) => {
    const object = mesh(plate(LAPTOP.w, LAPTOP.h, THICKNESS[i]!, LAPTOP.r), plateMaterials[i]!, layer)
    object.frustumCulled = false
    return object
  })

  const screenMaterial = (map: THREE.Texture) => new THREE.MeshPhysicalMaterial({ color: '#050608', roughness: 0.4, specularIntensity: 0.3, emissive: '#ffffff', emissiveMap: map, envMapIntensity: 0.5 })
  const screen = screenMaterial(textures.term)
  const nextScreen = screenMaterial(textures.mob)
  nextScreen.transparent = true
  const screenGeometry = face(6, 3.6, 0.2)
  const screenMesh = mesh(screenGeometry, screen, layers[3]!, false)
  screenMesh.receiveShadow = true
  screenMesh.position.z = THICKNESS[3]! + 0.004
  const nextMesh = mesh(screenGeometry, nextScreen, layers[3]!, false)
  nextMesh.position.z = THICKNESS[3]! + 0.01
  screenMesh.frustumCulled = nextMesh.frustumCulled = false

  const inner = [0, 1, 2].map(i => group(layers[i]!, [0, 0, THICKNESS[i]!]))

  // слой 0: API и realtime — плата с дорожками
  {
    const body: THREE.BufferGeometry[] = []
    const pins: THREE.BufferGeometry[] = []
    const traces: THREE.BufferGeometry[] = []
    const chip = (w: number, h: number, x: number, y: number, d = 0.16) => {
      body.push(paint(roundedBox(w, h, d, 0.06), COLOR.dark, [x, y, 0]))
      for (const s of [-1, 1]) {
        for (let i = 0; i < Math.floor(w / 0.16); i++)
          pins.push(paint(roundedBox(0.05, 0.1, 0.05, 0.01, 0.008, 1, 1), COLOR.gold, [x - w / 2 + 0.12 + i * 0.16, y + s * (h / 2 + 0.04), 0]))
      }
    }
    chip(1.3, 1.3, 0, 0, 0.22)
    chip(0.9, 0.6, -2.2, 1.05)
    chip(0.8, 0.7, 2.2, 1)
    chip(1, 0.55, -2.1, -1.05)
    chip(0.9, 0.5, 2.1, -1.1)
    for (let i = 0; i < 7; i++) {
      const o = -0.48 + i * 0.16
      for (const s of [-1, 1]) {
        const x = s * (1.35 + Math.abs(o))
        const y = (i > 3 ? 1 : -1) + o * 0.5
        traces.push(wire([[s * 0.65, o, 0.02], [s * (1 + Math.abs(o) * 0.5), o, 0.02], [x, y, 0.02], [s * 2.95, y + (y > 0 ? 0.35 : -0.35) * (i % 2), 0.02]], 0.016))
        if (i % 2)
          traces.push(wire([[o, s * 0.65, 0.02], [o, s * 1.1, 0.02], [o * 2.2, s * 1.5, 0.02], [o * 2.2, s * 1.85, 0.02]], 0.016))
      }
    }
    mesh(merge(body), matte, inner[0]!)
    mesh(merge(pins), metal, inner[0]!, false)
    mesh(merge(traces), line, inner[0]!, false)
    mesh(paint(roundedBox(0.62, 0.62, 0.05, 0.06), COLOR.node, [0, 0, 0.22]), lit, inner[0]!, false)
  }

  const matrix = new THREE.Matrix4()
  const position = new THREE.Vector3()
  const scale = new THREE.Vector3()
  const upright = new THREE.Quaternion()
  const instances = (geometry: THREE.BufferGeometry, material: THREE.Material, colors: string[], parent: THREE.Object3D) => {
    const object = new THREE.InstancedMesh(geometry, material, colors.length)
    const color = new THREE.Color()
    colors.forEach((value, i) => object.setColorAt(i, color.set(value)))
    object.castShadow = object.receiveShadow = true
    object.frustumCulled = false
    object.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    parent.add(object)
    return object
  }
  const place = (object: THREE.InstancedMesh, i: number, x: number, y: number, z: number, sx: number, sy: number, sz: number) =>
    object.setMatrixAt(i, matrix.compose(position.set(x, y, z), upright, scale.set(sx, sy, sz)))

  // слой 1: состояние и данные — поле ячеек, по которому идёт волна
  const cells = Array.from({ length: 135 }, (_, n) => {
    const i = Math.floor(n / 9)
    const j = n % 9
    return { i, j, h: 0.1 + 0.42 * (0.5 + 0.5 * sin(i * 0.75 + j * 0.35)) * (0.5 + 0.5 * cos(j * 0.8 - i * 0.22)) }
  })
  const bright = cells.filter(cell => cell.h > 0.31)
  const quiet = cells.filter(cell => cell.h <= 0.31)
  const unitCell = () => paint(roundedBox(0.3, 0.3, 1, 0.06, 0.03, 3, 2), '#ffffff')
  const cellMeshes = [
    { list: bright, object: instances(unitCell(), lit, bright.map(c => (c.h > 0.4 ? COLOR.node : COLOR.accent)), inner[1]!) },
    { list: quiet, object: instances(unitCell(), matte, quiet.map(c => ((c.i * 7 + c.j * 3) % 5 ? COLOR.grey : COLOR.white)), inner[1]!) },
  ]

  // слой 2: UI-кит — объёмные компоненты
  type Part = [kind: 'matte' | 'lit', geometry: THREE.BufferGeometry]
  const box = (w: number, h: number, d: number, r: number, color: string, x = 0, y = 0, z = 0): Part =>
    [color === COLOR.accent || color === COLOR.up ? 'lit' : 'matte', paint(roundedBox(w, h, d, r), color, [x, y, z])]
  const knob = (r: number, d: number, x: number, z: number): Part => ['matte', paint(cylinder(r, d), COLOR.white, [x, 0, z])]
  const assemble = (parts: Part[], parent: THREE.Object3D, at: Point) => {
    const object = group(parent, at)
    for (const kind of ['matte', 'lit'] as const) {
      const list = parts.filter(part => part[0] === kind).map(part => part[1])
      if (list.length)
        mesh(merge(list), kind === 'lit' ? lit : matte, object)
    }
    return object
  }
  const kit = [
    assemble([box(1.55, 0.52, 0.2, 0.2, COLOR.accent), box(0.75, 0.1, 0.03, 0.04, COLOR.white, 0, 0, 0.2)], inner[2]!, [-2.1, 1.35, 0]),
    assemble([box(1.55, 0.52, 0.1, 0.2, COLOR.grey), box(0.7, 0.1, 0.03, 0.04, COLOR.white, 0, 0, 0.1)], inner[2]!, [-0.35, 1.35, 0]),
    assemble([box(0.95, 0.5, 0.12, 0.25, COLOR.up), knob(0.19, 0.16, 0.21, 0.1)], inner[2]!, [1.15, 1.35, 0]),
    assemble([box(0.95, 0.5, 0.12, 0.25, COLOR.dark), knob(0.19, 0.16, -0.21, 0.1)], inner[2]!, [2.35, 1.35, 0]),
    assemble([box(2.6, 0.12, 0.08, 0.06, COLOR.dark), box(1.5, 0.13, 0.1, 0.06, COLOR.accent, -0.55), knob(0.2, 0.24, 0.2, 0)], inner[2]!, [-1.55, 0.55, 0]),
    assemble([box(2.45, 0.56, 0.07, 0.12, COLOR.dark), box(1.1, 0.09, 0.03, 0.04, COLOR.grey, -0.5, 0, 0.07), box(0.03, 0.3, 0.05, 0.01, COLOR.accent, 0.15, 0, 0.07)], inner[2]!, [1.6, 0.5, 0]),
    assemble([
      box(2.6, 1.55, 0.1, 0.16, COLOR.dark),
      ...[0.45, 0.7, 0.55, 0.95, 1.2, 0.8].map((h, n) => box(0.26, h, 0.16, 0.06, n === 4 ? COLOR.accent : COLOR.grey, -0.95 + n * 0.38, -0.6 + h / 2, 0.1)),
    ], inner[2]!, [-1.55, -0.85, 0]),
    assemble([['lit', paint(arc(0.46, 0.085, 1.57, 4.6), COLOR.accent, [0, 0, 0.1])], ['matte', paint(arc(0.46, 0.05, 0, PI * 2), COLOR.dark, [0, 0, 0.05])]], inner[2]!, [0.85, -0.75, 0]),
    ...[0, 1, 2].map(n => assemble([box(0.36, 0.36, 0.12, 0.09, n < 2 ? COLOR.accent : COLOR.dark), box(0.8, 0.09, 0.03, 0.04, COLOR.grey, 0.72)], inner[2]!, [1.8, -0.3 - n * 0.55, 0])),
  ]

  // --- свечи, объёмы и стакан над экраном
  const chart = group(layers[3]!, [0, 0, THICKNESS[3]!])
  interface Bar { x: number, y: number, w: number, h: number, z: number, d: number, order: number, color: string, live: number }
  const bars: Bar[] = []
  const wicks: Bar[] = []
  {
    let seed = 11
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    let price = 1.1
    for (let i = 0; i < 21; i++) {
      const open = price
      price = max(0.55, min(3, price + (random() - 0.36) * 0.62))
      const low = min(open, price)
      const high = max(max(open, price), low + 0.09)
      const color = price >= open ? COLOR.up : COLOR.down
      const x = -2.72 + i * 0.272
      const below = 0.12 + random() * 0.12
      bars.push({ x, y: 0.55, w: 0.185, h: 0.185, z: low, d: high - low, order: i, color, live: 0 })
      wicks.push({ x, y: 0.55, w: 1, h: 1, z: low - below, d: high - low + below + 0.08 + random() * 0.35, order: i, color, live: 0 })
      bars.push({ x, y: -0.25, w: 0.185, h: 0.3, z: 0, d: 0.1 + random() * 0.36, order: i, color, live: 0.12 })
    }
    for (let i = 0; i < 12; i++) {
      for (const s of [-1, 1])
        bars.push({ x: s * (0.2 + i * 0.235), y: -1.25, w: 0.2, h: 0.3, z: 0, d: 0.1 + 0.052 * (i + 1) ** 1.05, order: 8 + i, color: s < 0 ? COLOR.up : COLOR.down, live: 0.2 })
    }
  }
  const barMesh = instances(paint(roundedBox(1, 1, 1, 0.16, 0.06, 3, 2), '#ffffff'), lit, bars.map(b => b.color), chart)
  const wickMesh = instances(paint(cylinder(0.018, 1, 8), '#ffffff'), lit, wicks.map(b => b.color), chart)

  // --- самолётик и плитки Mini App
  const plane = group(world)
  {
    const nose: Point = [0, 1.25, 0]
    const wing = (points: Point[], color: string) => {
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3))
      geometry.setIndex([0, 1, 2])
      geometry.computeVertexNormals()
      return paint(geometry, color)
    }
    const paper = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, side: THREE.DoubleSide, emissive: '#ffffff', emissiveIntensity: 0.12 })
    mesh(merge([
      wing([nose, [-1.05, -0.85, 0.22], [-0.13, -0.62, 0.02]], '#f4f7fb'),
      wing([nose, [0.13, -0.62, 0.02], [1.05, -0.85, 0.22]], '#f4f7fb'),
      wing([nose, [-0.13, -0.62, 0.02], [0, -0.78, -0.42]], '#8ec9f0'),
      wing([nose, [0, -0.78, -0.42], [0.13, -0.62, 0.02]], '#8ec9f0'),
    ]), paper, plane)
    plane.scale.setScalar(0.85)
  }
  const route = [[8, 6, -4], [4.5, -1, -3.8], [-1.5, -4.5, -2.2], [-3, -3.2, 0.6], [-1.6, -2.5, 2.75], [2.5, 0, 5.5], [8, 5, 9]].map(p => new THREE.Vector3(...p as Point))
  const flight = (u: number, target: THREE.Vector3) => {
    const at = max(0, min(5.999, u))
    const a = Math.floor(at)
    const x = at - a
    const [p0, p1, p2, p3] = [-1, 0, 1, 2].map(d => route[max(0, min(6, a + d))]!) as [THREE.Vector3, THREE.Vector3, THREE.Vector3, THREE.Vector3]
    const axis = (k: 'x' | 'y' | 'z') => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * x + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * x * x + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * x ** 3)
    return target.set(axis('x'), axis('y'), axis('z'))
  }
  // След: вся трасса — одна трубка, шейдер показывает только кусок за самолётиком.
  class Route extends THREE.Curve<THREE.Vector3> {
    override getPoint(t: number, target = new THREE.Vector3()) { return flight(t * 6, target) }
    override getPointAt(t: number, target?: THREE.Vector3) { return this.getPoint(t, target) }
    override getTangentAt(t: number, target?: THREE.Vector3) { return this.getTangent(t, target) }
  }
  const trailMaterial = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { head: { value: 0 }, color: { value: new THREE.Color('#2aabee') } },
    vertexShader: `varying float along;
      void main() { along = uv.x * 6.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform float head; uniform vec3 color; varying float along;
      void main() {
        float alpha = smoothstep(head - 1.4, head - 0.1, along) * step(along, head);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(color, alpha);
        #include <colorspace_fragment>
      }`,
  })
  const trail = mesh(new THREE.TubeGeometry(new Route(), 240, 0.022, 6), trailMaterial, world, false)
  trail.frustumCulled = false

  const tiles = [
    assemble([box(1.25, 1.25, 0.16, 0.35, COLOR.accent), ['matte', paint(wire([[-0.28, 0, 0.18], [-0.08, -0.2, 0.18], [0.3, 0.22, 0.18]], 0.06), COLOR.white)]], rig, [2.35, 1.55, 1]),
    assemble([box(1.15, 1.15, 0.16, 0.32, COLOR.up), box(0.56, 0.12, 0.08, 0.05, COLOR.white, 0, 0, 0.15), box(0.12, 0.56, 0.08, 0.05, COLOR.white, 0, 0, 0.15)], rig, [-2.3, -1.45, 1.2]),
    assemble([box(1.9, 0.8, 0.16, 0.224, COLOR.white), box(1.2, 0.11, 0.04, 0.05, COLOR.accent, -0.05, 0.14, 0.15), box(0.8, 0.11, 0.04, 0.05, COLOR.grey, -0.25, -0.14, 0.15)], rig, [2.25, -1.75, 1.35]),
  ]
  const coins = ([[-2.15, 2, 0.9], [-2.75, 1.15, 1.5]] as Point[]).map((at) => {
    const coin = group(rig, at)
    mesh(merge([
      paint(cylinder(0.42, 0.11, 48), COLOR.gold),
      paint(arc(0.35, 0.03, 0, PI * 2), COLOR.gold, [0, 0, 0.11]),
      paint(roundedBox(0.2, 0.2, 0.05, 0.04), COLOR.gold, [0, 0, 0.1]),
      paint(arc(0.35, 0.03, 0, PI * 2), COLOR.gold),
      paint(roundedBox(0.2, 0.2, 0.05, 0.04), COLOR.gold, [0, 0, -0.04]),
    ]), metal, coin)
    return coin
  })
  const floating = [...tiles, ...coins]
  const floatingZ = floating.map(object => object.position.z)

  // --- сайты заказчиков и баночка мёда
  const sites = [textures.site1, textures.site2].map((map) => {
    const site = group(world)
    mesh(paint(roundedBox(6, 3.9, 0.16, 0.2, 0.05, 8, 3), COLOR.metal), metal, site)
    const page = mesh(face(5.8, 5.8 * 0.625, 0.12), screenMaterial(map), site, false)
    page.receiveShadow = true
    page.position.z = 0.165
    return site
  })
  const jar = group(world)
  {
    const honey = new THREE.MeshPhysicalMaterial({ color: '#e8940a', roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.05, emissive: '#c96a00', emissiveIntensity: 0.22, envMapIntensity: 0.7 })
    mesh(lathe([[0, 0], [0.72, 0], [0.8, 0.03], [0.85, 0.1], [0.87, 0.22], [0.87, 1.2], [0.85, 1.34], [0.78, 1.45], [0.7, 1.5]]), honey, jar)
    mesh(paint(lathe([[0.7, 1.47], [0.76, 1.47], [0.78, 1.5], [0.78, 1.78], [0.755, 1.83], [0.7, 1.85], [0, 1.85]]), COLOR.gold), metal, jar)
    const bend = (geometry: THREE.BufferGeometry, r: number) => {
      const p = geometry.getAttribute('position')
      for (let i = 0; i < p.count; i++) {
        const a = -PI / 2 + p.getX(i) / r
        p.setXYZ(i, cos(a) * r, sin(a) * r, p.getY(i))
      }
      geometry.computeVertexNormals()
      return geometry
    }
    mesh(paint(bend(new THREE.PlaneGeometry(1.3, 0.7, 32, 1).translate(0, 0.73, 0), 0.882), COLOR.white), matte, jar)
    const combs = Array.from({ length: 7 }, (_, n) => {
      const a = n * PI / 3 + PI / 6
      const [x, z] = n === 6 ? [0, 0.73] : [cos(a) * 0.19, 0.73 + sin(a) * 0.19]
      return bend(new THREE.CircleGeometry(0.095, 6, PI / 6).translate(x!, z!, 0), 0.89)
    })
    mesh(merge(combs.map(comb => paint(comb, '#f2a413'))), lit, jar, false)
  }

  const labelPoints = layers.map((_, i) => new THREE.Vector3(LAPTOP.w / 2 + 0.2, LAPTOP.h / 2 - 0.15, THICKNESS[i]!))

  const from = new THREE.Vector3()
  const to = new THREE.Vector3()
  const direction = new THREE.Vector3()
  const up = new THREE.Vector3()
  const right = new THREE.Vector3()
  let shapeKey = -1

  function update(t: number, time: number) {
    const i = min(3, Math.floor(t))
    const f = smooth(t - i)
    const [x, y, z, tilt, spin, yaw, size] = POSE[i]!.map((a, k) => mix(a, POSE[i + 1]![k]!, f)) as [number, number, number, number, number, number, number]
    const gap = mix(GAP[i]!, GAP[i + 1]!, smooth((t - i) * (i === 1 ? 1.7 : 1)))
    const phone = seg(t, 2.15, 2.85)

    world.position.z = sin(time * 0.9) * 0.06
    rig.position.set(x, y, z)
    rig.scale.set(size, size, size * mix(1, 0.55, phone))
    turn(rig.quaternion, yaw, tilt, spin)

    // Ноутбук плавно становится телефоном.
    const w = mix(LAPTOP.w, PHONE.w, phone)
    const h = mix(LAPTOP.h, PHONE.h, phone)
    const r = mix(LAPTOP.r, PHONE.r, phone)
    if (phone !== shapeKey) {
      shapeKey = phone
      plates.forEach((object, n) => reshapePlate(object.geometry, w, h, THICKNESS[n]!, r))
      const edge = mix(0.17, 0.1, phone)
      reshapeFace(screenGeometry, w - 2 * edge, h - 2 * edge, r - edge * 0.8)
    }
    let level = 0
    layers.forEach((layer, n) => {
      layer.position.z = level
      level += THICKNESS[n]! + gap
    })

    screen.emissiveMap = t < 2.5 ? textures.term : textures.phone
    screen.emissiveIntensity = 1 - 0.97 * (seg(t, 2.2, 2.42) - seg(t, 2.58, 2.85))
    nextScreen.opacity = seg(t, 3.35, 3.6)
    nextMesh.visible = nextScreen.opacity > 0

    // Внутренности видны, только когда слои раздвинуты.
    const open = min(1, gap / 0.34)
    inner.forEach(object => (object.visible = gap >= 0.03))
    plateMaterials.slice(0, 3).forEach(material => (material.emissiveIntensity = 0.05 * smooth(gap / 0.6)))
    if (gap >= 0.03) {
      inner[0]!.scale.z = open
      const rise = open * mix(0.45, 1, seg(gap, 0.3, 1.2))
      for (const { list, object } of cellMeshes) {
        list.forEach((cell, n) => place(object, n, (cell.i - 7) * 0.4, (cell.j - 4) * 0.4, 0, 1, 1, max(0.01, cell.h * rise * (1 + 0.28 * sin(cell.i * 0.6 + cell.j * 0.5 + t * 5 - time * 1.6)))))
        object.instanceMatrix.needsUpdate = true
      }
      kit.forEach((object, n) => {
        object.scale.z = max(0.01, open * mix(0.75, 1.5, smooth((gap - 0.34) * 1.3 - n * 0.03)))
        object.position.z = 0.32 * smooth((gap - 0.5) * 1.4 - n * 0.035)
      })
    }

    chart.visible = t > 1.42 && t < 2.45
    if (chart.visible) {
      const fill = (object: THREE.InstancedMesh, list: Bar[]) => {
        list.forEach((bar, n) => {
          const o = bar.order
          const s = max(0.0001, pop(t, 1.42 + o * 0.016, 1.68 + o * 0.016) * (1 - seg(t, 2.02 + o * 0.006, 2.22 + o * 0.006)))
          const flat = s < 0.002 ? 0 : 1
          const beat = 1 + bar.live * (sin(time * 2.1 + n * 1.7) * 0.6 + sin(time * 3.7 + n * 2.9) * 0.4)
          place(object, n, bar.x, bar.y, bar.z * s, bar.w * flat, bar.h * flat, bar.d * s * beat)
        })
        object.instanceMatrix.needsUpdate = true
      }
      fill(barMesh, bars)
      fill(wickMesh, wicks)
    }

    floating.forEach((object, n) => {
      const s = pop(t, 2.62 + n * 0.05, 2.8 + n * 0.05) * (1 - seg(t, 3.03 + n * 0.02, 3.25 + n * 0.02))
      setScale(object, s)
      object.position.z = floatingZ[n]! + sin(time * 1.3 + n * 1.9) * 0.1
    })
    coins.forEach((coin, n) => coin.rotation.set(0.35, 0.45 * (n ? -1 : 1) + time * 0.7 + t * 2, 0.3))

    // Самолётик: влетает справа сзади, зависает у телефона, улетает вверх.
    const flying = t > 2.3 && t < 3.55
    plane.visible = trail.visible = flying
    if (flying) {
      const u = t <= 3 ? 4 * seg(t, 2.3, 3.02) : 4 + 2 * ((t - 3) / 0.55) ** 1.6
      flight(u, plane.position)
      direction.copy(flight(u + 0.05, to)).sub(flight(u - 0.05, from)).normalize()
      up.set(0.25, -0.75, 0.6)
      right.crossVectors(direction, up).normalize()
      up.crossVectors(right, direction)
      plane.quaternion.setFromRotationMatrix(matrix.makeBasis(right, direction, up))
      plane.rotateY(sin(time * 1.1) * 0.12)
      trailMaterial.uniforms.head!.value = u - 0.12
    }

    const siteFrom: Point[] = [[-10, -3, -2.5], [9, 6, 4.5]]
    const siteTo: Point[] = [[-1.55, -0.6, -0.75], [1.05, 2.6, 1.75]]
    sites.forEach((site, n) => {
      const s = seg(t, 3.22 + n * 0.1, 3.85 + n * 0.1)
      site.visible = s > 0.002
      site.position.set(...siteFrom[n]!.map((a, k) => mix(a, siteTo[n]![k]!, s)) as Point)
      turn(site.quaternion, mix(n ? 60 : -70, n ? -15 : 16, s), 84)
      site.scale.setScalar(n ? 0.98 : 0.86)
    })
    const drop = seg(t, 3.55, 3.95)
    jar.visible = drop > 0.002
    jar.position.set(0.62, -3.2, mix(7, -3, drop))
    jar.rotation.set(mix(0.9, 0.1, drop), mix(-0.7, 0, drop), mix(-3, -0.1, drop) + sin(time * 0.8) * 0.12)
    jar.scale.setScalar(0.82)
  }

  /** Точка у правого края слоя в координатах экрана (−1..1). */
  function labelAt(index: number, target: THREE.Vector3) {
    return layers[index]!.localToWorld(target.copy(labelPoints[index]!)).project(camera)
  }

  function dispose() {
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose()
        for (const material of [object.material].flat())
          material.dispose()
      }
    })
    Object.values(textures).forEach(texture => texture.dispose())
  }

  return { scene, camera, world, sun, update, labelAt, dispose }
}
