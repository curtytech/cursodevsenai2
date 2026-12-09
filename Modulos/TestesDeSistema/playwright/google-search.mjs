import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: false });
const page = await browser.newPage();

await page.goto('https://www.google.com', { waitUntil: 'domcontentloaded' });

const campoPesquisa = page.locator('textarea[name="q"], input[name="q"]').first();
await campoPesquisa.fill('frameworks em JavaScript');
await campoPesquisa.press('Enter');
await page.waitForURL(/\/search\?/);

console.log('Resultados abertos no Google. Feche a janela do navegador quando terminar.');
await browser.waitForEvent('disconnected');
