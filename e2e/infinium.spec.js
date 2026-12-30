// Setup:  npm i -D @playwright/test && npx playwright install chromium
// Run:    npx playwright test infinium.spec.js --workers=1
const { test, expect } = require('@playwright/test');

const BASE = process.env.BASE_URL || 'https://infiniumrealty.com';
const PAGES = [
  '/',
  '/about-us',
  '/infinihome',
  '/projects',
  '/nri',
  '/contact-us',
  '/projects/infinium-altitude-apartments',
  '/projects/infinium-harmony',
  '/projects/infinium-lotus-meadows',
  '/projects/4bhk-villas-for-sale-coimbatore-central-16',
  '/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
  '/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
];

// Block every non-GET request so that testing never creates a real sales lead.
test.beforeEach(async ({ page }) => {
  await page.route('**/*', (route) =>
    ['GET', 'HEAD', 'OPTIONS'].includes(route.request().method())
      ? route.continue()
      : route.abort(),
  );
});

async function scrollThrough(page) {
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 500) {
    await page.mouse.wheel(0, 500);
    await page.waitForTimeout(150);
  }
  await page.waitForTimeout(1500);
}

for (const path of PAGES) {
  for (const [device, width, height] of [
    ['mobile', 375, 812],
    ['desktop', 1440, 900],
  ]) {
    test(`${device} health ${path}`, async ({ page }) => {
      test.setTimeout(90000);
      await page.setViewportSize({ width, height });
      const errors = [];
      page.on('pageerror', (e) => errors.push('JS: ' + e.message));
      page.on('response', (r) => {
        if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
      });

      const res = await page.goto(BASE + path);
      expect(res.status()).toBeLessThan(400);
      await scrollThrough(page);

      const broken = await page.$$eval('img', (imgs) =>
        imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
      );
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );

      expect.soft(broken, 'broken images').toEqual([]);
      expect.soft(overflow, 'sideways scroll in px').toBeLessThanOrEqual(1);
      expect.soft(errors, 'errors').toEqual([]);
    });
  }
}

test('internal links are not broken', async ({ page, request }) => {
  test.setTimeout(180000);
  const links = new Set();
  for (const path of PAGES) {
    await page.goto(BASE + path);
    for (const href of await page.$$eval('a[href]', (a) => a.map((x) => x.href))) {
      if (href.startsWith(BASE)) links.add(href.split('#')[0]);
    }
  }
  for (const url of links) {
    expect.soft((await request.get(url)).status(), url).toBeLessThan(400);
  }
});

// CSS override check: a page opened directly should look the same as the
// same page reached by clicking through the site.
const snapshot = (page) =>
  page.$$eval('h1,h2,h3,p,input,textarea,button', (els) =>
    els
      .filter((e) => e.offsetParent !== null)
      .map((e) => {
        const s = getComputedStyle(e);
        const props = [
          'font-family',
          'font-size',
          'font-weight',
          'line-height',
          'margin-top',
          'margin-bottom',
          'padding-top',
          'padding-left',
        ];
        return (
          `${e.tagName} "${e.textContent.trim().slice(0, 30)}" ` +
          props.map((p) => `${p}:${s.getPropertyValue(p)}`).join('; ')
        );
      }),
  );

for (const target of ['/projects', '/nri', '/contact-us', '/infinihome']) {
  test(`CSS is stable after navigation: ${target}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(BASE + target);
    await page.waitForTimeout(3000);
    const direct = await snapshot(page);

    await page.goto(BASE + '/');
    await page.waitForTimeout(2000);
    await page.locator(`a[href="${target}"]:visible`).first().click();
    await page.waitForURL('**' + target);
    await page.waitForTimeout(3000);
    expect(await snapshot(page)).toEqual(direct);
  });
}

test('empty enquiry form is not sent', async ({ page }) => {
  const sent = [];
  page.on('request', (r) => {
    if (r.method() === 'POST') sent.push(r.url());
  });
  await page.goto(BASE + '/contact-us');
  await page
    .getByRole('button', { name: /submit now/i })
    .first()
    .click();
  await page.waitForTimeout(2000);
  expect(sent.filter((u) => u.startsWith(BASE))).toEqual([]);
});
