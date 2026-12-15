<script lang="ts" setup>
// «Поиск проектов» оригинала: выпадающие списки по свойствам и диапазоны «от — до». Значения и числа — из проектов, недоступные гаснут
import { dnFilter, dnFinderGroups, dnNum, dnRangeFields, dnSelectFields, type DnProject, type DnQuery } from '~/utils/donator'

const props = defineProps<{ base: DnProject[]; modelValue: DnQuery }>()
const emit = defineEmits<{ 'update:modelValue': [DnQuery] }>()

const set = (k: string, v: string) => {
  const next = { ...props.modelValue, [k]: v }
  if (!v) delete next[k]
  emit('update:modelValue', next)
}
// Варианты поля считаются по остальным условиям — чтобы не выбрать пустое сочетание
const options = (field: string) => {
  const k = `p${dnSelectFields.indexOf(field)}`
  const rest = { ...props.modelValue }
  delete rest[k]
  const pool = dnFilter(props.base, rest)
  const c = new Map<string, number>()
  pool.forEach((p) => {
    const v = p.params[field]
    if (v) c.set(v, (c.get(v) ?? 0) + 1)
  })
  return [...c.entries()].sort((a, b) => b[1] - a[1])
}
const has = (field: string) => props.base.some((p) => p.params[field])
const hasRange = (i: number) => props.base.some((p) => dnNum(p, dnRangeFields[i].k).length)
const groups = computed(() =>
  dnFinderGroups
    .map((g) => ({ ...g, f: g.f.filter(has), r: g.r.filter(hasRange) }))
    .filter((g) => g.f.length || g.r.length),
)
const range = (i: number) => (props.modelValue[`r${i}`] ?? '-').split('-')
const setRange = (i: number, side: 0 | 1, v: string) => {
  const r = range(i)
  r[side] = v.replace(/\D/g, '')
  set(`r${i}`, r[0] || r[1] ? `${r[0]}-${r[1]}` : '')
}
const label = (f: string) => f.replace('Подъемные', 'Подъёмные').replace('Встроенный ', '').replace('Встроенная ', '')
</script>

<template>
  <div class="dn-finder">
    <fieldset v-for="g in groups" :key="g.n" class="dn-finder__group">
      <legend>{{ g.n }}</legend>
      <div class="dn-finder__fields">
        <label v-for="f in g.f" :key="f" class="dn-field">
          <span>{{ label(f) }}</span>
          <select :value="modelValue[`p${dnSelectFields.indexOf(f)}`] ?? ''" @change="set(`p${dnSelectFields.indexOf(f)}`, ($event.target as HTMLSelectElement).value)">
            <option value="">Выбор</option>
            <option v-for="[v, n] in options(f)" :key="v" :value="v">{{ v }} ({{ n }})</option>
          </select>
        </label>
        <div v-for="i in g.r" :key="`r${i}`" class="dn-field dn-field--range">
          <span>{{ dnRangeFields[i].n }}</span>
          <div>
            <input :value="range(i)[0]" inputmode="numeric" placeholder="от" :aria-label="`${dnRangeFields[i].n}, от`" @change="setRange(i, 0, ($event.target as HTMLInputElement).value)" />
            <i>—</i>
            <input :value="range(i)[1]" inputmode="numeric" placeholder="до" :aria-label="`${dnRangeFields[i].n}, до`" @change="setRange(i, 1, ($event.target as HTMLInputElement).value)" />
          </div>
        </div>
      </div>
    </fieldset>
  </div>
</template>

<style lang="scss">
.dn {
  .dn-finder {
    display: grid;
    gap: 32px;

    &__group {
      margin: 0;
      padding: 0;
      border: 0;
      min-width: 0;

      legend {
        margin-bottom: 14px;
        padding: 0;
        font-size: 17px;
        font-weight: 500;
      }
    }

    &__fields {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 14px 16px;
      align-items: start;
    }
  }

  .dn-field {
    display: grid;
    align-content: start;
    gap: 10px;
    min-width: 0;

    > span {
      font-size: 13px;
      color: var(--dn-mute);
    }

    select,
    input {
      width: 100%;
      min-width: 0;
      height: 46px;
      padding: 0 14px;
      border: 1px solid var(--dn-line);
      border-radius: var(--dn-s);
      background: #fff;
      color: var(--dn-ink);
      font: inherit;
      font-size: 15px;
      outline: 0;

      &:focus {
        border-color: var(--dn-ink);
      }
    }

    select {
      appearance: none;
      padding-right: 40px;
      background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%236f6259' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 6l4 4 4-4'/%3E%3C/svg%3E") right 14px center / 16px no-repeat;
      text-overflow: ellipsis;
    }

    &--range div {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
      align-items: center;
      gap: 8px;

      i {
        font-style: normal;
        color: var(--dn-mute);
      }
    }
  }
}
</style>
