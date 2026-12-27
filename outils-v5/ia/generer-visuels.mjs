// Génère le lot de démonstration d'images Wisal par le serveur local stable-diffusion.cpp (FLUX.1-schnell Q4, Apache-2.0).
// Chaque image est écrite avec ses métadonnées (fournisseur, modèle, prompt, graine, paramètres, durée, statut, origine, droits).
// Statut « proposee » : aucune image n'est publiée sans validation humaine. Aucune donnée personnelle dans les prompts.
// Usage : node generer-visuels.mjs [dossierSortie] [id…]   (clé lue dans %LOCALAPPDATA%\wisal-ia\sd-server.key, jamais affichée)
//   LOT=lot-2.json : autre liste d'images (à côté de ce script). WISAL_IA=/chemin : dossier du moteur (sdcpp/) et des modèles (modeles/), Mac et Linux compris.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { request } from 'node:http';
import { homedir } from 'node:os';

function poster(url, corps, cle, delaiMs) {
  return new Promise((ok, ko) => {
    const donnees = Buffer.from(JSON.stringify(corps));
    const req = request(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Content-Length': donnees.length, Authorization: `Bearer ${cle}` } }, res => {
      const morceaux = [];
      res.on('data', c => morceaux.push(c));
      res.on('end', () => ok({ statut: res.statusCode, corps: Buffer.concat(morceaux).toString('utf8') }));
    });
    req.setTimeout(delaiMs, () => req.destroy(new Error(`délai dépassé (${delaiMs / 1000} s)`)));
    req.on('error', ko);
    req.end(donnees);
  });
}

const sortie = process.argv[2] ?? join(homedir(), 'wisal', 'wisal-visuels', 'lot-1');
const filtre = process.argv.slice(3);
const IA = process.env.WISAL_IA ?? join(process.env.LOCALAPPDATA ?? homedir(), 'wisal-ia');
const CLI = join(IA, 'sdcpp', process.platform === 'win32' ? 'sd-cli.exe' : 'sd-cli');
const MOTEUR = process.env.WISAL_IA_MOTEUR ?? 'stable-diffusion.cpp master-96eeca1, Vulkan, Intel Graphics';
const MODE = process.env.SD_MODE ?? 'cli'; // 'cli' (défaut sur ce poste) ou 'serveur' (sd-server résident, machine dédiée)
const cle = MODE === 'serveur' ? readFileSync(join(IA, 'sd-server.key'), 'utf8').trim() : '';
const URL_SD = 'http://127.0.0.1:7861/sdapi/v1/txt2img';
mkdirSync(sortie, { recursive: true });

// Style commun (guide visuel § 4) : photo éditoriale réaliste, lumière naturelle latérale, palette de marque dans le décor.
const STYLE = 'editorial photograph, realistic, natural soft side light from a window, warm neutral white balance, ' +
  'white plaster walls, light natural oak wood, navy blue textiles, small teal accents, lived-in but tidy, ' +
  'eye-level 35mm lens, subtle film grain, no text, no logo, no watermark';

const LOT = process.env.LOT ? JSON.parse(readFileSync(new URL(process.env.LOT, import.meta.url), 'utf8')) : [
  { id: 'accueil-16x9', usage: 'Image éditoriale de la page d\'accueil', largeur: 1024, hauteur: 576, graine: 101,
    prompt: 'wide shot of the waiting area of a modern dental practice in Casablanca, Morocco, tall windows on the left, ' +
      'light oak reception desk, navy blue upholstered armchairs, a soft white zellige tile accent wall, potted olive tree, ' +
      'magazines on a low table, nobody in the room' },
  { id: 'rubrique-laboratoires-4x3', usage: 'Image de la rubrique Laboratoires', largeur: 960, hauteur: 720, graine: 202,
    prompt: 'close-up of a dental prosthetics laboratory workbench, plaster dental models and a ceramic crown on a small stand, ' +
      'a magnifying lamp, fine brushes and a micromotor handpiece neatly arranged, technician out of frame' },
  { id: 'concept-cabinet-4x3', usage: 'Concept d\'aménagement d\'un cabinet (illustration)', largeur: 960, hauteur: 720, graine: 303,
    prompt: 'architectural interior photograph of a modern dental treatment room, a white dental chair with an overhead ' +
      'operating light, oak cabinetry with a closed instrument tray, large window with sheer curtain, navy blue accent wall, ' +
      'clean and calm, nobody in the room' },
  { id: 'espace-formation-16x9', usage: 'Espace professionnel : salle de formation Academy', largeur: 1024, hauteur: 576, graine: 404,
    prompt: 'a small professional training room for dentists, a few tables with notebooks and water glasses, ' +
      'a blank presentation screen at the front, chairs in navy fabric, daylight from large windows, nobody in the room' },
  { id: 'accueil-mobile-9x16', usage: 'Déclinaison mobile de l\'image d\'accueil', largeur: 576, hauteur: 1024, graine: 101,
    prompt: 'vertical view of the reception desk of a modern dental practice in Casablanca, Morocco, light oak counter, ' +
      'a navy blue armchair, a soft white zellige tile wall, a potted olive tree, tall window light from the left, nobody in the room' },
];

