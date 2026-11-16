import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UStepper } from '../src';

const input = (wrapper: ReturnType<typeof mount>) => wrapper.find('.u-stepper__input');
const controls = (wrapper: ReturnType<typeof mount>) => wrapper.findAll('.u-stepper__control');

describe('UStepper', () => {
  it('渲染 spinbutton 与边界属性', async () => {
    const wrapper = mount(UStepper, { props: { modelValue: 3, min: 1, max: 9 } });
    const field = input(wrapper);
    expect(field.attributes('role')).toBe('spinbutton');
    expect(field.attributes('aria-valuemin')).toBe('1');
    expect(field.attributes('aria-valuemax')).toBe('9');
    expect(field.attributes('aria-valuenow')).toBe('3');
    expect((field.element as HTMLInputElement).value).toBe('3');
  });

  it('点击按钮按步长增减并发出事件', async () => {
    const wrapper = mount(UStepper, { props: { modelValue: 5, step: 2 } });
    await controls(wrapper)[1]?.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([7]);
    expect(wrapper.emitted('change')?.[0]).toEqual([7]);
    expect((input(wrapper).element as HTMLInputElement).value).toBe('7');

    await controls(wrapper)[0]?.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([5]);
  });

  it('达到上界时发出 overlimit 且不越界', async () => {
    const wrapper = mount(UStepper, { props: { modelValue: 10, max: 10 } });
    await controls(wrapper)[1]?.trigger('click');
    expect(wrapper.emitted('overlimit')?.[0]).toEqual(['max']);
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('达到下界时发出 overlimit', async () => {
    const wrapper = mount(UStepper, { props: { modelValue: 0, min: 0 } });
    await controls(wrapper)[0]?.trigger('click');
    expect(wrapper.emitted('overlimit')?.[0]).toEqual(['min']);
  });

  it('键盘上下方向键增减', async () => {
    const wrapper = mount(UStepper, { props: { modelValue: 4 } });
    await input(wrapper).trigger('keydown', { key: 'ArrowUp' });
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([5]);
    await input(wrapper).trigger('keydown', { key: 'ArrowDown' });
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([4]);
  });

  it('输入非法值后回退为原值', async () => {
    const wrapper = mount(UStepper, { props: { modelValue: 6 } });
    const field = input(wrapper);
    (field.element as HTMLInputElement).value = 'abc';
    await field.trigger('input');
    await field.trigger('change');
    expect((field.element as HTMLInputElement).value).toBe('6');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('支持小数精度与步长', async () => {
    const wrapper = mount(UStepper, {
      props: { modelValue: 1, step: 0.1, precision: 1, max: 10 },
    });
    await controls(wrapper)[1]?.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([1.1]);
    expect((input(wrapper).element as HTMLInputElement).value).toBe('1.1');
  });

  it('禁用与只读时不响应', async () => {
    const disabled = mount(UStepper, { props: { modelValue: 1, disabled: true } });
    await controls(disabled)[1]?.trigger('click');
    expect(disabled.emitted('update:modelValue')).toBeUndefined();
    expect((input(disabled).element as HTMLInputElement).disabled).toBe(true);

    const readonly = mount(UStepper, { props: { modelValue: 1, readonly: true } });
    await controls(readonly)[1]?.trigger('click');
    expect(readonly.emitted('update:modelValue')).toBeUndefined();
    expect((input(readonly).element as HTMLInputElement).readOnly).toBe(true);
  });

  it('controls=false 时不渲染按钮', () => {
    const wrapper = mount(UStepper, { props: { controls: false } });
    expect(wrapper.findAll('.u-stepper__control')).toHaveLength(0);
  });
});
