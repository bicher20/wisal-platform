// Capture les pages publiques du site local (desktop et mobile réel, émulé par Playwright)
// et mesure pour chacune : statut HTTP, débordement horizontal, erreurs console, H1, temps de chargement.
// Usage : node capturer.mjs [baseUrl] [dossierSortie]
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = process.argv[2] ?? 'http://localhost:3000';
const sortie = process.argv[3] ?? '../wisal-video/assets/ecrans';
mkdirSync(sortie, { recursive: true });

const pages = [
  ['accueil', '/'], ['immo', '/immo'], ['transfer', '/transfer'], ['finance', '/finance'],
  ['equip', '/equip'], ['career', '/career'], ['academy', '/academy'], ['design', '/design'],
  ['build', '/build'], ['supply', '/supply'], ['campus', '/campus'], ['lab', '/lab'], ['media', '/media'],
];
const vues = {
  d: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  m: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
       userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' },
};

const navigateur = await chromium.launch({ channel: 'chrome', headless: true });
const resultats = [];
try {
  // Trouver une vraie fiche d'annonce immobilière à partir de la liste.
  {
    const ctx = await navigateur.newContext(vues.d);
    const p = await ctx.newPage();
    await p.goto(base + '/immo', { waitUntil: 'networkidle' });
    const href = await p.evaluate(() => [...document.querySelectorAll('a[href^="/immo/annonce/"]')]
      .map(a => a.getAttribute('href'))[0]);
    if (href) pages.splice(2, 0, ['annonce', href]);
    await ctx.close();
  }
  for (const [nom, chemin] of pages) {
    for (const [v, opts] of Object.entries(vues)) {
      const ctx = await navigateur.newContext({ ...opts, locale: 'fr-FR' });
      const p = await ctx.newPage();
      const erreurs = [];
      p.on('console', m => { if (m.type() === 'error') erreurs.push(m.text().slice(0, 200)); });
      p.on('pageerror', e => erreurs.push('pageerror: ' + String(e.message).slice(0, 200)));
      const t0 = Date.now();
      const rep = await p.goto(base + chemin, { waitUntil: 'networkidle', timeout: 90000 }).catch(e => ({ status: () => 0, err: e }));
      const ms = Date.now() - t0;
      // Masque l'indicateur du serveur de développement Next.js (absent en production).
      await p.addStyleTag({ content: 'nextjs-portal{display:none!important}' }).catch(() => {});
      await p.waitForTimeout(600);
      const mesure = await p.evaluate(() => {
        const de = document.documentElement;
        const larges = [...document.querySelectorAll('body *')].filter(el => {
          const r = el.getBoundingClientRect(); return r.width > 0 && r.right > de.clientWidth + 1;
        }).slice(0, 5).map(el => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + '.' + String(el.className).split(' ').slice(0, 2).join('.'));
        return { scrollWidth: de.scrollWidth, clientWidth: de.clientWidth, h1: document.querySelector('h1')?.textContent?.trim() ?? null, larges };
      });
      const fichier = join(sortie, `${nom}-${v}.png`);
      await p.screenshot({ path: fichier });
      resultats.push({ page: nom, chemin, vue: v, statut: rep.status(), ms, debordement: mesure.scrollWidth > mesure.clientWidth, ...mesure, erreurs });
      await ctx.close();
    }
  }
} finally {
  await navigateur.close();
}
writeFileSync(join(sortie, 'mesures.json'), JSON.stringify(resultats, null, 2));
for (const r of resultats) {
  console.log(`${r.page.padEnd(9)} ${r.vue} ${r.statut} ${String(r.ms).padStart(6)}ms ${r.debordement ? 'DÉBORDE(' + r.scrollWidth + ')' : 'ok'} err=${r.erreurs.length} h1=${(r.h1 ?? '—').slice(0, 50)}`);
}
console.log('CAPTURE_OK ' + resultats.length);
