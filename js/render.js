// ==========================================================
// RENDER — transforme contenu.js en HTML
// ==========================================================
import { projets, experiences, competences, bandeau, certifications } from "./contenu.js";

const vide = (v) => !v || v === "TODO";

export const nomsCategories = {
  "bi": "Business Intelligence",
  "data-science": "Data Science",
  "data-eng": "Data Engineering",
  "ia": "Intelligence Artificielle",
  "dev": "Développement",
};

/* ---- Projets ---- */
export function afficherProjets() {
  const grille = document.getElementById("grille-projets");
  if (!grille) return;

  grille.innerHTML = projets.map((p, i) => `
    <article class="projet carte revele" data-categorie="${p.categorie}" style="--delai:${i % 2}; --c:${p.couleur || "#3DFF8A"}">
      <div class="projet__visuel ${p.image ? "" : "projet__visuel--vide"}">
        ${p.image ? `<img src="${p.image}" alt="Aperçu du projet ${p.titre}" loading="lazy">` : `<span class="projet__emoji" aria-hidden="true">${p.emoji || "◆"}</span>`}
        <span class="projet__statut projet__statut--${p.statut}">${p.statutTexte}</span>
      </div>
      <div class="projet__corps">
        <span class="projet__cat">${nomsCategories[p.categorie] || p.categorie}</span>
        <h3 class="projet__titre">${p.titre}</h3>
        <p class="projet__resume">${p.resume}</p>
        ${vide(p.resultat) ? "" : `<p class="projet__resultat">${p.resultat}</p>`}
        <div class="projet__technos">${p.technos.map((t) => `<span class="badge">${t}</span>`).join("")}</div>
        ${(p.github || p.demo) ? `
          <div class="projet__liens">
            ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener">Code source ↗</a>` : ""}
            ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">Démo en ligne ↗</a>` : ""}
          </div>` : ""}
      </div>
    </article>`).join("");
}

/* ---- Expériences ---- */
export function afficherExperiences() {
  const liste = document.getElementById("liste-experiences");
  if (!liste) return;

  liste.innerHTML = experiences.map((e, i) => `
    <article class="poste carte revele" style="--delai:${i % 2}">
      <span class="poste__point" aria-hidden="true"></span>
      <div class="poste__haut">
        <div>
          <h3 class="poste__titre">${e.poste}</h3>
          <span class="poste__entreprise">${e.entreprise}${vide(e.lieu) ? "" : ` · ${e.lieu}`}</span>
        </div>
        ${vide(e.date) ? "" : `<span class="poste__date">${e.date}</span>`}
      </div>
      ${e.realisations.length ? `<ul class="poste__liste">${e.realisations.map((r) => `<li>${r}</li>`).join("")}</ul>` : ""}
      ${e.technos.length ? `<div class="poste__technos">${e.technos.map((t) => `<span class="badge">${t}</span>`).join("")}</div>` : ""}
    </article>`).join("");
}

/* ---- Compétences (bento) + bandeau ---- */
export function afficherCompetences() {
  const bento = document.getElementById("bento-competences");
  if (bento) {
    bento.innerHTML = competences.map((c, i) => `
      <div class="case carte revele case--${c.taille}" style="--delai:${i % 3}">
        <div class="case__haut">
          <span class="case__icone" aria-hidden="true">${c.icone}</span>
          <div><h3 class="case__titre">${c.titre}</h3><span class="case__sous">${c.sous}</span></div>
        </div>
        <div class="case__outils">${c.outils.map((o) => `<span class="outil">${o}</span>`).join("")}</div>
      </div>`).join("");
  }

  const piste = document.getElementById("piste-bandeau");
  if (piste) {
    const elements = bandeau.map((t) => `<span>${t}</span>`).join("");
    piste.innerHTML = elements + elements;   // doublé pour une boucle sans coupure
  }
}

/* ---- Certifications (cliquables : le certificat s'ouvre en grand) ---- */
export function afficherCertifications() {
  const liste = document.getElementById("liste-certifs");
  if (!liste) return;
  const initiales = { datacamp: "DC", aws: "AWS" };

  liste.innerHTML = certifications.map((c, i) => {
    const details = [c.organisme, c.type === "cours" ? "Attestation de cours" : "", c.date].filter(Boolean).join(" · ");
    const contenu = `
        <span class="certif__logo certif__logo--${c.logo}">${initiales[c.logo] || "◆"}</span>
        <span><span class="certif__nom">${c.nom}</span><br><span class="certif__org">${details}</span></span>
        <span class="certif__fleche" aria-hidden="true">${c.image ? "Voir" : "↗"}</span>`;
    if (c.image) return `<button type="button" class="certif certif--image" data-index="${i}">${contenu}</button>`;
    if (c.lien) return `<a class="certif" href="${c.lien}" target="_blank" rel="noopener">${contenu}</a>`;
    return `<div class="certif">${contenu}</div>`;
  }).join("");

  // Fenêtre qui affiche le certificat en grand
  const fenetre = document.createElement("dialog");
  fenetre.className = "visionneuse";
  fenetre.innerHTML = `
    <button type="button" class="visionneuse__fermer" aria-label="Fermer">✕</button>
    <img class="visionneuse__img" alt="">
    <p class="visionneuse__legende"></p>`;
  document.body.append(fenetre);
  const img = fenetre.querySelector(".visionneuse__img");
  const legende = fenetre.querySelector(".visionneuse__legende");

  liste.querySelectorAll(".certif--image").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = certifications[Number(btn.dataset.index)];
      img.src = c.image;
      img.alt = `Certificat ${c.nom} — ${c.organisme}`;
      legende.textContent = [c.nom, c.organisme, c.date, c.id ? `N° ${c.id}` : ""].filter(Boolean).join(" · ");
      fenetre.showModal();
    });
  });
  fenetre.querySelector(".visionneuse__fermer").addEventListener("click", () => fenetre.close());
  fenetre.addEventListener("click", (e) => { if (e.target === fenetre) fenetre.close(); });   // clic à côté = fermer
}
