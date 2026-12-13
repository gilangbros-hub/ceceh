// Plumbing shared by the smoke-*.cjs walkthroughs: browser, screenshots, taps, error collection.
// Args: <baseUrl> <screenshotDir>. Env: DEVICE ('iPhone 13' default), REDUCED=1 for reduced motion,
// CHROME=<path to chrome.exe> when Playwright's own browser build isn't the installed one.
const { chromium, devices } = require('playwright');

module.exports = async function run(play, { ignore } = {}) {
  const base = process.argv[2] ?? 'http://localhost:4173';
  const out = process.argv[3] ?? 'shots';
  let page;
  try {
    const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
    const ctx = await browser.newContext({ ...devices[process.env.DEVICE ?? 'iPhone 13'], deviceScaleFactor: 1, reducedMotion: process.env.REDUCED ? 'reduce' : 'no-preference' });
    page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && !ignore?.test(m.text()) && errors.push(m.text()));

    let n = 0;
    const shot = (name, options) => page.screenshot({ path: `${out}/${String(++n).padStart(2, '0')}-${name}.png`, ...options });
    const sleep = (ms) => page.waitForTimeout(ms);
    const tapText = (t, scope = page) => scope.getByText(t, { exact: true }).first().tap({ force: true });
    const until = (sel, ms = 60000) => page.locator(sel).first().waitFor({ timeout: ms });
    // chapter result screen: screenshot, log, continue
    const finishResult = async (name, describe) => {
      await until('.result', 120000);
      await sleep(900);
      await shot(name);
      console.log(name, 'result |', await describe());
      await tapText('Lanjut', page.locator('.result'));
      await sleep(700);
    };

    await play({ base, page, shot, sleep, tapText, until, finishResult });

    console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'no page errors');
    await browser.close();
    if (errors.length) process.exitCode = 1;
  } catch (e) {
    console.error(e);
    if (page) await page.screenshot({ path: `${out}/zz-fail.png` }).catch(() => {});
    process.exit(1);
  }
};
