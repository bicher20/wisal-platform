// Faux Resend pour l'essai local : garde en mémoire les 200 derniers e-mails et les montre sur http://localhost:8025. Rien n'est envoyé.
import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';

const mails = [];
const cles = new Map(); // Idempotency-Key → identifiant rendu, comme Resend
const html = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const page = (titre, corps) => `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${html(titre)}</title>
<style>body{font:16px/1.5 system-ui;max-width:900px;margin:2rem auto;padding:0 1rem;color:#1d2733}a{color:#0b5fa5}li{padding:.6rem 0;border-bottom:1px solid #dde3ea;list-style:none}ul{padding:0}small{color:#5a6776}iframe{width:100%;height:75vh;border:1px solid #dde3ea}</style>${corps}</html>`;

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const rendre = (code, type, corps) => res.writeHead(code, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff' }).end(corps);
  if (req.method === 'POST' && url.pathname === '/emails') {
    let corps = '';
    for await (const c of req) corps += c;
    const cle = req.headers['idempotency-key'];
    if (cle && cles.has(cle)) return rendre(200, 'application/json', JSON.stringify({ id: cles.get(cle) }));
    const m = { ...JSON.parse(corps), id: randomUUID(), recu: new Date() };
    if (cle) cles.set(cle, m.id);
    mails.unshift(m);
    mails.length = Math.min(mails.length, 200);
    return rendre(200, 'application/json', JSON.stringify({ id: m.id }));
  }
  if (url.pathname === '/sante') return rendre(200, 'text/plain', 'ok');
  const m = mails.find((x) => url.pathname.startsWith(`/${x.id}`));
  if (m && url.pathname.endsWith('/contenu')) return rendre(200, 'text/html; charset=utf-8', m.html ?? `<pre>${html(m.text)}</pre>`);
  if (m) return rendre(200, 'text/html; charset=utf-8', page(m.subject, `<p><a href="/">← Tous les e-mails</a></p><h1>${html(m.subject)}</h1><p>À : ${html([m.to].flat().join(', '))}</p><iframe sandbox="allow-popups" title="Contenu" src="/${m.id}/contenu"></iframe>`));
  if (url.pathname !== '/') return rendre(404, 'text/plain; charset=utf-8', 'Introuvable');
  const liste = mails.map((x) => `<li><a href="/${x.id}">${html(x.subject)}</a><br><small>${html([x.to].flat().join(', '))} · ${x.recu.toLocaleTimeString('fr-FR', { timeZone: 'Africa/Casablanca' })}</small></li>`).join('');
  return rendre(200, 'text/html; charset=utf-8', page('E-mails de l’essai local', `<h1>E-mails de l’essai local</h1><p>Aucun n’est vraiment envoyé. Rechargez la page pour voir les nouveaux.</p><ul>${liste || '<li>Aucun e-mail pour l’instant.</li>'}</ul>`));
}).listen(8025);
