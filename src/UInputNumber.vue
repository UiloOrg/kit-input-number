<script lang="ts">
/**
 * 数字输入框尺寸档位。
 * @en Number input size.
 */
export type InputNumberSize = 'sm' | 'md' | 'lg';

/**
 * 增减按钮位置：两侧（默认）或输入框右侧堆叠。
 * @en Stepper button placement: both sides (default) or stacked on the right.
 */
export type InputNumberControlsPosition = 'both' | 'right';

/**
 * 清空输入时回填的值。
 * @en Value restored when the input is cleared.
 */
export type InputNumberValueOnClear = number | 'min' | 'max' | null;

const UPDATE_MODEL_EVENT = 'update:modelValue' as const;

/** 数字输入框属性。 */
export interface Props {
  /**
   * 当前值；null 表示空值。
   * @default 0
   * @en Current value; null means empty.
   */
  modelValue?: number | null;
  /**
   * 最小值。
   * @default 0
   * @en Minimum value.
   */
  min?: number;
  /**
   * 最大值。
   * @default 100
   * @en Maximum value.
   */
  max?: number;
  /**
   * 每次增减的步长。
   * @default 1
   * @en Increment step.
   */
  step?: number;
  /**
   * 只允许 step 的整数倍。
   * @default false
   * @en Only allow multiples of step.
   */
  stepStrictly?: boolean;
  /**
   * 小数位数；未指定时按 step 推导。
   * @en Decimal precision; derived from step when omitted.
   */
  precision?: number;
  /**
   * 是否禁用。
   * @default false
   * @en Disabled state.
   */
  disabled?: boolean;
  /**
   * 是否只读。
   * @default false
   * @en Readonly state.
   */
  readonly?: boolean;
  /**
   * 有值时显示清空按钮，清空按 valueOnClear 回填。
   * @default false
   * @en Show a clear button when a value is present; clearing applies valueOnClear.
   */
  clearable?: boolean;
  /**
   * 清空按钮的无障碍名称。
   * @default 内置“清除”（随 locale）
   * @defaultEn Built-in "Clear" (locale-aware)
   * @en Accessible name for the clear button; defaults to the current locale label.
   */
  clearLabel?: string;
  /**
   * 尺寸档位；未传入时跟随全局配置，未配置回退 md。
   * @default 'md'
   * @en Size token; falls back to the global config, then md.
   */
  size?: InputNumberSize;
  /**
   * 是否显示增减按钮。
   * @default true
   * @en Show increment and decrement controls.
   */
  controls?: boolean;
  /**
   * 增减按钮位置。
   * @default 'both'
   * @en Position of the increment/decrement controls.
   */
  controlsPosition?: InputNumberControlsPosition;
  /** 空值时的占位文本。 */
  placeholder?: string;
  /**
   * 文本对齐方式。
   * @default 'center'
   * @en Text alignment.
   */
  align?: 'start' | 'center' | 'end';
  /**
   * 原生 inputmode。
   * @default 'decimal'
   * @en Native inputmode.
   */
  inputmode?: 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search';
  /**
   * 是否必填。
   * @default false
   * @en Whether required.
   */
  required?: boolean;
  /**
   * 关联可见标签的 id。
   * @en Id of the visible label.
   */
  ariaLabelledby?: string;
  /**
   * 关联提示或错误文本的 id。
   * @en Id of the hint or error text.
   */
  ariaDescribedby?: string;
  /**
   * 错误态，写入 aria-invalid。
   * @default false
   * @en Invalid state, sets aria-invalid.
   */
  invalid?: boolean;
  /**
   * 清空输入时回填的值；null 表示保持为空。
   * @default null
   * @en Value to restore when cleared; null keeps it empty.
   */
  valueOnClear?: InputNumberValueOnClear;
  /** 原生 id，用于 label 关联。 */
  id?: string;
  /** 原生 name，用于表单提交。 */
  name?: string;
  /** 输入框的无障碍名称。 */
  ariaLabel?: string;
  /**
   * 增加按钮的可访问名称。
   * @default '增加'
   * @defaultEn 'Increase'
   * @en Accessible name of the increase control.
   */
  increaseLabel?: string;
  /**
   * 减少按钮的可访问名称。
   * @default '减少'
   * @defaultEn 'Decrease'
   * @en Accessible name of the decrease control.
   */
  decreaseLabel?: string;
}

/** 数字输入框事件。 */
export interface Emits {
  /** 值变化；null 表示空值。 */
  'update:modelValue': [value: number | null];
  /** 值变化（与 update 同时触发）。 */
  change: [value: number | null];
  /** 达到上/下边界。 */
  overlimit: [direction: 'min' | 'max'];
  /** 获得焦点。 */
  focus: [event: FocusEvent];
  /** 失去焦点。 */
  blur: [event: FocusEvent];
}

