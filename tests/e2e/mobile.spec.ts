import { expect, test } from '@playwright/test';

import {
  captureFor,
  checkLayout,
  checkSpecial,
  checkTouchAndFont,
  hasFontAudit,
  hasSpecialAudit,
  hasTouchAudit,
  openMobilePage,
} from '../../../../../tests/mobile/audit';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
});

test('移动端 · 布局：无横向溢出', async ({ page }, testInfo) => {
  await openMobilePage(expect, page);
  await checkLayout(expect, page, 'input-number');
  await captureFor(page, testInfo, '.u-input-number', '01-layout');
});

test('移动端 · 触控与输入字号：≥44px / ≥16px', async ({ page }, testInfo) => {
  test.skip(
    !hasTouchAudit('input-number') && !hasFontAudit('input-number'),
    '该组件不包含可交互控件或输入',
  );
  await openMobilePage(expect, page);
  await checkTouchAndFont(expect, page, 'input-number');
  await captureFor(page, testInfo, '.u-input-number', '02-touch');
});

test('移动端 · 组件专项行为', async ({ page }, testInfo) => {
  test.skip(!hasSpecialAudit('input-number'), '该组件无移动端专项行为');
  await openMobilePage(expect, page);
  await checkSpecial(expect, page, 'input-number');
  await captureFor(page, testInfo, '.u-input-number', '03-special');
});
