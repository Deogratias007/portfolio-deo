/* Portfolio de Deo-Gratias AKOWANOU.
   Sans dépendance. Tout le contenu reste lisible sans ce script. */

(function () {
  'use strict';

  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var annee = document.getElementById('annee');
  if (annee) annee.textContent = new Date().getFullYear();

  /* ---- Les téléphones : la boutique défile comme sous un doigt ---- */

  function regler(page) {
    var ecran = page.closest('.phone__ecran');
    if (!ecran || !page.naturalHeight) return;
    var course = page.offsetHeight - ecran.clientHeight;
    if (course <= 0) return;
    page.style.setProperty('--course', course + 'px');
    // Une vitesse de lecture tranquille, quelle que soit la taille de l’écran.
    page.style.setProperty('--duree', Math.max(14, Math.round(course / 38)) + 's');
    page.classList.add('defile');
  }

  var pages = document.querySelectorAll('.phone__page');
  if (!reduit) {
    pages.forEach(function (page) {
      if (page.complete) regler(page);
      else page.addEventListener('load', function () { regler(page); });
    });
    var minuterie;
    window.addEventListener('resize', function () {
      clearTimeout(minuterie);
      minuterie = setTimeout(function () { pages.forEach(regler); }, 200);
    });
  }

  /* ---- Les projets entrent par la gauche et par la droite ---- */

  var entrees = document.querySelectorAll('.entre-gauche, .entre-droite');
  if ('IntersectionObserver' in window && !reduit) {
    var guet = new IntersectionObserver(function (vus) {
      vus.forEach(function (vu) {
        if (vu.isIntersecting) {
          vu.target.classList.add('visible');
          guet.unobserve(vu.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    entrees.forEach(function (el) { guet.observe(el); });
  } else {
    entrees.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---- Barre de progression, section en cours, frise du parcours ---- */

  var barre = document.querySelector('.barre__progres');
  var liens = Array.prototype.slice.call(document.querySelectorAll('.barre__liens a'));
  var sections = liens.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var parcours = document.querySelector('.parcours');
  var attente = false;

  function suivre() {
    attente = false;
    var haut = window.scrollY;
    var vue = window.innerHeight;
    var total = document.documentElement.scrollHeight - vue;

    if (barre) barre.style.setProperty('--p', total > 0 ? (haut / total).toFixed(4) : 0);

    var courant = -1;
    sections.forEach(function (s, i) {
      if (s && s.getBoundingClientRect().top < vue * 0.4) courant = i;
    });
    liens.forEach(function (a, i) {
      if (i === courant) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });

    if (parcours && !reduit) {
      var r = parcours.getBoundingClientRect();
      var fait = (vue * 0.65 - r.top) / r.height;
      parcours.style.setProperty('--trace', Math.min(1, Math.max(0, fait)).toFixed(3));
    }
  }

  window.addEventListener('scroll', function () {
    if (!attente) { attente = true; requestAnimationFrame(suivre); }
  }, { passive: true });
  suivre();

  /* ---- Ce que le navigateur du visiteur a chargé pour arriver en bas ---- */

  var poids = document.getElementById('poids');
  var pied = document.querySelector('.pied');

  function peser() {
    if (!window.performance || !performance.getEntriesByType) return;
    var octets = 0;
    performance.getEntriesByType('navigation').concat(performance.getEntriesByType('resource'))
      .forEach(function (e) { octets += e.encodedBodySize || 0; });
    if (!octets) return;
    poids.textContent = 'Pour arriver jusqu’ici, votre navigateur a chargé ' +
      Math.round(octets / 1024) + ' Ko.';
    poids.hidden = false;
  }

  if (poids && pied && 'IntersectionObserver' in window) {
    var guetPied = new IntersectionObserver(function (vus) {
      if (vus[0].isIntersecting) { peser(); guetPied.disconnect(); }
    });
    guetPied.observe(pied);
  }
})();
