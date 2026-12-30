// TOUT LE TEXTE ET LES VIDÉOS DU SITE SONT ICI.
//
// Pour une vidéo :
//   video   : le fichier complet avec le son, rangé dans videos/
//             ou dans le 2e dépôt GitHub, portfolio-anis-sekhriou (chemin "/portfolio-anis-sekhriou/nom.mp4")
//   youtube : ou bien le lien YouTube (il remplace alors le fichier)
//   apercu  : un extrait court et sans son, rangé dans apercus/
//   format  : "horizontal" (16:9) ou "vertical" (9:16)
//   style   : l'id d'un des styles ci-dessous

window.CONTENU = {
  nom: "Anis Sekhriou",
  metier: "Montage vidéo",
  accroche: "Des vidéos qu'on regarde jusqu'à la dernière seconde.",
  manifeste: "Je transforme vos rushes en vidéos qui retiennent l'attention. Le bon rythme, la bonne coupe, le bon silence, jusqu'à la dernière image.",

  // Ajoute video ou youtube pour que le bouton du haut lance ton showreel.
  showreel: { youtube: "", video: "" },

  // Les vidéos qui tournent en 3D sur l'accueil : le nom de leur fichier.
  vedettes: ["digi-stay", "orea", "assala", "souryana", "inmir", "dalaa", "jeba", "shahin", "chine-2"],

  styles: [
    { id: "motion", nom: "Motion design" },
    { id: "produit", nom: "Produit" },
    { id: "ugc", nom: "Face caméra et UGC" },
    { id: "montage", nom: "B-roll et sous-titres" },
  ],

  projets: [
    { titre: "Amine Studio", client: "Motion design, agence", role: "Vertical 9:16", style: "motion", format: "vertical", video: "videos/amine.mp4", apercu: "apercus/amine.mp4" },
    { titre: "T Agency", client: "Publicité, abonnements numériques", role: "Vertical 9:16", style: "motion", format: "vertical", video: "videos/t-agency.mp4", apercu: "apercus/t-agency.mp4" },
    { titre: "KZ Renova", client: "Publicité, rénovation", role: "Vertical 9:16", style: "motion", format: "vertical", video: "videos/renova.mp4", apercu: "apercus/renova.mp4" },
    { titre: "Amine Studio B-roll", client: "Motion design et B-roll, agence", role: "Vertical 9:16", style: "motion", format: "vertical", video: "videos/amine-broll.mp4", apercu: "apercus/amine-broll.mp4" },
    { titre: "IBM", client: "Présentation, aménagement de salon", role: "Vertical 9:16", style: "montage", format: "vertical", video: "videos/ibm.mp4", apercu: "apercus/ibm.mp4" },
    { titre: "Fassi7", client: "Publicité, cours d'allemand", role: "Vertical 9:16", style: "montage", format: "vertical", video: "videos/fassi.mp4", apercu: "apercus/fassi.mp4" },
    { titre: "Oasera 3D", client: "Publicité, compléments beauté", role: "Vertical 9:16", style: "produit", format: "vertical", video: "videos/oasera-3d.mp4", apercu: "apercus/oasera-3d.mp4" },
    { titre: "Shahin Digital Store", client: "Motion design 3D, produits numériques", role: "Vertical 9:16", style: "motion", format: "vertical", video: "videos/shahin.mp4", apercu: "apercus/shahin.mp4" },
    { titre: "Alma Pura", client: "Présentation de la collection, parfums", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "videos/alma-redouane.mp4", apercu: "apercus/alma-redouane.mp4" },
    { titre: "Canne Magique", client: "Publicité, canne médicale", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "videos/canne.mp4", apercu: "apercus/canne.mp4" },
    { titre: "Honey Luxe", client: "Publicité, miel", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "videos/chebab.mp4", apercu: "apercus/chebab.mp4" },
    { titre: "Formation Chine", client: "Publicité, voyage et formation", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "videos/chine.mp4", apercu: "apercus/chine.mp4" },
    { titre: "Alma Pura, l'accroche", client: "Publicité, parfums", role: "Vertical 9:16", style: "produit", format: "vertical", video: "videos/alma-choc.mp4", apercu: "apercus/alma-choc.mp4" },
    { titre: "MM Clean, avant et après", client: "Publicité, nettoyage", role: "Vertical 9:16", style: "montage", format: "vertical", video: "videos/mm-clean-2.mp4", apercu: "apercus/mm-clean-2.mp4" },
    { titre: "Élégance Inox et Verre", client: "Publicité, rampes et garde-corps", role: "Vertical 9:16", style: "motion", format: "vertical", video: "videos/elegance.mp4", apercu: "apercus/elegance.mp4" },
    { titre: "Oasera Flash", client: "Publicité, compléments beauté", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "videos/oasera-flash.mp4", apercu: "apercus/oasera-flash.mp4" },
    { titre: "Abonnement Claude", client: "Publicité, abonnement IA", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "videos/cloud-claude.mp4", apercu: "apercus/cloud-claude.mp4" },
    { titre: "Elhalla", client: "Publicité, sérum", role: "Vertical 9:16", style: "produit", format: "vertical", video: "videos/elhalla.mp4", apercu: "apercus/elhalla.mp4" },
    { titre: "Formation digitale 1", client: "Publicité, formation", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "videos/formation-1.mp4", apercu: "apercus/formation-1.mp4" },
    { titre: "Formation digitale 2", client: "Publicité, formation", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "videos/formation-2.mp4", apercu: "apercus/formation-2.mp4" },
    { titre: "SwingMed", client: "Motion design, stérilisateur de biberons", role: "Vertical 9:16", style: "motion", format: "vertical", video: "videos/swingmed.mp4", apercu: "apercus/swingmed.mp4" },
    { titre: "Alma Pura, la journée", client: "Mise en scène, parfums", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "videos/alma-journee.mp4", apercu: "apercus/alma-journee.mp4" },
    { titre: "Alma Pura, les notes", client: "Publicité, parfums", role: "Vertical 9:16", style: "produit", format: "vertical", video: "videos/alma-notes.mp4", apercu: "apercus/alma-notes.mp4" },
    { titre: "Alma Pura, choisis ton parfum", client: "Publicité, parfums", role: "Vertical 9:16", style: "produit", format: "vertical", video: "videos/alma-choisis.mp4", apercu: "apercus/alma-choisis.mp4" },
    { titre: "Alma Pura, les combos", client: "Publicité, parfums", role: "Vertical 9:16", style: "produit", format: "vertical", video: "videos/alma-combo.mp4", apercu: "apercus/alma-combo.mp4" },
    { titre: "Alma Pura, teaser", client: "Publicité, parfums", role: "Vertical 9:16", style: "produit", format: "vertical", video: "videos/alma-teaser.mp4", apercu: "apercus/alma-teaser.mp4" },
    { titre: "Oasera Éditorial", client: "Publicité, compléments beauté", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "videos/oasera-creme.mp4", apercu: "apercus/oasera-creme.mp4" },
    { titre: "Shooting Agency", client: "Publicité, agence de production", role: "Vertical 9:16", style: "montage", format: "vertical", video: "videos/shooting.mp4", apercu: "apercus/shooting.mp4" },
    { titre: "Boutique Kanzi", client: "Publicité, vêtements", role: "Vertical 9:16", style: "motion", format: "vertical", video: "videos/bk-lock.mp4", apercu: "apercus/bk-lock.mp4" },
    { titre: "Atelier Meta Ads", client: "Motion design 3D, formation", role: "Vertical 9:16", style: "motion", format: "vertical", video: "videos/amine-3d.mp4", apercu: "apercus/amine-3d.mp4" },
    { titre: "Zamakan", client: "Publicité, formation", role: "Vertical 9:16", style: "motion", format: "vertical", video: "videos/dawra.mp4", apercu: "apercus/dawra.mp4" },
    { titre: "Psychologue", client: "Présentation, psychologue", role: "Vertical 9:16", style: "motion", format: "vertical", video: "videos/psy.mp4", apercu: "apercus/psy.mp4" },
    { titre: "Formation psy", client: "Motion design, formation en psychologie", role: "Vertical 9:16", style: "motion", format: "vertical", video: "videos/psy-2.mp4", apercu: "apercus/psy-2.mp4" },
    { titre: "Gâteaux Moula", client: "Publicité, formation pâtisserie", role: "Vertical 9:16", style: "motion", format: "vertical", video: "videos/gateaux.mp4", apercu: "apercus/gateaux.mp4" },
    { titre: "LuxShopverse", client: "Publicité, semelles orthopédiques", role: "Vertical 9:16", style: "produit", format: "vertical", video: "videos/kossal.mp4", apercu: "apercus/kossal.mp4" },
    { titre: "MM Clean", client: "Publicité, nettoyage", role: "Vertical 9:16", style: "montage", format: "vertical", video: "videos/mm-clean.mp4", apercu: "apercus/mm-clean.mp4" },
    { titre: "El Matine PVC", client: "Publicité, portes et fenêtres", role: "Vertical 9:16", style: "motion", format: "vertical", video: "videos/zr-matin.mp4", apercu: "apercus/zr-matin.mp4" },
    { titre: "El Matine PVC 2", client: "Publicité, portes et fenêtres", role: "Vertical 9:16", style: "motion", format: "vertical", video: "videos/zr-matine.mp4", apercu: "apercus/zr-matine.mp4" },
    { titre: "Fassi7, version 2", client: "Publicité, cours d'allemand", role: "Vertical 9:16", style: "montage", format: "vertical", video: "videos/fassi-2.mp4", apercu: "apercus/fassi-2.mp4" },
    { titre: "Souryana Design", client: "Publicité, formation de broderie", role: "Vertical 9:16", style: "montage", format: "vertical", video: "/portfolio-anis-sekhriou/souryana.mp4", apercu: "apercus/souryana.mp4" },
    { titre: "Digi Stay", client: "Face caméra, séjours et voyages", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "/portfolio-anis-sekhriou/digi-stay.mp4", apercu: "apercus/digi-stay.mp4" },
    { titre: "Orea x Medicube", client: "Publicité, cosmétique", role: "Vertical 9:16", style: "produit", format: "vertical", video: "/portfolio-anis-sekhriou/orea.mp4", apercu: "apercus/orea.mp4" },
    { titre: "Djellaba 4 couleurs", client: "Publicité, mode femme", role: "Vertical 9:16", style: "produit", format: "vertical", video: "/portfolio-anis-sekhriou/jeba.mp4", apercu: "apercus/jeba.mp4" },
    { titre: "Inmir Voyages", client: "Publicité, réveillon à Istanbul", role: "Vertical 9:16", style: "montage", format: "vertical", video: "/portfolio-anis-sekhriou/inmir.mp4", apercu: "apercus/inmir.mp4" },
    { titre: "Assala Ameublement", client: "Publicité, dressing sur mesure", role: "Vertical 9:16", style: "montage", format: "vertical", video: "/portfolio-anis-sekhriou/assala.mp4", apercu: "apercus/assala.mp4" },
    { titre: "Dr. Althea 345", client: "Publicité, beauté coréenne", role: "Vertical 9:16", style: "produit", format: "vertical", video: "/portfolio-anis-sekhriou/althea.mp4", apercu: "apercus/althea.mp4" },
    { titre: "Dalaa", client: "Face caméra, accessoires de mariée", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "/portfolio-anis-sekhriou/dalaa.mp4", apercu: "apercus/dalaa.mp4" },
    { titre: "Acacia", client: "Publicité, rideaux et décoration", role: "Vertical 9:16", style: "montage", format: "vertical", video: "/portfolio-anis-sekhriou/acacia.mp4", apercu: "apercus/acacia.mp4" },
    { titre: "Ateliers Diouls", client: "Motion design, formation pâtisserie", role: "Vertical 9:16", style: "motion", format: "vertical", video: "/portfolio-anis-sekhriou/hala.mp4", apercu: "apercus/hala.mp4" },
    { titre: "Ladies Glows", client: "Face caméra, pack cosmétique", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "/portfolio-anis-sekhriou/ladies-glows.mp4", apercu: "apercus/ladies-glows.mp4" },
    { titre: "Maison Naffisa", client: "Publicité, abayas", role: "Vertical 9:16", style: "produit", format: "vertical", video: "/portfolio-anis-sekhriou/naffisa.mp4", apercu: "apercus/naffisa.mp4" },
    { titre: "Capsules à café", client: "Publicité, produit", role: "Vertical 9:16", style: "produit", format: "vertical", video: "/portfolio-anis-sekhriou/capsules.mp4", apercu: "apercus/capsules.mp4" },
    { titre: "Extract Air", client: "Motion design, extracteur d'air", role: "Vertical 9:16", style: "motion", format: "vertical", video: "/portfolio-anis-sekhriou/extract-air.mp4", apercu: "apercus/extract-air.mp4" },
    { titre: "Daewoo DAV100A", client: "Publicité, nettoyeur haute pression", role: "Vertical 9:16", style: "produit", format: "vertical", video: "/portfolio-anis-sekhriou/daewoo.mp4", apercu: "apercus/daewoo.mp4" },
    { titre: "WeDeco", client: "Publicité, coffrets de chocolat", role: "Vertical 9:16", style: "produit", format: "vertical", video: "/portfolio-anis-sekhriou/wedeco.mp4", apercu: "apercus/wedeco.mp4" },
    { titre: "Formation en Chine", client: "Face caméra, titres derrière la personne", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "/portfolio-anis-sekhriou/chine-2.mp4", apercu: "apercus/chine-2.mp4" },
    { titre: "Digi Consult", client: "Face caméra, immigration Canada", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "/portfolio-anis-sekhriou/digi-consult.mp4", apercu: "apercus/digi-consult.mp4" },
    { titre: "Digi Stay, souvenirs", client: "Face caméra, séjours et voyages", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "/portfolio-anis-sekhriou/digi-stay-souvenirs.mp4", apercu: "apercus/digi-stay-souvenirs.mp4" },
    { titre: "Digi Stay, à la carte", client: "Face caméra, séjours et voyages", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "/portfolio-anis-sekhriou/digi-stay-carte.mp4", apercu: "apercus/digi-stay-carte.mp4" },
    { titre: "Leadix", client: "Publicité, formation en automatisation", role: "Vertical 9:16", style: "montage", format: "vertical", video: "/portfolio-anis-sekhriou/leadix.mp4", apercu: "apercus/leadix.mp4" },
    { titre: "Adverlix Agency", client: "Face caméra, agence publicitaire", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "/portfolio-anis-sekhriou/adverlix.mp4", apercu: "apercus/adverlix.mp4" },
    { titre: "Digital Creator", client: "Motion design, agence de marketing", role: "Vertical 9:16", style: "motion", format: "vertical", video: "/portfolio-anis-sekhriou/digital-creator.mp4", apercu: "apercus/digital-creator.mp4" },
    { titre: "Sparta GPS", client: "Face caméra, traceur GPS", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "/portfolio-anis-sekhriou/sparta.mp4", apercu: "apercus/sparta.mp4" },
    { titre: "Oram Agency", client: "Face caméra, agence publicitaire", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "/portfolio-anis-sekhriou/oram.mp4", apercu: "apercus/oram.mp4" },
    { titre: "Clinique Dentaire Ziane", client: "Présentation, hygiène du cabinet", role: "Vertical 9:16", style: "montage", format: "vertical", video: "/portfolio-anis-sekhriou/ziane.mp4", apercu: "apercus/ziane.mp4" },
    { titre: "Elhalla, face caméra", client: "Face caméra, sérum", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "/portfolio-anis-sekhriou/elhalla-2.mp4", apercu: "apercus/elhalla-2.mp4" },
    { titre: "BitBait", client: "Face caméra, démonstration de produit", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "/portfolio-anis-sekhriou/bitbait.mp4", apercu: "apercus/bitbait.mp4" },
    { titre: "Vilazar", client: "Face caméra, parfum", role: "Vertical 9:16", style: "ugc", format: "vertical", video: "/portfolio-anis-sekhriou/vilazar.mp4", apercu: "apercus/vilazar.mp4" },
    { titre: "Omra Mahmoud Bouzid", client: "Publicité, agence de voyage", role: "Vertical 9:16", style: "montage", format: "vertical", video: "/portfolio-anis-sekhriou/omra.mp4", apercu: "apercus/omra.mp4" },
    { titre: "Algeria Creative", client: "Motion design, agence UGC", role: "Vertical 9:16", style: "motion", format: "vertical", video: "/portfolio-anis-sekhriou/algeria-creative.mp4", apercu: "apercus/algeria-creative.mp4" },
  ],

  // Ajoute rush et montage pour afficher le comparateur.
  avantApres: { rush: "", montage: "", legende: "Glisse pour comparer le rush et le résultat final." },

  // tarif est facultatif : laisse "" pour ne rien afficher.
  // style : le genre affiché dans les projets quand on clique.
  services: [
    { nom: "Motion design", description: "Des textes, des écrans et des logos animés pour présenter une offre sans tournage.", tarif: "", style: "motion", apercu: "apercus/shahin.mp4" },
    { nom: "Publicité produit", description: "Le produit en vedette, un début qui accroche et un appel à l'action clair.", tarif: "", style: "produit", apercu: "apercus/orea.mp4" },
    { nom: "Face caméra et UGC", description: "Votre rush rythmé, sous-titré en arabe et en français, avec des images qui montrent ce qui est dit.", tarif: "", style: "ugc", apercu: "apercus/digi-stay.mp4" },
    { nom: "B-roll et sous-titres", description: "Vos lieux et vos réalisations mis en valeur, avec des images choisies et des sous-titres.", tarif: "", style: "montage", apercu: "apercus/assala.mp4" },
  ],

  methode: [
    { titre: "Brief", texte: "Vous me dites à qui s'adresse la vidéo et ce qu'elle doit provoquer." },
    { titre: "Rushes", texte: "J'écoute tout et je sélectionne les meilleurs moments." },
    { titre: "Montage", texte: "Je construis le rythme, le son, les sous-titres et les animations." },
    { titre: "Livraison", texte: "Après vos retours, vous recevez la vidéo prête à publier." },
  ],

  // Mets seulement de vrais résultats. Une liste vide [] fait disparaître son bloc.
  resultats: {
    chiffres: [],  // exemple : { valeur: "1,2 M", label: "vues sur un Reel" }
    avis: [],      // exemple : { texte: "...", auteur: "..." }
    clients: [],   // exemple : "Nom du client"
  },

  contact: {
    email: "anissekhriou2022@gmail.com",
    whatsapp: "213781417081",  // numéro international sans le + ni espaces
    instagram: "", // pseudo sans le @
  },
};
