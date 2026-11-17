<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';

import type { Emits, Props } from './stepper.types';

const props = withDefaults(defineProps<Props>(), {
  modelValue: 0,
  min: 0,
  max: 100,
  step: 1,
  precision: 0,
  disabled: false,
  readonly: false,
  size: 'md',
  controls: true,
  increaseLabel: '增加',
  decreaseLabel: '减少',
});
const emit = defineEmits<Emits>();

const internal = ref(0);
const draft = ref('');
const editing = ref(false);
let repeatTimer: ReturnType<typeof setInterval> | null = null;

watch(
  () => props.modelValue,
  (value) => {
    if (!editing.value) internal.value = Number.isFinite(value) ? value : 0;
  },
  { immediate: true },
);

const round = (value: number): number => {
  const factor = 10 ** (props.precision ?? 0);
  return Math.round(value * factor) / factor;
};
const clamp = (value: number): number => Math.min(props.max, Math.max(props.min, value));
const format = (value: number): string =>
  props.precision > 0 ? value.toFixed(props.precision) : String(value);
const display = computed(() =>
  editing.value ? draft.value : format(clamp(round(internal.value))),
);

const locked = computed(() => props.disabled || props.readonly);
const decreaseDisabled = computed(() => locked.value);
const increaseDisabled = computed(() => locked.value);

const apply = (raw: number): void => {
  if (locked.value) return;
  if (raw > props.max) emit('overlimit', 'max');
  if (raw < props.min) emit('overlimit', 'min');
  const next = clamp(round(raw));
  if (next === internal.value) return;
  internal.value = next;
  emit('update:modelValue', next);
  emit('change', next);
};
const increase = (): void => apply(internal.value + props.step);
const decrease = (): void => apply(internal.value - props.step);

const onInput = (event: Event): void => {
  editing.value = true;
  draft.value = (event.target as HTMLInputElement).value;
};
const commitDraft = (): void => {
  if (!editing.value) return;
  const parsed = Number(draft.value.trim().replace(',', '.'));
  editing.value = false;
  if (draft.value.trim() === '' || Number.isNaN(parsed)) {
    draft.value = '';
    return;
  }
  apply(parsed);
};
const onKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'ArrowUp') {
    event.preventDefault();
    increase();
  } else if (event.key === 'ArrowDown') {
    event.preventDefault();
    decrease();
  } else if (event.key === 'Enter') {
    event.preventDefault();
    commitDraft();
  }
};

const stopRepeat = (): void => {
  if (repeatTimer !== null) {
    clearInterval(repeatTimer);
    repeatTimer = null;
  }
};
const startRepeat = (direction: 'increase' | 'decrease'): void => {
  if (locked.value) return;
  stopRepeat();
  const run = direction === 'increase' ? increase : decrease;
  repeatTimer = setTimeout(() => {
    run();
    repeatTimer = setInterval(run, 70);
  }, 360);
};

onBeforeUnmount(stopRepeat);
</script>

<template>
  <div
    class="u-stepper"
    :class="[`u-stepper--${size}`, { 'is-disabled': disabled, 'is-readonly': readonly }]"
  >
    <button
      v-if="controls"
      class="u-stepper__control"
      type="button"
      :disabled="decreaseDisabled"
      :aria-label="decreaseLabel"
      @click="decrease"
      @pointerdown="startRepeat('decrease')"
      @pointerup="stopRepeat"
      @pointerleave="stopRepeat"
      @pointercancel="stopRepeat"
    >
      −
    </button>
    <input
      class="u-stepper__input"
      type="text"
      inputmode="decimal"
      role="spinbutton"
      :value="display"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :aria-valuenow="internal"
      :disabled="disabled"
      :readonly="readonly"
      @input="onInput"
      @change="commitDraft"
      @blur="commitDraft"
      @keydown="onKeydown"
    />
    <button
      v-if="controls"
      class="u-stepper__control"
      type="button"
      :disabled="increaseDisabled"
      :aria-label="increaseLabel"
      @click="increase"
      @pointerdown="startRepeat('increase')"
      @pointerup="stopRepeat"
      @pointerleave="stopRepeat"
      @pointercancel="stopRepeat"
    >
      +
    </button>
  </div>
</template>

<style scoped>
.u-stepper {
  display: inline-flex;
  align-items: stretch;
  overflow: hidden;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.u-stepper.is-disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.u-stepper__control {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-space-8);
  padding: 0;
  border: 0;
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-16);
  line-height: var(--uilo-line-height-none);
  cursor: pointer;
}

.u-stepper__control:disabled {
  cursor: not-allowed;
  color: var(--uilo-color-text-secondary);
}

.u-stepper__input {
  width: calc(var(--uilo-space-8) + var(--uilo-space-4));
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border: 0;
  background: transparent;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
  text-align: center;
}

.u-stepper__input:focus-visible {
  outline: 2px solid var(--uilo-color-action-primary);
  outline-offset: calc(-1 * var(--uilo-space-1) / 2);
}

.u-stepper--sm .u-stepper__control {
  width: var(--uilo-space-6);
}

.u-stepper--sm .u-stepper__input {
  font-size: var(--uilo-font-size-12);
}

.u-stepper--lg .u-stepper__control {
  width: var(--uilo-space-10);
}

.u-stepper--lg .u-stepper__input {
  font-size: var(--uilo-font-size-16);
}
</style>
