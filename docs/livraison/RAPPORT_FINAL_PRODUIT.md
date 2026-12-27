# Wisal Discover : rapport final

27/12/2026. **Un projet de cabinet, un seul endroit pour avancer.**

**Avis.** Prêt pour une recette avec de vrais praticiens. Pas pour la production : il manque un serveur, de vrais e-mails, l'avis juridique et des essais avec des utilisateurs. Le paiement par carte reste fermé.

**État Git.** Six PR ouvertes, **aucune fusionnée**. Voir la section 5.

## 1. Ce qui a changé

### Mon projet de cabinet
- **Besoin** : ne plus naviguer entre douze rubriques sans lien.
- **Avant** : « Mes projets » ne montrait que des demandes d'aménagement et de travaux.
- **Maintenant** : un projet avec huit étapes, une prochaine action et sa raison, les demandes, devis, documents, partenaires acceptés, dates et historique. On peut commencer sans compte, dans n'importe quel ordre, et rattacher une démarche déjà faite.
- **Règle** : un état vient d'une vraie demande. Rien n'est inventé.
- **Où** : API `src/modules/projets`, site `src/components/cabinet`.
- **Limite** : ni calendrier type, ni budget par poste, ni démarches administratives.

### Navigation, accueil, inscription
- **Avant** : un menu de rubriques ; un dentiste sans cabinet devait inventer un nom de structure.
- **Maintenant** : une entrée « Mon projet », un menu par besoin, les douze rubriques toujours visibles. Nom de structure facultatif pour un praticien. L'espace personnel s'ouvre sur ce qui compte, avec des actions selon le profil.

### Formulaires et devis
- **Avant** : quatorze champs d'un bloc ; ville, surface et budget redemandés partout.
- **Maintenant** : quatre étapes courtes avec récapitulatif, valeurs reprises du projet, devis alignés et « Je retiens cette proposition ».

### Fiches
- **Avant** : fiches de professionnels presque vides, fiche équipement déséquilibrée.
- **Maintenant** : prestations expliquées, réalisations, déroulement d'une demande, ce que le badge a contrôlé. Une donnée absente fait disparaître sa ligne.

### L'équipe Wisal
- **Avant** : une demande d'aménagement se traitait à deux endroits qui ne se parlaient pas. « Transmis au partenaire » s'affichait sans qu'aucun envoi n'existe.
- **Maintenant** : une seule fiche et un seul statut. Rappels datés, priorité, clôture avec motif, responsable prévenu de chaque devis. L'écran dit ce qui est vraiment parti.

### Confiance et sécurité
- Accord propre à chaque partenaire, y compris entre repreneur et cédant.
- Huit défauts trouvés dans le code et corrigés. Détail : [`VALIDATION_QUALITE.md`](VALIDATION_QUALITE.md).

### Mesure
- Formulaires commencés et abandonnés, passages entre rubriques, vidéos, projets créés et étapes commencées.
- Indicateurs redéfinis : un contact compté une fois, des conversions qui ne dépassent plus 100 %.

### Images
- Cinq ambiances créées sur le poste, sans coût, toujours étiquetées « Illustration ». **À valider dans la PR du site.**
- Pas de nouvelle vidéo : mieux vaut filmer des écrans validés en recette.

## 2. Parcours
Douze parcours décrits dans [`PARCOURS_UTILISATEURS.md`](PARCOURS_UTILISATEURS.md).

## 3. Limites et suite
Liste complète, avec criticité et responsable : [`RESTE_A_FAIRE.md`](RESTE_A_FAIRE.md). Les trois plus importantes :
1. **De vrais utilisateurs.** Cinq à huit praticiens et partenaires doivent essayer la recette.
2. **La CVthèque**, qui contredit la règle d'accord par partenaire. Décision du responsable.
3. **Le paiement par carte**, bloqué par la documentation du CMI.

## 4. Dossier de livraison

| Document | Contenu |
|---|---|
| [Benchmark](BENCHMARK_REFERENCES.md) | Dix références, ce que Wisal en a fait |
| [Design system](DESIGN_SYSTEM.md) | Référence officielle unique |
| [Parcours](PARCOURS_UTILISATEURS.md) | Chemins réels |
| [Architecture](ARCHITECTURE_CIBLE.md) | Construit et prévu |
| [Registre open source](OPEN_SOURCE_REGISTER.md) | Licences et versions |
| [Validation](VALIDATION_QUALITE.md) | Preuves |
| [Captures](CAPTURES_AVANT_APRES/README.md) | Avant et après |
| [Reste à faire](RESTE_A_FAIRE.md) | Blocages et décisions |

## 5. État des dépôts

| Dépôt | PR | Contenu | Contrôles GitHub |
|---|---|---|---|
| wisal-backend | [#90](https://github.com/bicher20/wisal-backend/pull/90) | Accords, limites, sessions | Verts |
| wisal-backend | [#91](https://github.com/bicher20/wisal-backend/pull/91) | Projet de cabinet, CRM, mesure (contient #90) | Verts |
| wisal-front | [#52](https://github.com/bicher20/wisal-front/pull/52) | Projet, navigation, formulaires, fiches, images | Verts, sauf les parcours des anciens écrans |
| wisal-admin | [#50](https://github.com/bicher20/wisal-admin/pull/50) | CRM en une fiche, rappels, menus | Verts, sauf les parcours des anciens écrans |
| wisal-Deploy | [#22](https://github.com/bicher20/wisal-Deploy/pull/22) | Interrupteur du paiement par carte | Verts |
| wisal-platform | cette PR | Dossier de livraison | Voir la PR |

**Ordre de fusion** : API #90, puis API #91, puis site #52 et admin #50, enfin Deploy #22 et les versions de recette. Le site et l'admin affichent un contrôle rouge avant la fusion de l'API : leur CI joue les parcours des anciens écrans. Avec les trois nouvelles branches ensemble, les 13 parcours passent.
