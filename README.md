# UInputNumber Number input

English | [简体中文](https://github.com/UiloOrg/kit-input-number/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Numeric input with configurable step, precision, bounds and optional controls on one or both sides.

- Category：Form
- Since：0.1.0
- Repository：[UiloOrg/kit-input-number](https://github.com/UiloOrg/kit-input-number)

## Install

```bash
pnpm add @uilo/kit-input-number
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputNumber } from '@uilo/kit-input-number';

const count = ref(2);
const bounded = ref(5);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Overflow limit</h3>
      <UInputNumber v-model="count" :max="10" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Limit hint</h3>
      <UInputNumber v-model="bounded" :min="1" :max="9" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic and bounded usage
- `FeaturesDemo.en-US.vue`: Step and precision
- `StatesDemo.en-US.vue`: Precision, disabled and readonly

## API

### Props

| Prop                | Type                          | Default                   | Description                                                                 |
| ------------------- | ----------------------------- | ------------------------- | --------------------------------------------------------------------------- |
| `modelValue?`       | `number \| null`              | `0`                       | Current value.                                                              |
| `min?`              | `number`                      | `0`                       | Minimum value.                                                              |
| `max?`              | `number`                      | `100`                     | Maximum value.                                                              |
| `step?`             | `number`                      | `1`                       | Increment step.                                                             |
| `stepStrictly?`     | `boolean`                     | `false`                   | Only allow multiples of step.                                               |
| `precision?`        | `number`                      | `—`                       | Decimal precision.                                                          |
| `disabled?`         | `boolean`                     | `false`                   | Disabled state.                                                             |
| `readonly?`         | `boolean`                     | `false`                   | Readonly state.                                                             |
| `clearable?`        | `boolean`                     | `false`                   | Show a clear button when a value is present; clearing applies valueOnClear. |
| `clearLabel?`       | `string`                      | `内置“清除”（随 locale）` | Accessible name for the clear button; defaults to the current locale label. |
| `size?`             | `InputNumberSize`             | `'md'`                    | Size token; falls back to the global config, then md.                       |
| `controls?`         | `boolean`                     | `true`                    | Show increment and decrement controls.                                      |
| `controlsPosition?` | `InputNumberControlsPosition` | `'both'`                  | Control placement: both sides or stacked on the right.                      |
| `placeholder?`      | `string`                      | `—`                       | Placeholder text when empty.                                                |
| `valueOnClear?`     | `InputNumberValueOnClear`     | `null`                    | Value to restore when cleared; null keeps it empty.                         |
| `id?`               | `string`                      | `—`                       | —                                                                           |
| `name?`             | `string`                      | `—`                       | —                                                                           |
| `ariaLabel?`        | `string`                      | `—`                       | Accessible name of the input.                                               |
| `increaseLabel?`    | `string`                      | `'增加'`                  | Accessible name of the increase control.                                    |
| `decreaseLabel?`    | `string`                      | `'减少'`                  | Accessible name of the decrease control.                                    |

### Events

| Event               | Payload                       | Description |
| ------------------- | ----------------------------- | ----------- |
| `update:modelValue` | `[value: number \| null]`     | —           |
| `change`            | `[value: number \| null]`     | —           |
| `overlimit`         | `[direction: 'min' \| 'max']` | —           |
| `focus`             | `[event: FocusEvent]`         | —           |
| `blur`              | `[event: FocusEvent]`         | —           |

### Slots

| Slot     | Payload | Description                                                           |
| -------- | ------- | --------------------------------------------------------------------- |
| `suffix` | —       | Content between the field and the controls, e.g. a unit or an action. |

### Type definitions

#### `InputNumberSize`

数字输入框尺寸档位。

```ts
'sm' | 'md' | 'lg';
```

#### `InputNumberControlsPosition`

增减按钮位置：两侧（默认）或输入框右侧堆叠。

```ts
'both' | 'right';
```

#### `InputNumberValueOnClear`

清空输入时回填的值。

```ts
number | 'min' | 'max' | null;
```
