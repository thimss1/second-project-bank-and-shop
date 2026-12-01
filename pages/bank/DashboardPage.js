// pages/bank/DashboardPage.js
import { expect } from "@playwright/test";

export class DashboardPage {
    /** @param {import('@playwright/test').Page} page*/
    constructor(page) {
        this.page = page;

        this.overviewHeading = page.getByRole('heading', { name: /overview/i });
        this.seeAllTransactions = page.getByRole('link', { name: /see all/i });
        this.startTransactionBtn = page.getByRole('button', { name: /start a transaction/i });



        // Transactions page
        this.amountCells = page.locator('td', { hasText: '$' });
    }

    async assertLoaded() {
        await expect(this.page).toHaveURL(/mini-bank\.testamplify\.com\/dashboard/);
        await expect(this.overviewHeading).toBeVisible();
        await expect(this.startTransactionBtn).toBeEnabled();
    }

    async openTransactions() {
        await this.seeAllTransactions.click();
        await this.page.waitForURL('**/dashboard/transactions');
        await expect(this.page).toHaveURL(/\/transactions$/);
    }

    async waitForAmounts() {
        // Wait until at least one currency amount cell is visible
        await expect(this.amountCells.first()).toBeVisible();
        // Optional: ensure **two** amounts (based on your screenshot)
        // await expect(this.amountCells).toHaveCount(2);
    }
}