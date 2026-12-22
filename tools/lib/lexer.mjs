// Outils d'analyse statique légers pour TypeScript/TSX (sans dépendance) : saut des chaînes, gabarits et commentaires,
// appariement des parenthèses et accolades. Suffisant pour le code de Wisal (conventions régulières) ; pas un parseur
// TypeScript complet : les cas dynamiques sont signalés « UNKNOWN » par les appelants.

/** Index de la fin d'un littéral commençant à i (guillemet simple, double ou gabarit). */
export function skipString(src, i) {
  const q = src[i];
  let j = i + 1;
  while (j < src.length) {
    const c = src[j];
    if (c === '\\') { j += 2; continue; }
    if (q === '`' && c === '$' && src[j + 1] === '{') { j = matchBrace(src, j + 1) + 1; continue; }
    if (c === q) return j;
    j++;
  }
  return src.length - 1;
}

/** Index de la fin d'un commentaire commençant à i, ou -1 si i n'ouvre pas de commentaire. */
export function skipComment(src, i) {
  if (src[i] !== '/') return -1;
  if (src[i + 1] === '/') { const e = src.indexOf('\n', i); return e < 0 ? src.length - 1 : e; }
  if (src[i + 1] === '*') { const e = src.indexOf('*/', i + 2); return e < 0 ? src.length - 1 : e + 1; }
  return -1;
}

function matchGeneric(src, i, open, close) {
  let depth = 0;
  for (let j = i; j < src.length; j++) {
    const c = src[j];
    if (c === '"' || c === "'" || c === '`') { j = skipString(src, j); continue; }
    const k = skipComment(src, j);
    if (k >= 0) { j = k; continue; }
    if (c === open) depth++;
    else if (c === close) { depth--; if (depth === 0) return j; }
  }
  return -1;
}

export const matchParen = (src, i) => matchGeneric(src, i, '(', ')');
export const matchBrace = (src, i) => matchGeneric(src, i, '{', '}');

/** Découpe le texte d'une liste d'arguments (sans les parenthèses externes) au niveau 0. */
export function splitArgs(text) {
  const out = [];
  let depth = 0, start = 0;
  for (let j = 0; j < text.length; j++) {
    const c = text[j];
    if (c === '"' || c === "'" || c === '`') { j = skipString(text, j); continue; }
    const k = skipComment(text, j);
    if (k >= 0) { j = k; continue; }
    if ('([{'.includes(c)) depth++;
    else if (')]}'.includes(c)) depth--;
    else if (c === ',' && depth === 0) { out.push(text.slice(start, j).trim()); start = j + 1; }
  }
  const last = text.slice(start).trim();
  if (last) out.push(last);
  return out;
}

/** Numéro de ligne (1-based) d'une position. */
export function lineOf(src, pos) {
  let n = 1;
  for (let i = 0; i < pos && i < src.length; i++) if (src.charCodeAt(i) === 10) n++;
  return n;
}

/** Valeur d'un littéral chaîne simple ('x' ou "x" ou `x` sans ${}), sinon null. */
export function literal(text) {
  const t = text.trim();
  const m = t.match(/^(['"])((?:\\.|(?!\1).)*)\1$/s) || t.match(/^`([^`$]*)`$/s);
  if (!m) return null;
  return m.length === 3 ? m[2] : m[1];
}

/** Gabarit `…${x}…` → chemin normalisé avec « :p » à la place des expressions ; null si non littéral. */
export function templatePath(text) {
  const t = text.trim();
  if (t.startsWith('`') && t.endsWith('`')) {
    let s = '', i = 1;
    while (i < t.length - 1) {
      if (t[i] === '$' && t[i + 1] === '{') { const e = matchBrace(t, i + 1); s += ':p'; i = e + 1; continue; }
      s += t[i]; i++;
    }
    return s;
  }
  return literal(t);
}
