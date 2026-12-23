// Références « `dépôt/chemin:ligne` » des documents rédigés à la main. config/references.json garde, pour chaque document
// et chaque fichier cité, la liste des citations dans l'ordre du texte : numéro de ligne et code (ligne citée et voisines).
// Règle : un numéro n'est changé que si tout est prouvé pour ce document et ce fichier ; sinon rien ne bouge, à relire.
const CITATION = /`((wisal-(?:front|backend|admin|Deploy))\/([^`:]+?)):(\d+)`/g;
const VOISINES_MAX = 10;

/** Lignes non vides, sans retrait : { n, t }. Les deux bouts du fichier comptent comme des voisines. */
const decouper = (texte) => [{ n: null, t: '(début)' }, ...texte.split(/\r?\n/).map((l, i) => ({ n: i + 1, t: l.trim() })).filter((l) => l.t), { n: null, t: '(fin)' }];

const exemplaires = (lignes, t) => lignes.filter((l) => l.t === t).length;

/** Numéros de la ligne citée partout où l'extrait apparaît. */
function positions(lignes, { avant, extrait }) {
  const out = [];
  for (let i = 0; i + extrait.length <= lignes.length; i++) if (extrait.every((t, j) => lignes[i + j].t === t)) out.push(lignes[i + avant].n);
  return out;
}

/** Ligne n avec ses voisines, une de chaque côté au moins, assez pour être unique. Null : ligne vide, absente ou jamais unique. */
export function extraire(texte, n) {
  const lignes = decouper(texte);
  const i = lignes.findIndex((l) => l.n === n);
  if (i < 0) return null;
  for (let k = 1; k <= VOISINES_MAX; k++) {
    const debut = Math.max(0, i - k);
    const e = { ligne: n, exemplaires: exemplaires(lignes, lignes[i].t), avant: i - debut, extrait: lignes.slice(debut, i + k + 1).map((l) => l.t) };
    if (positions(lignes, e).length === 1) return e;
  }
  return null;
}

/**
 * Numéro actuel de la ligne enregistrée, ou null si son code a changé, a disparu ou se répète. Un déplacement n'est prouvé que
 * si la ligne a gardé son nombre d'exemplaires : sinon, l'original a pu être modifié et une copie ajoutée ailleurs.
 */
export function retrouver(texte, enregistree) {
  const lignes = decouper(texte);
  const p = positions(lignes, enregistree);
  if (p.length !== 1) return null;
  return p[0] === enregistree.ligne || exemplaires(lignes, enregistree.extrait[enregistree.avant]) === enregistree.exemplaires ? p[0] : null;
}

/** Citations avec numéro de ligne d'un document : { chemin → [numéros, dans l'ordre du texte] }. */
export function citations(texte) {
  const out = {};
  for (const m of texte.matchAll(CITATION)) (out[m[1]] ??= []).push(Number(m[4]));
  return out;
}

const memesNumeros = (lignes, connues) => lignes.length === connues.length && lignes.every((n, i) => n === connues[i].ligne);

/** Références d'un document qui ne montrent plus le code enregistré. `connu` : partie de references.json de ce document. */
export function referencesDecalees(doc, texte, connu, lire) {
  const out = [];
  for (const [chemin, lignes] of Object.entries(citations(texte))) {
    const source = lire(`repos/${chemin}`);
    if (source === null) continue; // fichier absent : signalé par referencesFausses
    const connues = connu?.[chemin] ?? [];
    if (!memesNumeros(lignes, connues)) { out.push(`${doc} : citations de ${chemin} non enregistrées (lancer wisal references)`); continue; }
    for (const e of connues) if (retrouver(source, e) !== e.ligne) out.push(`${doc} : ${chemin}:${e.ligne} ne montre plus le code enregistré (lancer wisal references)`);
  }
  return out;
}

/**
 * Corrige les numéros déplacés et enregistre les citations nouvelles, en mémoire. `docs` : { chemin → texte }.
 * `relues` : « document chemin » relus à la main, dont les numéros actuels sont acceptés.
 */
export function recaler(docs, extraits, lire, relues = new Set()) {
  const r = { docs: {}, extraits: {}, deplacees: [], arelire: [] };
  for (const [doc, texte] of Object.entries(docs)) {
    const nouveau = {}; // chemin → citations à enregistrer ; leurs numéros remplacent ceux du texte, dans l'ordre
    const garde = {};
    for (const [chemin, lignes] of Object.entries(citations(texte)).sort(([a], [b]) => (a < b ? -1 : 1))) {
      const source = lire(`repos/${chemin}`);
      const connues = relues.has(`${doc} ${chemin}`) ? [] : extraits[doc]?.[chemin] ?? [];
      const signaler = (details) => {
        if (extraits[doc]?.[chemin]) garde[chemin] = extraits[doc][chemin];
        r.arelire.push({ doc, chemin, details });
      };
      if (source === null) { signaler(['fichier absent']); continue; }
      const ou = connues.map((e) => retrouver(source, e));
      const intact = connues.every((e, i) => ou[i] === e.ligne);
      if (intact) { // code en place, ou rien d'enregistré : les numéros du document sont ceux de son auteur
        const lues = lignes.map((n) => extraire(source, n));
        if (lues.every(Boolean)) nouveau[chemin] = lues;
        else signaler(lignes.filter((_, i) => !lues[i]).map((n) => `ligne ${n} : vide, hors du fichier ou répétée ; citer une ligne plus parlante`));
      } else if (memesNumeros(lignes, connues) && !ou.includes(null)) {
        nouveau[chemin] = ou.map((n) => extraire(source, n));
        ou.forEach((n, i) => { if (n !== lignes[i]) r.deplacees.push(`${doc} : ${chemin}:${lignes[i]} → ${n}`); });
      } else {
        signaler([
          ...(memesNumeros(lignes, connues) ? [] : [`numéros changés à la main (${lignes.join(', ')}) alors que le code a bougé`]),
          ...connues.map((e, i) => `ligne ${e.ligne} enregistrée « ${e.extrait[e.avant].slice(0, 80)} » : ${ou[i] === null ? 'code changé, absent ou répété' : `maintenant ligne ${ou[i]}`}`),
        ]);
      }
    }
    const rang = {};
    r.docs[doc] = texte.replace(CITATION, (tout, chemin) => {
      if (!nouveau[chemin]) return tout;
      rang[chemin] = (rang[chemin] ?? -1) + 1;
      return `\`${chemin}:${nouveau[chemin][rang[chemin]].ligne}\``;
    });
    const tous = Object.entries({ ...garde, ...nouveau }).sort(([a], [b]) => (a < b ? -1 : 1));
    if (tous.length) r.extraits[doc] = Object.fromEntries(tous);
  }
  return r;
}
