<script lang="ts" setup>
import { MG_DELIVERY, MG_PER_KM, mgAsset, mgAttr, mgOnePerModel, mgPath, mgPerPlace, mgPlural, mgRub, mgSection, mgSizes, mgSub, mgTiersText } from '~/utils/mbgreen'
import { mgProducts } from '~/utils/mbgreen.data'
import { useMgShop, useMgUi } from '~/composables/useMbgreen'
import MgCard from '~/components/redesign/mbgreen/MgCard.vue'
import MgIcon from '~/components/redesign/mbgreen/MgIcon.vue'
import MgQty from '~/components/redesign/mbgreen/MgQty.vue'

const route = useRoute()
const shop = useMgShop()
const ui = useMgUi()
const p = computed(() => mgProducts.find((x) => x.id === String(route.params.id)))
if (!p.value) throw createError({ statusCode: 404, statusMessage: 'Товар не найден' })
const prod = computed(() => p.value!)
useSeoMeta({ title: () => `${prod.value.n} — купить за ${mgRub(prod.value.price)} | Green Mebel, концепт редизайна` })

const sec = computed(() => mgSection(prod.value.sec))
const sub = computed(() => mgSub(prod.value.subs.find((s) => s !== 'krovati-dlya-hostelov') ?? prod.value.subs[0] ?? ''))
const sizes = computed(() => (prod.value.size ? mgSizes(prod.value) : []))

// Галерея: первое фото лежит в концепте, остальные — по адресам оригинала (если не загрузились — скрываем)
const shots = computed(() => [mgAsset(prod.value.img), ...prod.value.imgs])
const broken = ref<string[]>([])
const okShots = computed(() => shots.value.filter((s) => !broken.value.includes(s)))
const cur = ref(0)
watch(prod, () => {
  cur.value = 0
  qty.value = 1
  tab.value = 'desc'
})

const qty = ref(1)
const inCart = computed(() => shop.qtyOf(prod.value.id))
const buy = () => shop.add(prod.value, qty.value)

const facts = computed(() =>
  [
    mgTiersText(prod.value.tiers),
    prod.value.size ? `спальное место ${prod.value.size.replace('×', ' × ')} см` : '',
    mgAttr(prod.value, 'Материал'),
  ].filter(Boolean),
)
const attrs = computed(() => prod.value.attrs.filter(([, v]) => v))
const tab = ref<'desc' | 'attr' | 'rev' | 'like'>('desc')
// Сначала модели того же подраздела, затем остальные из раздела
const like = computed(() => {
  const other = mgProducts.filter((x) => x.m !== prod.value.m && x.sec === prod.value.sec)
  const near = sub.value ? other.filter((x) => x.subs.includes(sub.value!.slug)) : []
  return mgOnePerModel([...near, ...other.filter((x) => !near.includes(x))]).slice(0, 8)
})