/** 数字输入框插槽。 */
export interface Slots {
  /**
   * 输入框左侧内容，例如货币符号。
   * @en Leading content inside the field, e.g. a currency symbol.
   */
  prefix: () => unknown;
  /**
   * 输入框与增减按钮之间的内容，例如单位或操作按钮。
   * @en Content between the field and the controls, e.g. a unit or an action.
   */
  suffix: () => unknown;
}

/** 数字输入框实例。 */
export interface Expose {
  /** 根元素。 */
  root: HTMLElement | null;
  /** 原生输入元素。 */
  input: HTMLInputElement | null;
  /** 聚焦。 */
  focus: () => void;
  /** 失焦。 */
  blur: () => void;
  /** 选中输入内容。 */
  select: () => void;
}
</script>

<script setup lang="ts">
import { useComponentSize, useUiloLocale, useComponentProps } from '@uilo/kit-config';
import { UIcon } from '@uilo/kit-icon';
import { computed, nextTick, onBeforeUnmount, ref, useAttrs, watch } from 'vue';

import type { HTMLAttributes } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: 0,
  precision: undefined,
  clearLabel: '',
  size: 'md',
  id: '',
  name: '',
  ariaLabel: '',
  min: 0,
  max: 100,
  step: 1,
  stepStrictly: false,
  disabled: false,
  readonly: false,
  clearable: false,
  controls: true,
  controlsPosition: 'both',
  placeholder: '',
  align: 'center',
  inputmode: 'decimal',
  required: false,
  ariaLabelledby: '',
  ariaDescribedby: '',
  invalid: false,
  valueOnClear: null,
  increaseLabel: '',
  decreaseLabel: '',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UInputNumber', rawProps);
defineOptions({ inheritAttrs: false });
defineSlots<Slots>();

const { locale } = useUiloLocale();
const attrs = useAttrs();
const root = ref<HTMLElement>();
const inputRef = ref<HTMLInputElement>();
const rootAttrs = computed(() => ({
  class: attrs.class as HTMLAttributes['class'],
  style: attrs.style as HTMLAttributes['style'],
}));
const controlAttrs = computed(() => {
  const rest = { ...attrs };
  delete rest.class;
  delete rest.style;
  return rest;
});
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'UInputNumber');

const internal = ref<number | null>(0);
const draft = ref('');
const editing = ref(false);
let repeatDelay: ReturnType<typeof setTimeout> | null = null;
let repeatTimer: ReturnType<typeof setInterval> | null = null;

watch(
  () => props.modelValue,
  (value) => {
    if (editing.value) return;
    internal.value = typeof value === 'number' && Number.isFinite(value) ? value : null;
  },
  { immediate: true },
);

const decimalsOf = (value: number): number => {
  const text = String(value);
  const index = text.indexOf('.');
  return index < 0 ? 0 : text.length - index - 1;
};
const resolvedPrecision = computed(() => props.precision ?? decimalsOf(props.step));

const round = (value: number): number => {
  const factor = 10 ** resolvedPrecision.value;
  return Math.round(value * factor) / factor;
};
const clamp = (value: number): number => Math.min(props.max, Math.max(props.min, value));
const quantize = (value: number): number => {
  if (!props.stepStrictly || props.step === 0) return value;
  return Math.round(value / props.step) * props.step;
};
const format = (value: number): string =>
  resolvedPrecision.value > 0 ? value.toFixed(resolvedPrecision.value) : String(value);
const display = computed(() =>
  editing.value ? draft.value : internal.value === null ? '' : format(clamp(round(internal.value))),
);

const locked = computed(() => props.disabled || props.readonly);
const hasValue = computed(() =>
  editing.value ? draft.value.trim() !== '' : internal.value !== null,
);

const resolvedValueOnClear = (): number | null => {
  if (props.valueOnClear === 'min') return props.min;
  if (props.valueOnClear === 'max') return props.max;
  return props.valueOnClear;
};

const commit = (value: number | null): void => {
  if (locked.value) return;
  if (value === null) {
    if (internal.value === null) return;
    internal.value = null;
    emit(UPDATE_MODEL_EVENT, null);
    emit('change', null);
    return;
  }
  if (value > props.max) emit('overlimit', 'max');
  if (value < props.min) emit('overlimit', 'min');
  const next = clamp(round(quantize(value)));
  if (next === internal.value) return;
  internal.value = next;
  emit(UPDATE_MODEL_EVENT, next);
  emit('change', next);
};

