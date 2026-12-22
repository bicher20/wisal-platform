// Chronologie commune aux deux formats (index.html 16:9, vertical.html 9:16).
// Les deux fichiers portent les mêmes id ; seule la mise en page (CSS) change.
// Déterministe : aucune horloge, aucun aléa, aucun appel réseau. Seulement opacité, filtre et transformations.
(function () {
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  const flouIn = { opacity: 0, filter: 'blur(8px)' };
  const net = { opacity: 1, filter: 'blur(0px)', duration: 0.18, ease: 'power4.out' };

  // Plan 1 — la question, mot à mot ; ligne 2 après une respiration.
  // La ligne 1 est déjà là à 0 s (vignette des lecteurs sociaux) ; la ligne 2 répond mot à mot.
  tl.fromTo('#s1-l2 .w', flouIn, { ...net, stagger: 0.09 }, 0.7);
  tl.to('#s1-inner', { opacity: 0, filter: 'blur(8px)', duration: 0.2, ease: 'power3.in' }, 2.95);

  // Plan 2 — la vraie page d'accueil arrive, puis la caméra va sur la recherche.
  tl.fromTo('#s2-shot', { x: 600, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'expo.out' }, 3.3);
  tl.fromTo('#s2-t1', flouIn, { ...net, duration: 0.2 }, 3.45);
  tl.fromTo('#s2-t2', flouIn, { ...net, duration: 0.2 }, 3.95);
  tl.fromTo('#s2-zoom', { scale: 1 }, { scale: Number(document.getElementById('s2-zoom').dataset.zoom || 1.6), duration: 0.9, ease: 'power2.inOut' }, 5.0);
  tl.to('#s2-inner', { x: -320, opacity: 0, filter: 'blur(14px)', duration: 0.25, ease: 'power3.in' }, 7.3);

  // Plan 3 — un trait relie cinq demandes réelles ; chaque page apparaît quand le trait l'atteint.
  tl.fromTo('#s3-titre', flouIn, { ...net, duration: 0.2 }, 7.6);
  // Chaque page apparaît quand la voix nomme son étape (horodatages mot à mot de assets/voix/v3.wav, voix à 7,8 s).
  const ETAPES = [8.04, 8.84, 9.4, 10.2, 11.08];
  tl.fromTo('#s3-trait', { strokeDashoffset: 110 }, { strokeDashoffset: 0, duration: 3.3, ease: 'power1.inOut', autoRound: false }, 7.9);
  for (let i = 0; i < 5; i++) {
    const t = ETAPES[i];
    tl.fromTo('#s3-c' + i, { opacity: 0, scale: 0.92, filter: 'blur(6px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.45, ease: 'expo.out' }, t);
    tl.fromTo('#s3-l' + i, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power2.out' }, t + 0.15);
  }
  tl.to('#s3-inner', { x: -220, opacity: 0, filter: 'blur(10px)', duration: 0.22, ease: 'power3.in' }, 13.35);

  // Plan 4 — la marque et la phrase finale, tenue jusqu'à la fin.
  tl.fromTo('#s4-logo', flouIn, { ...net, duration: 0.2 }, 13.6);
  tl.fromTo('#s4-phrase .w', flouIn, { ...net, stagger: 0.08 }, 13.85);

  window.__timelines['main'] = tl;
})();
