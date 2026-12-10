// Smoke test of Phase 2 in Chromium with iPhone emulation. Starts with Phase 1 marked done.
// Usage: node scripts/smoke-p2.cjs <baseUrl> <screenshotDir>
// Plays Ch1, Ch4, Ch5 for real; loses Ch2 and Ch3 on purpose to cover retry, easier mode and skip.
const { chromium, devices } = require('playwright');

const base = process.argv[2] ?? 'http://localhost:4173';
const out = process.argv[3] ?? 'shots';
let n = 0;

(async () => {
  let page;
  try {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1, reducedMotion: process.env.REDUCED ? 'reduce' : 'no-preference' });
  page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  const shot = async (name) => page.screenshot({ path: `${out}/${String(++n).padStart(2, '0')}-${name}.png` });
  const sleep = (ms) => page.waitForTimeout(ms);
  const tapText = (t) => page.getByText(t, { exact: true }).first().tap({ force: true });
  const hud = async () => (await page.locator('.idcard__name').textContent()) + ' | ' + (await page.locator('.idcard__date').textContent());
  // Steer into Gisong's chats / chase daun bawang until the lose screen shows.
  const loseOnPurpose = async (ch) => {
    for (let i = 0; i < 3000 && !(await page.locator('.lost').count()); i++) {
      if (await page.locator('.ask__no').count()) await page.locator('.ask__no').tap({ force: true });
      await page.evaluate((ch) => {
        const arena = document.querySelector('.arena');
        if (!arena) return;
        const r = arena.getBoundingClientRect();
        if (ch === 'ch2') {
          const me = document.querySelector('.runner').getBoundingClientRect();
          const pops = [...document.querySelectorAll('.chat-pop')].map((e) => e.getBoundingClientRect()).filter((b) => b.top < me.top);
          if (!pops.length) return;
          const target = pops.sort((a, b) => b.top - a.top)[0];
          const dx = target.left + target.width / 2 - (me.left + me.width / 2);
          if (Math.abs(dx) < 20) return;
          const x = dx < 0 ? r.left + 10 : r.right - 10;
          arena.dispatchEvent(new PointerEvent('pointerdown', { clientX: x, clientY: r.top + 200, bubbles: true }));
        } else {
          const daun = [...document.querySelectorAll('.falling[data-kind="daun"]')].map((e) => e.getBoundingClientRect()).sort((a, b) => b.top - a.top)[0];
          if (!daun) return;
          arena.dispatchEvent(new PointerEvent('pointermove', { clientX: daun.left + daun.width / 2, clientY: r.bottom - 40, bubbles: true }));
        }
      }, ch);
      await sleep(ch === 'ch2' ? 120 : 40);
    }
  };
  const until = async (sel, ms = 60000) => page.locator(sel).first().waitFor({ timeout: ms });

  await page.goto(`${base}/?reset=1`);
  await page.evaluate(() => localStorage.setItem('ceceh:v1', JSON.stringify({ version: 1, slots: { app: { current: 'p2' } } })));
  await page.reload();
  await sleep(2800);
  await shot('intro');
  console.log('intro', await hud());
  await tapText('Mulai kerja');

  // Ch1: title, opening, howto, then pop every bubble
  await sleep(600);
  await shot('ch1-title');
  console.log('ch1', await hud());
  await sleep(2000);
  await shot('ch1-opening');
  await page.locator('.opening').tap();
  await sleep(400);
  await shot('ch1-howto');
  await page.locator('.howto').tap();
  for (let i = 0; i < 120 && !(await page.locator('.result').count()); i++) {
    if (i === 20) await shot('ch1-play');
    const bubbles = await page.locator('.bubble').all();
    for (const b of bubbles) await b.dispatchEvent('pointerdown').catch(() => {});
    await sleep(300);
  }
  await until('.result');
  await sleep(800);
  await shot('ch1-result');

  // Refresh on the result screen: must come back to the result, reward not doubled
  const before = await page.locator('.idcard__fill').evaluateAll((els) => els.map((e) => e.style.width));
  await page.reload();
  await sleep(1200);
  const after = await page.locator('.idcard__fill').evaluateAll((els) => els.map((e) => e.style.width));
  console.log('ch1 refresh on result:', (await page.locator('.result').count()) ? 'result' : 'NOT RESULT', JSON.stringify(before) === JSON.stringify(after) ? 'bars same' : `BARS CHANGED ${before} → ${after}`);
  await tapText('Lanjut');

  // Ch2 and Ch3: lose 3 times, check easier note, then skip
  for (const ch of ['ch2', 'ch3']) {
    await sleep(2300);
    console.log(ch, await hud());
    await page.locator('.howto').tap();
    await sleep(1500);
    await shot(`${ch}-play`);
    if (ch === 'ch2') {
      // back button must pause, not leave
      await page.goBack().catch(() => {});
      await sleep(400);
      await shot('ch2-paused');
      console.log('ch2 back → paused:', await page.locator('.overlay__card').count());
      await tapText('Lanjut');
      await sleep(2200);
    }
    for (let f = 1; f <= 3; f++) {
      await loseOnPurpose(ch);
      await until('.lost', 5000);
      if (f === 2) await shot(`${ch}-lost-easier`);
      if (f < 3) {
        await tapText('Coba lagi');
        await page.locator('.lost').waitFor({ state: 'detached' });
      }
      else {
        await shot(`${ch}-lost-skip`);
        await tapText('Skip aja, Cencih ikhlas');
        await sleep(300);
        await tapText('Skip');
      }
    }
    await until('.result');
    await sleep(700);
    await shot(`${ch}-result`);
    await tapText('Lanjut');
  }

  // Level up
  await sleep(1500);
  console.log('levelUp', await hud());
  await shot('levelup');
  await page.locator('.levelup__cake').tap();
  await sleep(800);
  await shot('levelup-blown');
  console.log('after levelUp', await hud());
  await tapText('Lanjut');

  // Ch4: five pins; reload once mid-way
  await sleep(2300);
  console.log('ch4', await hud());
  await page.locator('.howto').tap();
  await sleep(500);
  await shot('ch4-map');
  for (let i = 0; i < 5; i++) {
    await page.locator('.pin.is-next').tap();
    await sleep(3600);
    if (i === 0) await shot('ch4-card');
    if (i < 4) {
      await tapText(i % 2 ? 'Skip' : 'Ambil');
      await sleep(600);
      if (i === 0) await shot('ch4-rejected');
      await tapText('Lanjut');
      await sleep(300);
      if (i === 1) {
        await page.reload();
        await sleep(2300);
        await page.locator('.howto').tap();
        await sleep(500);
        console.log('ch4 after reload, done pins:', await page.locator('.pin.is-done').count());
      }
    } else {
      await tapText('Skip');
      await sleep(300);
      await shot('ch4-skip-sapta');
      await tapText('Ambil');
      await sleep(700);
      await shot('ch4-found');
      await tapText('Lanjut');
    }
  }
  await until('.result');
  await tapText('Lanjut');

  // Ch5: tap when the ring is hot
  await sleep(2300);
  console.log('ch5', await hud());
  await page.locator('.howto').tap();
  for (let i = 0; i < 2000 && !(await page.locator('.result').count()); i++) {
    if (await page.locator('.ring.is-hot').count()) await page.locator('.arena--court').dispatchEvent('pointerdown');
    if (i === 60) await shot('ch5-play');
    await sleep(30);
  }
  await until('.result');
  await sleep(600);
  await shot('ch5-result');
  await tapText('Lanjut');

  // Rapor + hook
  await sleep(5500);
  console.log('rapor', await hud());
  await shot('rapor');
  await page.screenshot({ path: `${out}/${String(++n).padStart(2, '0')}-rapor-full.png`, fullPage: true });
  await tapText('Buka JobStreet');
  await sleep(600);
  await shot('phase3');

  console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'no page errors');
  await browser.close();
  } catch (e) {
    if (page) await page.screenshot({ path: `${out}/FAIL.png` });
    console.log('FAIL', e.message.split('\n')[0]);
    process.exit(1);
  }
})();
