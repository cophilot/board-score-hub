// With Playwright installed, start "pnpm preview", then run "node tests/export.cjs".
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

async function testExport(browser) {
	const page = await browser.newPage({
		locale: 'en-US',
		timezoneId: 'America/New_York',
	});
	await page.clock.setFixedTime(new Date('2026-01-01T04:59:55Z'));
	await page.addInitScript(() => {
		window.open = () => {
			window.triedPopup = true;
			return null;
		};
		window.print = () => {
			window.printRequested = true;
			window.dispatchEvent(new Event('beforeprint'));
			window.dispatchEvent(new Event('afterprint'));
		};
	});
	const url = new URL(
		'/#/game/pixies',
		process.env.BASE_URL || 'http://localhost:4173',
	);
	await page.route('**/*', (route) =>
		new URL(route.request().url()).origin === url.origin
			? route.continue()
			: route.abort(),
	);
	await page.goto(url.href);
	await page.getByText('Okay', { exact: true }).click();
	await page.getByPlaceholder('P1').fill('Alexandra');
	const score = page.locator('input[type=number]').first();
	await score.fill('42');
	await score.blur();
	const lastScore = page.locator('input[type=number]').last();
	await lastScore.fill('12');
	await lastScore.blur();

	// Cross local midnight with the same game open and popups blocked.
	await page.locator('.not-expanded-menu').click();
	await page.clock.setFixedTime(new Date('2026-01-01T05:00:05Z'));
	await page.getByText('Export', { exact: true }).click();
	assert.equal(await page.evaluate(() => !!window.triedPopup), false);
	assert.equal(await page.evaluate(() => window.printRequested), true);
	const date = page.locator('.print-show').first();
	assert.equal(await date.textContent(), '1/1/2026');

	// Chromium PDF generation fires its own beforeprint, as does Ctrl+P.
	await page.clock.setFixedTime(new Date('2026-01-02T05:00:05Z'));
	await page.pdf({ format: 'A4' });
	assert.equal(await date.textContent(), '1/2/2026');
	await page.emulateMedia({ media: 'print' });
	assert.equal(await page.locator('.print-hide:visible').count(), 0);
	assert.ok(await date.isVisible());
	assert.equal(
		await page
			.locator('.image-transparency-gradient:visible, .row-icon:visible')
			.count(),
		0,
	);
	assert.ok(
		await page.getByText('Validated Cards', { exact: true }).isVisible(),
	);
	const logo = await page.locator('.board-score-page > .logo').boundingBox();
	const printedDate = await date.boundingBox();
	assert.ok(printedDate.y >= logo.y + logo.height);
	assert.ok(await score.isVisible());
	assert.ok(await lastScore.isVisible());
	assert.equal(await lastScore.inputValue(), '12');
	const printedNames = page.locator('thead .print-show:visible');
	assert.deepEqual(await printedNames.allTextContents(), ['ALEXANDRA', 'P2']);
	assert.ok(
		await printedNames.evaluateAll((els) =>
			els.every((el) => el.scrollWidth <= el.clientWidth),
		),
	);
	assert.equal(await page.locator('thead input:visible').count(), 0);

	await page.emulateMedia({ media: 'screen' });
	assert.ok(await date.isHidden());
	assert.equal(await page.getByPlaceholder('P1').inputValue(), 'ALEXANDRA');
	assert.ok(await page.getByText('Home', { exact: true }).isVisible());
	assert.equal(await score.inputValue(), '42');
	assert.equal(await lastScore.inputValue(), '12');
	await page.locator('.not-expanded-menu').click();
	assert.ok(await page.getByText('Export', { exact: true }).isVisible());
}

(async () => {
	const browser = await chromium.launch({
		executablePath: process.env.CHROMIUM_PATH,
	});
	try {
		await testExport(browser);
	} finally {
		await browser.close();
	}
})();
