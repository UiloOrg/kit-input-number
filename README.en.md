# UInputNumber InputNumber

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Increment a number by a fixed step with bounds, precision and keyboard support.

- Category：Form
- Since：0.1.0

## Install

```bash
pnpm add @uilo/kit-input-number
```

Import styles：

```ts
import '@uilo/kit-input-number/style.css';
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
    <UInputNumber v-model="count" :max="10" />
    <UInputNumber v-model="bounded" :min="1" :max="9" />
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}
</style>
```

## API

### Props

| Prop             | Type              | Default  | Description                              |
| ---------------- | ----------------- | -------- | ---------------------------------------- |
| `modelValue?`    | `number`          | `0`      | Current value.                           |
| `min?`           | `number`          | `0`      | Minimum value.                           |
| `max?`           | `number`          | `100`    | Maximum value.                           |
| `step?`          | `number`          | `1`      | Increment step.                          |
| `precision?`     | `number`          | `0`      | Decimal precision.                       |
| `disabled?`      | `boolean`         | `false`  | Disabled state.                          |
| `readonly?`      | `boolean`         | `false`  | Readonly state.                          |
| `size?`          | `InputNumberSize` | `'md'`   | Size token.                              |
| `controls?`      | `boolean`         | `true`   | Show increment and decrement controls.   |
| `increaseLabel?` | `string`          | `'增加'` | Accessible name of the increase control. |
| `decreaseLabel?` | `string`          | `'减少'` | Accessible name of the decrease control. |

### Events

| Event               | Payload            | Description |
| ------------------- | ------------------ | ----------- |
| `update:modelValue` | `[value: number]`  | —           |
| `change`            | `[value: number]`  | —           |
| `overlimit`         | `[direction: 'min' | 'max']`     | —   |

## Examples

- `BasicDemo.en-US.vue`: Basic and bounded usage
- `StatesDemo.en-US.vue`: Precision, disabled and readonly
