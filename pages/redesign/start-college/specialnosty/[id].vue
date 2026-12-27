<script lang="ts" setup>
import { stcPath, stcSpec, stcSpecs } from '~/utils/startCollege'
import { useStcPick } from '~/composables/useStartCollege'
import ScDial from '~/components/redesign/start-college/ScDial.vue'
import ScPick from '~/components/redesign/start-college/ScPick.vue'
import ScDocs from '~/components/redesign/start-college/ScDocs.vue'
import ScMark from '~/components/redesign/start-college/ScMark.vue'

const route = useRoute()
const spec = computed(() => stcSpec(String(route.params.id)))
if (!spec.value) throw createError({ statusCode: 404, statusMessage: 'Такой специальности нет' })
const pick = useStcPick()
const others = computed(() => stcSpecs.filter((s) => s.id !== spec.value?.id))
useSeoMeta({ title: () => `${spec.value?.n} — СтАрт-Колледж | Концепт редизайна` })
</script>

<template>
  <div v-if="spec" class="stc-wrap stc-page">
    <NuxtLink :to="stcPath('/specialnosty')" class="stc-link">Все специальности</NuxtLink>
    <section class="stc-one">
      <div class="stc-one__text">
        <h1 class="stc-h1">{{ spec.n }}</h1>
        <p class="stc-lead">Специальность {{ spec.code }}. Квалификация: {{ spec.who.toLowerCase() }}.</p>
        <ScPick :spec="spec" />
        <div class="stc-btns">
          <NuxtLink :to="stcPath('/abitur')" class="stc-btn stc-btn--main">Как поступить</NuxtLink>
        </div>
      </div>
      <ScDial :spec="spec" :base="pick.base" />
    </section>

    <section class="stc-sec stc-one__about">
      <div>
        <h2 class="stc-h2">Чему вы научитесь</h2>
        <p>{{ spec.text }}</p>
      </div>
      <div>
        <h2 class="stc-h2">Место работы</h2>
        <p>{{ spec.jobs }}</p>
      </div>
    </section>

    <section class="stc-sec stc-one__about">
      <div>
        <h2 class="stc-h2">Вступительные испытания</h2>
        <template v-if="spec.examUrl">
          <p>{{ spec.exam }}. Что именно готовить, написано в программе.</p>
          <p><a :href="spec.examUrl" target="_blank" rel="noopener" class="stc-link">Программа испытаний</a></p>
        </template>
        <p v-else>Не проводятся, достаточно подать документы.</p>
      </div>
      <div>
        <h2 class="stc-h2">Документы</h2>
        <ScDocs :items="spec.docs" class="stc-one__docs" />
      </div>
    </section>

    <section class="stc-sec">
      <h2 class="stc-h2">Другие специальности</h2>
      <div class="stc-one__others">
        <NuxtLink v-for="s in others" :key="s.id" :to="stcPath(`/specialnosty/${s.id}`)" class="stc-panel">
          <ScMark :id="s.id" />
          <span class="stc-h3">{{ s.n }}</span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<style lang="scss">
.stc .stc-one {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 480px);
  align-items: center;
  gap: 88px;
  margin-top: 28px;

  &__text {
    display: grid;
    gap: 28px;
  }

  .stc-h1 {
    font-size: clamp(31px, 3.7vw, 54px);
    overflow-wrap: break-word;
  }

  &__about {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 48px 80px;

    p {
      margin-top: 20px;
      font-size: 18px;
    }
  }

  &__others {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
    margin-top: 32px;

    a {
      display: flex;
      align-items: center;
      gap: 28px;
      padding: 32px;
    }

    a:hover .stc-h3 {
      color: var(--stc-acc);
    }

    .stc-mark {
      flex: none;
      width: 76px;
      height: 76px;
    }
  }
}

.stc ul.stc-one__docs {
  margin-top: 24px;
}

@media (max-width: 1199px) {
  .stc .stc-one {
    grid-template-columns: minmax(0, 1fr);
    gap: 48px;

    .stc-dial {
      width: 100%;
      max-width: 480px;
      margin: 0 auto;
    }
  }
}

@media (max-width: 768px) {
  .stc .stc-one {
    gap: 24px;

    &__text {
      display: contents;
    }

    .stc-dial {
      order: 1;
      max-width: 320px;
    }

    .stc-pick,
    .stc-btns {
      order: 2;
    }

    &__about,
    &__others {
      grid-template-columns: minmax(0, 1fr);
    }

    &__others a {
      gap: 20px;
      padding: 24px 20px;
    }
  }
}
</style>
