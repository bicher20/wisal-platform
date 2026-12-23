// Références « `dépôt/chemin:ligne` » des documents rédigés à la main. config/references.json garde le texte de chaque
// ligne citée : une ligne qui se déplace est retrouvée et son numéro corrigé ; un code qui change est signalé.
const CITATION = /`((wisal-(?:front|backend|admin|Deploy))\/([^`:]+?)):(\d+)`/g;
const decouper = (texte) => texte.replace(/\r\n/g, '\n').split('\n').map((l) => l.trim());

/** Lignes (numérotées à partir de 1) où se termine l'extrait. */
function positions(lignes, extrait) {
  const out = [];
  for (let i = extrait.length; i <= lignes.length; i++) if (extrait.every((t, j) => lignes[i - extrait.length + j] === t)) out.push(i);
  return out;
}

/** Texte de la ligne n, précédé des lignes nécessaires pour qu'il soit unique dans le fichier. Null si la ligne est vide. */
export function extraire(texte, n) {
  const lignes = decouper(texte);
  if (!lignes[n - 1]) return null;
  for (let k = 1; k <= Math.min(6, n); k++) {
    const extrait = lignes.slice(n - k, n);
    if (positions(lignes, extrait).length === 1) return extrait.join('\n');
  }
  return lignes[n - 1];
}

/** Où se trouve maintenant l'extrait cité à la ligne n : n s'il n'a pas bougé, son nouveau numéro, ou null (absent ou ambigu). */
export function retrouver(texte, n, extrait) {
  const p = positions(decouper(texte), extrait.split('\n'));
  return p.includes(n) ? n : p.length === 1 ? p[0] : null;
}

/** Citations avec numéro de ligne d'un document : { cle, fichier, ligne }. */
export const citations = (texte) => [...texte.matchAll(CITATION)].map((m) => ({ cle: `${m[1]}:${m[4]}`, fichier: `repos/${m[1]}`, ligne: Number(m[4]) }));

/** Références d'un document qui ne montrent plus le code enregistré. */
export function referencesDecalees(doc, texte, extraits, lire) {
  const out = [];
  for (const { cle, fichier, ligne } of citations(texte)) {
    const source = lire(fichier);
    if (source === null) continue; // fichier absent : signalé par referencesFausses
    if (!extraits[cle]) { out.push(`${doc} : ${cle} n'est pas enregistrée (lancer wisal references)`); continue; }
    const ou = retrouver(source, ligne, extraits[cle]);
    if (ou === null) out.push(`${doc} : le code cité par ${cle} a changé (lancer wisal references)`);
    else if (ou !== ligne) out.push(`${doc} : ${cle} est maintenant à la ligne ${ou} (lancer wisal references)`);
  }
  return out;
}

/**
 * Corrige les numéros déplacés et enregistre les citations nouvelles, en mémoire. `docs` : { chemin → texte }.
 * `relues` : citations relues à la main, dont le texte actuel est accepté.
 */
export function recaler(docs, extraits, lire, relues = new Set()) {
  const nouveaux = {}, deplacees = [], arelire = [], bloquees = new Set(), arrivees = new Set();
  const sortie = {};
  for (const [doc, texte] of Object.entries(docs)) {
    sortie[doc] = texte.replace(CITATION, (tout, chemin, _depot, _fichier, n) => {
      const cle = `${chemin}:${n}`;
      const source = lire(`repos/${chemin}`);
      if (source === null) return tout;
      const connu = relues.has(cle) ? undefined : extraits[cle];
      const ou = connu ? retrouver(source, Number(n), connu) : Number(n);
      const extrait = ou === null ? null : connu ?? extraire(source, ou);
      if (extrait === null) {
        if (connu) { nouveaux[cle] = connu; bloquees.add(cle); }
        arelire.push(`${doc} : ${cle} — ${connu ? `texte introuvable : ${connu.split('\n').at(-1).slice(0, 100)}` : 'ligne vide ou hors du fichier'}`);
        return tout;
      }
      nouveaux[`${chemin}:${ou}`] = extrait;
      arrivees.add(`${chemin}:${ou}`);
      if (ou !== Number(n)) deplacees.push(`${doc} : ${cle} → ${ou}`);
      return `\`${chemin}:${ou}\``;
    });
  }
  // Une citation à relire et une autre arrivent au même numéro : ne rien écrire, sinon la première semblerait juste
  if ([...bloquees].some((c) => arrivees.has(c))) return { docs, extraits, deplacees: [], arelire };
  return { docs: sortie, extraits: Object.fromEntries(Object.keys(nouveaux).sort().map((k) => [k, nouveaux[k]])), deplacees, arelire };
}
