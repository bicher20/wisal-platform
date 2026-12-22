// G8 : la taxonomie a au moins 18 événements nommés en snake_case avec propriétés et finalité, inclut les événements
// demandés, ne contient aucune propriété interdite ; la liste des données interdites existe ; le plan couvre les 15 parcours.
import { join } from 'node:path';
import { DOCS, lire, tableau } from './lib.mjs';

const doc = lire(join(DOCS, 'TRACKING_ET_TESTS.md'));
const erreurs = [];
const evts = tableau(doc, '## 2. Taxonomie des événements');
const interdits = /\b(email|e_mail|telephone|phone|nom|prenom|password|mot_de_passe|message|texte_saisi|ip|user_id|utilisateur_id|listing_id|annonce_id|adresse)\b/;
for (const [nom, couche, props, finalite] of evts) {
  if (!/^[a-z]+(_[a-z]+)+$/.test(nom)) erreurs.push(`nom invalide : ${nom}`);
  if (!/^[ABC]$/.test(couche)) erreurs.push(`${nom} : couche ${couche}`);
  const nomsProps = [...(props ?? '').matchAll(/(?:^|,\s*)([a-z_]+)\s*\(/g)].map(m => m[1]);
  if (!nomsProps.length) erreurs.push(`${nom} : aucune propriété typée`);
  for (const p of nomsProps) if (interdits.test(p)) erreurs.push(`${nom} : propriété interdite ${p}`);
  if (!(finalite?.length >= 20)) erreurs.push(`${nom} : finalité absente`);
}
const demandes = ['search_performed', 'search_no_results', 'category_viewed', 'listing_viewed', 'listing_favorited',
  'contact_started', 'contact_submitted', 'form_started', 'form_step_completed', 'form_abandoned', 'project_created',
  'document_uploaded', 'notification_opened', 'profile_completed', 'academy_registration_started',
  'academy_registration_completed', 'lead_assigned', 'lead_contacted', 'lead_qualified'];
for (const d of demandes) if (!evts.some(e => e[0] === d)) erreurs.push(`événement demandé absent : ${d}`);
const sectionInterdits = doc.slice(doc.indexOf('## 3. Données interdites'), doc.indexOf('## 4.'));
const puces = sectionInterdits.split(/\r?\n/).filter(l => l.startsWith('- ')).length;
if (puces < 8) erreurs.push(`données interdites : ${puces} puces`);
const parcours = tableau(doc, '## 5. Plan de tests').map(l => Number(l[0]));
for (let i = 1; i <= 15; i++) if (!parcours.includes(i)) erreurs.push(`parcours ${i} absent du plan de tests`);
console.log(`${evts.length} événements, ${demandes.length} demandés vérifiés, ${puces} données interdites, ${parcours.length} parcours`);
if (evts.length < 18) erreurs.push('moins de 18 événements');
if (erreurs.length) { console.log('ÉCHEC\n' + erreurs.join('\n')); process.exit(1); }
console.log('TRACKING_TESTS_OK');
