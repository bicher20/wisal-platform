# Guide d'analyse d'impact

À utiliser **avant** toute modification importante, par un développeur ou par Claude.

## 1. Lancer l'analyse

```bash
./wisal sync-check                       # la référence est-elle à jour ?
./wisal impact "Ajouter un nouveau statut aux annonces immobilières"
```

Sortie : `reports/impact/<demande>.md` (18 sections + graphe Mermaid) et `.json` (tous les éléments). Formuler la demande avec le vocabulaire des domaines et notions de [`config/domaines.json`](../../config/domaines.json) : un domaine (« annonce immobilière », « CRM », « Academy »…) et une notion (« statut », « champ », « contrat API », « upload », « Redis », « Docker »…).

Une migration se nomme par son numéro (`./wisal impact "migration 0060"`) : ses tables sont le point de départ. Une migration encore dans une PR est signalée « absente de la référence », sans analyse.

## 2. Ce que fait le moteur

1. **Points d'entrée** (INFERRED) : domaines et notions reconnus par mots-clés ; tables du domaine, colonnes de statut (enum ou `status`/`stage`), préfixes d'API, dossiers, paquets, services Docker.
2. **Propagation dans l'index du code** (VERIFIED quand la relation est une référence directe) :
   - table → fonctions qui la lisent ou l'écrivent (`db.insert/update/delete(table)`, `.from(table)`, jointures) ;
   - fonctions → routes Express (appels depuis le handler, profondeur ≤ 4 ; profondeur ≥ 2 = INFERRED) ;
   - routes → appels du site et de l'admin (rattachement par chemin et méthode, selon l'ordre d'Express) → pages (imports statiques) ;
   - routes → droits OpenFGA (montage, handler, fonctions locales) ; écrans → SECTION_PERMISSIONS ;
   - tables → tâches du worker ; tables, routes, imports → tests d'API, tests du site et de l'admin ;
   - backend → services `api` et `worker` ; site et admin → Applications Dokploy ; ancres YAML partagées.
3. **Classement** : score 3 (cœur : module du domaine), 2 (consommateur direct, écriture depuis un autre domaine), 1 (lecture lointaine) ; les tableaux sont triés par score puis fiabilité et limités à 60 lignes (tout est dans le JSON).

## 3. Lire le rapport

| Section | Usage |
|---|---|
| Directly affected files | point de départ du développement |
| Database impact | migration, enums, clés étrangères entrantes, compatibilité |
| API impact + Permission impact | contrat et droits à préserver |
| Frontend / Admin impact | écrans, formulaires, types à adapter |
| Background jobs impact | tâches qui relisent les données |
| Tests to execute | tests à lancer ou à écrire |
| Deployment implications | ordre et services à redéployer |
| Unknowns | ce que l'analyse ne voit pas : à vérifier à la main |

## 4. Limites (mesurées, voir [`VALIDATION_IMPACT.md`](VALIDATION_IMPACT.md))

- Rappel de 100 % sur 5 scénarios de référence, mais **précision moyenne** : les sections larges (backend, frontend) contiennent des éléments périphériques.
- Analyse statique : SQL brut (`sql\`…\``), clés de dictionnaire, contenus du CMS, chemins d'API construits dynamiquement et services externes peuvent échapper au moteur.
- Les points d'entrée dépendent de `config/domaines.json` : une demande sans mot-clé reconnu produit un rapport vide (section Unknowns).
- Ne remplace pas la lecture du code ni les tests : il dit **où regarder**.

## 5. Après la modification

Une fois les PR fusionnées dans les dépôts, mettre à jour le dépôt central :

1. `git submodule update --remote repos/<dépôt>` ;
2. `config/reference.json` : reporter le `sha` et la `date` de chaque dépôt mis à jour (`git -C repos/<dépôt> log -1 --format="%H %cI"`) ;
3. `./wisal audit`, puis `./wisal graph` (documents générés) ;
4. `./wisal references` : corrige les lignes citées qui se sont déplacées. En cas de doute, il ne change rien et liste les citations à relire : corriger leurs numéros, puis `./wisal references <document> <dépôt/chemin>` ;
5. `./wisal fraicheur`, commit de l'ensemble, puis `./wisal validate` (il lit le commit : le lancer avant échouerait).
