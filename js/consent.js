/*
   Previewd — consentement et mesure d'audience
   ------------------------------------------------------------------------
   Le site ne pose aucun cookie publicitaire. Deux éléments seulement sont
   enregistrés : la langue choisie et la réponse au bandeau de consentement,
   tous deux dans le stockage local du navigateur (localStorage), jamais
   envoyés à un serveur.

   La mesure d'audience n'est chargée qu'après un accord explicite. Pour
   l'activer, renseigner l'attribut content de la balise
   <meta name="previewd-analytics"> de chaque page avec l'adresse du script.
   Sans cette valeur, rien n'est chargé.
*/
(function () {
  "use strict";

  var STORAGE_KEY = "Previewd.consent";
  var CONSENT_TEXT = {
    fr: {
      title: "Mesure d'audience",
      text: "Ce site ne pose aucun cookie publicitaire. Avec votre accord, une mesure d'audience anonyme compte les visites, sans cookie et sans identifiant personnel. Vous pouvez changer d'avis à tout moment.",
      accept: "Accepter",
      refuse: "Refuser",
      link: "Politique de confidentialité",
    },
    en: {
      title: "Audience measurement",
      text: "This site sets no advertising cookie. With your consent, an anonymous audience measurement counts visits, without cookies and without personal identifiers. You can change your mind at any time.",
      accept: "Accept",
      refuse: "Decline",
      link: "Privacy policy",
    },
    es: {
      title: "Medición de audiencia",
      text: "Este sitio no usa cookies publicitarias. Con su consentimiento, una medición de audiencia anónima cuenta las visitas, sin cookies ni identificadores personales. Puede cambiar de opinión en cualquier momento.",
      accept: "Aceptar",
      refuse: "Rechazar",
      link: "Política de privacidad",
    },
  };

  function lang() {
    var value = (document.documentElement.getAttribute("lang") || "fr").slice(0, 2);
    return CONSENT_TEXT[value] ? value : "fr";
  }

  function read() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function write(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (error) {
      /* mode privé : le choix vaut pour la page en cours */
    }
  }

  function analyticsSource() {
    var meta = document.querySelector('meta[name="previewd-analytics"]');
    var src = meta ? (meta.getAttribute("content") || "").trim() : "";
    return src;
  }

  function loadAnalytics() {
    var src = analyticsSource();
    if (!src) return;
    if (document.querySelector('script[data-analytics="previewd"]')) return;
    var script = document.createElement("script");
    script.src = src;
    script.defer = true;
    script.setAttribute("data-analytics", "previewd");
    document.head.appendChild(script);
  }

  var banner = null;

  function hideBanner() {
    if (!banner) return;
    banner.hidden = true;
    document.body.classList.remove("has-consent");
  }

  function showBanner() {
    if (!banner) return;
    var copy = CONSENT_TEXT[lang()];

    banner.innerHTML =
      '<div class="cookie-inner">' +
      '<div class="cookie-text">' +
      '<strong>' +
      copy.title +
      "</strong>" +
      "<p>" +
      copy.text +
      "</p>" +
      "</div>" +
      '<div class="cookie-actions">' +
      '<button class="btn btn-primary btn-sm" type="button" data-consent="granted">' +
      copy.accept +
      "</button>" +
      '<button class="btn btn-ghost btn-sm" type="button" data-consent="denied">' +
      copy.refuse +
      "</button>" +
      '<a class="cookie-link" href="' +
      (location.pathname.indexOf("/pages/") !== -1 ? "confidentialite.html" : "pages/confidentialite.html") +
      '">' +
      copy.link +
      "</a>" +
      "</div>" +
      "</div>";

    banner.hidden = false;
    document.body.classList.add("has-consent");

    banner.querySelectorAll("[data-consent]").forEach(function (button) {
      button.addEventListener("click", function () {
        var choice = button.getAttribute("data-consent");
        write(choice);
        hideBanner();
        if (choice === "granted") loadAnalytics();
      });
    });
  }

  function init() {
    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());

    banner = document.createElement("div");
    banner.className = "cookie-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Consentement");
    banner.hidden = true;
    document.body.appendChild(banner);

    var choice = read();
    if (choice === "granted") loadAnalytics();
    else if (choice !== "denied") showBanner();

    document.querySelectorAll("[data-consent-open]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        showBanner();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