// Отзыв о товаре — поля их вкладки «Отзывы»: имя, текст, оценка
const rName = ref('')
const rText = ref('')
const rStar = ref(0)
const rSent = ref(false)
const rErr = ref('')
const sendRev = () => {
  if (!rName.value.trim() || rText.value.trim().length < 10 || !rStar.value) {
    rErr.value = 'Заполните имя, текст отзыва (от 10 символов) и поставьте оценку'
    return
  }
  rErr.value = ''
  rSent.value = true
}
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span v-if="sec"><NuxtLink :to="mgPath(`/catalog/${sec.slug}`)">{{ sec.n }}</NuxtLink></span>
      <span v-if="sub"><NuxtLink :to="mgPath(`/catalog/${sub.slug}`)">{{ sub.n }}</NuxtLink></span>
      <span>{{ prod.n }}</span>
    </nav>

    <div class="mg-prod">
      <div class="mg-prod__gal">
        <div class="mg-prod__main">
          <img
            v-for="(s, i) in shots"
            v-show="okShots[cur] === s"
            :key="s"
            :src="s"
            :alt="`${prod.n}, фото ${i + 1}`"
            width="640"
            height="640"
            @error="broken.push(s)"
          />
          <button v-if="okShots.length > 1" type="button" class="mg-prod__arr mg-prod__arr--l" aria-label="Предыдущее фото" @click="cur = (cur - 1 + okShots.length) % okShots.length">
            <MgIcon name="left" />
          </button>
          <button v-if="okShots.length > 1" type="button" class="mg-prod__arr mg-prod__arr--r" aria-label="Следующее фото" @click="cur = (cur + 1) % okShots.length">
            <MgIcon name="right" />
          </button>
        </div>
        <div v-if="okShots.length > 1" class="mg-prod__thumbs">
          <button v-for="(s, i) in okShots" :key="s" type="button" :class="{ 'is-on': cur === i }" :aria-label="`Фото ${i + 1}`" @click="cur = i">
            <img :src="s" alt="" width="80" height="80" loading="lazy" />
          </button>
        </div>
      </div>

      <div class="mg-prod__info">
        <h1>{{ prod.n }}</h1>
        <p class="mg-prod__facts">{{ facts.join(' · ') }}</p>

        <div v-if="sizes.length > 1" class="mg-prod__sizes">
          <span>Спальное место, см</span>
          <div class="mg-chips">
            <NuxtLink v-for="s in sizes" :key="s.id" :to="mgPath(`/product/${s.id}`)" class="mg-chip" :class="{ 'is-on': s.id === prod.id }" :title="mgRub(s.price)">
              {{ s.size }}
            </NuxtLink>
          </div>
        </div>

        <div class="mg-prod__buy">
          <div class="mg-prod__price">
            <b>{{ mgRub(prod.price) }}</b>
            <span v-if="mgPerPlace(prod)">{{ mgRub(mgPerPlace(prod)) }} за спальное место</span>
          </div>
          <div class="mg-prod__btns">
            <MgQty v-model="qty" :min="1" size="lg" />
            <button type="button" class="mg-btn mg-btn--main" @click="buy">В корзину</button>
            <button
              type="button"
              class="mg-prod__cmp"
              :class="{ 'is-on': shop.inCompare(prod.id) }"
              :aria-pressed="shop.inCompare(prod.id)"
              :title="shop.inCompare(prod.id) ? 'Убрать из сравнения' : 'Добавить к сравнению'"
              :aria-label="shop.inCompare(prod.id) ? 'Убрать из сравнения' : 'Добавить к сравнению'"
              @click="shop.toggleCompare(prod)"
            >
              <MgIcon name="compare" />
            </button>
          </div>
          <p v-if="inCart" class="mg-prod__incart">
            В корзине {{ inCart }} шт. · <NuxtLink :to="mgPath('/cart')">Перейти в корзину</NuxtLink>
          </p>
        </div>

        <ul class="mg-prod__terms">
          <li>
            <b>Доставка по Москве — {{ mgRub(MG_DELIVERY) }}</b>
            <span>в пределах МКАД, за МКАД +{{ MG_PER_KM }} ₽/км; по России — «Деловые линии»</span>
          </li>
          <li>
            <b>Самовывоз со склада</b>
            <span>Центросоюзный пер., 21А, стр. 29, по будням 9:00–17:30</span>
          </li>
          <li>
            <b>Гарантия 12 месяцев</b>
            <span>безусловная: в случае дефекта заменим товар</span>
          </li>
          <li>
            <b>Рассрочка на 6 месяцев</b>
            <span><NuxtLink :to="mgPath('/rassrochka')">без переплаты, «Покупай со Сбером»</NuxtLink></span>
          </li>
        </ul>
        <button type="button" class="mg-prod__opt" @click="ui.call.value = 'sale'">Нужно 10 шт. и больше? Узнайте оптовую скидку</button>
      </div>
    </div>

    <div class="mg-tabs" role="tablist">
      <button type="button" role="tab" :aria-selected="tab === 'desc'" :class="{ 'is-on': tab === 'desc' }" @click="tab = 'desc'">Описание</button>
      <button v-if="attrs.length" type="button" role="tab" :aria-selected="tab === 'attr'" :class="{ 'is-on': tab === 'attr' }" @click="tab = 'attr'">Характеристики</button>
      <button type="button" role="tab" :aria-selected="tab === 'rev'" :class="{ 'is-on': tab === 'rev' }" @click="tab = 'rev'">Отзывы ({{ prod.rev }})</button>
      <button v-if="like.length" type="button" role="tab" :aria-selected="tab === 'like'" :class="{ 'is-on': tab === 'like' }" @click="tab = 'like'">
        Похожие товары ({{ like.length }})
      </button>
    </div>

    <div v-if="tab === 'desc'" class="mg-prose mg-prod__desc">
      <p v-for="d in prod.desc" :key="d">{{ d }}</p>
      <p v-if="!prod.desc.length">Описание уточняйте у менеджера: {{ '+7 (499) 643-43-73' }}.</p>
    </div>
    <dl v-else-if="tab === 'attr'" class="mg-attrs">
      <div v-for="[k, v] in attrs" :key="k">
        <dt>{{ k }}</dt>
        <dd>{{ v }}</dd>
      </div>
    </dl>
    <div v-else-if="tab === 'rev'" class="mg-prod__rev">
      <p v-if="prod.rev" class="mg-prod__revnote">
        {{ prod.rev }} {{ mgPlural(prod.rev, 'отзыв', 'отзыва', 'отзывов') }} о товаре — на <a :href="prod.url" target="_blank" rel="noopener" class="mg-link">странице оригинала</a>. В концепте показана форма.
      </p>
      <p v-else class="mg-prod__revnote">Об этом товаре пока нет отзывов. Будьте первым.</p>
      <form v-if="!rSent" class="mg-form mg-prod__revform" novalidate @submit.prevent="sendRev">
        <h3>Написать отзыв</h3>
        <label class="mg-field"><span>Ваше имя *</span><input v-model="rName" type="text" autocomplete="name" /></label>
        <label class="mg-field"><span>Ваш отзыв *</span><textarea v-model="rText" /></label>
        <div class="mg-field">
          <span>Оценка *</span>
          <div class="mg-stars" role="radiogroup" aria-label="Оценка">
            <button v-for="i in 5" :key="i" type="button" role="radio" :aria-checked="rStar === i" :aria-label="`${i} из 5`" :class="{ 'is-on': i <= rStar }" @click="rStar = i">
              <MgIcon name="star" />
            </button>
          </div>
        </div>
        <p v-if="rErr" class="mg-form__err">{{ rErr }}</p>
        <button type="submit" class="mg-btn mg-btn--main">Отправить отзыв</button>
      </form>
      <div v-else class="mg-done">
        <MgIcon name="check" />
        <h2>Спасибо за отзыв!</h2>
        <p>Он появится после проверки. Это демо: отзыв никуда не отправлен.</p>
      </div>
    </div>
    <div v-else class="mg-grid">
      <MgCard v-for="x in like" :key="x.id" :p="x" />
    </div>
  </div>
