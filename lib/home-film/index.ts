import * as THREE from 'three'
import { createFilmScene, createStudio, type FilmTextures } from './scene'

// Обвязка сцены главной: загрузка, прогрев, размеры и подстройка качества под устройство.

export interface FilmBox { x: number, y: number, w: number, h: number }
export interface FilmPlayer {
  /** box — рамка предмета внутри холста, в неё смотрит камера. */
  resize: (width: number, height: number, box: FilmBox) => void
  render: (t: number, time: number, tiltX: number, tiltY: number) => void
  /** Положение подписи слоя в пикселях холста. */
  label: (index: number) => { x: number, y: number }
  /** Ступень качества: 0 — лучшая, QUALITY_LEVELS − 1 — самая лёгкая. */
  setQuality: (level: number) => void
  dispose: () => void
}

const MAX_PIXELS = 3_200_000
const QUALITY = [
  { scale: 1, shadow: true },
  { scale: 0.78, shadow: true },
  { scale: 0.6, shadow: false },
  { scale: 0.45, shadow: false },
]
export const QUALITY_LEVELS = QUALITY.length

async function loadTexture(name: string) {
  const response = await fetch(`/home/film/tex/${name}.webp`)
  if (!response.ok)
    throw new Error(`Texture ${name}: ${response.status}`)
  // Картинка раскодируется вне основного потока.
  const bitmap = await createImageBitmap(await response.blob(), { imageOrientation: 'flipY' })
  const texture = new THREE.Texture(bitmap)
  texture.flipY = false
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  texture.needsUpdate = true
  return texture
}

const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve))

/** Бросает ошибку, если WebGL нет или он работает без видеокарты: тогда остаются картинки. */
export async function createFilm(canvas: HTMLCanvasElement): Promise<FilmPlayer> {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true })
  try {
    renderer.toneMapping = THREE.NeutralToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap

    const names = ['term', 'phone', 'mob', 'site1', 'site2'] as const
    const loaded = await Promise.all(names.map(loadTexture))
    const textures = Object.fromEntries(names.map((name, i) => [name, loaded[i]])) as unknown as FilmTextures

    const pmrem = new THREE.PMREMGenerator(renderer)
    const studio = createStudio()
    const environment = pmrem.fromScene(studio, 0.03).texture
    pmrem.dispose()
    await nextFrame()

    const film = createFilmScene(textures, environment)

    // Прогрев: шейдеры, геометрия и картинки уходят на видеокарту заранее, по чуть-чуть за кадр.
    // Иначе первый показ каждого предмета давал бы рывок посреди перелистывания.
    film.update(0, 0)
    await renderer.compileAsync(film.scene, film.camera)
    for (const texture of loaded) {
      await nextFrame()
      renderer.initTexture(texture)
    }
    renderer.setSize(120, 100, false)
    for (const t of [0, 1, 2, 2.9, 3.4, 4]) {
      await nextFrame()
      film.update(t, 0)
      renderer.render(film.scene, film.camera)
    }

    let quality = 0
    let size = { width: 1, height: 1 }
    const point = new THREE.Vector3()

    function applySize() {
      const { width, height } = size
      const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELS / (width * height)))
      renderer.setPixelRatio(ratio * QUALITY[quality]!.scale)
      renderer.setSize(width, height, false)
    }

    return {
      resize(width, height, box) {
        size = { width, height }
        film.camera.setViewOffset(box.w, box.h, -box.x, -box.y, width, height)
        applySize()
      },
      render(t, time, tiltX, tiltY) {
        film.world.rotation.set(tiltX, 0, tiltY)
        film.update(t, time)
        renderer.render(film.scene, film.camera)
      },
      label(index) {
        film.labelAt(index, point)
        return { x: (point.x + 1) / 2 * size.width, y: (1 - point.y) / 2 * size.height }
      },
      setQuality(level) {
        quality = level
        film.sun.castShadow = QUALITY[level]!.shadow
        applySize()
      },
      dispose() {
        film.dispose()
        environment.dispose()
        renderer.dispose()
      },
    }
  }
  catch (error) {
    renderer.dispose()
    throw error
  }
}
