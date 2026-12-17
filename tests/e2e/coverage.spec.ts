import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('input-number 覆盖 · 输入提交、步进、清空策略与长按重复', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  const basic = page.locator('#quantity');
  await expect(basic).toHaveValue('1');
  await basic.fill('abc');
  await basic.press('Enter');
  await expect(basic).toHaveValue('1');
  await basic.fill('12,5');
  await basic.press('Enter');
  await expect(basic).toHaveValue('10');
  await basic.fill('');
  await basic.press('Enter');
  await expect(basic).toHaveValue('');
  await basic.fill('');
  await basic.press('Enter');
  await basic.press('ArrowUp');
  await expect(basic).toHaveValue('0');
  await basic.press('ArrowDown');
  await expect(basic).toHaveValue('0');

  const increase = page.getByRole('button', { name: '增加数量' });
  const decrease = page.getByRole('button', { name: '减少数量' });
  await increase.click();
  await expect(basic).toHaveValue('1');
  await decrease.click();
  await expect(basic).toHaveValue('0');

  await increase.dispatchEvent('pointerdown');
  await expect.poll(async () => Number(await basic.inputValue())).toBeGreaterThan(2);
  await increase.dispatchEvent('pointerup');
  await captureStep(page, testInfo, '01-basic-keys', { selector: '#quantity', kind: 'after' });

  await page.goto('/?coverage=1');
  const strict = page.locator('#cov-strict input');
  await expect(strict).toHaveValue('7');
  await strict.fill('7');
  await strict.press('Enter');
  await expect(strict).toHaveValue('10');

  const clearMax = page.locator('#cov-clear-max');
  await clearMax.getByRole('button', { name: '清空取最大' }).click();
  await expect(clearMax.locator('input')).toHaveValue('9');

  const clearNumber = page.locator('#cov-clear-number');
  await clearNumber.getByRole('button', { name: '清空取三' }).click();
  await expect(clearNumber.locator('input')).toHaveValue('3');

  const nullInc = page.locator('#cov-null-inc');
  await nullInc.getByRole('button', { name: '空值增加按钮' }).click();
  await expect(nullInc.locator('input')).toHaveValue('2');

  const nullDec = page.locator('#cov-null-dec');
  await nullDec.getByRole('button', { name: '空值减少组减少' }).click();
  await expect(nullDec.locator('input')).toHaveValue('2');

  const empty = page.locator('#cov-empty input');
  await empty.fill('');
  await empty.press('Enter');

  const disabled = page.locator('#cov-disabled');
  await disabled.getByRole('button', { name: '禁用增加' }).dispatchEvent('pointerdown');
  await expect(disabled.locator('input')).toHaveValue('3');

  await captureStep(page, testInfo, '02-coverage', {
    selector: '#input-number-coverage',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});
