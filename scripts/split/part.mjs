// Какая часть сайта собирается: "archive" — концепты из archive.json, "main" — всё остальное, пусто — сайт целиком.
import { appendFileSync, readFileSync } from "node:fs";
import { relative } from "node:path";

export const sitePart = process.env.SITE_PART || "";
export const archiveSlugs = JSON.parse(readFileSync(new URL("./archive.json", import.meta.url), "utf8"));
export const DEPS_LOG = ".archive-deps.log";

const archived = new Set(archiveSlugs);
const inArchive = (path) => {
  const [, section, slug] = path.split(/[?#]/)[0].split("/");
  return section === "redesign" && archived.has(slug);
};

// Страница Nuxt, которой нет в собираемой части
export const isForeignPage = (path) => (sitePart === "archive" ? !inArchive(path) : sitePart === "main" && inArchive(path));

// То же для адресов пререндера; 200.html и 404.html нужны обеим частям
export const isForeign = (path) => !/^\/(200|404)\.html$/.test(path) && isForeignPage(path);

// Записывает файлы проекта, из которых собрался архив: по их хэшам видно, когда его пора пересобрать
export function trackDeps() {
  return {
    name: "archive-deps",
    generateBundle() {
      const root = process.cwd();
      const files = [...this.getModuleIds(), ...this.getWatchFiles()]
        .map((id) => relative(root, id.replace(/^\0/, "").split("?")[0]))
        .filter((f) => f && !f.startsWith("..") && !/^(node_modules|\.nuxt|virtual:)/.test(f));
      appendFileSync(DEPS_LOG, [...new Set(files)].join("\n") + "\n");
    },
  };
}
