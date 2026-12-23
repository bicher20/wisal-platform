// Préchargé par determinisme.test.mjs : rend les dossiers dans l'ordre inverse, comme un autre système de fichiers le ferait.
import fs from 'node:fs';
import { syncBuiltinESMExports } from 'node:module';

const lireDossier = fs.readdirSync;
fs.readdirSync = (...args) => lireDossier(...args).reverse();
syncBuiltinESMExports();
