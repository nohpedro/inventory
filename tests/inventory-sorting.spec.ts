import { expect, test } from '@playwright/test';
import { InventoryPage } from './inventory.page';

const sortCases = [
  { label: 'Name (A to Z)', start: 'za', field: 'name', direction: 1 },
  { label: 'Name (Z to A)', start: 'az', field: 'name', direction: -1 },
  { label: 'Price (low to high)', start: 'hilo', field: 'price', direction: 1 },
  { label: 'Price (high to low)', start: 'lohi', field: 'price', direction: -1 },
] as const;

test.describe('Swag Labs | Inventory sorting', () => {
  test.use({ testIdAttribute: 'data-test' });

  for (const { label, start, field, direction } of sortCases) {
    test(label, async ({ page }) => {
      const inventory = new InventoryPage(page);
      await inventory.signIn();
      await expect(inventory.sort).toBeVisible();
      await expect(inventory.sort.getByRole('option')).toHaveText(sortCases.map(option => option.label));

      await inventory.sort.selectOption(start);
      const before = await inventory.products();
      const initialKeys = before.map(product => product[field]);
      const expectedKeys = [...initialKeys].sort((left, right) =>
        direction * (typeof left === 'number'
          ? left - Number(right)
          : left.localeCompare(String(right), 'en')),
      );
      expect(initialKeys, 'The initial order must differ from the target order').not.toEqual(expectedKeys);

      await inventory.sort.selectOption({ label });
      await expect(inventory.sort.locator('option:checked')).toHaveText(label);
      await expect.poll(async () => (await inventory.products()).map(product => product[field])).toEqual(expectedKeys);

      const after = await inventory.products();
      expect(after).toHaveLength(before.length);
      expect(new Set(after.map(product => product.name)).size).toBe(before.length);
      expect(after).toEqual(expect.arrayContaining(before));
    });
  }

  test('Products in the cart stay selected after sorting', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.signIn();
    const product = inventory.cards.filter({
      has: page.getByText('Sauce Labs Backpack', { exact: true }),
    });
    await product.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    for (const { label } of [...sortCases.slice(1), sortCases[0]]) {
      await inventory.sort.selectOption({ label });
      await expect(product.getByRole('button', { name: 'Remove' })).toBeVisible();
      await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    }

    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Backpack']);
  });
});
