// Плавность анимации по прокрутке: холодный заход и 4 жеста колесом в headless Chrome.
// node motion-bench.mjs <url> <замедление процессора> <ширина> <высота> [плотность]
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
const [url, thr, w, h, dpr = 2] = process.argv.slice(2)
if (![thr, w, h, dpr].every(x => Number(x) > 0))
  throw new Error('Нужны: url замедление ширина высота [плотность]')
const port = 9300 + Math.floor(Math.random() * 500), dir = mkdtempSync(tmpdir() + '/bench-')
const ch = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--user-data-dir=${dir}`, `--remote-debugging-port=${port}`, `--window-size=${w},${h}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' })
const sleep = ms => new Promise(r => setTimeout(r, ms))
let t; for (let i = 0; i < 60 && !t; i++) { await sleep(250); t = await fetch(`http://127.0.0.1:${port}/json`).then(r => r.json()).then(l => l.find(x => x.type === 'page')).catch(() => 0) }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r)
let id = 0; const cb = {}, logs = []; ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) cb[m.id]?.(m); else if (m.method === 'Runtime.exceptionThrown') logs.push(m.params.exceptionDetails.exception?.description?.slice(0, 300)); else if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) logs.push(m.params.args.map(a => a.value ?? a.description).join(' ').slice(0, 300)) }
const send = (method, params = {}) => new Promise(r => { cb[++id] = r; ws.send(JSON.stringify({ id, method, params })) })
const ev = async x => { const r = await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); return r.result.result?.value ?? r.result.exceptionDetails }
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable')
await send('Emulation.setDeviceMetricsOverride', { width: +w, height: +h, deviceScaleFactor: +dpr, mobile: false })
await send('Emulation.setCPUThrottlingRate', { rate: +thr })
await send('Page.addScriptToEvaluateOnNewDocument', { source: `
window.__f=[];window.__long=[];window.__draw=0;
(function l(n){__f.push([n,__draw]);__draw=0;requestAnimationFrame(l)})(performance.now());
new PerformanceObserver(l=>l.getEntries().forEach(e=>__long.push([Math.round(e.startTime),Math.round(e.duration)]))).observe({type:'longtask',buffered:true});
const d=CanvasRenderingContext2D.prototype.drawImage;CanvasRenderingContext2D.prototype.drawImage=function(...a){__draw=1;return d.apply(this,a)};
for(const k of ['drawElements','drawArrays','drawElementsInstanced']){const o=WebGL2RenderingContext.prototype[k];WebGL2RenderingContext.prototype[k]=function(...a){__draw=1;return o.apply(this,a)}}` })
await send('Page.navigate', { url }); await sleep(5000)
const res = []
for (let i = 0; i < 4; i++) {
  await ev('__f.length=0;__mark=performance.now()')
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: w / 2 + i * 5, y: h / 2 })
  for (let k = 0; k < 5; k++) { send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: w / 2, y: h / 2, deltaX: 0, deltaY: 90 - k * 16 }); await sleep(16) }
  await sleep(1450)
  res.push(await ev(`(()=>{const f=__f.filter(x=>x[0]-__mark<1450);const g=f.slice(1).map((x,i)=>x[0]-f[i][0]).sort((a,b)=>a-b);
   return {fps:+(1000*g.length/g.reduce((a,b)=>a+b,0)).toFixed(0),p95:+g[Math.floor(g.length*.95)].toFixed(1),max:+g.at(-1).toFixed(1),pictures:f.filter(x=>x[1]).length,long:__long.filter(x=>x[0]>=__mark).map(x=>x[1]),y:Math.round(scrollY/innerHeight*100)/100}})()`))
  await sleep(500)
}
console.log(JSON.stringify(res, null, 0).replaceAll('},', '},\n'))
console.log('window', await ev('innerWidth+"x"+innerHeight+"@"+devicePixelRatio'), 'KB', await ev(`Math.round(performance.getEntriesByType('resource').reduce((a,r)=>a+r.encodedBodySize,0)/1024)`), 'load long:', JSON.stringify(await ev('__long.filter(x=>x[0]<5000)')), 'logs', logs)
ws.close(); ch.kill(); await sleep(400); rmSync(dir, { recursive: true, force: true, maxRetries: 5 })
