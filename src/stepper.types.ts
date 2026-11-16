/** 步进器尺寸档位。 */
export type StepperSize = 'sm' | 'md' | 'lg';

/** 步进器属性。 */
export interface Props {
  /**
   * 当前值。
   * @default 0
   * @en Current value.
   */
  modelValue?: number;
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
   * 小数位数。
   * @default 0
   * @en Decimal precision.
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
   * 尺寸档位。
   * @default 'md'
   * @en Size token.
   */
  size?: StepperSize;
  /**
   * 是否显示增减按钮。
   * @default true
   * @en Show increment and decrement controls.
   */
  controls?: boolean;
  /**
   * 增加按钮的可访问名称。
   * @default '增加'
   * @en Accessible name of the increase control.
   */
  increaseLabel?: string;
  /**
   * 减少按钮的可访问名称。
   * @default '减少'
   * @en Accessible name of the decrease control.
   */
  decreaseLabel?: string;
}

/** 步进器事件。 */
export interface Emits {
  /** 值变化。 */
  'update:modelValue': [value: number];
  /** 值变化（与 update 同时触发）。 */
  change: [value: number];
  /** 达到上/下边界。 */
  overlimit: [direction: 'min' | 'max'];
}
