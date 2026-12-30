<script lang="ts" setup>
import { klContacts, klPath, klPic, klProduct, klProducts, klRub } from '~/utils/pchelaru'
import { useKlCart } from '~/composables/usePchelaru'
import KlQty from '~/components/redesign/pchelaru/KlQty.vue'
import KlCard from '~/components/redesign/pchelaru/KlCard.vue'
import KlForm from '~/components/redesign/pchelaru/KlForm.vue'

const p = klProduct(String(useRoute().params.id))
if (!p) throw createError({ statusCode: 404, statusMessage: 'Нет такого товара', fatal: true })
useSeoMeta({ title: `${p.n} | Пасека Калёнова, концепт редизайна` })
const { add } = useKlCart()
const opt = ref(0)
const n = ref(1)
const price = computed(() => p.opts?.[opt.value]?.price ?? p.price)
const pic = computed(() => p.markPics?.[opt.value] ?? p.pic)
const others = klProducts.filter((x) => x.g === p.g && x.id !== p.id).slice(0, 4)
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-split kl-item">
      <div class="kl-item__pic" :class="{ hang: p!.pic.startsWith('s') }"><img :src="klPic(pic)" :alt="p!.n" width="800" height="800" /></div>
      <div class="kl-text">
        <h1 class="kl-h2">{{ p!.n }}</h1>
        <p v-if="p!.when" class="kl-item__when">{{ p!.when }}</p>
        <p v-for="t in p!.text" :key="t">{{ t }}</p>
        <div v-if="p!.opts || p!.mark" class="kl-opts" role="group" aria-label="Вариант">
          <template v-if="p!.opts">
            <button v-for="(o, i) in p!.opts" :key="o.n" type="button" :class="{ on: opt === i }" :aria-pressed="opt === i" @click="opt = i"><span>{{ o.n }}</span><b>{{ klRub(o.price) }}</b></button>
          </template>
          <template v-else>
            <button v-for="(o, i) in ['Немеченая', 'Меченая']" :key="o" type="button" :class="{ on: opt === i }" :aria-pressed="opt === i" @click="opt = i"><span>{{ o }}</span></button>
          </template>
        </div>
        <p class="kl-item__price"><b>{{ klRub(price * n) }}</b>{{ ' ' }}<template v-if="!p!.opts">{{ n > 1 ? `${klRub(price)} за ${p!.unit === 'пакет' ? 'пакет' : p!.unit}` : p!.unit }}</template></p>
        <div class="kl-btns kl-item__buy">
          <KlQty v-model="n" />
          <button type="button" class="kl-btn kl-btn--main" @click="add(p!, opt, n)">В корзину</button>
        </div>
        <p v-if="p!.live" class="kl-item__note">Предоплаты нет, расчёт на пасеке. О дне приезда договариваемся по телефону <a :href="klContacts.tel" class="kl-link">{{ klContacts.phone }}</a>.</p>
        <p v-else class="kl-item__note">В Москву вожу по средам, бесплатно до метро внутри Кольцевой. <NuxtLink :to="klPath('/delivery')" class="kl-link">О доставке</NuxtLink></p>
      </div>
    </div>

    <section v-if="p!.id === 'molochko'" class="kl-sec kl-panel kl-split">
      <div class="kl-text">
        <h2 class="kl-h2">Заказать молочко с доставкой</h2>
        <p>Напишите, сколько упаковок или граммов нужно. Для почты укажите полный адрес, для Москвы хватит имени и телефона: о месте встречи договоримся во вторник.</p>
      </div>
      <KlForm form="molochko" btn="Отправить заказ" subject="Маточное молочко с пасеки в Гаврилово" />
    </section>

    <section class="kl-sec">
      <h2 class="kl-h2 kl-shop__h">Ещё в этом разделе</h2>
      <div class="kl-grid"><KlCard v-for="x in others" :key="x.id" :p="x" /></div>
    </section>
  </div>
</template>

<style lang="scss">
.kl {
  .kl-shop__h {
    margin-bottom: 32px;
  }
  .kl-item__pic {
    display: grid;
    place-items: center;
    aspect-ratio: 1;
    border-radius: var(--kl-panel);
    background: var(--kl-pale);
    overflow: hidden;
    img {
      width: 84%;
      height: auto;
    }
    &.hang img {
      width: 96%;
      transform: translateY(6%);
    }
  }
  .kl-item .kl-text {
    padding-top: 16px;
  }
  .kl-item__when {
    color: var(--kl-main);
  }
  .kl-opts {
    display: grid;
    gap: 8px;
    max-width: 460px;
    button {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      min-height: 52px;
      align-items: center;
      padding: 10px 20px;
      border: 1px solid var(--kl-line);
      border-radius: 16px;
      background: #fff;
      text-align: left;
      cursor: pointer;
      b {
        white-space: nowrap;
      }
      &.on {
        border-color: var(--kl-main);
        box-shadow: inset 0 0 0 1px var(--kl-main);
      }
    }
  }
  .kl-item__price {
    color: var(--kl-muted);
    b {
      margin-right: 6px;
      font-size: 36px;
      line-height: 1.2;
      letter-spacing: -0.02em;
      color: var(--kl-ink);
    }
  }
  .kl-item .kl-item__buy {
    margin-top: 16px;
  }
  .kl-item__note {
    font-size: 15px;
    color: var(--kl-muted);
  }
}
@media (max-width: 768px) {
  .kl .kl-item__buy .kl-btn {
    flex: 1;
  }
}
</style>
