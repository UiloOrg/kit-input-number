<script setup lang="ts">
import { ref } from 'vue';

import { UInputNumber } from '@uilo/kit-input-number';

const quantity = ref(1);
const stepped = ref(10);
const strict = ref(0);
const price = ref(1.5);
const bounded = ref(5);
const right = ref(2);
const cleared = ref<number | null>(5);
const unit = ref(3);
</script>

<template>
  <div class="demo-list">
    <section class="demo-item">
      <h3 class="demo-item__title">基础用法</h3>
      <p class="demo-item__desc">默认步长 1，两侧显示减号与加号按钮。</p>
      <UInputNumber
        id="quantity"
        v-model="quantity"
        name="quantity"
        aria-label="数量"
        increase-label="增加数量"
        decrease-label="减少数量"
        :max="10"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义步长</h3>
      <p class="demo-item__desc">每次增减 5，输入值会按步长累加。</p>
      <UInputNumber v-model="stepped" :step="5" :max="100" aria-label="步长 5" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">严格步长</h3>
      <p class="demo-item__desc">输入值只能是步长的整数倍，7 会被归整为 10。</p>
      <UInputNumber v-model="strict" :step="10" step-strictly :max="100" aria-label="严格步长" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">小数精度</h3>
      <p class="demo-item__desc">步长 0.5、保留 1 位小数，适合价格等场景。</p>
      <UInputNumber
        v-model="price"
        :step="0.5"
        :precision="1"
        :min="0"
        :max="99"
        aria-label="价格"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">范围限制</h3>
      <p class="demo-item__desc">限制在 1–9，超出时触发 overlimit 且不越界。</p>
      <UInputNumber v-model="bounded" :min="1" :max="9" aria-label="范围" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">右侧按钮</h3>
      <p class="demo-item__desc">controls-position="right" 把加减按钮堆叠到右侧。</p>
      <UInputNumber v-model="right" controls-position="right" :max="20" aria-label="右侧按钮" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">清空回填</h3>
      <p class="demo-item__desc">
        有值时显示右侧清空按钮；点击后按 value-on-clear="min" 回填最小值 0。
      </p>
      <UInputNumber
        v-model="cleared"
        clearable
        clear-label="清空数量"
        placeholder="可清空"
        value-on-clear="min"
        aria-label="清空回填"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">后缀插槽</h3>
      <p class="demo-item__desc">在输入框与按钮之间插入单位或操作。</p>
      <UInputNumber v-model="unit" aria-label="带单位">
        <template #suffix>件</template>
      </UInputNumber>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">尺寸</h3>
      <p class="demo-item__desc">sm / md / lg 对应 30 / 34 / 38px 控件高度。</p>
      <div class="demo-row">
        <UInputNumber :model-value="3" size="sm" aria-label="小尺寸" />
        <UInputNumber :model-value="3" aria-label="中尺寸" />
        <UInputNumber :model-value="3" size="lg" aria-label="大尺寸" />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">隐藏增减按钮</h3>
      <p class="demo-item__desc">
        左侧带按钮，右侧 controls=false 只保留输入框；仍支持键盘上下键与直接输入。
      </p>
      <div class="demo-row">
        <UInputNumber :model-value="3" aria-label="带按钮" />
        <UInputNumber :model-value="3" :controls="false" aria-label="无按钮" />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">禁用与只读</h3>
      <p class="demo-item__desc">禁用不可交互；只读可聚焦与复制但不可修改。</p>
      <div class="demo-row">
        <UInputNumber :model-value="3" disabled aria-label="禁用" />
        <UInputNumber :model-value="3" readonly aria-label="只读" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo-list {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: min(100%, var(--uilo-size-320));
}

@media (width < 360px) {
  .demo-list {
    width: 100%;
  }
}

.demo-item {
  display: grid;
  width: 100%;
  min-width: 0;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item :deep(.u-input-number) {
  width: 100%;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-item__desc {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.demo-row {
  display: flex;
  width: 100%;
  min-width: 0;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-row :deep(.u-input-number) {
  min-width: 0;
  max-width: 100%;
}
</style>
