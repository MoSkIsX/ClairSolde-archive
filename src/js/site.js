(function () {
  'use strict';
  var doc = document.documentElement;
  doc.setAttribute('data-site', '');
  var mouvement = doc.classList.contains('anim');
  var $ = function (s, r) {
    return (r || document).querySelector(s);
  };
  var $$ = function (s, r) {
    return Array.prototype.slice.call((r || document).querySelectorAll(s));
  };

  var euros = function (centimes, signe) {
    var abs = Math.abs(Math.round(centimes));
    var entier = String(Math.floor(abs / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
    var texte = entier + ',' + String(abs % 100).padStart(2, '0');
    if (signe) texte = (centimes < 0 ? '−\u00A0' : '+\u00A0') + texte;
    return texte;
  };
  window.ClairSolde = { euros: euros, mouvement: mouvement };

  var tete = $('[data-tete]');
  if (tete && 'IntersectionObserver' in window) {
    var repere = document.createElement('div');
    repere.setAttribute('aria-hidden', 'true');
    repere.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:8px;pointer-events:none';
    document.body.prepend(repere);
    new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) tete.removeAttribute('data-defile');
      else tete.setAttribute('data-defile', '');
    }).observe(repere);
  }

  var bouton = $('[data-menu-btn]');
  var menu = $('[data-menu]');
  if (bouton && menu) {
    $$('.menu-liens li', menu).forEach(function (li, i) {
      li.style.setProperty('--i', i);
    });
    var texte = $('.menu-btn-texte', bouton);
    var ouvrir = function (oui) {
      bouton.setAttribute('aria-expanded', oui ? 'true' : 'false');
      texte.textContent = oui ? 'Fermer' : 'Menu';
      menu.hidden = !oui;
      if (oui) {
        menu.setAttribute('data-ouvert', '');
        document.body.style.overflow = 'hidden';
        var premier = $('a', menu);
        if (premier) premier.focus({ preventScroll: true });
      } else {
        menu.removeAttribute('data-ouvert');
        document.body.style.overflow = '';
      }
    };
    bouton.addEventListener('click', function () {
      ouvrir(bouton.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) ouvrir(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) {
        ouvrir(false);
        bouton.focus();
      }
    });
    matchMedia('(min-width: 981px)').addEventListener('change', function (m) {
      if (m.matches) ouvrir(false);
    });
  }

  $$('[data-reveal="liste"] > *, [data-reveal="registre"] tbody tr, .coches li').forEach(function (el) {
    el.style.setProperty('--i', Math.min(Array.prototype.indexOf.call(el.parentNode.children, el), 7));
  });
  var aReveler = $$('[data-reveal]');
  if (!mouvement || !('IntersectionObserver' in window)) {
    aReveler.forEach(function (el) {
      el.setAttribute('data-vu', '');
    });
  } else {
    var obs = new IntersectionObserver(
      function (entrees) {
        entrees.forEach(function (e) {
          var bas = e.rootBounds ? e.rootBounds.bottom : window.innerHeight;
          if (e.isIntersecting || e.boundingClientRect.top < bas) e.target.setAttribute('data-vu', '');
          else e.target.removeAttribute('data-vu');
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    aReveler.forEach(function (el) {
      obs.observe(el);
    });
  }

  if (tete && $('.prose')) tete.setAttribute('data-lecture', '');

  var compter = function (el, de, vers, duree, attente, format) {
    var jeton = {};
    el._jeton = jeton;
    var debut = null;
    var pas = function (t) {
      if (el._jeton !== jeton) return;
      if (debut === null) debut = t;
      var p = Math.min(1, (t - debut) / duree);
      var e = 1 - Math.pow(1 - p, 4);
      el.textContent = format(de + (vers - de) * e, p === 1);
      if (p < 1) requestAnimationFrame(pas);
      else {
        el.style.minWidth = '';
        el.style.textAlign = '';
      }
    };
    setTimeout(function () {
      requestAnimationFrame(pas);
    }, attente);
  };

  var equation = $('[data-equation]');
  if (equation && mouvement && 'requestAnimationFrame' in window) {
    var montants = $$('[data-montant]', equation).map(function (el) {
      return { el: el, cible: Math.round(parseFloat(el.getAttribute('data-montant')) * 100), final: el.textContent };
    });
    var calculer = function (attente, intervalle, duree) {
      montants.forEach(function (m, i) {
        m.el.textContent = m.final;
        m.el.style.minWidth = m.el.getBoundingClientRect().width + 'px';
        m.el.style.textAlign = 'right';
        m.el.textContent = euros(0);
        compter(m.el, 0, m.cible, duree, attente + i * intervalle, function (v, fini) {
          return fini ? m.final : euros(v);
        });
      });
    };
    calculer(420, 220, 900);
    var filet = $('.double-filet', equation);
    var coche = $('.marque-ok .trace path', equation);
    if ('IntersectionObserver' in window && filet && filet.animate) {
      var quittee = false;
      new IntersectionObserver(
        function (e) {
          if (!e[0].isIntersecting) {
            quittee = true;
            return;
          }
          if (e[0].intersectionRatio < 0.5 || !quittee) return;
          quittee = false;
          calculer(120, 110, 650);
          filet.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
            duration: 600,
            delay: 720,
            easing: 'cubic-bezier(.77, 0, .175, 1)',
            fill: 'backwards',
          });
          if (coche)
            coche.animate([{ strokeDashoffset: 20 }, { strokeDashoffset: 0 }], {
              duration: 450,
              delay: 1150,
              easing: 'cubic-bezier(.23, 1, .32, 1)',
              fill: 'backwards',
            });
        },
        { threshold: [0, 0.5] },
      ).observe(equation);
    }
  }

  var demo = $('[data-demo]');
  if (demo) {
    var initial = 421530;
    var imprime = 560440;
    var cases = $$('input[type="checkbox"]', demo);
    var ops = $('[data-demo-ops]', demo);
    var calcule = $('[data-demo-calcule]', demo);
    var verdict = $('[data-demo-verdict]', demo);
    var texteVerdict = $('[data-demo-texte]', demo);
    var avant = imprime - initial;
    var maj = function () {
      var somme = cases.reduce(function (s, c) {
        return c.checked ? s + parseInt(c.getAttribute('data-centimes'), 10) : s;
      }, 0);
      var solde = initial + somme;
      var ecart = imprime - solde;
      var manquantes = cases.filter(function (c) {
        return !c.checked;
      }).length;
      var etatAvant = verdict.getAttribute('data-etat');
      if (mouvement && 'requestAnimationFrame' in window) {
        compter(ops, avant, somme, 380, 0, function (v) {
          return euros(v, true) + '\u00A0€';
        });
        compter(calcule, initial + avant, solde, 380, 0, function (v) {
          return euros(v) + '\u00A0€';
        });
      } else {
        ops.textContent = euros(somme, true) + '\u00A0€';
        calcule.textContent = euros(solde) + '\u00A0€';
      }
      avant = somme;
      if (ecart === 0) {
        verdict.setAttribute('data-etat', 'ok');
        texteVerdict.textContent = 'Soldes concordants, écart de 0,00\u00A0€';
      } else {
        verdict.setAttribute('data-etat', 'ko');
        texteVerdict.textContent =
          'Écart détecté\u00A0: ' +
          euros(Math.abs(ecart)) +
          '\u00A0€ (' +
          manquantes +
          ' opération' +
          (manquantes > 1 ? 's' : '') +
          ' manquante' +
          (manquantes > 1 ? 's' : '') +
          '). Le fichier ne doit pas être utilisé tel quel.';
      }
      if (mouvement && texteVerdict.animate && etatAvant !== verdict.getAttribute('data-etat')) {
        texteVerdict.animate(
          [
            { opacity: 0.25, filter: 'blur(3px)' },
            { opacity: 1, filter: 'blur(0)' },
          ],
          { duration: 260, easing: 'cubic-bezier(.23, 1, .32, 1)' },
        );
      }
    };
    cases.forEach(function (c) {
      c.addEventListener('change', maj);
    });
  }

  var reseau = $('[data-reseau]');
  if (reseau) {
    var etat = $('[data-reseau-etat]', reseau);
    var detail = $('[data-reseau-texte]', reseau);
    var majReseau = function () {
      var horsLigne = navigator.onLine === false;
      reseau.toggleAttribute('data-hors-ligne', horsLigne);
      if (!horsLigne) {
        etat.textContent = 'Votre navigateur est en ligne.';
        detail.textContent =
          "Coupez le Wi-Fi maintenant, puis déposez un relevé dans l'atelier : la lecture se fait sans connexion.";
      } else {
        etat.textContent = 'Vous êtes hors ligne.';
        detail.textContent =
          "Déposez un relevé dans l'atelier : il est lu et converti quand même, puisque rien ne part sur internet.";
      }
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        reseau.toggleAttribute('data-actif', e[0].isIntersecting);
      }).observe(reseau);
    }
    window.addEventListener('online', majReseau);
    window.addEventListener('offline', majReseau);
    majReseau();
  }

  var sommaire = $('[data-sommaire]');
  if (sommaire && 'IntersectionObserver' in window) {
    var liens = $$('a[href^="#"]', sommaire);
    var cibles = liens
      .map(function (a) {
        return document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
      })
      .filter(Boolean);
    var marquer = function (id) {
      liens.forEach(function (a) {
        a.setAttribute('aria-current', a.getAttribute('href') === '#' + id ? 'true' : 'false');
      });
    };
    var espion = new IntersectionObserver(
      function (entrees) {
        entrees.forEach(function (e) {
          if (e.isIntersecting) marquer(e.target.id);
        });
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );
    cibles.forEach(function (c) {
      espion.observe(c);
    });
  }
})();
