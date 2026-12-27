// https://nuxt.com/docs/api/configuration/nuxt-config
import { readdirSync } from "node:fs";

// Каталог /redesign/ показывает только избранные концепты, а краулер prerender идёт по ссылкам.
// Чтобы остальные концепты (ссылки на них уходят в письмах) тоже генерировались, их главные — явными маршрутами.
const redesignRoutes = readdirSync("pages/redesign")
  .filter((f) => f.endsWith(".vue") && f !== "index.vue")
  .map((f) => `/redesign/${f.replace(/\.vue$/, "")}/`);

export default defineNuxtConfig({
  // dist — ссылка на .output/public после nuxt generate. Nuxt её не пропускает: dev-сервер вешал слежение на 18 000
  // собранных файлов, упирался в EMFILE и стартовал минутами. Остальные папки — тоже не исходники сайта.
  ignore: ["/dist", "/graft", "/.redesign", "/.claude"],
  devtools: { enabled: false },
  css: ["~/assets/css/main.scss"],
  app: {
    // Сайт живёт в корне домена andryushov.me (и webdozerz.github.io).
    baseURL: "/",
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
      routes: [...redesignRoutes, "/en", "/resume/en"],
      ignore: ['/redesign/sttorg70', '/redesign/prodagro', '/redesign/sibprod'],
    },
  },
  vite: {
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
