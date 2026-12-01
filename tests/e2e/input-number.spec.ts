import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('input-number：示例分块与清空按钮', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await expect(page.locator('#app .demo-item')).toHaveCount(11);
  await captureStep(page, testInfo, '01-entry');

  const clearable = page
    .locator('.demo-item')
    .filter({ has: page.locator('input[aria-label="清空回填"]') });
  await expect(clearable.locator('.u-input-number__clear')).toBeVisible();

  const field = clearable.locator('input');
  await expect(field).toHaveValue('5');
  await clearable.locator('.u-input-number__clear').click();
  await expect(field).toHaveValue('0');
  await captureStep(page, testInfo, '02-cleared');

  const controlsOff = page.locator('.demo-item').filter({ hasText: '隐藏增减按钮' });
  await expect(controlsOff.locator('.u-input-number__control')).toHaveCount(2);
  await expect(controlsOff.locator('input[aria-label="无按钮"]')).toBeVisible();

  const right = page.locator('.demo-item').filter({ hasText: '右侧按钮' });
  await expect(right.locator('.u-input-number__controls')).toBeVisible();
  await expect(right.locator('.u-input-number__control--step')).toHaveCount(2);
  await captureStep(page, testInfo, '03-right-controls');

  const accessibilityDemo = page.locator('#accessibility');
  const amount = accessibilityDemo.locator('input[aria-label="金额"]');
  await expect(amount).toHaveValue('128.50');
  await expect(accessibilityDemo.locator('.u-input-number__prefix')).toHaveText('¥');
  await expect(
    accessibilityDemo.locator('.u-input-number:has(input[aria-label="金额"])'),
  ).toHaveClass(/u-input-number--align-end/);

  const quantity = accessibilityDemo.locator('#number-field');
  await expect(quantity).toHaveAttribute('required', '');
  await expect(quantity).toHaveAttribute('aria-invalid', 'true');
  await expect(quantity).toHaveAttribute('aria-labelledby', 'number-label');
  await expect(quantity).toHaveAttribute('aria-describedby', 'number-hint');
  await expect(page.getByRole('button', { name: '增加金额' })).toBeVisible();
  await expect(accessibilityDemo.locator('.u-input-number--align-start')).toHaveCount(1);
  await expect(accessibilityDemo.locator('.u-input-number--align-end')).toHaveCount(2);
  await captureStep(page, testInfo, '04-accessibility');

  expect(errors).toEqual([]);
});
