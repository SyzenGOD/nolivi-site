// Site public de Nolivi : langue, menus, apparitions au défilement, sommaire actif, onglets des thèmes.
// Petit, sans bibliothèque. Sans JavaScript, tout le contenu reste visible.
(() => {
  "use strict";

  // 0. Langue. Le choix fait dans le globe est retenu. À la première visite d'une page en français,
  // on propose directement la langue du téléphone si le site l'a (comme l'app, qui suit le téléphone).
  const CLE_LANGUE = "nolivi-langue";
  const lire = () => {
    try { return localStorage.getItem(CLE_LANGUE); } catch { return null; }
  };
  const retenir = (code) => {
    try { localStorage.setItem(CLE_LANGUE, code); } catch { /* navigation privée */ }
  };
  document.querySelectorAll("a[data-langue]").forEach((lien) => {
    lien.addEventListener("click", () => retenir(lien.getAttribute("data-langue")));
  });
  const versions = {};
  document.querySelectorAll("a[data-langue]").forEach((lien) => {
    versions[lien.getAttribute("data-langue")] = lien.getAttribute("href");
  });
  const langueSite = document.body.getAttribute("data-langue");
  if (langueSite === "fr" && !lire()) {
    const prefere = (navigator.languages || [navigator.language || ""])
      .map((l) => String(l).toLowerCase().split("-")[0])
      .find((code) => code && (code === "fr" || versions[code]));
    if (prefere && prefere !== "fr") {
      retenir(prefere);
      location.replace(versions[prefere] + location.hash);
      return;
    }
  }

  // 0 bis. Menus (globe et menu des petits écrans) : un seul ouvert, fermés par Échap ou un clic à côté,
  // et le menu se referme quand on choisit une section.
  const menus = Array.from(document.querySelectorAll("details.langues-menu, details.menu-mobile"));
  menus.forEach((menu) => {
    menu.addEventListener("toggle", () => {
      if (menu.open) menus.forEach((autre) => { if (autre !== menu) autre.open = false; });
    });
    menu.querySelectorAll(".menu-panneau a").forEach((lien) => lien.addEventListener("click", () => { menu.open = false; }));
  });
  document.addEventListener("click", (ev) => {
    menus.forEach((menu) => { if (menu.open && !menu.contains(ev.target)) menu.open = false; });
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape") return;
    menus.forEach((menu) => {
      if (menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
    });
  });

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
