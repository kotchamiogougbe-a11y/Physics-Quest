/* Avant l'application : langue, et écran de lancement complet, bref ou absent. Petit fichier à part, car la politique de sécurité refuse tout script écrit dans la page. */
(function () {
  var d = document.documentElement, l = (navigator.language || 'fr').slice(0, 2), h = location.hash, seen = false;
  d.lang = l === 'en' || l === 'ar' ? l : 'fr'; d.dir = l === 'ar' ? 'rtl' : 'ltr';
  try { seen = sessionStorage.getItem('pq-launch') === '1'; sessionStorage.setItem('pq-launch', '1'); } catch (e) { seen = false; }
  // complet : à l'accueil, une fois par ouverture. Sinon l'image fixe ne couvre que le chargement.
  d.classList.add(!seen && (h === '' || h === '#' || h === '#accueil') ? 'launch-play' : 'launch-brief');
})();
