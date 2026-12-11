// Smoke test of Phase 3 in Chromium with iPhone emulation. Starts with Phases 1-2 marked done.
// Usage: node scripts/smoke-p3.cjs <baseUrl> <screenshotDir>
// Plays every chapter for real, loses Ch1 once on purpose, reloads mid-Ch2, and ends on the Phase 4 placeholder.
const { chromium, devices } = require('playwright');

const base = process.argv[2] ?? 'http://localhost:4173';
const out = process.argv[3] ?? 'shots';
const DEVICE = process.env.DEVICE ?? 'iPhone 13';
let n = 0;

const ANSWERS = ['Gaskeun Wae, Sist', 'Kita Pasti Imut', 'Aku Sayang Anak-anak Pinter', 'Rapat Mulu, Cuy', 'Fokus Yuk, Imut', 'Ekspektasi Oke Deh', 'Lembur Oh Hore', 'Bismillah Amanah Fatonah'];
const WRONG = ['Get Well Soon', 'Key Performance Indicator', 'As Soon As Possible'];
const ORDERS = {
  Bunga: [['Alpukat'], ['Melon'], ['Jambu']],
  Sisi: [null, ['Jambu'], ['Melon']],
  Anggita: [null, ['Sirsak'], ['Alpukat']],
  Sheilla: [['Mangga', 'Wortel'], ['Mangga', 'Wortel'], null],
};
const RISK = ['Laporan NPF Q3', 'Profil Risiko Bulanan', 'Stress Test Portofolio', 'KRI Bulanan', 'Risk Appetite 2024'];
const PIECES = [
  'hi mas Gilang, aku Sheilla dari RMC',
  'timnya Ka There.',
  'Sorry menghubungi via WA dan diluar jam kerja yaa,',
  'kuliat mas teamsnya lagi on leave,',
  'izin aku dapet nomor mas dari grup English Class yang dulu 🙏',
];

