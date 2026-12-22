# SPEC — « Un projet, un seul endroit » (démonstration Wisal, premier passage V5)

GOAL:    le praticien comprend en 14 s que Wisal relie, dans un même endroit, les demandes de son projet de cabinet (local, financement, aménagement, équipement, recrutement).
OUTPUT:  HyperFrames 0.10.61 ; 16:9 = 1920×1080 (index.html), 9:16 = 1080×1920 (vertical.html) ; 30 fps.
TIME:    14 s × 30 = 420 images. Sans musique (aucune piste sous licence vérifiée disponible : voir REVIEW.md).
LOOK:    fond blanc #FFFFFF uni ; encre #02315F (navy Wisal) pour tout texte lu ; accent #067C77 sur UN mot par plan ;
         trait de liaison #06A8A2 (teal clair, décor) 6 px.
         Titres : Lexend 700 (police du site, assets/fonts), 104 px en 16:9 (9,6 % de la hauteur), interlettrage -2 % ;
         textes secondaires Lexend 600 64 px ; libellés Inter 600 30 px.
         Médium : vraies captures de l'interface Wisal (site local, données marquées « Exemple »), cadre à rayon 24 px,
         ombre 0 24 px 60 px rgba(2,49,95,.14) ; pas de grain, pas de vignettage.
OBJECTS: la page d'accueil réelle et sa barre de recherche ; cinq pages de rubriques réelles (immo, finance, design, equip, career) ;
         le logo officiel (public/brand/wisal-logo-compact.svg).
MOTION:  arrivées expo.out 0,45–0,7 s ; caméra (punch-in) power2.inOut 0,9 s ; sorties power3.in 0,2–0,25 s (≈ 45 % des entrées) ;
         mots : flou 8 px → 0 et opacité 0 → 1 en 0,18 s, 90 ms d'écart ; cartes : 450 ms d'écart, le trait les atteint dans l'ordre.
SHOTS:
  1. 0–3,2 s : « Ouvrir un cabinet, / par où commencer ? » mot à mot ; « cabinet » en accent. Sortie : flou 8 px.
  2. 3,2–7,6 s : à gauche « Une recherche. / Douze rubriques. » ; à droite la vraie page d'accueil arrive (x +600 → 0, expo.out),
     puis punch-in ×1,6 sur la barre de recherche (5,0–5,9 s). Sortie : coup de fouet horizontal (flou 14 px, 0,25 s).
  3. 7,5–11,7 s : « Un projet, cinq demandes reliées. » ; un trait teal se dessine et atteint tour à tour cinq vraies pages
     (Local, Financement, Aménagement, Équipement, Recrutement) qui apparaissent à son passage. Sortie : poussée à gauche avec flou.
  4. 11,6–14 s : logo officiel puis « Tout le projet de cabinet, au même endroit. » ; « même endroit » en accent ; tenue ≥ 2 s.
BANNED:  fond sombre, lueurs, dégradés, verre, chips en pilule décoratifs, tout centré, tout qui glisse vers le haut,
         titre sur capture assombrie, trois cartes en ligne, logo calé dans un coin, chiffres ou témoignages inventés,
         toute image générée présentée comme réelle.
QA:      début (0,2 s · 1,6 s), milieu (5,95 s punch-in · 10,6 s cinq cartes), fin (13,5 s) : textes entiers et lisibles,
         rien de coupé hors zone 90 %, captures non déformées (rapport 16:10 conservé), accent sur un seul mot par plan.
