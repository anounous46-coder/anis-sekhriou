(function () {
  "use strict";

  const C = window.CONTENU;
  const $ = (id) => document.getElementById(id);
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)");
  const survol = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const nombre = new Intl.NumberFormat("fr-FR");
  const borne = (v, min, max) => Math.min(max, Math.max(min, v));

  function el(tag, attrs, ...enfants) {
    const noeud = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([cle, valeur]) => {
      if (cle === "classe") noeud.className = valeur;
      else noeud.setAttribute(cle, valeur);
    });
    enfants.forEach((enfant) => { if (enfant || enfant === 0) noeud.append(enfant); });
    return noeud;
  }

  function idYoutube(lien) {
    const texte = (lien || "").trim();
    const trouve = texte.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
    if (trouve) return trouve[1];
    return /^[\w-]{11}$/.test(texte) ? texte : "";
  }

  // Le nom du fichier sert d'adresse au projet : #projet=digi-stay
  const cleDe = (projet) => (projet.video || projet.apercu || projet.titre).split("/").pop().replace(/\.mp4$/, "");
  // apercus/nom.mp4 a son image fixe dans images/nom.jpg
  const imageDe = (apercu) => apercu.replace(/^apercus\//, "images/").replace(/\.mp4$/, ".jpg");
  const lienWhatsapp = (message) => "https://wa.me/" + C.contact.whatsapp + "?text=" + encodeURIComponent(message);

  /* Une image fixe toujours visible, et la vidéo par-dessus dès qu'elle tourne vraiment.
     L'iPhone peut refuser la lecture automatique (économie d'énergie, navigateur d'Instagram) :
     l'image reste alors affichée et la vidéo repart au premier toucher. */
  let bloquee = false;

  function lancer(video) {
    const promesse = video.play();
    if (promesse) promesse.catch((erreur) => { if (erreur.name === "NotAllowedError") bloquee = true; });
  }

  function creerVideo(source) {
    const video = el("video", { loop: "", playsinline: "", muted: "", preload: "none", "aria-hidden": "true", tabindex: "-1" });
    video.muted = true;
    video.src = source;
    video.addEventListener("playing", () => video.classList.add("tourne"));
    return video;
  }

  function creerImage(source, urgent) {
    return el("img", Object.assign({ src: imageDe(source), alt: "", width: 540, height: 960, decoding: "async" },
      urgent ? { fetchpriority: "high" } : { loading: "lazy" }));
  }

  /* Textes communs */
  $("nom").textContent = C.nom;
  $("tete-nom").textContent = C.nom;
  $("accroche").textContent = C.accroche;
  $("pied-nom").textContent = "© " + new Date().getFullYear() + " " + C.nom;

  document.querySelectorAll("[data-whatsapp]").forEach((lien) => {
    if (C.contact.whatsapp) lien.href = lienWhatsapp("Bonjour, j'ai vu votre portfolio et je voudrais parler d'une vidéo.");
    else lien.remove();
  });

  /* ------------------------------------------------------------------ Lecteur */
  const lecteur = $("lecteur");
  const cadreLecteur = $("lecteur-cadre");
  let liste = C.projets;
  let rang = 0;
  let depart = null;

  // La carte s'agrandit jusqu'au lecteur, sur les navigateurs qui savent le faire.
  function transition(avant, changer, apres) {
    if (!document.startViewTransition || reduit.matches || !avant) { changer(); return; }
    avant.style.viewTransitionName = "cadre-video";
    let change = false;
    const t = document.startViewTransition(() => {
      change = true;
      avant.style.viewTransitionName = "";
      changer();
      const cible = apres && apres();
      if (cible) cible.style.viewTransitionName = "cadre-video";
    });
    // Si l'animation tarde (téléphone lent, onglet caché), on ouvre sans elle.
    setTimeout(() => { if (!change) t.skipTransition(); }, 350);
    t.ready.catch(() => {});
    t.finished.finally(() => {
      cadreLecteur.style.viewTransitionName = "";
      avant.style.viewTransitionName = "";
      const cible = apres && apres();
      if (cible) cible.style.viewTransitionName = "";
    });
  }

  function creerLecture(projet) {
    const id = idYoutube(projet.youtube);
    if (id) {
      return el("iframe", {
        src: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&playsinline=1",
        title: projet.titre,
        allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
        allowfullscreen: "",
        referrerpolicy: "strict-origin-when-cross-origin",
      });
    }
    const video = el("video", { controls: "", playsinline: "", preload: "auto", "aria-label": projet.titre });
    if (projet.apercu) video.poster = imageDe(projet.apercu);
    video.src = projet.video || projet.apercu;
    // Lancée dans le geste du visiteur, sinon l'iPhone coupe le son ou refuse.
    const promesse = video.play();
    if (promesse) promesse.catch(() => {});
    return video;
  }

  function remplirLecteur(projet, lecture) {
    lecteur.dataset.format = projet.format || "vertical";
    $("lecteur-titre").textContent = projet.titre;
    $("lecteur-client").textContent = projet.client || "";
    $("lecteur-rang").textContent = nombre.format(rang + 1) + " sur " + nombre.format(liste.length);
    $("lecteur-suite").hidden = liste.length < 2;
    if (C.contact.whatsapp) $("lecteur-demande").href = lienWhatsapp("Bonjour, j'ai vu « " + projet.titre + " » sur votre portfolio et je voudrais une vidéo dans ce style.");
    else $("lecteur-demande").hidden = true;
    $("lecteur-lueur").style.backgroundImage = projet.apercu ? "url(" + imageDe(projet.apercu) + ")" : "";
    cadreLecteur.replaceChildren(lecture);
  }

  function ouvrir(projets, i, origine, sansAdresse) {
    liste = projets;
    rang = (i + projets.length) % projets.length;
    const projet = projets[rang];
    const lecture = creerLecture(projet);
    if (!sansAdresse) {
      const adresse = "#projet=" + cleDe(projet);
      if (lecteur.open) history.replaceState({ projet: true }, "", adresse);
      else history.pushState({ projet: true }, "", adresse);
    }
    if (lecteur.open) { remplirLecteur(projet, lecture); return; }
    depart = origine || null;
    transition(origine, () => {
      remplirLecteur(projet, lecture);
      lecteur.showModal();
    }, () => cadreLecteur);
  }

  function fermer() {
    if (!lecteur.open) return;
    const carte = depart && depart.isConnected && depart.getBoundingClientRect();
    const visible = carte && carte.bottom > 0 && carte.top < window.innerHeight;
    const finir = () => { lecteur.close(); cadreLecteur.replaceChildren(); };
    if (visible) transition(cadreLecteur, finir, () => depart);
    else finir();
  }

  // Fermer revient en arrière dans l'historique : le bouton retour du téléphone ferme donc aussi la vidéo.
  function demanderFermeture() {
    if (history.state && history.state.projet) history.back();
    else { history.replaceState(null, "", location.pathname + location.search); fermer(); }
  }

  $("lecteur-fermer").addEventListener("click", demanderFermeture);
  $("lecteur-avant").addEventListener("click", () => ouvrir(liste, rang - 1));
  $("lecteur-apres").addEventListener("click", () => ouvrir(liste, rang + 1));
  lecteur.addEventListener("cancel", (e) => { e.preventDefault(); demanderFermeture(); });
  lecteur.addEventListener("click", (e) => { if (e.target === lecteur) demanderFermeture(); });
  lecteur.addEventListener("keydown", (e) => {
    if (e.target.tagName === "VIDEO" || liste.length < 2) return;
    if (e.key === "ArrowLeft") ouvrir(liste, rang - 1);
    if (e.key === "ArrowRight") ouvrir(liste, rang + 1);
  });

  function lireAdresse() {
    const cle = (location.hash.match(/^#projet=([\w-]+)$/) || [])[1];
    const i = cle ? C.projets.findIndex((p) => cleDe(p) === cle) : -1;
    if (i >= 0) ouvrir(C.projets, i, null, true);
    else fermer();
  }

  window.addEventListener("popstate", lireAdresse);

  /* ------------------------------------------------------------------ Accueil : carrousel en 3D */
  const DUREE = 4200;
  const carrousel = $("carrousel");
  const pause = $("pause");
  const vedettes = C.vedettes.map((cle) => C.projets.find((p) => cleDe(p) === cle)).filter((p) => p && p.apercu);
  const volets = vedettes.map((projet, i) => {
    const image = creerImage(projet.apercu, i === 0);
    image.removeAttribute("loading");
    const video = creerVideo(projet.apercu);
    const volet = el("a", { classe: "volet", href: "#projet=" + cleDe(projet), draggable: "false" }, image, video);
    volet.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      if (glisse) return;
      if (i === centre) ouvrir(C.projets, C.projets.indexOf(projet), volet);
      else aller(i);
    });
    return { volet, video, projet };
  });
  let centre = 0;
  let enPause = reduit.matches;
  let survole = false;
  let accueilVisible = true;
  let glisse = false;
  let minuteur = 0;

  // Distance la plus courte jusqu'au centre : le carrousel tourne sans fin.
  function distance(i) {
    const n = volets.length;
    const d = (((i - centre) % n) + n) % n;
    return d > n / 2 ? d - n : d;
  }

  function placer() {
    volets.forEach(({ volet, video, projet }, i) => {
      const d = distance(i);
      const loin = Math.abs(d);
      volet.style.setProperty("--cote", Math.sign(d));
      volet.style.setProperty("--loin", loin);
      volet.classList.toggle("centre", d === 0);
      volet.classList.toggle("cache", loin > 3);
      volet.tabIndex = d === 0 ? 0 : -1;
      volet.setAttribute("aria-label", (d === 0 ? "Lire " : "Afficher ") + projet.titre);
      volet.setAttribute("aria-hidden", String(loin > 3));
      const tourne = !reduit.matches && accueilVisible && !lecteur.open && loin <= (survol ? 1 : 0);
      if (tourne) { video.preload = "auto"; lancer(video); } else video.pause();
    });
    $("legende").textContent = volets[centre].projet.titre;
  }

  function programmer() {
    clearTimeout(minuteur);
    if (enPause || survole || !accueilVisible || document.hidden || lecteur.open) return;
    minuteur = setTimeout(() => aller(centre + 1), DUREE);
  }

  function aller(i) {
    centre = ((i % volets.length) + volets.length) % volets.length;
    const video = volets[centre].video;
    if (video.readyState) video.currentTime = 0;
    placer();
    programmer();
  }

  function dessinerPause() {
    pause.setAttribute("aria-pressed", String(enPause));
    pause.setAttribute("aria-label", enPause ? "Faire tourner les vidéos" : "Arrêter la rotation des vidéos");
    pause.dataset.etat = enPause ? "pause" : "lecture";
  }

  if (volets.length) {
    carrousel.append(...volets.map((v) => v.volet));
    dessinerPause();
    aller(0);
    $("avant").addEventListener("click", () => aller(centre - 1));
    $("apres").addEventListener("click", () => aller(centre + 1));
    pause.addEventListener("click", () => { enPause = !enPause; dessinerPause(); programmer(); });
    carrousel.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { survole = true; programmer(); } });
    carrousel.addEventListener("pointerleave", () => { survole = false; programmer(); });
    carrousel.addEventListener("focusin", () => { survole = true; programmer(); });
    carrousel.addEventListener("focusout", () => { survole = false; programmer(); });
    $("accueil").addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") aller(centre - 1);
      if (e.key === "ArrowRight") aller(centre + 1);
    });

    // Glisser au doigt ou à la souris.
    let x0 = null;
    carrousel.addEventListener("pointerdown", (e) => { x0 = e.clientX; glisse = false; });
    window.addEventListener("pointermove", (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 12) glisse = true; }, { passive: true });
    window.addEventListener("pointerup", (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 36) aller(centre - Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / 180)));
      setTimeout(() => { glisse = false; }, 0);
    });
    window.addEventListener("pointercancel", () => { x0 = null; glisse = false; });

    new IntersectionObserver((e) => { accueilVisible = e[0].isIntersecting; placer(); programmer(); }, { threshold: 0.2 }).observe(carrousel);
    document.addEventListener("visibilitychange", programmer);
    lecteur.addEventListener("close", () => { placer(); programmer(); });
  }

  if (C.showreel.video || idYoutube(C.showreel.youtube)) {
    const showreel = { titre: "Showreel", client: C.nom, format: "horizontal", video: C.showreel.video, youtube: C.showreel.youtube };
    const action = $("action-principale");
    action.textContent = "Regarder le showreel";
    action.addEventListener("click", (e) => { e.preventDefault(); ouvrir([showreel], 0, null); });
  }

  /* ------------------------------------------------------------------ Présentation : les mots s'allument au défilement */
  const manifeste = $("manifeste");
  C.manifeste.split(/\s+/).forEach((mot, i) => {
    if (i) manifeste.append(" ");
    manifeste.append(el("span", null, mot));
  });
  const paroles = [...manifeste.children];
  let motDit = -1;

  function direMot() {
    if (reduit.matches) return;
    const r = manifeste.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < 0 || r.top > vh) return;
    const p = borne((vh * 0.78 - r.top) / (r.height + vh * 0.32), 0, 1);
    const n = Math.min(paroles.length - 1, Math.floor(p * paroles.length));
    if (n === motDit) return;
    motDit = n;
    paroles.forEach((mot, i) => {
      mot.classList.toggle("dit", i <= n);
    });
  }

  /* ------------------------------------------------------------------ Projets */
  const planche = $("planche");
  let genre = "tous";

  // Au doigt, seule la rangée au milieu de l'écran tourne. À la souris, seule la carte survolée.
  const milieu = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => (e.isIntersecting ? animer(e.target) : arreter(e.target)));
  }, { rootMargin: "-32% 0px -32% 0px" });

  const presence = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => (e.isIntersecting ? animer(e.target) : arreter(e.target)));
  }, { threshold: 0.35 });

  function animer(carte) {
    if (reduit.matches) return;
    let video = carte.querySelector("video");
    if (!video) {
      video = creerVideo(carte.dataset.apercu);
      video.preload = "auto";
      carte.querySelector(".vignette").append(video);
    }
    lancer(video);
  }

  function arreter(carte) {
    const video = carte.querySelector("video");
    if (!video) return;
    video.pause();
    video.classList.remove("tourne");
  }

  // La carte s'incline légèrement vers la souris, avec un reflet qui la suit.
  function incliner(carte) {
    carte.addEventListener("pointermove", (e) => {
      const r = carte.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      carte.style.setProperty("--ry", ((x - 0.5) * 9).toFixed(2) + "deg");
      carte.style.setProperty("--rx", ((0.5 - y) * 7).toFixed(2) + "deg");
      carte.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      carte.style.setProperty("--my", (y * 100).toFixed(1) + "%");
    });
    carte.addEventListener("pointerleave", () => { carte.style.setProperty("--rx", "0deg"); carte.style.setProperty("--ry", "0deg"); });
  }

  function creerCarte(projet, i, projets) {
    const id = idYoutube(projet.youtube);
    const image = projet.apercu ? creerImage(projet.apercu)
      : id ? el("img", { src: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg", alt: "", loading: "lazy", width: 480, height: 360 }) : null;
    const vignette = el("span", { classe: "vignette" }, image);
    const lien = el("a", { classe: "carte", href: "#projet=" + cleDe(projet) }, vignette,
      el("span", { classe: "carte-titre" }, projet.titre),
      el("span", { classe: "carte-client" }, projet.client));
    lien.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      ouvrir(projets, i, vignette);
    });
    if (survol && !reduit.matches) incliner(lien);
    if (projet.apercu) {
      lien.dataset.apercu = projet.apercu;
      if (survol) {
        lien.addEventListener("pointerenter", () => animer(lien));
        lien.addEventListener("pointerleave", () => arreter(lien));
        lien.addEventListener("focus", () => { if (lien.matches(":focus-visible")) animer(lien); });
        lien.addEventListener("blur", () => arreter(lien));
      } else {
        milieu.observe(lien);
      }
    }
    return el("li", { "data-format": projet.format || "vertical" }, lien);
  }

  function dessinerProjets() {
    planche.querySelectorAll(".carte").forEach((carte) => milieu.unobserve(carte));
    const projets = C.projets.filter((p) => genre === "tous" || p.style === genre);
    planche.replaceChildren(...projets.map((projet, i) => creerCarte(projet, i, projets)));
    if (!reduit.matches) planche.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: "ease-out" });
    document.querySelectorAll("#genres button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.genre === genre)));
    return projets.length;
  }

  function choisirGenre(nouveau, sansAdresse) {
    genre = C.styles.some((s) => s.id === nouveau) ? nouveau : "tous";
    const n = dessinerProjets();
    $("annonce").textContent = nombre.format(n) + " vidéos affichées";
    if (sansAdresse) return;
    const adresse = new URL(location.href);
    if (genre === "tous") adresse.searchParams.delete("genre");
    else adresse.searchParams.set("genre", genre);
    adresse.hash = "";
    history.replaceState(null, "", adresse.pathname + adresse.search);
  }

  $("genres").append(...[{ id: "tous", nom: "Tous" }].concat(C.styles).map((g) => {
    const n = C.projets.filter((p) => g.id === "tous" || p.style === g.id).length;
    const bouton = el("button", { type: "button", "data-genre": g.id, "aria-pressed": "false" }, g.nom, " ", el("span", null, nombre.format(n)));
    bouton.addEventListener("click", () => {
      choisirGenre(g.id);
      const haut = $("genres").getBoundingClientRect().top;
      if (haut <= 64) $("projets").querySelector(".planche").scrollIntoView({ block: "start" });
    });
    return bouton;
  }));

  /* ------------------------------------------------------------------ Services */
  $("metiers").append(...C.services.map((service) => {
    const n = C.projets.filter((p) => p.style === service.style).length;
    const vignette = el("span", { classe: "vignette" }, service.apercu ? creerImage(service.apercu) : null);
    const lien = el("a", { classe: "carte metier", href: "?genre=" + service.style + "#projets" }, vignette,
      el("span", { classe: "metier-nom" }, service.nom),
      el("span", { classe: "metier-texte" }, [service.description, service.tarif].filter(Boolean).join(" ")),
      el("span", { classe: "metier-nombre" }, "Voir les " + nombre.format(n) + " vidéos"));
    if (service.apercu) { lien.dataset.apercu = service.apercu; presence.observe(lien); }
    if (survol && !reduit.matches) incliner(lien);
    lien.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      choisirGenre(service.style);
      $("projets").scrollIntoView();
    });
    return el("li", null, lien);
  }));

  /* ------------------------------------------------------------------ Méthode, avant et après, résultats, contact */
  $("etapes").append(...C.methode.map((etape) => el("li", null, el("h3", null, etape.titre), el("p", null, etape.texte))));

  const A = C.avantApres;
  if (A && A.rush && A.montage) {
    $("comparaison-legende").textContent = A.legende || "";
    const rush = creerVideo(A.rush);
    const monte = creerVideo(A.montage);
    $("couche-rush").prepend(rush);
    $("couche-montage").prepend(monte);
    monte.addEventListener("timeupdate", () => {
      if (Math.abs(rush.currentTime - monte.currentTime) > 0.12) rush.currentTime = monte.currentTime;
    });
    $("comparateur-curseur").addEventListener("input", (e) => $("comparateur").style.setProperty("--pos", e.target.value + "%"));
    new IntersectionObserver((e) => [rush, monte].forEach((v) => (e[0].isIntersecting && !reduit.matches ? lancer(v) : v.pause()))).observe($("comparateur"));
  } else {
    $("avant-apres").remove();
  }

  const R = C.resultats;
  if (R.chiffres.length || R.avis.length || R.clients.length) {
    $("chiffres").append(...R.chiffres.map((c) => el("div", null, el("dt", null, c.label), el("dd", null, c.valeur))));
    $("liste-avis").append(...R.avis.map((a) => el("figure", { classe: "avis" }, el("blockquote", null, a.texte), el("figcaption", null, a.auteur))));
    $("clients").append(...R.clients.map((nom) => el("li", null, nom)));
  } else {
    $("resultats").remove();
  }

  const liens = $("contact-liens");
  if (C.contact.whatsapp) liens.append(el("a", { classe: "action action-pleine", rel: "noopener", href: lienWhatsapp("Bonjour, j'ai vu votre portfolio et je voudrais parler d'une vidéo.") }, "Écrire sur WhatsApp"));
  if (C.contact.email) liens.append(el("a", { classe: "contact-mail", href: "mailto:" + C.contact.email, translate: "no" }, C.contact.email));
  if (C.contact.instagram) liens.append(el("a", { classe: "contact-mail", rel: "noopener", href: "https://www.instagram.com/" + C.contact.instagram + "/", translate: "no" }, "@" + C.contact.instagram));

  // Le bouton WhatsApp du téléphone disparaît quand un autre est déjà à l'écran.
  const boutonsVisibles = new Set();
  const voirBoutons = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => (e.isIntersecting ? boutonsVisibles.add(e.target) : boutonsVisibles.delete(e.target)));
    document.body.classList.toggle("wa-visible", boutonsVisibles.size === 0);
  });
  [document.querySelector(".actions"), liens].forEach((n) => voirBoutons.observe(n));

  /* ------------------------------------------------------------------ Démarrage */
  choisirGenre(new URL(location.href).searchParams.get("genre"), true);

  function relancer() {
    if (!bloquee) return;
    bloquee = false;
    document.querySelectorAll(".volet.centre video, .carte video").forEach((video) => {
      const r = video.getBoundingClientRect();
      if (video.paused && r.bottom > 0 && r.top < window.innerHeight) lancer(video);
    });
  }
  document.addEventListener("touchend", relancer, { passive: true });
  document.addEventListener("click", relancer);

  const teinter = () => $("tete").classList.toggle("teinte", window.scrollY > 24);
  let demande = false;
  window.addEventListener("scroll", () => {
    if (demande) return;
    demande = true;
    requestAnimationFrame(() => { demande = false; direMot(); teinter(); });
  }, { passive: true });
  direMot();
  teinter();

  requestAnimationFrame(() => document.documentElement.classList.add("pret"));
  if (/^#projet=/.test(location.hash)) lireAdresse();
})();