const increase = (): void => {
  if (internal.value === null) {
    commit(props.min);
    return;
  }
  commit(internal.value + props.step);
};
const decrease = (): void => {
  if (internal.value === null) {
    commit(props.min);
    return;
  }
  commit(internal.value - props.step);
};

const clear = (): void => {
  draft.value = '';
  editing.value = false;
  commit(resolvedValueOnClear());
  void nextTick(() => inputRef.value?.focus());
};

const focus = (): void => inputRef.value?.focus();
const blur = (): void => inputRef.value?.blur();
const select = (): void => inputRef.value?.select();

defineExpose({ root, input: inputRef, focus, blur, select });

const onInput = (event: Event): void => {
  editing.value = true;
  draft.value = (event.target as HTMLInputElement).value;
};
const commitDraft = (): void => {
  if (!editing.value) return;
  const text = draft.value.trim();
  editing.value = false;
  if (text === '') {
    commit(resolvedValueOnClear());
    return;
  }
  const parsed = Number(text.replace(',', '.'));
  if (Number.isNaN(parsed)) {
    draft.value = '';
    return;
  }
  commit(parsed);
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
  if (repeatDelay !== null) {
    clearTimeout(repeatDelay);
    repeatDelay = null;
  }
  if (repeatTimer !== null) {
    clearInterval(repeatTimer);
    repeatTimer = null;
  }
};
const startRepeat = (direction: 'increase' | 'decrease'): void => {
  if (locked.value) return;
  stopRepeat();
  const run = direction === 'increase' ? increase : decrease;
  repeatDelay = setTimeout(() => {
    run();
    repeatTimer = setInterval(run, 70);
  }, 360);
};

onBeforeUnmount(stopRepeat);
</script>

<template>
  <div
    v-bind="rootAttrs"
    ref="root"
    class="u-input-number"
    :class="[
      `u-input-number--${resolvedSize}`,
      `u-input-number--controls-${controlsPosition}`,
      `u-input-number--align-${align}`,
      { 'is-disabled': disabled, 'is-readonly': readonly, 'is-invalid': invalid },
    ]"
  >
    <button
      v-if="controls && controlsPosition === 'both'"
      class="u-input-number__control"
      type="button"
      :disabled="locked"
      :aria-label="decreaseLabel || locale.common.decrease"
      @click="decrease"
      @pointerdown="startRepeat('decrease')"
      @pointerup="stopRepeat"
      @pointerleave="stopRepeat"
      @pointercancel="stopRepeat"
    >
      <UIcon name="minus" size="sm" />
    </button>
    <span v-if="$slots.prefix" class="u-input-number__prefix"><slot name="prefix" /></span>
    <input
      v-bind="controlAttrs"
      :id="id"
      ref="inputRef"
      class="u-input-number__input"
      type="text"
      :inputmode="inputmode"
      role="spinbutton"
      :name="name || undefined"
      :value="display"
      :placeholder="placeholder"
      :aria-label="ariaLabel || undefined"
      :aria-labelledby="ariaLabelledby || undefined"
      :aria-describedby="ariaDescribedby || undefined"
      :aria-invalid="invalid ? 'true' : undefined"
      :aria-required="required ? 'true' : undefined"
      :required="required"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :aria-valuenow="internal === null ? undefined : internal"
      :disabled="disabled"
      :readonly="readonly"
      @input="onInput"
      @change="commitDraft"
      @blur="
        commitDraft();
        emit('blur', $event);
      "
      @focus="emit('focus', $event)"
      @keydown="onKeydown"
    />
    <button
      v-if="clearable && hasValue && !disabled && !readonly"
      type="button"
      class="u-input-number__clear"
      :aria-label="clearLabel || locale.common.clear"
      @click="clear"
    >
      <UIcon name="close" size="sm" />
    </button>
    <span v-if="$slots.suffix" class="u-input-number__suffix"><slot name="suffix" /></span>
    <button
      v-if="controls && controlsPosition === 'both'"
      class="u-input-number__control"
      type="button"
      :disabled="locked"
      :aria-label="increaseLabel || locale.common.increase"
      @click="increase"
      @pointerdown="startRepeat('increase')"
      @pointerup="stopRepeat"
      @pointerleave="stopRepeat"
      @pointercancel="stopRepeat"
    >
      <UIcon name="plus" size="sm" />
    </button>
    <span v-if="controls && controlsPosition === 'right'" class="u-input-number__controls">
      <button
        class="u-input-number__control u-input-number__control--step"
        type="button"
        :disabled="locked"
        :aria-label="increaseLabel || locale.common.increase"
        @click="increase"
        @pointerdown="startRepeat('increase')"
        @pointerup="stopRepeat"
        @pointerleave="stopRepeat"
        @pointercancel="stopRepeat"
      >
        <UIcon name="chevron-up" size="sm" />
      </button>
      <button
        class="u-input-number__control u-input-number__control--step"
        type="button"
        :disabled="locked"
        :aria-label="decreaseLabel || locale.common.decrease"
        @click="decrease"
        @pointerdown="startRepeat('decrease')"
        @pointerup="stopRepeat"
        @pointerleave="stopRepeat"
        @pointercancel="stopRepeat"
      >
        <UIcon name="chevron-down" size="sm" />
      </button>
    </span>
  </div>