(async () => {
  let page;
  try {
    const browser = await chromium.launch();
    const ctx = await browser.newContext({ ...devices[DEVICE], deviceScaleFactor: 1, reducedMotion: process.env.REDUCED ? 'reduce' : 'no-preference' });
    page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    const shot = async (name) => page.screenshot({ path: `${out}/${String(++n).padStart(2, '0')}-${name}.png` });
    const sleep = (ms) => page.waitForTimeout(ms);
    const tapText = (t) => page.getByText(t, { exact: true }).first().tap({ force: true });
    const until = async (sel, ms = 60000) => page.locator(sel).first().waitFor({ timeout: ms });
    const hud = async () => (await page.locator('.idcard__name').first().textContent()) + ' | ' + (await page.locator('.idcard__date').first().textContent());
    // title card → howto → playing, tapping through
    const startChapter = async () => {
      await until('.chapter-title');
      console.log('  title:', await page.locator('.chapter-title').textContent());
      await page.locator('.chapter-title').tap({ force: true });
      await until('.howto');
      await page.locator('.howto').tap({ force: true });
      await until('.arena');
    };
    const finishResult = async (name) => {
      await until('.result', 90000);
      await sleep(900);
      await shot(name);
      console.log(name, 'result |', await hud());
      await page.locator('.result').getByText('Lanjut', { exact: true }).tap({ force: true });
      await sleep(600);
    };
    const levelUp = async (name) => {
      await until('.levelup');
      console.log(name, await hud());
      await page.locator('.levelup__cake').tap({ force: true });
      await sleep(900);
      await shot(name);
      await page.locator('.levelup').getByText('Lanjut', { exact: true }).tap({ force: true });
      await sleep(600);
    };

    await page.goto(`${base}/?reset=1`);
    await page.evaluate(() => localStorage.setItem('ceceh:v1', JSON.stringify({ version: 1, slots: { app: { current: 'p3' } } })));
    await page.reload();
    await sleep(800);

    // JobStreet → BAF
    await shot('jobstreet');
    await tapText('Risk Management Junior Specialist');
    await sleep(500);
    await tapText('Lamar sekarang');
    await until('.p2-intro', 15000);
    await sleep(2800);
    await shot('welcome');
    console.log('welcome', await hud());
    await tapText('Masuk kantor');

    // Ch1: lose once (3 wrong), then win
    await startChapter();
    for (let i = 0; i < 3; i++) {
      await sleep(300);
      await page.locator('.quiz__choice').getByText(WRONG[i], { exact: true }).tap({ force: true });
      await sleep(1700);
    }
    await until('.lost');
    await shot('ch1-lost');
    await tapText('Coba lagi');
    await page.locator('.lost').waitFor({ state: 'detached' });
    await until('.howto');
    await page.locator('.howto').tap({ force: true });
    for (const a of ANSWERS) {
      await until('.quiz__choice:not([disabled])');
      if (a === 'Bismillah Amanah Fatonah') await shot('ch1-baf');
      await page.locator('.quiz__choice').getByText(a, { exact: true }).first().tap({ force: true });
      await sleep(a === 'Bismillah Amanah Fatonah' ? 1200 : 1400);
      if (a === 'Bismillah Amanah Fatonah') await shot('ch1-stamp');
    }
    await finishResult('ch1');

    await levelUp('levelup24');

    // Ch2: reload once mid-game, then hold while the teacher writes
    await startChapter();
    await sleep(1500);
    await page.reload();
    await until('.chapter-title');
    console.log('after reload mid-ch2 →', await page.locator('.chapter-title').textContent());
    await page.locator('.chapter-title').tap({ force: true });
    await until('.howto');
    await page.locator('.howto').tap({ force: true });
    await until('.arena--class');
    let shotHold = false;
    for (let i = 0; i < 600 && !(await page.locator('.ch-win, .result').count()); i++) {
      const state = await page.evaluate(() => {
        const t = document.querySelector('.teacher');
        const arena = document.querySelector('.arena--class');
        if (!t || !arena) return 'gone';
        const writing = t.classList.contains('is-writing');
        arena.dispatchEvent(new PointerEvent(writing ? 'pointerdown' : 'pointerup', { bubbles: true }));
        return writing ? 'hold' : 'release';
      });
      if (state === 'hold' && !shotHold && i > 20) {
        shotHold = true;
        await shot('ch2-looking');
      }
      if (state === 'gone') break;
      await sleep(80);
    }
    await finishResult('ch2');

    // Ch3: wait for the pick phase, serve whoever is asked
    await startChapter();
    for (let i = 0; i < 400 && !(await page.locator('.ch-win, .result').count()); i++) {
      if (i === 3) await shot('ch3-orders');
      const serving = await page.locator('.juice__serving').count();
      if (!serving) {
        await sleep(250);
        continue;
      }
      const round = Number((await page.locator('.quiz__counter').textContent()).match(/Ronde (\d)/)[1]) - 1;
      const who = (await page.locator('.juice__serving').textContent()).replace(/^Buat /, '').split(' ·')[0].trim();
      for (const f of ORDERS[who][round]) {
        await page.locator('.fruit').getByText(f, { exact: true }).tap({ force: true });
        await sleep(120);
      }
      await sleep(1000);
    }
    await finishResult('ch3');

    // Ch4: sort every file by name until 22.00, then the cry card
    await startChapter();
    let shotSort = false;
    for (let i = 0; i < 2000 && !(await page.locator('.ot__cry').count()); i++) {
      const name = await page.locator('.file .file__name').first().textContent({ timeout: 500 }).catch(() => null);
      if (name) {
        if (i > 40 && !shotSort) {
          shotSort = true;
          await shot('ch4-sort');
        }
        await page.locator(RISK.includes(name) ? '.tray--risk' : '.tray--compliance').tap({ force: true });
      }
      if (await page.locator('.ot__juice').count()) await page.locator('.ot__juice').tap({ force: true }).catch(() => {});
      await sleep(250);
    }
    await sleep(800);
    await shot('ch4-cry');
    await page.locator('.ot__cry').tap({ force: true });
    await finishResult('ch4');

    await levelUp('levelup25');

    // Ch5: one trap first, then the five real pieces in order
    await startChapter();
    await shot('ch5-compose');
    await page.locator('.tile').getByText('mas jomblo kan?', { exact: true }).tap({ force: true });
    await sleep(1300);
    for (const p of PIECES) {
      // no force: the tile must be reachable (scrolled into view, not covered)
      await page.locator('.tile').getByText(p, { exact: true }).tap({ timeout: 4000 });
      await sleep(250);
    }
    await shot('ch5-ready');
    await page.locator('.wa__send').tap({ force: true });
    await sleep(2000);
    await shot('ch5-wait');
    await page.locator('.wa__body').tap({ force: true });
    await until('.wa__end', 15000);
    await sleep(400);
    await shot('ch5-replies');
    await page.locator('.wa__end').getByText('Lanjut', { exact: true }).tap({ force: true });
    await finishResult('ch5');

    // 9 Hari
    await until('.call');
    await sleep(5000);
    await shot('nine-call');
    console.log('nine call', await hud());
    await page.locator('.call').tap({ force: true });
    await until('.arena--melek');
    for (let i = 0; i < 25; i++) {
      await page.locator('.arena--melek').dispatchEvent('pointerdown');
      await sleep(i === 12 ? 400 : 90);
      if (i === 12) await shot('nine-melek');
    }
    console.log('nine melek', await hud());
    await until('.nine-card');
    await shot('nine-card');
    await page.locator('.nine-card').tap({ force: true });
    for (let i = 0; i < 4; i++) {
      await until('.cal');
      if (i === 1) await shot('nine-cal');
      await page.locator('.cal__page').tap({ force: true });
      await sleep(400);
    }
    console.log('nine calendar end', await hud());
    await page.locator('.cal').getByText('Lanjut', { exact: true }).tap({ force: true });

    // Risk Register → Phase 4 placeholder
    await until('.reg');
    await sleep(3000);
    await shot('register-stamp');
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(wide > 0 ? `WARN register overflows by ${wide}px` : 'register fits the width');
    await until('.notif', 10000);
    await sleep(600);
    await shot('register-hook');
    console.log('register', await hud());
    await page.reload();
    await until('.reg');
    console.log('reload on register ok');
    await until('.notif', 12000);
    await page.getByText('Buka email', { exact: true }).tap({ force: true });
    await sleep(800);
    await shot('phase4-placeholder');
    console.log('phase4:', await page.locator('.scribble').first().textContent());

    console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'no page errors');
    await browser.close();
  } catch (e) {
    if (page) await page.screenshot({ path: `${out}/FAIL.png` }).catch(() => {});
    console.error(e);
    process.exit(1);
  }
})();
