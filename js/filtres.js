// ==========================================================
// FILTRES — trie les projets par métier, avec une pastille qui glisse
// ==========================================================
import { projets } from "./contenu.js";
import { nomsCategories } from "./render.js";

export function initFiltres() {
  const zone = document.getElementById("filtres");
  const grille = document.getElementById("grille-projets");
  if (!zone || !grille) return;

  const categories = Object.keys(nomsCategories).filter((c) => projets.some((p) => p.categorie === c));
  const nb = (c) => projets.filter((p) => p.categorie === c).length;

  zone.innerHTML = `
    <span class="filtres__indicateur" aria-hidden="true"></span>
    <button class="filtre actif" data-filtre="tous" aria-pressed="true">Tous<span class="filtre__nb">${projets.length}</span></button>
    ${categories.map((c) => `<button class="filtre" data-filtre="${c}" aria-pressed="false">${nomsCategories[c]}<span class="filtre__nb">${nb(c)}</span></button>`).join("")}`;

  const indicateur = zone.querySelector(".filtres__indicateur");
  const placer = (btn) => {
    indicateur.style.width = `${btn.offsetWidth}px`;
    indicateur.style.height = `${btn.offsetHeight}px`;
    indicateur.style.transform = `translate(${btn.offsetLeft}px, ${btn.offsetTop}px)`;
  };

  zone.querySelectorAll(".filtre").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ancien = zone.querySelector(".filtre.actif");
      ancien?.classList.remove("actif");
      ancien?.setAttribute("aria-pressed", "false");
      btn.classList.add("actif");
      btn.setAttribute("aria-pressed", "true");
      placer(btn);

      const f = btn.dataset.filtre;
      grille.querySelectorAll(".projet").forEach((carte) => {
        const garder = f === "tous" || carte.dataset.categorie === f;
        carte.classList.toggle("masque", !garder);
        carte.classList.remove("entre");
        if (garder) { void carte.offsetWidth; carte.classList.add("entre"); }
      });
    });
  });

  const init = () => placer(zone.querySelector(".filtre.actif"));
  requestAnimationFrame(init);
  document.fonts?.ready.then(init);
  window.addEventListener("resize", init);
}