for (const v of LOT.filter(x => !filtre.length || filtre.includes(x.id))) {
  const parametres = { steps: 4, cfg_scale: 1, sampler_name: 'euler', width: v.largeur, height: v.hauteur, seed: v.graine };
  const prompt = `${v.prompt}, ${STYLE}`;
  const t0 = Date.now();
  let png;
  if (MODE === 'cli') {
    // Mode CLI : charge puis libère les modèles à chaque image (poste de 16 Go : le serveur résident sature la mémoire).
    const fichier = join(sortie, `${v.id}.png`);
    const r = spawnSync(CLI, ['--diffusion-model', join(IA, 'modeles', 'flux1-schnell-Q4_0.gguf'),
      '--vae', join(IA, 'modeles', 'ae.safetensors'), '--clip_l', join(IA, 'modeles', 'clip_l.safetensors'),
      '--t5xxl', join(IA, 'modeles', 't5-v1_1-xxl-encoder-Q4_K_M.gguf'), '--vae-tiling', '-p', prompt,
      '--cfg-scale', '1.0', '--sampling-method', 'euler', '--steps', '4', '-W', String(v.largeur), '-H', String(v.hauteur),
      '--seed', String(v.graine), '-o', fichier], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    if (r.status !== 0 || !existsSync(fichier)) { console.log(`${v.id} : ÉCHEC sd-cli (${r.status}) ${String(r.stderr).slice(-300)}`); process.exitCode = 1; continue; }
    png = readFileSync(fichier);
  } else {
    // node:http plutôt que fetch : fetch (undici) coupe à 300 s sans en-têtes, or une image peut prendre plus longtemps.
    const rep = await poster(URL_SD, { prompt, negative_prompt: '', batch_size: 1, ...parametres }, cle, 30 * 60 * 1000);
    if (rep.statut !== 200) { console.log(`${v.id} : ÉCHEC HTTP ${rep.statut} ${rep.corps.slice(0, 200)}`); process.exitCode = 1; continue; }
    png = Buffer.from(JSON.parse(rep.corps).images[0], 'base64');
  }
  const duree = Math.round((Date.now() - t0) / 1000);
  writeFileSync(join(sortie, `${v.id}.png`), png);
  writeFileSync(join(sortie, `${v.id}.json`), JSON.stringify({
    id: v.id, usage: v.usage, statut: 'proposee', origine: 'ia',
    fournisseur: `sdcpp-local (${MOTEUR})`,
    modele: { diffusion: 'flux1-schnell-Q4_0.gguf (city96/FLUX.1-schnell-gguf, Apache-2.0)', vae: 'ae.safetensors (lodestones/Chroma, Apache-2.0)',
      clip_l: 'clip_l.safetensors (comfyanonymous/flux_text_encoders, Apache-2.0)', t5: 't5-v1_1-xxl-encoder-Q4_K_M.gguf (city96, Apache-2.0)' },
    prompt, parametres, octets: png.length, duree_s: duree, date: new Date().toISOString(),
    droits: 'Illustration générée par IA, modèles sous Apache-2.0 ; à légender « Illustration » si le contexte peut laisser croire à une photo réelle ; jamais pour une annonce, un produit ou une réalisation réels',
  }, null, 2));
  console.log(`${v.id} : ${v.largeur}x${v.hauteur}, ${(png.length / 1024).toFixed(0)} Ko, ${duree} s`);
}
console.log('GENERATION_TERMINEE');
