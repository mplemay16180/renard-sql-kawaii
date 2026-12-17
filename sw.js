// Kweri : fonctionne hors ligne.
// VERSION : la page et ses petits fichiers. A changer a chaque mise a jour.
// FIXE : images, sons, musiques (gardees a la visite) et moteur SQL, gardes d'une version a l'autre (rien a retelecharger).
//        A changer seulement si une image deja publiee est remplacee sous le meme nom.
const VERSION = 'kweri-v54';
const FIXE = 'kweri-fixe-v1';
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
const FIXES = ["sql-wasm.js", "sql-wasm.wasm", "img/regions/agg.webp", "img/regions/avance.webp", "img/regions/cte.webp", "img/regions/dates.webp", "img/regions/dml.webp", "img/regions/fn.webp", "img/regions/join.webp", "img/regions/perf.webp", "img/regions/rapport.webp", "img/regions/select.webp", "img/regions/sub.webp", "img/regions/texte.webp", "img/regions/tri.webp", "img/regions/where.webp", "img/regions/win.webp", "img/carte.webp", "img/cite-datalune.webp", "img/couchant-mamie.webp", "img/lune-mamie.webp", "img/lune.webp", "img/noctis.webp", "img/plume-biblio.webp", "img/plume-mage.webp", "img/pont.webp", "img/porte-trame.webp", "img/recu.webp", "img/roux-idee.webp", "img/roux-rocher.webp", "img/sommet.webp", "img/tresor.webp", "img/village.webp", "img/roux/ailes-calque.webp", "img/roux/ailes-objet.webp", "img/roux/beret-calque.webp", "img/roux/beret-objet.webp", "img/roux/bonnet-calque.webp", "img/roux/bonnet-objet.webp", "img/roux/cape-calque.webp", "img/roux/cape-objet.webp", "img/roux/chat-calque.webp", "img/roux/chat-objet.webp", "img/roux/coeur-calque.webp", "img/roux/coeur-objet.webp", "img/roux/couronne-calque.webp", "img/roux/couronne-objet.webp", "img/roux/dragon-calque.webp", "img/roux/dragon-objet.webp", "img/roux/etoile-calque.webp", "img/roux/etoile-objet.webp", "img/roux/fleurs-calque.webp", "img/roux/fleurs-objet.webp", "img/roux/foulard-calque.webp", "img/roux/foulard-objet.webp", "img/roux/gardiens-gardien-agg.webp", "img/roux/gardiens-gardien-avance.webp", "img/roux/gardiens-gardien-cte.webp", "img/roux/gardiens-gardien-dates.webp", "img/roux/gardiens-gardien-dml.webp", "img/roux/gardiens-gardien-fn.webp", "img/roux/gardiens-gardien-join.webp", "img/roux/gardiens-gardien-perf.webp", "img/roux/gardiens-gardien-rapport.webp", "img/roux/gardiens-gardien-select.webp", "img/roux/gardiens-gardien-sub.webp", "img/roux/gardiens-gardien-texte.webp", "img/roux/gardiens-gardien-tri.webp", "img/roux/gardiens-gardien-where.webp", "img/roux/gardiens-gardien-win.webp", "img/roux/grelot-calque.webp", "img/roux/grelot-objet.webp", "img/roux/lapin-calque.webp", "img/roux/lapin-objet.webp", "img/roux/monocle-calque.webp", "img/roux/monocle-objet.webp", "img/roux/noeud-calque.webp", "img/roux/noeud-objet.webp", "img/roux/perles-calque.webp", "img/roux/perles-objet.webp", "img/roux/pompon-calque.webp", "img/roux/pompon-objet.webp", "img/roux/portraits-boris.webp", "img/roux/portraits-gaspard.webp", "img/roux/portraits-lila.webp", "img/roux/portraits-mamie.webp", "img/roux/portraits-mina.webp", "img/roux/portraits-plume.webp", "img/roux/portraits-sacha.webp", "img/roux/poussin-calque.webp", "img/roux/poussin-objet.webp", "img/roux/rondes-calque.webp", "img/roux/rondes-objet.webp", "img/roux/roux.webp", "img/roux/roux-tete.webp", "img/roux/tete-ouvert.webp", "img/roux/tete-joie.webp", "img/roux/tete-surprise.webp", "img/roux/tete-clin.webp", "img/roux/tete-cligne.webp", "img/roux/tete-miclos.webp", "img/roux/sac-calque.webp", "img/roux/sac-objet.webp", "img/roux/sorciere-calque.webp", "img/roux/sorciere-objet.webp", "img/roux/trophees-analyste.webp", "img/roux/trophees-dba.webp", "img/roux/trophees-explo.webp", "img/roux/trophees-fenetre.webp", "img/roux/trophees-flair.webp", "img/roux/trophees-habit.webp", "img/roux/trophees-jointure.webp", "img/roux/trophees-pirate.webp", "img/roux/trophees-premier.webp", "img/roux/trophees-riche.webp", "img/roux/trophees-serie10.webp", "img/roux/trophees-serie5.webp", "img/roux/trophees-temps.webp", "img/roux/trophees-texte.webp", "audio/sons/achat.wav", "audio/sons/bouclier.wav", "audio/sons/cadeau.wav", "audio/sons/choix.wav", "audio/sons/equiper.wav", "audio/sons/erreur.wav", "audio/sons/finale.wav", "audio/sons/gardien.wav", "audio/sons/indice.wav", "audio/sons/niveau.wav", "audio/sons/noix.wav", "audio/sons/page.wav", "audio/sons/parfait.wav", "audio/sons/phase.wav", "audio/sons/reprise.wav", "audio/sons/retirer.wav", "audio/sons/reussite.wav", "audio/sons/serie.wav", "audio/sons/solution.wav", "audio/sons/syntaxe.wav", "audio/sons/trophee.wav", "audio/sons/victoire.wav"];
const estFixe = url => /\/img\/|\/audio\/|\/sql-wasm\./.test(url.pathname);
// La copie s'ecrit apres la reponse ; waitUntil empeche le navigateur d'arreter le travail avant la fin de l'ecriture.
const garder = (e, nom, req, r) => { if (r.ok) { const copie = r.clone(); e.waitUntil(caches.open(nom).then(c => c.put(req, copie)).catch(() => {})); } return r; };
self.addEventListener('install', e => {
  e.waitUntil(Promise.all([
    caches.open(VERSION).then(c => c.addAll(FILES)),
    // seulement les fichiers fixes qui manquent
    caches.open(FIXE).then(c => Promise.all(FIXES.map(f => c.match(f).then(r => r || c.add(f)))))
  ]).then(() => self.skipWaiting()));
});
// Menage : seulement les anciens caches de Kweri (le site est partage avec d'autres applications)
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^(kweri-|renard-sql-kawaii-)/.test(k) && k !== VERSION && k !== FIXE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin && estFixe(url)) {
    // images et moteur SQL : la copie d'abord, le reseau seulement si elle manque
    e.respondWith(caches.open(FIXE).then(c => c.match(req, {ignoreSearch: true})).then(r => r || fetch(req).then(res => garder(e, FIXE, req, res))));
  } else if (url.origin === location.origin) {
    // la page : reseau d'abord (pour recevoir les mises a jour), sinon la copie hors ligne
    e.respondWith(fetch(req, {cache: 'no-cache'}).then(r => garder(e, VERSION, req, r)).catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match('index.html'))));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    // polices : gardees d'une version a l'autre
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => garder(e, FIXE, req, res))));
  }
});
