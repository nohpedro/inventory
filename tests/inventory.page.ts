import { expect, type Locator, type Page } from '@playwright/test';

import { demoUser } from './fixtures/demo-user';

export class InventoryPage {
  readonly sort: Locator;
  readonly cards: Locator;

  constructor(private readonly page: Page) {
    this.sort = page.getByTestId('product-sort-container');
    this.cards = page.getByTestId('inventory-item');
  }

  async signIn() {
    await this.page.goto('/');
    await this.page.getByTestId('username').fill(demoUser.username);
    await this.page.getByTestId('password').fill(demoUser.password);
    await this.page.getByTestId('login-button').click();
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.page.getByTestId('title')).toHaveText('Products');
  }

  async products() {
    return this.cards.evaluateAll(cards => cards.map(card => {
      const priceLabel = card.querySelector('[data-test="inventory-item-price"]')!.textContent!.trim();
      if (!/^\$\d+\.\d{2}$/.test(priceLabel)) {
        throw new Error('Unexpected product price: ' + priceLabel);
      }
      const image = card.querySelector('img')!;
      return {
        name: card.querySelector('[data-test="inventory-item-name"]')!.textContent!.trim(),
        description: card.querySelector('[data-test="inventory-item-desc"]')!.textContent!.trim(),
        price: Number(priceLabel.slice(1)),
        image: { src: image.getAttribute('src'), alt: image.alt },
        inCart: Array.from(card.querySelectorAll('button')).some(button => button.textContent?.trim() === 'Remove'),
      };
    }));
  }
}
