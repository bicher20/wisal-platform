# Installation locale

## Dépôt central (cartographie, impact)

```bash
git clone --recurse-submodules https://github.com/bicher20/wisal-platform.git
cd wisal-platform && npm ci
./wisal status                 # PowerShell 5.1 : .\wisal.ps1 status
```

Déjà cloné sans sous-modules : `git submodule update --init --recursive`. Les sous-modules sont extraits en **HEAD détachée** sur le commit enregistré (normal) ; `wisal status` l'affiche.

## Faire tourner Wisal sur un PC Windows sans droits administrateur

Kit fourni par `wisal-Deploy/local/` (`wisal-Deploy/local/LISEZ-MOI.md:1`) : PostgreSQL + PostGIS, Redis, OpenFGA et Node en archives portables dans `%USERPROFILE%\wisal-local`, sans service Windows ni redémarrage.

```powershell
powershell -ExecutionPolicy Bypass -File repos\wisal-Deploy\local\wisal-local.ps1 installer   # 20 à 40 min, une fois
powershell -ExecutionPolicy Bypass -File repos\wisal-Deploy\local\wisal-local.ps1 demarrer
powershell -ExecutionPolicy Bypass -File repos\wisal-Deploy\local\wisal-local.ps1 etat        # WISAL_LOCAL_OK
```

Adresses : site `http://localhost:3000`, admin `http://localhost:3200`, API `http://localhost:4000/health`. Testé le 22/12/2026 : `WISAL_LOCAL_OK`, pages 200. Non disponibles en local : ClamAV, ffmpeg, CMI, cartes Google.

## Docker

Un poste sans droits administrateur ni WSL ne peut pas faire tourner de conteneurs. Les tests d'API sur base réelle tournent dans la CI GitHub (gratuite pour des dépôts publics).
