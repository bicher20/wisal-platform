// G4 : chaque rendu existe, a les dimensions et la durée déclarées par SA composition (lues dans le HTML, pas recopiées ici),
// est en H.264 lisible, et on en extrait des images au début, au milieu et à la fin (pour la revue visuelle G5).
// Produit aussi une déclinaison web légère (720p) et vérifie qu'elle est plus légère que l'original.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, statSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const projet = new URL('../wisal-video/', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const bin = process.env.FFMPEG_BIN ?? join(process.env.LOCALAPPDATA ?? '', 'Programs', 'ffmpeg', 'bin');
const ffprobe = join(bin, 'ffprobe.exe'), ffmpeg = join(bin, 'ffmpeg.exe');
const rendus = [
  { html: 'index.html', mp4: 'renders/wisal-projet-16x9.mp4', web: 'renders/wisal-projet-16x9-web.mp4', webH: 720 },
  { html: '9x16/index.html', mp4: 'renders/wisal-projet-9x16.mp4', web: 'renders/wisal-projet-9x16-web.mp4', webH: 1280 },
];
const erreurs = [];
for (const r of rendus) {
  const html = readFileSync(join(projet, r.html), 'utf8');
  const racine = html.match(/<div[^>]*id="root"[^>]*>/)?.[0] ?? '';
  const attr = n => Number(racine.match(new RegExp(`data-${n}="([\\d.]+)"`))?.[1]);
  const [W, H, D] = [attr('width'), attr('height'), attr('duration')];
  const f = join(projet, r.mp4);
  if (!existsSync(f)) { erreurs.push(`${r.mp4} absent`); continue; }
  const info = JSON.parse(execFileSync(ffprobe, ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', f]).toString());
  const v = info.streams.find(s => s.codec_type === 'video');
  const duree = Number(info.format.duration), taille = statSync(f).size;
  const nbImages = Number(v.nb_frames);
  console.log(`${r.mp4} : ${v.codec_name} ${v.width}x${v.height} ${v.r_frame_rate} ${duree.toFixed(2)} s, ${nbImages} images, ${(taille / 1e6).toFixed(2)} Mo, audio=${info.streams.some(s => s.codec_type === 'audio')} | composition ${W}x${H} ${D} s`);
  if (v.width !== W || v.height !== H) erreurs.push(`${r.mp4} : ${v.width}x${v.height} ≠ ${W}x${H}`);
  if (Math.abs(duree - D) > 0.1) erreurs.push(`${r.mp4} : durée ${duree} ≠ ${D}`);
  if (v.codec_name !== 'h264') erreurs.push(`${r.mp4} : codec ${v.codec_name}`);
  if (!(taille > 100_000)) erreurs.push(`${r.mp4} : fichier trop petit (${taille})`);
  // Son : exigé si la composition déclare des <audio> ; loudness intégrée mesurée (EBU R128) et bornée.
  const avecSon = /<audio\b/.test(html);
  const audio = info.streams.find(s => s.codec_type === 'audio');
  if (avecSon && !audio) erreurs.push(`${r.mp4} : la composition a du son mais le MP4 n'a pas de piste audio`);
  if (audio) {
    // ffmpeg écrit le résumé EBU R128 sur stderr.
    const sortieR128 = spawnSync(ffmpeg, ['-hide_banner', '-nostats', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).stderr ?? '';
    const lufs = Number(/I:\s+(-?[\d.]+) LUFS\s*\n\s*Threshold[\s\S]*$/.exec(sortieR128)?.[1] ?? NaN);
    console.log(`  son : ${audio.codec_name} ${audio.sample_rate} Hz, loudness intégrée ${lufs} LUFS`);
    if (!(lufs > -30 && lufs < -10)) erreurs.push(`${r.mp4} : loudness ${lufs} LUFS hors de [-30, -10]`);
  }
  // Images de contrôle : début, milieu, fin (et deux intermédiaires).
  const dossier = join(projet, 'renders', 'controle', r.html.replace('.html', ''));
  mkdirSync(dossier, { recursive: true });
  for (const t of [0.5, D * 0.33, D / 2, D * 0.72, D - 0.4]) {
    const png = join(dossier, `t${t.toFixed(2)}.png`);
    execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', String(t), '-i', f, '-frames:v', '1', png]);
    const ok = existsSync(png) && statSync(png).size > 5000;
    if (!ok) erreurs.push(`image ${t}s non extraite`);
  }
  // Déclinaison web légère : H.264 CRF 28, faststart ; son AAC 96 kb/s s'il existe.
  const web = join(projet, r.web);
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-i', f, '-vf', `scale=-2:${r.webH}`, '-c:v', 'libx264', '-crf', '28', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', ...(audio ? ['-c:a', 'aac', '-b:a', '96k'] : ['-an']), web]);
  const tw = statSync(web).size;
  console.log(`  web : ${r.web} ${(tw / 1e6).toFixed(2)} Mo (${Math.round((tw / taille) * 100)} % de l'original)`);
  if (!(tw < taille)) erreurs.push(`${r.web} pas plus léger`);
  // Affiche (poster) de la version web : l'image de fin, en WebP via ffmpeg.
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', String(D - 0.4), '-i', f, '-frames:v', '1', '-vf', `scale=-2:${r.webH}`, join(projet, r.web.replace('.mp4', '-poster.webp'))]);
}
if (erreurs.length) { console.log('ÉCHEC\n' + erreurs.join('\n')); process.exit(1); }
console.log('VIDEO_OK');
