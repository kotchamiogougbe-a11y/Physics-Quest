/* Avant l'application : langue, et écran de lancement complet, signé ou absent. Petit fichier à part, car la politique de sécurité refuse tout script écrit dans la page. */
(function () {
  var d = document.documentElement, l = (navigator.language || 'fr').slice(0, 2), h = location.hash, seen = false, known = false, app = false;
  try { l = localStorage.getItem('pq-langue') || l; known = localStorage.getItem('pq-intro') !== null || localStorage.getItem('pq-missions') !== null; } catch (e) { known = false; }
  d.lang = l === 'en' || l === 'ar' ? l : 'fr'; d.dir = l === 'ar' ? 'rtl' : 'ltr';
  try { seen = sessionStorage.getItem('pq-launch') === '1'; sessionStorage.setItem('pq-launch', '1'); } catch (e) { seen = false; }
  try { app = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { app = false; }
  // complet : première visite de l'accueil. Ensuite, une seconde dans l'application installée, une fois par séance ; dans le navigateur, l'image fixe ne couvre que le chargement.
  var home = h === '' || h === '#' || h === '#accueil';
  d.classList.add(seen || !home ? 'launch-brief' : !known ? 'launch-play' : app ? 'launch-sign' : 'launch-brief');
})();
