<script lang="ts" setup>
import PzIcon from '~/components/redesign/svoyapaseka/PzIcon.vue'
import PzBuy from '~/components/redesign/svoyapaseka/PzBuy.vue'
import PzShip from '~/components/redesign/svoyapaseka/PzShip.vue'
import PzForm from '~/components/redesign/svoyapaseka/PzForm.vue'
import PzCard from '~/components/redesign/svoyapaseka/PzCard.vue'

const route = useRoute()
const p = pzProduct(String(route.params.id))!
if (!p) throw createError({ statusCode: 404, statusMessage: 'Такого товара нет' })
const sec = pzSections.find((s) => s.id === p.c)!
useSeoMeta({ title: `${p.n} | Пасека Здоровья Букиных, концепт` })
const { look, seen, fav, cmp, toggleFav, toggleCmp } = usePz()
onMounted(() => look(p.id))

const pic = ref(1)
const pics = Array.from({ length: p.g + 1 }, (_, i) => i + 1)
const facts = ([['Вкус', p.taste], ['Аромат', p.aroma], ['Цвет', p.color], ['Консистенция', p.cons], ['Регион сбора', p.region], ['Год сбора', p.year], ['Срок годности', p.term], ['Хранение', p.keep], ['Производитель', p.maker], ['Артикул', p.sku]] as const).filter((x) => x[1])
const rest = pzAll.filter((x) => x.c === p.c && x.id !== p.id && (!p.sub || x.sub === p.sub))
const also = [...rest, ...pzAll.filter((x) => x.badge === 'Хит' && x.id !== p.id && !rest.includes(x))].slice(0, 4)
const looked = computed(() => seen.value.filter((i) => i !== p.id).map((i) => pzProduct(i)!).slice(0, 4))
const mine = ref<{ name: string; text: string }[]>([])
const fields = [{ k: 'name', l: 'Имя', req: true }, { k: 'mail', l: 'E-mail', t: 'email' as const, req: true }, { k: 'text', l: 'Отзыв', t: 'area' as const, req: true }]
const zoom = ref<HTMLDialogElement | null>(null)
</script>

<template>
  <div class="pz-wrap pz-page">
    <p class="pz-crumb"><NuxtLink :to="pzPath(`/catalog/${p.c}`)" class="pz-link">{{ sec.n }}</NuxtLink></p>
    <div class="pz-prod">
      <div class="pz-prod__pics">
        <button type="button" class="pz-prod__pic" :class="{ 'is-scene': pic > 1, 'is-cut': pzCut(p.id) }" aria-label="Увеличить фото" @click="zoom?.showModal()"><img :src="pzPhoto(p, pic)" :alt="p.n" width="720" height="720" /></button>
        <div v-if="pics.length > 1" class="pz-prod__thumbs">
          <button v-for="i in pics" :key="i" type="button" :class="{ on: i === pic }" :aria-label="`Фото ${i}`" @click="pic = i"><img :src="pzPhoto(p, i)" alt="" width="120" height="120" /></button>
        </div>
      </div>
      <div class="pz-prod__info">
        <h1 class="pz-h2">{{ p.n }}</h1>
        <p v-if="p.rn" class="pz-prod__rate"><a href="#reviews">{{ String(p.r).replace('.', ',') }} из 5, {{ p.rn }} {{ pzPlural(p.rn, 'отзыв', 'отзыва', 'отзывов') }}</a></p>
        <p v-if="p.text" class="pz-prod__text">{{ p.text }}</p>
        <PzBuy :p="p" />
        <div class="pz-prod__keep">
          <button type="button" :aria-pressed="fav.includes(p.id)" @click="toggleFav(p.id)"><PzIcon name="heart" />{{ fav.includes(p.id) ? 'В списке желаний' : 'В список желаний' }}</button>
          <button type="button" :aria-pressed="cmp.includes(p.id)" @click="toggleCmp(p.id)"><PzIcon name="compare" />{{ cmp.includes(p.id) ? 'В сравнении' : 'Сравнить' }}</button>
        </div>
      </div>
    </div>

    <div class="pz-sec pz-two">
      <section v-if="facts.length">
        <h2 class="pz-h2">Характеристики</h2>
        <dl class="pz-facts"><div v-for="x in facts" :key="x[0]"><dt>{{ x[0] }}</dt><dd>{{ x[1] }}</dd></div></dl>
      </section>
      <section v-else><h2 class="pz-h2">Вопросы по товару</h2><p class="pz-lead pz-prod__text">Размеры, комплектацию и срок поставки подскажем по телефону <a :href="pzContacts.tel">{{ pzContacts.phone }}</a>, каждый день с 9:00 до 21:00.</p></section>
      <div class="pz-panel"><PzShip :sum="pzMin(p)" :frozen="/^matochnoe-molochko(-v-matochnikakh)?$/.test(p.id)" :goods="p.c === 'pchelovodam'" /></div>
    </div>

    <section id="reviews" class="pz-sec pz-two">
      <div>
        <h2 class="pz-h2">Отзывы</h2>
        <blockquote v-for="r in mine" :key="r.text" class="pz-prod__mine"><p>{{ r.text }}</p><footer class="pz-muted">{{ r.name }}, только что</footer></blockquote>
        <p v-if="p.rn" class="pz-lead pz-prod__text">На сайте {{ p.rn }} {{ pzPlural(p.rn, 'отзыв', 'отзыва', 'отзывов') }} об этом товаре. Прочитать их можно&nbsp;<a :href="`${PZ_ORIG}products/${p.id}`" target="_blank" rel="noopener" class="pz-link">на svoyapaseka.ru</a>.</p>
        <p v-else-if="!mine.length" class="pz-lead pz-prod__text">Об этом товаре ещё не писали. Расскажите первым.</p>
      </div>
      <div class="pz-panel"><h3 class="pz-h4 pz-formhead">Написать отзыв</h3><PzForm :fields="fields" button="Отправить отзыв" done="Спасибо за отзыв!" @sent="(v) => mine.unshift({ name: v.name, text: v.text })" /></div>
    </section>

    <section class="pz-sec"><div class="pz-sec__head"><h2 class="pz-h2">С этим товаром покупают</h2></div><div class="pz-grid"><PzCard v-for="x in also" :key="x.id" :p="x" /></div></section>
    <ClientOnly>
      <section v-if="looked.length" class="pz-sec"><div class="pz-sec__head"><h2 class="pz-h2">Вы уже смотрели</h2></div><div class="pz-grid"><PzCard v-for="x in looked" :key="x.id" :p="x" /></div></section>
    </ClientOnly>

    <dialog ref="zoom" class="pz-dialog pz-zoom" aria-label="Фото товара" @click="zoom?.close()"><img :src="pzPhoto(p, pic)" :alt="p.n" /></dialog>
  </div>
