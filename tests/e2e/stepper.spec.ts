import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('stepper：示例渲染', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  const inputs = page.locator('.u-stepper__input');
  await expect(inputs).toHaveCount(2);
  await expect(inputs.nth(0)).toHaveValue('2');
  await expect(inputs.nth(1)).toHaveValue('5');
  await captureStep(page, testInfo, '01-entry');
  await page.locator('.u-stepper__control').first().click();
  await expect(inputs.nth(0)).toHaveValue('1');
  await captureStep(page, testInfo, '02-result');
  expect(errors).toEqual([]);
});
