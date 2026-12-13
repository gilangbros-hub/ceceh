// Smoke test of Phase 5 in Chromium with iPhone emulation. Starts with Phases 1-4 marked done and a few stickers.
// Usage: node scripts/smoke-p5.cjs <baseUrl> <screenshotDir>
// Plays every chapter with small in-page autopilots, loses B1 once on purpose, reloads mid-A2 hub and mid-letter,
// logs the HUD at each step (age, date, office), checks the paper title, blows the candle, restarts to Phase 1.
// Env: DEVICE ('iPhone 13' default), REDUCED=1 for reduced motion, CHROME=path to a chrome.exe if needed.
const { chromium, devices } = require('playwright');

const base = process.argv[2] ?? 'http://localhost:4173';
const out = process.argv[3] ?? 'shots';
const DEVICE = process.env.DEVICE ?? 'iPhone 13';
const PAPER = 'Valuing Employee Stock Options (ESOs) for Stock Price which Considers the Existence of Dividend Payments and Non-Constant Interest Rates Using Lattice Method';
const MENU = ['Ayam Geprek Selero', 'Ayam Richeese satu ekor', 'Ayam Jeniper'];
let n = 0;
let page;

(async () => {
  try {
    const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
    const ctx = await browser.newContext({ ...devices[DEVICE], deviceScaleFactor: 1, reducedMotion: process.env.REDUCED ? 'reduce' : 'no-preference' });
    page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && !/p5\/(kita|surat)/.test(m.text()) && !/404/.test(m.text()) && errors.push(m.text()));
    const shot = async (name) => page.screenshot({ path: `${out}/${String(++n).padStart(2, '0')}-${name}.png` });
    const sleep = (ms) => page.waitForTimeout(ms);
    const tapText = (t, scope = page) => scope.getByText(t, { exact: true }).first().tap({ force: true });
    const until = async (sel, ms = 60000) => page.locator(sel).first().waitFor({ timeout: ms });
    const hud = async () => {
      if (!(await page.locator('.idcard').count())) return '(no HUD)';
      const name = await page.locator('.idcard__name').first().textContent();
      const date = await page.locator('.idcard__date').first().textContent();
      const strip = (await page.locator('.idcard__strip span').count()) ? await page.locator('.idcard__strip span').first().textContent() : '';
      const role = (await page.locator('.idcard__role').count()) ? await page.locator('.idcard__role').first().textContent() : '';
      const rel = (await page.locator('.idcard__rel').count()) ? (await page.locator('.idcard__rel').first().textContent()).replace('Status: ', '') : '-';
      const bars = (await page.locator('.idcard__bars').count()) ? 'bars' : 'no bars';
      return `${name} | ${date} | ${strip} · ${role} | ${rel} | ${bars}`;
    };
    const startChapter = async () => {
      await until('.chapter-title');
      console.log('  title:', await page.locator('.chapter-title').textContent(), '|', await hud());
      await page.locator('.chapter-title').tap({ force: true });
      await sleep(400);
      if (await page.locator('.howto').count()) await page.locator('.howto').tap({ force: true });
      await sleep(300);
    };
    const finishResult = async (name) => {
      await until('.result', 120000);
      await sleep(900);
      await shot(name);
      console.log(name, 'result |', await page.locator('.result .stamp').textContent(), '|', await hud());
      await tapText('Lanjut', page.locator('.result'));
      await sleep(700);
    };
    const openApp = async (label) => {
      await tapText(label, page.locator('.p5hub__grid'));
      await sleep(300);
      await page.locator('.p5hub .howto').tap({ force: true });
      await sleep(300);
    };
    const beres = async (name) => {
      await until('.p5win', 60000);
      await sleep(400);
      await shot(name);
      await tapText('Beres', page.locator('.p5win'));
      await sleep(500);
    };

    await page.goto(`${base}/?reset=1`);
    const ledger = [
      { id: 'p2.ch1', badge: 'Stiker Phase 2' },
      { id: 'p3.ch1', badge: 'Stiker Phase 3' },
      { id: 'p4.ch9', badge: 'Stiker Phase 4' },
    ];
    await page.evaluate((l) => localStorage.setItem('ceceh:v1', JSON.stringify({ version: 1, slots: { app: { current: 'p5' }, career: { ledger: l } } })), ledger);
    await page.reload();
    await sleep(800);

    // P5-0 → level up 27
    await until('.p5mail');
    await shot('p50-email');
    console.log('p5_0 |', await hud());
    await tapText('Lanjut');
    await until('.levelup');
    await page.locator('.levelup__cake').tap({ force: true });
    await sleep(800);
    await shot('levelup-27');
    console.log('levelUp |', await page.locator('.levelup__age').textContent(), '|', await hud());
    await tapText('Lanjut', page.locator('.levelup'));
    await sleep(600);

    // A1 · WA + commute
    await startChapter();
    await until('.p5shine', 20000);
    await page.locator('.p5wa__reject').dispatchEvent('pointerdown');
    await sleep(400);
    await shot('a1-wa');
    console.log('  tolak after one tap:', await page.locator('.p5wa__answers .p5say').textContent());
    await page.locator('.p5shine').tap({ force: true });
    await until('.p5walk', 10000);
    console.log('  after Ambil |', await hud());
    for (let i = 0; i < 3; i++) {
      await page.locator('.p5walk .btn3d').tap({ force: true });
      await sleep(300);
    }
    await shot('a1-commute');
    await tapText('Lanjut', page.locator('.p5win'));
    await finishResult('a1');

    // A2 · hub
    await startChapter();
    await until('.p5hub__grid');
    await shot('a2-hub');
    await openApp('GoMakan');
    for (let i = 0; i < 30 && !(await page.locator('.p5win').count()); i++) {
      const item = await page.locator('.p5food__card p').textContent();
      await tapText(MENU.includes(item) ? 'Keranjang' : 'Buang', page.locator('.p5food__btns'));
      await sleep(250);
    }
    await beres('a2-gofood');
    await openApp('Nonton');
    await page.locator('.p5movie__tape').first().tap({ force: true });
    await sleep(300);
    for (let i = 0; i < 3; i++) {
      await page.locator('.p5chip').nth(i).tap({ force: true });
      await sleep(150);
    }
    await sleep(3000);
    await shot('a2-movie');
    await beres('a2-movie-end');

    // refresh with 2 of 5 apps done
    await page.reload();
    await sleep(800);
    await startChapter();
    await until('.p5hub__grid');
    console.log('  after reload, apps done:', await page.locator('.p5hub__app.is-done').count());

    await openApp('Cucian');
    await page.evaluate(() => {
      const id = setInterval(() => {
        const arena = document.querySelector('.p5wash');
        if (!arena || document.querySelector('.p5win')) return clearInterval(id);
        const btn = arena.querySelector('.p5wash__btns button');
        const label = btn?.textContent;
        if (label === 'Masukin baju') btn.click();
        if (label === 'Angkat' && arena.querySelector('.p5wash__ready')) btn.click();
      }, 30);
    });
    await sleep(4500);
    await shot('a2-laundry');
    await beres('a2-laundry-end');
    await openApp('Jalan Tikus');
    await shot('a2-maze');
    for (const [x, y] of [[0, 5], [0, 4], [1, 4], [2, 4], [3, 4], [3, 3], [4, 3], [4, 2], [4, 1], [4, 0]]) {
      await page.locator('.p5maze__cell').nth(y * 5 + x).tap({ force: true });
      await sleep(150);
    }
    await beres('a2-maze-end');
    await openApp('Jalan-Jalan');
    for (let i = 0; i < 5; i++) {
      await page.locator('.p5travel__card').nth(i).tap({ force: true });
      await sleep(150);
    }
    await beres('a2-travel');
    await tapText('Lanjut', page.locator('.p5hub'));
    await finishResult('a2');

    // A3 · hide (in-page autopilot), then the two pins
    await startChapter();
    await until('.p5hold');
    await page.evaluate(() => {
      const id = setInterval(() => {
        const btn = document.querySelector('.p5hold');
        if (!btn) return clearInterval(id);
        const door = document.querySelector('.p5hide__door');
        const risky = door && !door.classList.contains('is-calm');
        const on = btn.classList.contains('is-on');
        if (risky && on) btn.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
        if (!risky && !on) btn.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
      }, 40);
    });
    await sleep(2500);
    await shot('a3-hide');
    await page.getByText('Lanjut', { exact: true }).first().waitFor({ timeout: 40000 });
    console.log('  caught lives left:', await page.locator('.p5hide__lives i.is-on').count());
    await tapText('Lanjut');
    await until('.p5pin');
    for (const i of [0, 1]) {
      await page.locator(`.p5pin--${i}`).tap({ force: true });
      await sleep(300);
      if (i === 1) await shot('a3-card');
      await tapText('Simpan', page.locator('.p5card'));
      await sleep(300);
    }
    await tapText('Lanjut', page.locator('.p5win'));
    await finishResult('a3');

    // Rewind
    await until('.p5rewind');
    await sleep(2450);
    await shot('rewind-glitch');
    await until('.p5rewind.is-settled', 10000);
    console.log('rewind settled |', await hud());
    await shot('rewind-done');
    await page.locator('.p5rewind').click({ force: true });
    await sleep(500);

    // B1 · lose once on purpose (wrong basket twice), then win
    await startChapter();
    for (let k = 0; k < 2; k++) {
      await until('.p5basket.is-pickable', 20000);
      await page.locator('.p5basket').nth(1).tap({ force: true });
      await sleep(1300);
    }
    await until('.lost', 5000);
    await shot('b1-lost');
    console.log('  lose:', await page.locator('.lost__text').textContent());
    await tapText('Coba lagi');
    await sleep(500);
    for (let k = 0; k < 3; k++) {
      await until('.p5basket.is-pickable', 20000);
      if (k === 1) await shot('b1-pick');
      await page.locator('.p5basket').nth(0).tap({ force: true });
      await sleep(1100);
    }
    await tapText('Lanjut', page.locator('.p5win'));
    await finishResult('b1');

    // B2 · yearbook
    await startChapter();
    await until('.p5book__page');
    console.log('  SD |', await hud());
    await tapText('Halaman berikutnya');
    await sleep(500);
    console.log('  SMP |', await hud());
    await tapText('Halaman berikutnya');
    await sleep(500);
    console.log('  SMA |', await hud());
    for (let i = 0; i < 3; i++) await page.locator('.p5friend').nth(i).tap({ force: true });
    await sleep(300);
    await shot('b2-sma');
    await tapText('Tutup buku');
    await finishResult('b2');

    // B3 · friends, lattice, award
    await startChapter();
    for (let i = 0; i < 4; i++) await page.locator('.p5friend').nth(i).tap({ force: true });
    await shot('b3-friends');
    await tapText('Lanjut');
    await until('.p5lattice');
    for (let i = 0; i < 12 && (await page.locator('.p5lattice__node.is-live').count()); i++) {
      await page.locator('.p5lattice__node.is-live').first().click({ force: true });
      await sleep(250);
    }
    await shot('b3-lattice');
    await tapText('Lanjut', page.locator('.p5lattice'));
    await until('.p5cert');
    await sleep(800);
    await shot('b3-award');
    const title = await page.locator('.p5cert__title').textContent();
    console.log('  paper title exact:', title === PAPER);
    await tapText('Lanjut', page.locator('.p5uni'));
    await finishResult('b3');

    // B4 · lockdown hub
    await startChapter();
    await until('.p5hub__grid');
    await shot('b4-hub');
    await openApp('Samyang');
    for (let i = 0; i < 40 && !(await page.locator('.p5win').count()); i++) {
      await page.locator('.p5spicy__bowl').tap({ force: true });
      await sleep(120);
      if (i % 2) await tapText('Minum', page.locator('.p5spicy'));
    }
    await beres('b4-samyang');
    await openApp('Jogging');
    await page.evaluate(() => {
      const id = setInterval(() => {
        const arena = document.querySelector('.p5run');
        if (!arena || document.querySelector('.p5win')) return clearInterval(id);
        for (const o of document.querySelectorAll('.p5obst')) {
          const x = parseFloat(/translateX\(([-\d.]+)cqw\)/.exec(o.style.transform)?.[1] ?? '999');
          if (x > 27 && x < 34) arena.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
        }
      }, 30);
    });
    await sleep(4000);
    await shot('b4-jogging');
    await beres('b4-jogging-end');
    await openApp('Belajar');
    for (let i = 0; i < 80 && !(await page.locator('.p5win').count()); i++) {
      await page.locator('.p5study').dispatchEvent('pointerdown');
      await sleep(250);
      if (i === 20) await shot('b4-study');
    }
    await beres('b4-study-end');
    await openApp('Sepedaan');
    await sleep(5000);
    await shot('b4-bike');
    await beres('b4-bike-end');
    await tapText('Lanjut', page.locator('.p5hub'));
    await finishResult('b4');

    // B5 · gallery
    await startChapter();
    for (let i = 0; i < 3; i++) {
      await page.locator('.p5frame').nth(i).tap({ force: true });
      await sleep(1200);
      await shot(`b5-memory-${i}`);
      await tapText('Simpan', page.locator('.p5card'));
      await sleep(300);
    }
    await tapText('Lanjut', page.locator('.p5gallery'));
    await finishResult('b5');

    // Circle → today → badge wall
    await until('.p5circle');
    console.log('circle |', await hud());
    await shot('circle-jobstreet');
    await sleep(3000);
    await shot('circle-line');
    await sleep(2500);
    await shot('circle-black');
    await sleep(2000);
    console.log('today |', await hud());
    await shot('circle-today');
    await until('.p5wall__medal', 30000);
    await sleep(900);
    await shot('c1-medal');
    console.log('c1 |', await page.locator('.p5wall__medal p').textContent(), '|', await hud());
    await tapText('Lanjut', page.locator('.p5wall__medal'));
    await sleep(600);

    // C2 · letter: tap through, reload partway
    await until('.p5letter');
    const tapLetter = async (times) => {
      for (let i = 0; i < times && !(await page.locator('.p5letter__end').count()); i++) {
        await page.locator('.p5letter__paper').click({ force: true, position: { x: 10, y: 10 } });
        await sleep(750);
      }
    };
    await tapLetter(9);
    const before = await page.locator('.p5letter__line').count();
    await shot('c2-letter');
    await page.reload();
    await sleep(1000);
    console.log('  letter lines before/after reload:', before, await page.locator('.p5letter__line').count());
    for (let i = 0; i < 60 && !(await page.locator('.p5letter__end').count()); i++) {
      const lines = await page.locator('.p5letter__line').count();
      await page.locator('.p5letter__paper').click({ force: true, position: { x: 10, y: 10 } });
      await sleep(750);
      if ((await page.locator('.p5letter__line').count()) === lines) await sleep(1500); // the [jeda] line
    }
    await shot('c2-end');
    console.log('  letter total lines:', await page.locator('.p5letter__line').count(), '| voice button:', await page.locator('.p5letter__end .btn3d').count() > 1);
    await tapText('Lanjut', page.locator('.p5letter__end'));
    await sleep(600);

    // C3 · candle
    await until('.p5end__hold');
    await shot('c3-cake');
    await page.locator('.p5end__hold').dispatchEvent('pointerdown');
    await sleep(2600);
    await page.locator('.p5end__hold').dispatchEvent('pointerup').catch(() => {});
    await until('.p5end__words', 10000);
    await sleep(1500);
    await shot('c3-party');
    console.log('c3:', await page.locator('.p5end__l1').textContent(), await page.locator('.p5end__l2').textContent());
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(wide > 0 ? `WARN page overflows by ${wide}px` : 'ending fits the width');
    await tapText('Main Lagi dari Awal');
    await sleep(300);
    await tapText('Mulai lagi');
    await sleep(1500);
    await shot('restart-phase1');
    console.log('after restart, storage:', await page.evaluate(() => localStorage.getItem('ceceh:v1')));
    console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'no page errors');
    await browser.close();
  } catch (e) {
    console.error(e);
    if (page) await page.screenshot({ path: `${out}/zz-fail.png` }).catch(() => {});
    process.exit(1);
  }
})();
