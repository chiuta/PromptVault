// Teste: colecțiile pe roluri cu prompturi scrise direct în română (secțiunea „ro-roluri”): structură, ortografie, câmpuri [..], navigare, copiere.
// Rulează: node tests/roles-ro.test.mjs
import {launch, check, summary, hOverflow} from "./_lib.mjs";
const {browser, page, st} = await launch({init: () => { try { localStorage.setItem("promptvault.lang", "ro"); } catch (e) {} }});
await page.waitForTimeout(600);
const info = await page.evaluate(() => {
  const s = SEC.find(x => x.id === 'ro-roluri'); if (!s) return null;
  return {subs: s.subs.map(b => ({id: b.id, n: b.p.length, label: b.label})), prompts: s.subs.flatMap(b => b.p.map(p => ({t: p.t, p: p.p, tags: p.tags}))), total: ALL_N, nsec: SEC.length};
});
check('secțiunea „ro-roluri” există', !!info);
check('8 roluri × 3 prompturi', info && info.subs.length === 8 && info.subs.every(b => b.n === 3), info && info.subs.map(b => b.n));
check('total = 502 existente + 24 noi; 63 de categorii', info && info.total === 526 && info.nsec === 63, info && [info.total, info.nsec]);
const ph = p => (p.match(/\[([^\]]+)\]/g) || []);
check('fiecare prompt are cel puțin 2 câmpuri [..] și titlul unic', info && info.prompts.every(p => ph(p.p).length >= 2) && new Set(info.prompts.map(p => p.t)).size === 24, info && info.prompts.filter(p => ph(p.p).length < 2).map(p => p.t));
check('fără sedile (ş, ţ) — doar ș, ț cu virgulă', info && !info.prompts.some(p => /[şţŞŢ]/.test(p.t + p.p)));
check('textele sunt în română (diacritice ă/â/î/ș/ț prezente, cuvinte-cheie românești)', info && info.prompts.every(p => /[ăâîșț]/.test(p.p) && /(Dacă|Nu inventa|Cerințe|Scrie|Dă|Fă|Produ)/.test(p.p)));
check('fiecare prompt cere să nu inventeze fapte', info && info.prompts.every(p => /Nu inventa/.test(p.p)));
check('sfaturile fiscale/juridice sunt trimise la specialist (antreprenor, administrație)', info && info.prompts.filter(p => /Antreprenor|ofertă|prețului|petiți/i.test(p.t) || /fiscale/.test(p.p)).every(p => /contabil|jurist|verific/i.test(p.p)));
// etichete în cele 15 limbi + engleza (baza)
const labs = await page.evaluate(() => Object.keys(CAT_I18N).map(l => [l, CAT_I18N[l]['sec:ro-roluri'], ['rol-profesor','rol-administratie','rol-jurnalist','rol-antreprenor','rol-programator','rol-cercetator','rol-traducator','rol-ong'].every(r => !!CAT_I18N[l]['sub:' + r])]));
check('etichetă de secțiune și de roluri în toate cele 15 limbi', labs.length === 15 && labs.every(x => x[1] && x[2]), labs.filter(x => !x[1] || !x[2]).map(x => x[0]));
// UI: navigare în română
await page.evaluate(() => { document.querySelector('.sh[data-id="ro-roluri"]').click(); });
await page.waitForTimeout(300);
check('în română, secțiunea apare cu numele românesc și 24 de prompturi', (await page.textContent('.sh[data-id="ro-roluri"] .sl')) === 'Prompturi în română · pe roluri' && (await page.textContent('.sh[data-id="ro-roluri"] .sc')) === '24');
await page.evaluate(() => { selSub('ro-roluri', 'rol-programator'); });
await page.waitForTimeout(300);
check('colecția „Programator” afișează 3 carduri', (await page.locator('#gw .card').count()) === 3, await page.locator('#gw .card').count());
await page.locator('#gw .card').first().click(); await page.waitForTimeout(300);
const fields = await page.locator('#mo input, #mo textarea').count();
check('fereastra prompturilor generează câmpuri pentru [..]', fields >= 2, fields);
// completare și copiere: valoarea apare în textul copiat
await page.evaluate(() => { window.__copied = ''; navigator.clipboard.writeText = async (t) => { window.__copied = t; }; });
const first = page.locator('#mo input, #mo textarea').first(); await first.fill('Python 3.12'); await page.waitForTimeout(150);
const btn = page.locator('#mo [data-act="copyMo"], #mo button.cp, #mo button:has-text("Copiază")').first(); await btn.click(); await page.waitForTimeout(250);
const copied = await page.evaluate(() => window.__copied);
check('textul copiat conține valoarea introdusă', /Python 3\.12/.test(copied), copied.slice(0, 120));
await page.keyboard.press('Escape');
// căutare după titlu românesc
await page.evaluate(() => doSearch('petiție')); await page.waitForTimeout(300);
check('căutarea „petiție” găsește promptul din administrație', (await page.locator('#gw .card').count()) >= 1);
// engleză: etichetele sunt cele englezești din bază
await page.evaluate(() => setLang('en')); await page.waitForTimeout(300);
check('în engleză: secțiunea apare ca „Romanian prompts by role”', (await page.textContent('.sh[data-id="ro-roluri"] .sl')) === 'Romanian prompts by role');
check('fără depășire orizontală', (await hOverflow(page)) <= 1);
check('fără erori JS, fără rețea', st.errs.length === 0 && st.net.length === 0, [st.errs.slice(0, 3), st.net.slice(0, 2)]);
await browser.close(); summary();
