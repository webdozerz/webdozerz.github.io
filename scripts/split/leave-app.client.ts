// Сайт и архив концептов — две отдельные сборки. Ссылка на страницу из другой части открывается обычной загрузкой.
import { START_LOCATION } from 'vue-router'

export default defineNuxtPlugin(() => {
  useRouter().beforeEach((to, from) => {
    // При старте Nuxt повторно открывает текущий адрес: на несуществующем это была бы вечная перезагрузка
    if (to.matched.length || from === START_LOCATION || to.path === from.path)
      return
    window.location.assign(to.fullPath)
    return false
  })
})