</template>

<style scoped>
.u-input-number {
  display: inline-flex;
  align-items: stretch;
  overflow: hidden;
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
}

.u-input-number--sm {
  height: var(--uilo-control-height-sm);
  min-height: var(--uilo-control-height-touch-min);
}

.u-input-number--md {
  height: var(--uilo-control-height-md);
  min-height: var(--uilo-control-height-touch-min);
}

.u-input-number--lg {
  height: var(--uilo-control-height-lg);
  min-height: var(--uilo-control-height-touch-min);
}

.u-input-number:hover:not(.is-disabled) {
  border-color: var(--uilo-color-border-strong);
}

.u-input-number:focus-within {
  border-color: var(--uilo-color-action-primary);
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-pixel-offset);
}

.u-input-number.is-invalid {
  border-color: var(--uilo-color-state-danger);
}

.u-input-number.is-disabled {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-input-number__control {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: var(--uilo-space-8);
  padding: 0;
  border: 0;
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-text-secondary);
  line-height: var(--uilo-line-height-none);
  cursor: pointer;
}

.u-input-number--sm .u-input-number__control {
  width: var(--uilo-space-6);
}

.u-input-number--lg .u-input-number__control {
  width: var(--uilo-space-10);
}

@media (hover: hover) and (pointer: fine) {
  .u-input-number__control:hover:not(:disabled) {
    background: var(--uilo-color-bg-subtle);
    color: var(--uilo-color-text-primary);
  }
}

.u-input-number__control:active:not(:disabled) {
  background: var(--uilo-color-border-subtle);
}

.u-input-number__control:disabled {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-input-number__prefix {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  padding-left: var(--uilo-space-2);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.u-input-number__input {
  flex: 1;
  min-width: calc(var(--uilo-space-8) + var(--uilo-space-4));
  height: 100%;
  padding: 0 var(--uilo-space-2);
  border: 0;
  outline: 0;
  background: transparent;
  color: inherit;
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-input-md);
  text-align: center;
}

.u-input-number--sm .u-input-number__input {
  font-size: var(--uilo-font-size-input-sm);
}

.u-input-number--lg .u-input-number__input {
  font-size: var(--uilo-font-size-input-lg);
}

.u-input-number--align-start .u-input-number__input {
  text-align: start;
}

.u-input-number--align-end .u-input-number__input {
  text-align: end;
}

.u-input-number__input::placeholder {
  color: var(--uilo-color-text-muted);
}

.u-input-number__clear {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
  margin-left: var(--uilo-space-1);
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-full);
  background: transparent;
  color: var(--uilo-color-text-muted);
  cursor: pointer;
}

.u-input-number__clear:hover {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-primary);
}

.u-input-number__control:focus-visible,
.u-input-number__clear:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: calc(-1 * var(--uilo-focus-ring-offset));
}

.u-input-number__suffix {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  padding-right: var(--uilo-space-2);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.u-input-number__controls {
  display: flex;
  flex-shrink: 0;
  flex-direction: column;
  align-self: stretch;
  border-left: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-input-number__control--step {
  flex: 1;
  width: var(--uilo-space-6);
  border-left: 0;
  background: transparent;
}

.u-input-number__control--step + .u-input-number__control--step {
  border-top: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

@media (pointer: coarse) {
  .u-input-number__control {
    width: max(var(--uilo-space-8), var(--uilo-control-height-touch-min));
  }

  .u-input-number__controls {
    flex-direction: row;
  }

  .u-input-number__control--step {
    width: max(var(--uilo-space-6), var(--uilo-control-height-touch-min));
  }

  .u-input-number__control--step + .u-input-number__control--step {
    border-top: 0;
    border-left: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  }

  .u-input-number__clear {
    width: max(var(--uilo-size-20), var(--uilo-control-height-touch-min));
    height: max(var(--uilo-size-20), var(--uilo-control-height-touch-min));
  }
}
</style>
