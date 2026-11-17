/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'UStepper',
  category: 'form',
  since: '0.1.0',
  i18n: {
    'zh-CN': { title: '步进器', description: '按固定步长增减数值，支持边界、精度与键盘操作。' },
    'en-US': {
      title: 'Stepper',
      description:
        'Increment a number by a fixed step with bounds, precision and keyboard support.',
    },
  },
} as const;
