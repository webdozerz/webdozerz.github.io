// Снимает заставки главной из живой сцены (lib/home-film): пять экранов → webp в public/home/film.
// node scripts/home-film/posters.mjs [папка] [положения через запятую, например 0,0.5,1]
// Запускать после правок сцены: заставка должна совпадать с первым живым кадром.
import { spawn } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { extname, join } from 'node:path'

const root = join(import.meta.dirname, '../..')
const out = process.argv[2] || join(root, 'public/home/film')
const steps = (process.argv[3] || '0,1,2,3,4').split(',').map(Number)
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

// esbuild стоит вместе с nuxt, отдельно его не добавляем: pnpm держит такие пакеты здесь.
const { build } = createRequire(join(root, 'node_modules/.pnpm/node_modules/'))('esbuild')
const bundle = await build({ entryPoints: [join(root, 'lib/home-film/index.ts')], bundle: true, write: false, format: 'iife', globalName: 'film', target: 'es2022' })

const server = createServer((request, response) => {
  if (request.url === '/')
    return response.setHeader('content-type', 'text/html').end('<canvas id="c"></canvas><script src="/film.js"></script>')
  if (request.url === '/film.js')
    return response.setHeader('content-type', 'text/javascript').end(bundle.outputFiles[0].text)
  try {
    const file = readFileSync(join(root, 'public', new URL(request.url, 'http://x').pathname))
    response.setHeader('content-type', extname(request.url) === '.webp' ? 'image/webp' : 'application/octet-stream').end(file)
  }
  catch {
    response.writeHead(404).end()
  }
}).listen(0, '127.0.0.1')
await new Promise(resolve => server.once('listening', resolve))

const profile = mkdtempSync(join(tmpdir(), 'posters-'))
const port = 9400 + Math.floor(Math.random() * 400)
const browser = spawn(chrome, ['--headless=new', `--user-data-dir=${profile}`, `--remote-debugging-port=${port}`, '--no-first-run', `http://127.0.0.1:${server.address().port}/`], { stdio: 'ignore' })
try {
  let page
  for (let i = 0; i < 60 && !page; i++) {
    await new Promise(resolve => setTimeout(resolve, 250))
    page = await fetch(`http://127.0.0.1:${port}/json`).then(r => r.json()).then(list => list.find(item => item.type === 'page')).catch(() => undefined)
  }
  const socket = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise(resolve => socket.addEventListener('open', resolve))
  const expression = `(async () => {
    while (!window.film) await new Promise(r => setTimeout(r, 50))
    const c = document.getElementById('c')
    const player = await film.createFilm(c)
    const shots = {}
    let labels
    for (const [suffix, w, q] of [['', 1280, 0.86], ['-m', 720, 0.8]]) {
      const h = Math.round(w / 1.2)
      player.resize(w / devicePixelRatio, h / devicePixelRatio, { x: 0, y: 0, w: w / devicePixelRatio, h: h / devicePixelRatio })
      for (const t of ${JSON.stringify(steps)}) {
        player.render(t, 0, 0, 0)
        shots[t + suffix] = c.toDataURL('image/webp', q)
        if (t === 1 && !suffix)
          labels = [0, 1, 2, 3].map(i => player.label(i)).map(p => [(p.x * devicePixelRatio / w * 100).toFixed(1), (p.y * devicePixelRatio / h * 100).toFixed(1)])
      }
    }
    return { shots, labels }
  })()`
  // Подключились раньше, чем открылась страница, — браузер ответит ошибкой, спросим ещё раз.
  let answer
  for (let id = 1; id <= 10 && !answer?.result; id++) {
    answer = await new Promise((resolve) => {
      socket.addEventListener('message', event => resolve(JSON.parse(event.data)), { once: true })
      socket.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } }))
    })
    if (!answer.result)
      await new Promise(resolve => setTimeout(resolve, 300))
  }
  const value = answer.result?.result?.value
  if (!value)
    throw new Error(JSON.stringify(answer.result?.exceptionDetails ?? answer))
  for (const [name, url] of Object.entries(value.shots)) {
    const data = Buffer.from(url.split(',')[1], 'base64')
    writeFileSync(join(out, `${name}.webp`), data)
    console.log(name, Math.round(data.length / 1024), 'КБ')
  }
  // Проценты для подписей слоёв в components/home/Film.vue, снизу вверх.
  console.log('labels', value.labels)
  socket.close()
}
finally {
  browser.kill()
  server.close()
  await new Promise(resolve => setTimeout(resolve, 400))
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 })
}
