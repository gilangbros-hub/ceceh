// Smoke test of Phase 4 in Chromium with iPhone emulation. Starts with Phases 1-3 marked done.
// Usage: node scripts/smoke-p4.cjs <baseUrl> <screenshotDir>
// Plays every chapter with small in-page autopilots, loses Ch1 once on purpose, reloads after the
// fall in Ch7 and mid-Ch11, checks the status chip and wheelchair badge, ends on the Phase 5 placeholder.
// Env: DEVICE ('iPhone 13' default), REDUCED=1 for reduced motion, WEATHER=hujan|panas.
const { chromium, devices } = require('playwright');

const base = process.argv[2] ?? 'http://localhost:4173';
const out = process.argv[3] ?? 'shots';
const DEVICE = process.env.DEVICE ?? 'iPhone 13';
const WEATHER = process.env.WEATHER ?? 'panas';
let n = 0;

const RIGHT4 = ['Bilang sehat, terus tanya balik.', 'Bilang mau serius sama Teteh.', 'Bilang yakin, terus jelasin kenapa.'];
const GOOD5 = ['Tas', 'Sepatu', 'Skincare', 'Kain', 'Kue', 'Buah'];
const JUNK5 = ['Kalkulator', 'Struk cicilan', 'Bakso dalam plastik', 'Sendok bekas nyolong bakso'];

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
    const hud = async () => {
      const name = await page.locator('.idcard__name').first().textContent();
      const date = await page.locator('.idcard__date').first().textContent();
      const rel = (await page.locator('.idcard__rel').count()) ? (await page.locator('.idcard__rel').first().textContent()).replace('Status: ', '') : '-';
      const wheel = (await page.locator('.idcard__wheel').count()) ? ' +kursi roda' : '';
      const role = (await page.locator('.idcard__role').count()) ? await page.locator('.idcard__role').first().textContent() : '';
      return `${name} | ${date} | ${rel}${wheel} | ${role}`;
    };
    const hold = async (sel, ms) => {
      await page.locator(sel).first().dispatchEvent('pointerdown');
      await sleep(ms);
      if (await page.locator(sel).count()) await page.locator(sel).first().dispatchEvent('pointerup');
    };
    // tap through a cutscene until `stop` appears; holds any hold button it meets
    const cutscene = async (stop, max = 40) => {
      for (let i = 0; i < max; i++) {
        if (await page.locator(stop).count()) return;
        if (await page.locator('.cut .hold').count()) await hold('.cut .hold', 3600);
        else if (await page.locator('.cut__cta .btn3d').count()) await page.locator('.cut__cta .btn3d').first().tap({ force: true });
        else if (await page.locator('.cut').count()) await page.locator('.cut').first().click({ force: true, position: { x: 20, y: 20 } });
        await sleep(900);
      }
    };
    const startChapter = async () => {
      await until('.chapter-title');
      console.log('  title:', await page.locator('.chapter-title').textContent());
      await page.locator('.chapter-title').tap({ force: true });
      await sleep(400);
      if (await page.locator('.howto').count()) await page.locator('.howto').tap({ force: true });
    };
    const finishResult = async (name) => {
      await until('.result', 120000);
      await sleep(900);
      await shot(name);
      console.log(name, 'result |', await hud());
      await page.locator('.result').getByText('Lanjut', { exact: true }).tap({ force: true });
      await sleep(600);
    };

    await page.goto(`${base}/?reset=1&weather=${WEATHER}`);
    await page.evaluate(() => localStorage.setItem('ceceh:v1', JSON.stringify({ version: 1, slots: { app: { current: 'p4' } } })));
    await page.reload();
    await sleep(800);

    // JobStreet → Kreditplus
    await shot('jobstreet');
    await tapText('IT Op Risk Junior Specialist');
    await sleep(500);
    await tapText('Lamar sekarang');
    await until('.p2-intro', 15000);
    await sleep(2400);
    await shot('welcome');
    console.log('welcome', await hud());
    await tapText('Masuk kantor');

    // Ch1 Bakso: lose once by doing nothing, then autopilot (swat spoons first, then eat)
    await startChapter();
    await until('.arena--bakso');
    await until('.lost', 40000);
    await shot('ch1-lost');
    await tapText('Coba lagi');
    await sleep(3400);
    await shot('ch1-play');
    for (let i = 0; i < 400; i++) {
      if (await page.locator('.result').count()) break;
      await page.evaluate(() => {
        const spoon = document.querySelector('.spoon:not(.is-swat)');
        const fire = (el) => el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
        if (spoon) return fire(spoon);
        const b = document.querySelector('.bakso:not(.is-wait)');
        if (b) fire(b);
      });
      await sleep(120);
    }
    await finishResult('ch1');

    // Ch2 Bogor
    await startChapter();
    await until('.cut');
    await sleep(800);
    await shot('ch2-open');
    await cutscene('.cut__cta');
    await shot('ch2-question');
    await page.locator('.cut__cta .btn3d').tap({ force: true });
    await sleep(1600);
    await shot('ch2-stamp');
    await cutscene('.result');
    await finishResult('ch2');

    // Ch3 Pestapora: autopilot taps each lane when a note crosses its line
    await startChapter();
    await until('.rhythm__start');
    await shot('ch3-start');
    await page.locator('.rhythm__start .btn3d').tap({ force: true });
    await page.evaluate(() => {
      const tick = () => {
        document.querySelectorAll('.rhythm__lane').forEach((lane) => {
          const line = lane.querySelector('.rhythm__line').getBoundingClientRect();
          for (const note of lane.querySelectorAll('.rhythm__note')) {
            const r = note.getBoundingClientRect();
            if (Math.abs(r.top + r.height / 2 - line.top) < 10 && !note.dataset.tapped) {
              note.dataset.tapped = '1';
              lane.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
            }
          }
        });
        if (document.querySelector('.rhythm')) requestAnimationFrame(tick);
      };
      tick();
    });
    await sleep(20000);
    await shot('ch3-play');
    await until('.unlock', 60000);
    await sleep(800);
    await shot('ch3-unlock');
    const sp = await page.locator('.unlock__link--spotify').getAttribute('href');
    const yt = await page.locator('.unlock__link--youtube').getAttribute('href');
    const tgt = await page.locator('.unlock__link--spotify').getAttribute('target');
    console.log('ch3 links', sp, yt, 'target', tgt);
    await page.reload();
    await sleep(1200);
    console.log('ch3 reload on unlock →', (await page.locator('.result').count()) ? 'result screen (ok)' : 'NOT result');
    await finishResult('ch3');

    // Ch4 Ortu: calm when hot, answer honestly
    await startChapter();
    await until('.arena--room');
    for (let i = 0; i < 200; i++) {
      if (await page.locator('.cut').count()) break;
      const ask = page.locator('.ortu-ask__choice');
      if (await ask.count()) {
        await shot('ch4-ask');
        for (const t of RIGHT4) if (await ask.getByText(t, { exact: true }).count()) await ask.getByText(t, { exact: true }).tap({ force: true });
      } else await page.locator('.room__calm').dispatchEvent('pointerdown');
      await sleep(250);
    }
    await sleep(600);
    await shot('ch4-end');
    await cutscene('.result');
    await finishResult('ch4');

    // Level up 26
    await until('.levelup');
    console.log('levelUp', await hud());
    await page.locator('.levelup__cake').tap({ force: true });
    await sleep(900);
    await shot('levelup-26');
    await page.locator('.levelup').getByText('Lanjut', { exact: true }).tap({ force: true });
    await sleep(600);

    // Ch5 Lamaran: tap item, tap zone
    await startChapter();
    await until('.arena--tray');
    await sleep(300);
    await shot('ch5-tray');
    for (const t of [...GOOD5, ...JUNK5]) {
      await page.locator('.gift').getByText(t, { exact: true }).dispatchEvent('pointerdown');
      await page.locator('.gift').getByText(t, { exact: true }).dispatchEvent('pointerup');
      await sleep(100);
      await page.locator(GOOD5.includes(t) ? '.zone--tray' : '.zone--bin').tap({ force: true });
      await sleep(200);
    }
    await until('.cut', 8000);
    await cutscene('.cut .stamp', 20);
    await sleep(900);
    await shot('ch5-tunangan');
    await cutscene('.result');
    await finishResult('ch5');

    // Ch6 bridge
    await until('.chapter-title');
    console.log('  title:', await page.locator('.chapter-title').textContent());
    await page.locator('.chapter-title').tap({ force: true });
    await until('.bridge__bowl');
    await page.locator('.bridge__bowl').tap({ force: true });
    await sleep(500);
    await shot('ch6');
    console.log('ch6', await hud());
    await tapText('Jalan pulang');

    // Ch7: autopilot jumps, then the fall, reload, wheelchair
    await startChapter();
    await until('.arena--street');
    await page.evaluate(() => {
      const tick = () => {
        const arena = document.querySelector('.arena--street');
        const me = document.querySelector('.walker');
        if (!arena || !me) return;
        const mx = me.getBoundingClientRect().left;
        const aw = arena.getBoundingClientRect().width;
        for (const o of document.querySelectorAll('.obst:not(.is-hit)')) {
          const d = ((o.getBoundingClientRect().left - mx) / aw) * 100;
          if (d > 10 && d < 20 && !o.dataset.j) {
            o.dataset.j = '1';
            arena.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
          }
        }
        requestAnimationFrame(tick);
      };
      tick();
    });
    await sleep(4000);
    await shot('ch7-walk');
    await until('.slowmo', 60000);
    await sleep(1200);
    await shot('ch7-slowmo');
    await until('.fallcard--grey', 20000);
    await sleep(600);
    await shot('ch7-failed');
    await page.locator('.fallcard--grey').tap({ force: true });
    await sleep(800);
    console.log('ch7 after fall', await hud());
    await page.reload();
    await sleep(1200);
    await startChapter();
    await until('.fallcard', 8000);
    console.log('ch7 reload after fall →', (await page.locator('.fallcard').textContent()).includes('Unlocked') ? 'opens at Unlocked (ok)' : 'WRONG');
    await page.locator('.fallcard').tap({ force: true });
    await sleep(3000);
    await shot('ch7-chair');
    await finishResult('ch7');
    console.log('after ch7', await hud());

    // Ch8 Penghulu
    await until('.chapter-title');
    console.log('ch8 title card', await hud());
    await startChapter();
    await until('.arena--boss');
    await sleep(400);
    console.log('ch8 playing', await hud());
    for (let i = 0; i < 300; i++) {
      if (await page.locator('.lapor').count()) break;
      await page.evaluate(() => document.querySelector('.proof')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })));
      if (i === 15) await shot('ch8-evidence');
      await sleep(150);
    }
    await until('.lapor');
    for (const t of ['Persyaratan', '5 dilampirkan', 'November 2025']) await page.locator('.chip').getByText(t, { exact: true }).tap({ force: true });
    await shot('ch8-form');
    await tapText('Kirim laporan');
    await sleep(1600);
    await shot('ch8-down');
    await page.locator('.lapor__done').tap({ force: true });
    await sleep(800);
    await cutscene('.punch');
    await shot('ch8-punch');
    await cutscene('.result');
    await finishResult('ch8');

    // Ch9 Nikah
    await startChapter();
    await until('.cut');
    await sleep(600);
    await shot('ch9-open');
    await cutscene('.cut .hold');
    await shot('ch9-hold');
    await hold('.cut .hold', 3800);
    await sleep(1200);
    await shot('ch9-sah');
    await cutscene('.cut__levelup');
    await sleep(800);
    await shot('ch9-menikah');
    await cutscene('.result');
    await finishResult('ch9');

    // Ch10 Honeymoon
    await startChapter();
    await until('.sgmap');
    await shot('ch10-map');
    for (let i = 0; i < 4; i++) {
      await page.locator('.sgpin:not(.is-got)').first().tap({ force: true });
      await until('.foodcard', 5000);
      if (i === 3) await shot('ch10-card');
      await page.locator('.foodcard').getByText('Simpan', { exact: true }).tap({ force: true });
      await sleep(300);
    }
    await sleep(800);
    await tapText('Lanjut ke Malaysia');
    await page.locator('.passport').tap({ force: true });
    await sleep(900);
    await shot('ch10-passport');
    console.log('ch10 malaysia', await hud());
    await tapText('Pulang');
    await finishResult('ch10');

    // Ch11: resign, JobStreet BNI, ceremony, reload mid-commute, four stages
    await until('.mail');
    await tapText('Kirim');
    await sleep(400);
    await shot('ch11-resign');
    await tapText('Buka JobStreet');
    await sleep(600);
    await tapText('IT Op Risk Specialist');
    await sleep(500);
    await tapText('Lamar sekarang');
    await until('.p2-intro', 15000);
    await sleep(2400);
    await shot('ch11-welcome');
    console.log('bni welcome', await hud());
    await tapText('Berangkat');
    await startChapter();
    await until('.arena--ceremony');
    await page.locator('.hold--ceremony').dispatchEvent('pointerdown');
    await sleep(8000);
    await shot('ch11-ceremony');
    await until('.weather-card', 30000);
    await shot('ch11-weather');
    console.log('ch11 weather:', await page.locator('.weather-card p').textContent());
    await page.reload();
    await sleep(1200);
    await startChapter();
    await until('.weather-card', 8000);
    console.log('ch11 reload after ceremony → weather card again (ok):', await page.locator('.weather-card p').textContent());
    await tapText('Gas');
    // autopilot for all stages
    await page.evaluate(() => {
      const fire = (el, type = 'pointerdown') => el && el.dispatchEvent(new PointerEvent(type, { bubbles: true }));
      let held = null;
      const tick = () => {
        const btns = [...document.querySelectorAll('.chair__controls .tray')];
        const rider = document.querySelector('.rider');
        if (rider && btns.length === 2) {
          const rr = rider.getBoundingClientRect();
          const cx = rr.left + rr.width / 2;
          const w = document.querySelector('.lanes3').getBoundingClientRect();
          const lane = Math.round(((cx - w.left) / w.width) * 3 - 0.5);
          const busy = (l) =>
            [...document.querySelectorAll('.car:not(.is-hit)')].some((c) => {
              const r = c.getBoundingClientRect();
              const cl = Math.round(((r.left + r.width / 2 - w.left) / w.width) * 3 - 0.5);
              return cl === l && rr.top - r.bottom < 200 && rr.top - r.bottom > -rr.height;
            });
          if (busy(lane) && !window.__moved) {
            const opts = [lane - 1, lane + 1].filter((l) => l >= 0 && l <= 2 && !busy(l));
            if (opts.length) {
              window.__moved = true;
              fire(opts[0] < lane ? btns[0] : btns[1]);
              setTimeout(() => (window.__moved = false), 300);
            }
          }
        }
        const gap = document.querySelector('.crowd__gap.is-open');
        if (gap) {
          const b = document.querySelector('.chair__controls .btn3d');
          b && b.click();
        }
        const needle = document.querySelector('.balance__needle');
        if (needle && btns.length === 2) {
          const m = /translateX\((-?[\d.]+)cqw\)/.exec(needle.style.transform);
          const x = m ? parseFloat(m[1]) : 0;
          const want = x > 4 ? btns[0] : x < -4 ? btns[1] : null;
          if (want !== held) {
            if (held) fire(held, 'pointerup');
            if (want) fire(want);
            held = want;
          }
        }
        const search = [...document.querySelectorAll('.ojol .btn3d')][0];
        if (search && !window.__s) {
          window.__s = true;
          search.click();
          setTimeout(() => (window.__s = false), 250);
        }
        if (document.querySelector('.arena--commute')) requestAnimationFrame(tick);
      };
      tick();
    });
    await sleep(5000);
    await shot('ch11-stage1');
    await until('.train-door', 40000);
    await shot('ch11-stage2');
    await until('.balance', 40000);
    await sleep(3000);
    await shot('ch11-stage3');
    await until('.ojol', 40000);
    await sleep(500);
    await shot('ch11-stage4');
    await until('.arrive', 60000);
    await sleep(800);
    await shot('ch11-arrive');
    await finishResult('ch11');

    // Rapor → Phase 5 placeholder
    await until('.notif', 20000);
    await sleep(600);
    await shot('rapor');
    console.log('rapor', await hud());
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(wide > 0 ? `WARN page overflows by ${wide}px` : 'rapor fits the width');
    await tapText('Buka email');
    await sleep(800);
    await shot('phase5-placeholder');
    console.log('phase5:', await page.locator('.scribble').first().textContent());
    console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'no page errors');
    await browser.close();
  } catch (e) {
    console.error(e);
    if (page) await page.screenshot({ path: `${out}/zz-fail.png` }).catch(() => {});
    process.exit(1);
  }
})();
