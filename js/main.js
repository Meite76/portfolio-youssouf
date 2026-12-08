// ==========================================================
// MAIN — point d'entrée du site
// ==========================================================
import { afficherExperiences, afficherCompetences } from "./render.js";
import { initFiltres } from "./filtres.js";
import { readmeAnime, afficherCasProjets, constellation, afficherBadges, terminalContact } from "./sections.js";
import { lettresNom, machineAEcrire, haloSouris, compteurs, revelerAuScroll, dechiffrer, sceauMystere, timeline } from "./animations.js";
import { preloader, progression, headerAuto, navigation, projecteur, curseur, boutonsMagnetiques, reseauDonnees, copierEmail } from "./effets.js";

// 1. On génère le contenu à partir de contenu.js
afficherCasProjets();
afficherExperiences();
afficherCompetences();
afficherBadges();
constellation();
initFiltres();
readmeAnime();
terminalContact();

// 2. Intro, navigation et effets
const introTerminee = preloader();
lettresNom();
navigation();
headerAuto();
progression();
reseauDonnees();
haloSouris();
projecteur();
curseur();
boutonsMagnetiques();
copierEmail();

// 3. Animations au défilement (dechiffrer avant revelerAuScroll)
dechiffrer();
sceauMystere();
timeline();
revelerAuScroll();

// Le texte animé et les compteurs du hero démarrent après l'intro, pour qu'on les voie
introTerminee.then(() => {
  machineAEcrire();
  compteurs();
});

// Année automatique dans le pied de page
const annee = document.getElementById("annee");
if (annee) annee.textContent = new Date().getFullYear();