</template>

<style lang="scss">
.mg {
  .mg-prod {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: 56px;
    align-items: start;

    &__gal {
      display: grid;
      gap: 12px;
      min-width: 0;
    }
    &__main {
      position: relative;
      aspect-ratio: 1;
      border: 1px solid var(--mg-line);
      border-radius: var(--mg-r);
      overflow: hidden;
      background: #fff;
      img {
        position: absolute;
        inset: 5%;
        width: 90%;
        height: 90%;
        object-fit: contain;
      }
    }
    &__arr {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 46px;
      height: 46px;
      border-radius: 50%;
      border: 1px solid var(--mg-line);
      background: #fff;
      display: grid;
      place-items: center;
      cursor: pointer;
      &:hover {
        color: var(--mg-green);
      }
      &--l {
        left: 14px;
      }
      &--r {
        right: 14px;
      }
    }
    &__thumbs {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      scrollbar-width: none;
      button {
        flex: none;
        width: 80px;
        height: 80px;
        border-radius: var(--mg-s);
        border: 1px solid var(--mg-line);
        background: #fff;
        padding: 4px;
        cursor: pointer;
        &.is-on {
          border-color: var(--mg-green);
          box-shadow: inset 0 0 0 1px var(--mg-green);
        }
        img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
      }
    }
    &__info {
      display: grid;
      gap: 24px;
      min-width: 0;
      h1 {
        font-size: clamp(28px, 2.8vw, 38px);
      }
    }
    &__facts {
      color: var(--mg-muted);
      margin-top: -12px;
    }
    &__sizes {
      display: grid;
      gap: 10px;
      > span {
        font-size: 13px;
        color: var(--mg-muted);
      }
    }
    &__buy {
      display: grid;
      gap: 16px;
      padding: 28px;
      background: var(--mg-pale);
      border-radius: var(--mg-r);
    }
    &__price {
      display: grid;
      gap: 2px;
      b {
        font-size: 36px;
        font-weight: 700;
        line-height: 1.1;
        font-variant-numeric: tabular-nums;
      }
      span {
        color: var(--mg-muted);
        font-size: 14px;
      }
    }
    &__btns {
      display: flex;
      gap: 10px;
      align-items: center;
      flex-wrap: wrap;
      .mg-btn {
        min-height: 52px;
        padding: 0 32px;
      }
      .mg-qty {
        background: #fff;
        .mg-qty__btn {
          background: var(--mg-pale);
        }
      }
    }
    &__cmp {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      border: 1px solid var(--mg-line);
      background: #fff;
      display: grid;
      place-items: center;
      cursor: pointer;
      color: var(--mg-muted);
      &:hover,
      &.is-on {
        color: var(--mg-green);
        border-color: var(--mg-green);
      }
    }
    &__incart {
      font-size: 14px;
      a {
        color: var(--mg-green);
        text-decoration: underline;
      }
    }
    ul.mg-prod__terms {
      display: grid;
      gap: 14px;
      li {
        display: grid;
        gap: 2px;
        padding-bottom: 14px;
        border-bottom: 1px solid var(--mg-line);
      }
      b {
        font-weight: 500;
      }
      span {
        color: var(--mg-muted);
        font-size: 14px;
      }
      a {
        color: var(--mg-green);
      }
    }
    &__opt {
      justify-self: start;
      border: 0;
      background: none;
      padding: 0;
      color: var(--mg-green);
      font-weight: 500;
      cursor: pointer;
      text-align: left;
      &:hover {
        text-decoration: underline;
      }
    }
    &__desc {
      max-width: 820px;
    }
    &__rev {
      display: grid;
      gap: 24px;
      max-width: 620px;
    }
    &__revnote {
      color: var(--mg-muted);
    }
    &__revform h3 {
      font-size: 22px;
    }
  }
  .mg-tabs {
    display: flex;
    gap: 6px;
    margin: 72px 0 32px;
    border-bottom: 1px solid var(--mg-line);
    overflow-x: auto;
    scrollbar-width: none;
    button {
      flex: none;
      border: 0;
      background: none;
      padding: 14px 16px;
      font-size: 16px;
      cursor: pointer;
      color: var(--mg-muted);
      border-bottom: 2px solid transparent;
      margin-bottom: -1px;
      white-space: nowrap;
      &.is-on {
        color: var(--mg-ink);
        border-bottom-color: var(--mg-green);
      }
      &:hover {
        color: var(--mg-ink);
      }
    }
  }
  .mg-attrs {
    display: grid;
    max-width: 820px;
    div {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
      gap: 24px;
      padding: 14px 0;
      border-bottom: 1px solid var(--mg-line);
    }
    dt {
      color: var(--mg-muted);
    }
  }


  @media (max-width: 989px) {
    .mg-prod {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
    }
  }
  @media (max-width: 576px) {
    .mg-prod {
      &__buy {
        padding: 20px;
      }
      &__btns {
        .mg-btn {
          flex: 1;
          padding: 0 20px;
        }
      }
      &__arr {
        display: none;
      }
    }
    .mg-attrs div {
      grid-template-columns: minmax(0, 1fr);
      gap: 4px;
    }
    .mg-tabs {
      margin-top: 56px;
    }
  }
}
</style>
