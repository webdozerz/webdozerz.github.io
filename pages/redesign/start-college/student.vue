<script lang="ts" setup>
import { stcContacts, stcStudentLinks, stcStudyDocs } from '~/utils/startCollege'
import ScDocs from '~/components/redesign/start-college/ScDocs.vue'
useSeoMeta({ title: 'Студенту — СтАрт-Колледж | Концепт редизайна' })
</script>

<template>
  <div class="stc-wrap stc-page">
    <h1 class="stc-h1">Студенту</h1>
    <div class="stc-stud">
      <a v-for="l in stcStudentLinks" :key="l.n" :href="l.url" target="_blank" rel="noopener" class="stc-panel">
        <h2 class="stc-h2">{{ l.n }}</h2>
        <p>{{ l.t }}</p>
        <span class="stc-link">Войти</span>
      </a>
    </div>
    <div class="stc-stud stc-stud--plain">
      <section id="raspisanie">
        <h2 class="stc-h3">Расписание</h2>
        <p>Занятия идут с понедельника по пятницу, с 9:00 до 17:30. Расписание на сайте колледжа пока не опубликовано.</p>
      </section>
      <section id="jurnal">
        <h2 class="stc-h3">Электронный журнал</h2>
        <p>В процессе подключения к электронному журналу.</p>
      </section>
      <section>
        <h2 class="stc-h3">Лекции и мастер-классы</h2>
        <p>
          Анонсы выходят во <a :href="stcContacts.vk" target="_blank" rel="noopener" class="stc-link">ВКонтакте</a> и
          <a :href="stcContacts.tg" target="_blank" rel="noopener" class="stc-link">Telegram</a>.
        </p>
      </section>
    </div>
    <section class="stc-sec stc-stud__docs">
      <h2 class="stc-h2">Правила учёбы</h2>
      <ScDocs :items="stcStudyDocs" />
    </section>
  </div>
</template>

<style lang="scss">
.stc .stc-stud {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin-top: 40px;

  a.stc-panel {
    display: flex;
    flex-direction: column;
    align-items: start;
    min-height: 260px;

    &:hover .stc-h2 {
      color: var(--stc-acc);
    }

    .stc-link {
      margin-top: auto;
      padding-top: 24px;
    }
  }

  p {
    max-width: 420px;
    margin-top: 12px;
    color: var(--stc-mute);
  }

  &--plain {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin-top: 56px;
  }

  &__docs {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    gap: 28px 64px;
  }
}

@media (max-width: 989px) {
  .stc .stc-stud {
    grid-template-columns: minmax(0, 1fr);

    a.stc-panel {
      min-height: 200px;
    }

    &--plain {
      gap: 32px;
      margin-top: 40px;
    }

    &__docs {
      grid-template-columns: minmax(0, 1fr);
    }
  }
}
</style>
