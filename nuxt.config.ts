// https://nuxt.com/docs/api/configuration/nuxt-config
import { readdirSync } from "node:fs";
import { isForeign, isForeignPage, sitePart, trackDeps } from "./scripts/split/part.mjs";

// Каталог /redesign/ показывает только избранные концепты, а краулер prerender идёт по ссылкам.
// Чтобы остальные концепты (ссылки на них уходят в письмах) тоже генерировались, их главные — явными маршрутами.
const redesignRoutes = readdirSync("pages/redesign")
  .filter((f) => f.endsWith(".vue") && f !== "index.vue")
  .map((f) => `/redesign/${f.replace(/\.vue$/, "")}/`)
  .filter((r) => !isForeign(r));

export default defineNuxtConfig({
  // dist — ссылка на .output/public после nuxt generate. Nuxt её не пропускает: dev-сервер вешал слежение на 18 000
  // собранных файлов, упирался в EMFILE и стартовал минутами. Остальные папки — тоже не исходники сайта.
  ignore: ["/dist", "/graft", "/.redesign", "/.claude"],
  devtools: { enabled: false },
  // Деплой собирает сайт двумя частями (scripts/split/generate.mjs): архив концептов и всё остальное.
  // Без SITE_PART ничего из этого не действует: dev и обычный nuxt generate видят сайт целиком.
  plugins: sitePart ? ["~/scripts/split/leave-app.client.ts"] : [],
  hooks: {
    "pages:extend"(pages) {
      if (sitePart) pages.splice(0, pages.length, ...pages.filter((p) => !isForeignPage(p.path)));
    },
  },
  css: ["~/assets/css/main.scss"],
  app: {
    // Сайт живёт в корне домена andryushov.me (и webdozerz.github.io).
    baseURL: "/",
    ...(sitePart === "archive" ? { buildAssetsDir: "/_archive/" } : {}),
    head: {
      meta: [{ name: "yandex-verification", content: "cf97c6f3d0017c25" }],
      link: [
        { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
        { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      ],
    },
  },
  modules: [
    "@nuxt/eslint",
    "@artmizu/yandex-metrika-nuxt",
    [
      "@nuxtjs/google-fonts",
      {
        display: "swap",
        subsets: ["latin", "cyrillic"],
        families: {
          Inter: [400, 700],
          Onest: [400, 500, 600, 700],
          "JetBrains Mono": [400, 500],
        },
      },
    ],
  ],
  // Яндекс Метрика для Nuxt-страниц; статичные концепты в public/redesign/ подключают public/metrika.js.
  yandexMetrika: {
    id: "113726820",
  },
  nitro: {
    // Статичные концепты лежат в public/redesign/<name>/, у Nuxt для них нет маршрутов.
    prerender: {
      routes: sitePart === "archive" ? redesignRoutes : [...redesignRoutes, "/en", "/resume/en"],
      ignore: ['/redesign/sttorg70', '/redesign/prodagro', '/redesign/sibprod', isForeign],
    },
  },
  vite: {
    plugins: sitePart === "archive" ? [trackDeps()] : [],
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler',
          silenceDeprecations: ['legacy-js-api', 'import'],
        }
      }
    }
  }
});
