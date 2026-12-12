<script lang="ts" setup>
import { rlPath } from '~/utils/magazinribi'
import { rlReviews } from '~/utils/magazinribi.data'
import RlIcon from '~/components/redesign/magazinribi/RlIcon.vue'

useSeoMeta({ title: 'Отзывы — Рыбная Лавка | Концепт редизайна' })
const route = useRoute()
const router = useRouter()
// У оригинала 90 страниц по 10 отзывов; в концепте — первые три
const PER = 10
const pages = Math.ceil(rlReviews.length / PER)
const page = computed(() => Math.min(pages, Math.max(1, Number(route.query.page) || 1)))
const shown = computed(() => rlReviews.slice((page.value - 1) * PER, page.value * PER))
const goPage = (i: number) => router.push({ query: i > 1 ? { page: String(i) } : {} })
const date = (d: string) => new Date(d).toLocaleDateString('ru-RU')

const f = reactive({ name: '', city: '', rate: '5', text: '' })
const sent = ref(false)
const err = ref('')
const send = () => {
  err.value = ''
  if (f.name.trim().length < 2) err.value = 'Укажите имя'
  else if (f.text.trim().length < 10) err.value = 'Напишите отзыв от 10 символов'
  if (err.value) return
  sent.value = true
}
</script>

<template>
  <div class="rl-wrap rl-revp">
    <nav class="rl-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="rlPath()">Главная</NuxtLink><span>›</span><span aria-current="page">Отзывы</span>
    </nav>
    <div class="rl-revp__head">
      <div>
        <h1 class="rl-title">Отзывы о магазине</h1>
        <p class="rl-lead">Покупатели пишут о заказах в Рыбной Лавке с 2016 года, отзывов около 900.</p>
      </div>
      <a href="#leave-review" class="rl-btn rl-btn--main">Оставить отзыв</a>
    </div>

    <div class="rl-revp__layout">
      <section aria-label="Отзывы покупателей">
        <div class="rl-revp__list">
          <article v-for="r in shown" :key="r.n + r.d + r.t.slice(0, 10)" class="rl-review">
            <div class="rl-review__head">
              <span><b>{{ r.n }}</b><template v-if="r.c"> · {{ r.c }}</template></span>
              <time :datetime="r.d">{{ date(r.d) }}</time>
            </div>
            <div class="rl-review__stars" :aria-label="`Оценка ${r.s} из 5`">
              <RlIcon v-for="i in 5" :key="i" name="star" :class="{ off: i > r.s }" />
            </div>
            <p>{{ r.t }}</p>
          </article>
        </div>
        <nav class="rl-pager" aria-label="Страницы отзывов">
          <button v-for="i in pages" :key="i" type="button" :class="{ on: i === page }" @click="goPage(i)">{{ i }}</button>
          <span class="rl-revp__more">… 90</span>
        </nav>
        <p class="rl-revp__note">В концепте первые три страницы из 90.</p>
      </section>

      <aside id="leave-review" class="rl-revp__form">
        <h2>Оставить отзыв</h2>
        <div v-if="sent" class="rl-revp__sent">
          <RlIcon name="check" />
          <p>Спасибо! Ваш отзыв появится на сайте после проверки модератором. Это демо: отзыв никуда не отправлен.</p>
        </div>
        <form v-else class="rl-form" novalidate @submit.prevent="send">
          <label class="rl-field"><span>Имя <i>*</i></span><input v-model="f.name" type="text" autocomplete="name" required /></label>
          <label class="rl-field">Город<input v-model="f.city" type="text" autocomplete="address-level2" /></label>
          <label class="rl-field">
            <span>Оценка <i>*</i></span>
            <select v-model="f.rate">
              <option value="5">5 — Отлично</option>
              <option value="4">4 — Хорошо</option>
              <option value="3">3 — Нормально</option>
              <option value="2">2 — Плохо</option>
              <option value="1">1 — Очень плохо</option>
            </select>
          </label>
          <label class="rl-field"><span>Ваш отзыв <i>*</i></span><textarea v-model="f.text" maxlength="4000" required /></label>
          <p class="rl-revp__hint">Ваш отзыв появится на сайте после проверки модератором. Имя и город будут видны другим покупателям.</p>
          <p v-if="err" class="rl-check-p__err" role="alert">{{ err }}</p>
          <button type="submit" class="rl-btn rl-btn--main">Отправить отзыв</button>
        </form>
      </aside>
    </div>
  </div>
</template>

<style lang="scss">
.rl .rl-revp {
  &__head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 20px;
    .rl-btn {
      flex: none;
    }
  }
  &__layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 380px;
    gap: 32px;
    align-items: start;
    margin-top: 28px;
  }
  &__list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  &__more {
    align-self: center;
    color: var(--rl-muted);
  }
  &__note {
    margin-top: 8px;
    text-align: center;
    font-size: 13px;
    color: var(--rl-muted);
  }
  &__form {
    position: sticky;
    top: 96px;
    padding: 22px;
    border: 1px solid var(--rl-line);
    border-radius: 20px;
    h2 {
      font-size: 22px;
      margin-bottom: 14px;
    }
  }
  &__hint {
    font-size: 13px;
    color: var(--rl-muted);
  }
  &__sent {
    display: flex;
    gap: 10px;
    .rl-icon {
      color: var(--rl-green);
    }
  }
}
@media (max-width: 1199px) {
  .rl .rl-revp__list {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 989px) {
  .rl .rl-revp__layout {
    grid-template-columns: minmax(0, 1fr);
  }
  .rl .rl-revp__form {
    position: static;
  }
}
@media (max-width: 576px) {
  .rl .rl-revp__head {
    flex-direction: column;
    align-items: stretch;
  }
  .rl .rl-revp__form {
    padding: 18px 14px;
  }
}
</style>
