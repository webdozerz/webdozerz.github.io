// Сборка сайта для деплоя. Архив концептов (archive.json) берётся готовым из .archive, если его файлы не менялись,
// остальное собирается заново, потом обе части складываются в .output/public.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { appendFileSync, cpSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { archiveSlugs, DEPS_LOG } from "./part.mjs";

const OUT = ".output/public";
const ARCHIVE = ".archive";
const MANIFEST = `${ARCHIVE}/manifest.json`;
// Влияют на архив, но в модули сборки не попадают
const ALWAYS = ["nuxt.config.ts", "pnpm-lock.yaml", "scripts/split/archive.json", "scripts/split/part.mjs", "scripts/split/generate.mjs", "scripts/split/leave-app.client.ts"];

const hash = (file) => (existsSync(file) && statSync(file).isFile() ? createHash("sha256").update(readFileSync(file)).digest("hex") : null);

function generate(part) {
  const { status } = spawnSync("node_modules/.bin/nuxt", ["generate"], { stdio: "inherit", env: { ...process.env, SITE_PART: part } });
  if (status !== 0) process.exit(status ?? 1);
}

function staleReason() {
  if (!existsSync(MANIFEST)) return "нет готового архива";
  const changed = Object.entries(JSON.parse(readFileSync(MANIFEST, "utf8"))).filter(([file, sum]) => hash(file) !== sum);
  return changed.length ? `изменились файлы: ${changed.slice(0, 5).map(([file]) => file).join(", ")}` : "";
}

const reason = staleReason();
console.log(reason ? `Архив концептов собирается заново — ${reason}` : "Архив концептов взят готовым");

if (reason) {
  rmSync(ARCHIVE, { recursive: true, force: true });
  rmSync(DEPS_LOG, { force: true });
  generate("archive");

  mkdirSync(`${ARCHIVE}/redesign`, { recursive: true });
  for (const slug of archiveSlugs) {
    if (!existsSync(`${OUT}/redesign/${slug}/index.html`)) throw new Error(`В архиве нет страницы /redesign/${slug}/`);
    // Картинки из public кладёт основная сборка, в архиве нужны только сгенерированные страницы
    cpSync(`${OUT}/redesign/${slug}`, `${ARCHIVE}/redesign/${slug}`, {
      recursive: true,
      filter: (src) => statSync(src).isDirectory() || !existsSync(src.replace(OUT, "public")),
    });
  }
  renameSync(`${OUT}/_archive`, `${ARCHIVE}/_archive`);
  // Сюда основная 404.html отправляет несуществующие адреса архивных концептов; адрес возвращаем до старта приложения
  const restore = `<script>history.replaceState(null,"",new URLSearchParams(location.search).get("to")||"/")</script>`;
  writeFileSync(`${ARCHIVE}/_archive/404.html`, readFileSync(`${OUT}/404.html`, "utf8").replace("<head>", `<head>${restore}`));

  const deps = [...new Set([...ALWAYS, ...readFileSync(DEPS_LOG, "utf8").split("\n").filter(Boolean)])].sort();
  writeFileSync(MANIFEST, JSON.stringify(Object.fromEntries(deps.map((f) => [f, hash(f)]).filter(([, sum]) => sum)), null, 1));
  rmSync(DEPS_LOG, { force: true });
}
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `archive=${reason ? "rebuilt" : "cached"}\n`);

generate("main");

cpSync(`${ARCHIVE}/_archive`, `${OUT}/_archive`, { recursive: true });
cpSync(`${ARCHIVE}/redesign`, `${OUT}/redesign`, { recursive: true });
const jump = `<script>if(/^\\/redesign\\/(${archiveSlugs.join("|")})(\\/|$)/.test(location.pathname))location.replace("/_archive/404.html?to="+encodeURIComponent(location.pathname+location.search+location.hash))</script>`;
writeFileSync(`${OUT}/404.html`, readFileSync(`${OUT}/404.html`, "utf8").replace("<head>", `<head>${jump}`));