</template>

<style lang="scss">
.pz .pz-crumb {
  margin-bottom: 24px;
}
.pz .pz-prod {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 72px;
  align-items: start;
}
.pz .pz-prod__pic {
  display: block;
  width: 100%;
  border-radius: var(--pz-panel);
  background: var(--pz-pale);
  overflow: hidden;
  cursor: zoom-in;
  img {
    width: 100%;
    aspect-ratio: 1.08;
    padding: 5%;
    object-fit: contain;
    mix-blend-mode: multiply;
  }
  &.is-cut img {
    padding: 0;
  }
  &.is-scene img {
    padding: 0;
    mix-blend-mode: normal;
  }
}
.pz .pz-prod__thumbs {
  display: flex;
  gap: 12px;
  margin-top: 12px;
  button {
    width: 92px;
    border-radius: 18px;
    background: var(--pz-pale);
    overflow: hidden;
    &.on {
      box-shadow: 0 0 0 2px var(--pz-main);
    }
  }
  img {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
  }
}
.pz .pz-prod__info {
  padding-top: 12px;
}
.pz .pz-prod__rate {
  margin-top: 14px;
  color: var(--pz-muted);
}
.pz .pz-prod__text {
  max-width: 52ch;
  margin: 20px 0 28px;
  font-size: 19px;
}
.pz .pz-prod__keep {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 28px;
  margin-top: 24px;
  button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    &:hover,
    &[aria-pressed='true'] {
      color: var(--pz-main);
    }
  }
}
.pz .pz-facts {
  margin-top: 28px;
  > div {
    display: grid;
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 24px;
    padding: 11px 0;
  }
  dt {
    color: var(--pz-muted);
  }
}
.pz .pz-formhead {
  margin-bottom: 20px;
}
.pz .pz-prod__mine {
  margin-top: 24px;
  p {
    font-size: 20px;
  }
}
.pz .pz-zoom {
  width: min(92vw, 860px);
  cursor: zoom-out;
  img {
    width: 100%;
  }
}
@media (max-width: 989px) {
  .pz .pz-prod {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
}
@media (max-width: 768px) {
  .pz .pz-facts > div {
    grid-template-columns: 120px minmax(0, 1fr);
    gap: 16px;
  }
}
</style>
