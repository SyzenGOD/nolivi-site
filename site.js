// Site public de Nolivi : apparitions au défilement, sommaire actif, onglets des thèmes.
// Petit, sans bibliothèque. Sans JavaScript, tout le contenu reste visible.
(() => {
  "use strict";

  // 1. Les blocs apparaissent en douceur quand ils arrivent à l'écran.
  const blocs = document.querySelectorAll(".apparait");
  if ("IntersectionObserver" in window) {
    const observateur = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((entree) => {
          if (entree.isIntersecting) {
            entree.target.classList.add("visible");
            observateur.unobserve(entree.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    blocs.forEach((bloc) => observateur.observe(bloc));
  } else {
    blocs.forEach((bloc) => bloc.classList.add("visible"));
  }

  // 2. Sommaire de la politique : le point lu est surligné.
  const liensSommaire = document.querySelectorAll(".sommaire a");
  if (liensSommaire.length && "IntersectionObserver" in window) {
    const parId = {};
    liensSommaire.forEach((lien) => {
      parId[lien.getAttribute("href").slice(1)] = lien;
    });
    const suivi = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((entree) => {
          if (!entree.isIntersecting) return;
          liensSommaire.forEach((l) => l.classList.remove("actif"));
          const lien = parId[entree.target.id];
          if (lien) lien.classList.add("actif");
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    document.querySelectorAll(".regle[id]").forEach((regle) => suivi.observe(regle));
  }

  // 3. Thèmes : un onglet montre le téléphone du thème (flèches du clavier comprises).
  const onglets = Array.from(document.querySelectorAll(".onglet-theme"));
  const choisir = (onglet, focus) => {
    onglets.forEach((o) => {
      const actif = o === onglet;
      o.setAttribute("aria-selected", String(actif));
      o.tabIndex = actif ? 0 : -1;
      const panneau = document.getElementById(o.getAttribute("aria-controls"));
      if (panneau) panneau.toggleAttribute("data-cache", !actif);
    });
    if (focus) onglet.focus();
  };
  onglets.forEach((onglet, i) => {
    onglet.addEventListener("click", () => choisir(onglet, false));
    onglet.addEventListener("keydown", (ev) => {
      const pas = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key];
      if (!pas) return;
      ev.preventDefault();
      choisir(onglets[(i + pas + onglets.length) % onglets.length], true);
    });
  });
})();
