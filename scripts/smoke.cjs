// Smoke test of Phase 1 in Chromium with iPhone emulation.
// Usage: node scripts/smoke.cjs <baseUrl> <screenshotDir>
// Not a substitute for real Safari on a real iPhone (see docs/phase-1/05-test-plan.md).
const { chromium, devices } = require('playwright');

const base = process.argv[2] ?? 'http://localhost:4173';
const out = process.argv[3] ?? 'shots';
let n = 0;

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['iPhone 13'], reducedMotion: process.env.REDUCED ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  const shot = async (name) => page.screenshot({ path: `${out}/${String(++n).padStart(2, '0')}-${name}.png` });
  const tap = (sel) => page.locator(sel).first().tap({ force: true });
  const tapText = (t) => page.getByText(t, { exact: true }).first().tap({ force: true });
  const sleep = (ms) => page.waitForTimeout(ms);

  await page.goto(`${base}/?reset=1`);
  await sleep(2600);
  await shot('welcome');
  await tapText('Hehe thanks!');
  await sleep(1200);
  await shot('identity');

  // Raden: error, then three dodges
  await page.getByText('Iya, ini raden gemalla').tap();
  await sleep(300);
  await shot('raden-error');
  await sleep(2600);
  for (let i = 0; i < 3; i++) {
    await page.locator('.identity__raden button').dispatchEvent('pointerdown');
    await sleep(800);
    if (i === 0) await shot('raden-dodge');
  }
  await sleep(400);
  await shot('raden-gone');

  // Back during troll part
  await page.goBack().catch(() => {});
  await sleep(400);
  await shot('back-toast');

  await tapText('Enyaa!! Ini ceceh!!!');
  await sleep(1400);
  await shot('form');

  // Wrong city + right date (Jojo troll) + wrong year
  await tap('.field__input >> nth=0');
  await sleep(500);
  await shot('city-sheet');
  await tapText('Sumedang');
  await tap('.field__input >> nth=1');
  await sleep(500);
  await tapText('5');
  await tapText('Januari');
  await tapText('2000');
  await shot('date-sheet');
  await page.locator('.sheet__actions .btn3d').tap();
  await sleep(500);
  await shot('itu-jojo');
  await sleep(1600);
  await tapText('Kirim');
  await sleep(900);
  await shot('wrong-city');

  // Fix both and submit: fake SALAH
  await tap('.field__input >> nth=0');
  await sleep(400);
  await tapText('Bandung');
  await tap('.field__input >> nth=1');
  await sleep(400);
  await page.locator('.tabs__tab').nth(2).tap();
  await tapText('1999');
  await page.locator('.sheet__actions .btn3d').tap();
  await sleep(400);
  await shot('form-correct');
  await tapText('Kirim');
  await sleep(1000);
  await shot('salah');
  await sleep(600);
  await tapText('Coba Lagi');
  await sleep(800);
  await shot('punchline');

  // Reload here: should land back on the punchline, not the fake error
  await page.reload();
  await sleep(1200);
  await shot('reload-punchline');
  await tapText('Lanjutkan');
  await sleep(5200);
  await shot('story');
  await tapText('Next');
  await sleep(900);
  await shot('travel');
  await sleep(2200);
  await shot('jobstreet');
  await page.mouse.wheel(0, 600);
  await sleep(300);
  await shot('jobstreet-scrolled');

  await page.locator('.js__card').nth(4).tap();
  await sleep(400);
  await shot('detail-tough');
  await tapText('Lamar sekarang');
  await sleep(400);
  await shot('applying');
  await sleep(1600);
  await shot('rejected');
  await page.goBack().catch(() => {});
  await sleep(500);
  await page.locator('.js__card').nth(2).tap();
  await sleep(300);
  await tapText('Lamar sekarang');
  await sleep(2000);
  await tapText('Cari yang lain');
  await sleep(500);
  await shot('badge-after-2-rejections');

  await page.locator('.js__card').nth(3).tap();
  await sleep(400);
  await shot('detail-bcaf');
  await tapText('Lamar sekarang');
  await sleep(1800);
  await shot('applying-bcaf');
  await sleep(1200);
  await shot('hired');
  await sleep(6500);
  await shot('offer');
  await tapText('Masuk kantor');
  await sleep(800);
  await shot('phase2-intro');

  await page.reload();
  await sleep(1000);
  await shot('reload-phase2-intro');

  console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'no page errors');
  await browser.close();
})();
