# UInputNumber 数字输入框

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

按固定步长增减数值，支持边界、精度与键盘操作。

- 分类：表单
- 起始版本：0.1.0

## 安装

```bash
pnpm add @uilo/kit-input-number
```

按需引入样式：

```ts
import '@uilo/kit-input-number/style.css';
```

## 使用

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

### 属性

| 属性             | 类型              | 默认值   | 说明                   |
| ---------------- | ----------------- | -------- | ---------------------- |
| `modelValue?`    | `number`          | `0`      | 当前值。               |
| `min?`           | `number`          | `0`      | 最小值。               |
| `max?`           | `number`          | `100`    | 最大值。               |
| `step?`          | `number`          | `1`      | 每次增减的步长。       |
| `precision?`     | `number`          | `0`      | 小数位数。             |
| `disabled?`      | `boolean`         | `false`  | 是否禁用。             |
| `readonly?`      | `boolean`         | `false`  | 是否只读。             |
| `size?`          | `InputNumberSize` | `'md'`   | 尺寸档位。             |
| `controls?`      | `boolean`         | `true`   | 是否显示增减按钮。     |
| `increaseLabel?` | `string`          | `'增加'` | 增加按钮的可访问名称。 |
| `decreaseLabel?` | `string`          | `'减少'` | 减少按钮的可访问名称。 |

### 事件

| 事件                | 参数               | 说明                           |
| ------------------- | ------------------ | ------------------------------ |
| `update:modelValue` | `[value: number]`  | 值变化。                       |
| `change`            | `[value: number]`  | 值变化（与 update 同时触发）。 |
| `overlimit`         | `[direction: 'min' | 'max']`                        | 达到上/下边界。 |

## 示例

- `BasicDemo.vue`：基础用法
- `StatesDemo.vue`：状态
