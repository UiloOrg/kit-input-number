import { UiloConfigProvider } from '@uilo/kit-config';
import { h } from 'vue';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { describe, expect, it, vi } from 'vitest';

import { UInputNumber } from '../src';

const input = (wrapper: ReturnType<typeof mount>) => wrapper.find('.u-input-number__input');
const controls = (wrapper: ReturnType<typeof mount>) => wrapper.findAll('.u-input-number__control');

describe('UInputNumber', () => {
  it('渲染 spinbutton 与边界属性', async () => {
    const wrapper = mount(UInputNumber, { props: { modelValue: 3, min: 1, max: 9 } });
    const field = input(wrapper);
    expect(field.attributes('role')).toBe('spinbutton');
    expect(field.attributes('aria-valuemin')).toBe('1');
    expect(field.attributes('aria-valuemax')).toBe('9');
    expect(field.attributes('aria-valuenow')).toBe('3');
    expect((field.element as HTMLInputElement).value).toBe('3');
  });

  it('点击按钮按步长增减并发出事件', async () => {
    const wrapper = mount(UInputNumber, { props: { modelValue: 5, step: 2 } });
    await controls(wrapper)[1]?.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([7]);
    expect(wrapper.emitted('change')?.[0]).toEqual([7]);
    expect((input(wrapper).element as HTMLInputElement).value).toBe('7');

    await controls(wrapper)[0]?.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([5]);
  });

  it('达到上界时发出 overlimit 且不越界', async () => {
    const wrapper = mount(UInputNumber, { props: { modelValue: 10, max: 10 } });
    await controls(wrapper)[1]?.trigger('click');
    expect(wrapper.emitted('overlimit')?.[0]).toEqual(['max']);
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('达到下界时发出 overlimit', async () => {
    const wrapper = mount(UInputNumber, { props: { modelValue: 0, min: 0 } });
    await controls(wrapper)[0]?.trigger('click');
    expect(wrapper.emitted('overlimit')?.[0]).toEqual(['min']);
  });

  it('键盘上下方向键增减', async () => {
    const wrapper = mount(UInputNumber, { props: { modelValue: 4 } });
    await input(wrapper).trigger('keydown', { key: 'ArrowUp' });
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([5]);
    await input(wrapper).trigger('keydown', { key: 'ArrowDown' });
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([4]);
  });

  it('输入非法值后回退为原值', async () => {
    const wrapper = mount(UInputNumber, { props: { modelValue: 6 } });
    const field = input(wrapper);
    (field.element as HTMLInputElement).value = 'abc';
    await field.trigger('input');
    await field.trigger('change');
    expect((field.element as HTMLInputElement).value).toBe('6');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('支持小数精度与步长', async () => {
    const wrapper = mount(UInputNumber, {
      props: { modelValue: 1, step: 0.1, precision: 1, max: 10 },
    });
    await controls(wrapper)[1]?.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([1.1]);
    expect((input(wrapper).element as HTMLInputElement).value).toBe('1.1');
  });

  it('禁用与只读时不响应', async () => {
    const disabled = mount(UInputNumber, { props: { modelValue: 1, disabled: true } });
    await controls(disabled)[1]?.trigger('click');
    expect(disabled.emitted('update:modelValue')).toBeUndefined();
    expect((input(disabled).element as HTMLInputElement).disabled).toBe(true);

    const readonly = mount(UInputNumber, { props: { modelValue: 1, readonly: true } });
    await controls(readonly)[1]?.trigger('click');
    expect(readonly.emitted('update:modelValue')).toBeUndefined();
    expect((input(readonly).element as HTMLInputElement).readOnly).toBe(true);
  });

  it('controls=false 时不渲染按钮', () => {
    const wrapper = mount(UInputNumber, { props: { controls: false } });
    expect(wrapper.findAll('.u-input-number__control')).toHaveLength(0);
  });

  it('stepStrictly 只允许步长整数倍', async () => {
    const wrapper = mount(UInputNumber, {
      props: { modelValue: 3, step: 5, stepStrictly: true },
    });
    const field = input(wrapper);
    await field.setValue('7');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([5]);
  });

  it('未指定 precision 时按 step 推导小数位', () => {
    const wrapper = mount(UInputNumber, { props: { modelValue: 1.5, step: 0.25 } });
    expect((input(wrapper).element as HTMLInputElement).value).toBe('1.50');
  });

  it('清空时按 valueOnClear 回填', async () => {
    const toMin = mount(UInputNumber, {
      props: { modelValue: 4, min: 2, valueOnClear: 'min' },
    });
    await input(toMin).setValue('');
    expect(toMin.emitted('update:modelValue')?.[0]).toEqual([2]);

    const toNull = mount(UInputNumber, { props: { modelValue: 4 } });
    await input(toNull).setValue('');
    expect(toNull.emitted('update:modelValue')?.[0]).toEqual([null]);
    expect((input(toNull).element as HTMLInputElement).value).toBe('');
  });

  it('空值时增加从 min 开始', async () => {
    const wrapper = mount(UInputNumber, { props: { modelValue: null, min: 3 } });
    await controls(wrapper)[1]?.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([3]);
  });

  it('controlsPosition=right 时右侧堆叠按钮', () => {
    const wrapper = mount(UInputNumber, { props: { modelValue: 1, controlsPosition: 'right' } });
    expect(wrapper.find('.u-input-number__controls').exists()).toBe(true);
    expect(wrapper.findAll('.u-input-number__control--step')).toHaveLength(2);
    expect(wrapper.findAll('.u-input-number__control')).toHaveLength(2);
  });

  it('渲染后缀插槽并透传原生属性', () => {
    const wrapper = mount(UInputNumber, {
      props: { modelValue: 2, id: 'amount', name: 'amount', ariaLabel: '数量' },
      slots: { suffix: '件' },
    });
    const field = input(wrapper);
    expect(wrapper.text()).toContain('件');
    expect(field.attributes('id')).toBe('amount');
    expect(field.attributes('name')).toBe('amount');
    expect(field.attributes('aria-label')).toBe('数量');
  });

  it('clearable 有值时显示清空按钮并按 valueOnClear 回填', async () => {
    const wrapper = mount(UInputNumber, {
      props: { modelValue: 4, min: 2, clearable: true, valueOnClear: 'min' },
    });
    const button = wrapper.find('.u-input-number__clear');
    expect(button.exists()).toBe(true);
    await button.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([2]);
  });

  it('clearable 且 valueOnClear 为 null 时清空为空值', async () => {
    const wrapper = mount(UInputNumber, { props: { modelValue: 4, clearable: true } });
    await wrapper.find('.u-input-number__clear').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([null]);
    expect((input(wrapper).element as HTMLInputElement).value).toBe('');
  });

  it('空值或禁用时不显示清空按钮', () => {
    const empty = mount(UInputNumber, { props: { modelValue: null, clearable: true } });
    expect(empty.find('.u-input-number__clear').exists()).toBe(false);
    const disabled = mount(UInputNumber, {
      props: { modelValue: 3, clearable: true, disabled: true },
    });
    expect(disabled.find('.u-input-number__clear').exists()).toBe(false);
  });

  it('触发 focus 与 blur', async () => {
    const wrapper = mount(UInputNumber, { props: { modelValue: 1 } });
    await input(wrapper).trigger('focus');
    await input(wrapper).trigger('blur');
    expect(wrapper.emitted('focus')).toHaveLength(1);
    expect(wrapper.emitted('blur')).toHaveLength(1);
  });

  it('未显式传 size 时跟随全局配置', () => {
    const wrapper = mount(UiloConfigProvider, {
      props: { config: { size: 'lg' } },
      slots: { default: () => h(UInputNumber, { modelValue: 1 }) },
    });
    expect(wrapper.find('.u-input-number').classes()).toContain('u-input-number--lg');
  });
});

describe('UInputNumber accessibility and layout', () => {
  it('透传原生属性到 input，class/style 留在根元素', () => {
    const wrapper = mount(UInputNumber, {
      props: {
        modelValue: 2,
        required: true,
        align: 'end',
        invalid: true,
        ariaLabelledby: 'amount-label',
        ariaDescribedby: 'amount-help',
        ariaLabel: '金额',
      },
      attrs: { 'data-test': 'amount', class: 'custom-number' },
    });
    const field = input(wrapper);
    expect(wrapper.classes()).toContain('custom-number');
    expect(wrapper.classes()).toContain('is-invalid');
    expect(wrapper.classes()).toContain('u-input-number--align-end');
    expect(field.attributes('required')).toBeDefined();
    expect(field.attributes('aria-labelledby')).toBe('amount-label');
    expect(field.attributes('aria-describedby')).toBe('amount-help');
    expect(field.attributes('aria-invalid')).toBe('true');
    expect(field.attributes('aria-required')).toBe('true');
    expect(field.attributes('data-test')).toBe('amount');
  });

  it('渲染前缀与后缀插槽', () => {
    const wrapper = mount(UInputNumber, {
      props: { modelValue: 2 },
      slots: { prefix: '¥', suffix: '件' },
    });
    expect(wrapper.find('.u-input-number__prefix').text()).toBe('¥');
    expect(wrapper.find('.u-input-number__suffix').text()).toBe('件');
  });

  it('清空后聚焦输入框', async () => {
    const wrapper = mount(UInputNumber, {
      props: { modelValue: 4, clearable: true },
      attachTo: document.body,
    });
    await wrapper.find('.u-input-number__clear').trigger('click');
    await nextTick();
    expect(document.activeElement).toBe(input(wrapper).element);
    wrapper.unmount();
  });

  it('暴露 focus、blur 与 select', async () => {
    const wrapper = mount(UInputNumber, {
      props: { modelValue: 123 },
      attachTo: document.body,
    });
    const vm = wrapper.vm as unknown as {
      focus: () => void;
      blur: () => void;
      select: () => void;
    };
    const field = input(wrapper).element as HTMLInputElement;
    vm.focus();
    expect(document.activeElement).toBe(field);
    vm.select();
    expect(field.selectionStart).toBe(0);
    expect(field.selectionEnd).toBe(3);
    vm.blur();
    expect(document.activeElement).not.toBe(field);
    wrapper.unmount();
  });

  it('空值时减少从 min 开始', async () => {
    const wrapper = mount(UInputNumber, { props: { modelValue: null, min: 3 } });
    await controls(wrapper)[0]?.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([3]);
    expect(wrapper.emitted('change')?.[0]).toEqual([3]);
  });

  it('Enter 提交草稿并阻止默认行为', async () => {
    const wrapper = mount(UInputNumber, { props: { modelValue: 6 } });
    const field = input(wrapper);
    (field.element as HTMLInputElement).value = '8';
    await field.trigger('input');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    const event = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });
    field.element.dispatchEvent(event);
    await nextTick();
    expect(event.defaultPrevented).toBe(true);
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([8]);
    expect((field.element as HTMLInputElement).value).toBe('8');
  });

  it('按住按钮后延迟连续增减，松开后停止', async () => {
    const wrapper = mount(UInputNumber, { props: { modelValue: 1, max: 100 } });
    try {
      const increase = controls(wrapper)[1]!;
      await increase.trigger('pointerdown');
      await vi.waitFor(
        () => expect(wrapper.emitted('update:modelValue')?.length ?? 0).toBeGreaterThanOrEqual(2),
        { timeout: 2000 },
      );
      await increase.trigger('pointerup');
      const emittedCount = wrapper.emitted('update:modelValue')?.length ?? 0;
      expect(emittedCount).toBeGreaterThanOrEqual(2);
    } finally {
      wrapper.unmount();
    }
  });
});
