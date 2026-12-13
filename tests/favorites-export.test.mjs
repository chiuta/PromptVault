// Teste v2.3.6: export favorite (Markdown), tasta "/" și Esc în căutare. Rulează: node tests/favorites-export.test.mjs
import {launch, check, summary} from "./_lib.mjs";
import fs from "fs";
const {browser, page, st} = await launch();
await page.evaluate(() => setLang('en')); await page.waitForTimeout(200);
check('butonul de export e ascuns în afara favoritelor', await page.locator('#favx').isHidden());
// "/" mută focusul în căutare
await page.keyboard.press('/');
check('"/" focusează căutarea', await page.evaluate(() => document.activeElement && document.activeElement.id === 'q'));
await page.keyboard.type('blog'); await page.waitForTimeout(400);
check('căutarea filtrează', (await page.textContent('#rc')).length > 0);
await page.keyboard.press('Escape'); await page.waitForTimeout(300);
check('Esc în căutare golește câmpul', (await page.inputValue('#q')) === '');
check('"/" scris într-un câmp nu e interceptat', await (async () => { await page.fill('#q', 'a'); await page.keyboard.type('/'); return (await page.inputValue('#q')) === 'a/'; })());
await page.fill('#q', ''); await page.evaluate(() => doSearch(''));
// favorite goale: fără buton
await page.evaluate(() => selFav());
check('favorite goale: fără buton de export', await page.locator('#favx').isHidden());
// adaugă 2 favorite
await page.evaluate(() => { const ps = _all.slice(0, 2); ps.forEach(p => favToggle(favKey(p))); selFav(); });
await page.waitForTimeout(200);
check('favorite nenule: butonul apare', await page.locator('#favx').isVisible());
const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#favx')]);
const p = await dl.path(); const md = fs.readFileSync(p, 'utf8');
check('nume fișier .md', dl.suggestedFilename() === 'promptvault-favourites.md');
check('Markdown conține 2 titluri și blocuri de cod', (md.match(/^## /gm) || []).length === 2 && (md.match(/^```text/gm) || []).length === 2);
const md2 = await page.evaluate(() => favMd([{t: 'X', s: {label: 'S'}, b: {label: 'B'}, p: 'a ``` b'}]));
check('prompt cu ``` folosește gard de 4 backticks', /^````text/m.test(md2));
await page.evaluate(() => selAll());
check('în afara favoritelor butonul se ascunde din nou', await page.locator('#favx').isHidden());
// RO
await page.evaluate(() => setLang('ro')); await page.evaluate(() => selFav()); await page.waitForTimeout(200);
check('RO: eticheta tradusă', /Exportă favoritele/.test(await page.textContent('#favx')));
check('fără erori JS/CSP și 0 cereri de rețea', st.errs.length === 0 && st.net.length === 0, {e: st.errs, n: st.net});
await browser.close(); summary();
