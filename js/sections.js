// ==========================================================
// SECTIONS — README, études de cas, constellation, badges, terminal
// ==========================================================
import { projets, competences, certifications } from "./contenu.js";
import { nomsCategories } from "./render.js";

const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const souris = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const vide = (v) => !v || v === "TODO";
const PALETTE = ["#3DFF8A", "#FEBC2E", "#82AAFF", "#C792EA"];

/* Déclenche une fonction une seule fois quand l'élément arrive à l'écran */
function quandVisible(el, fn, seuil = 0.25) {
  if (!el) return;
  const obs = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { obs.disconnect(); fn(); }
  }, { threshold: seuil });
  obs.observe(el);
}

/* ---------------------------------------------------------
   1. À PROPOS — le README s'écrit ligne par ligne
   --------------------------------------------------------- */
export function readmeAnime() {
  const zone = document.getElementById("readme");
  if (!zone || reduit) return;
  zone.classList.add("readme--anime");
  quandVisible(zone, () => {
    zone.querySelectorAll(".md-ligne").forEach((l, i) => {
      setTimeout(() => l.classList.add("ecrite"), 120 * i);
    });
  }, 0.2);
}

/* ---------------------------------------------------------
   2. PROJETS — études de cas en zigzag
   --------------------------------------------------------- */
export function afficherCasProjets() {
  const grille = document.getElementById("grille-projets");
  if (!grille) return;

  grille.innerHTML = projets.map((p, i) => {
    const visuel = p.image
      ? `<img src="${p.image}" alt="Aperçu du projet ${p.titre}" loading="lazy">`
      : `<div class="cas-projet__affiche" aria-hidden="true">
           <span class="cas-projet__emoji">${p.emoji || "◆"}</span>
           <code>${p.technos.slice(0, 4).map((t) => `import ${t.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`).join("<br>")}</code>
         </div>`;
    return `
    <article class="cas-projet projet revele ${i % 2 ? "cas-projet--inverse" : ""}" data-categorie="${p.categorie}" style="--c:${p.couleur || "#3DFF8A"}">
      <div class="cas-projet__visuel carte">
        ${visuel}
        <span class="projet__statut projet__statut--${p.statut}">${p.statutTexte}</span>
      </div>
      <div class="cas-projet__texte">
        <span class="cas-projet__num">${String(i + 1).padStart(2, "0")} · ${nomsCategories[p.categorie] || p.categorie}</span>
        <h3 class="cas-projet__titre">${p.titre}</h3>
        <p class="cas-projet__resume">${p.resume}</p>
        ${vide(p.resultat) ? "" : `<p class="projet__resultat">${p.resultat}</p>`}
        <div class="projet__technos">${p.technos.map((t) => `<span class="badge">${t}</span>`).join("")}</div>
        ${p.github || p.demo ? `<div class="projet__liens">
          ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener">&gt; code_source() ↗</a>` : ""}
          ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">&gt; demo() ↗</a>` : ""}
        </div>` : ""}
      </div>
    </article>`;
  }).join("");

  // On n'affiche que les 4 premiers ; le bouton (ou un filtre) déplie le reste
  const bouton = document.getElementById("plus-projets");
  if (projets.length > 4 && bouton) {
    grille.classList.add("cas--replie");
    bouton.hidden = false;
    bouton.textContent = `> afficher_les_${projets.length}_projets()`;
    const deplier = () => { grille.classList.remove("cas--replie"); bouton.hidden = true; };
    bouton.addEventListener("click", deplier);
    document.getElementById("filtres")?.addEventListener("click", (e) => { if (e.target.closest(".filtre")) deplier(); });
  }

  // Le visuel s'incline légèrement en suivant la souris
  if (souris && !reduit) {
    grille.querySelectorAll(".cas-projet__visuel").forEach((v) => {
      v.addEventListener("pointermove", (e) => {
        const r = v.getBoundingClientRect();
        v.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
        v.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 8}deg`);
      });
      v.addEventListener("pointerleave", () => { v.style.setProperty("--rx", "0deg"); v.style.setProperty("--ry", "0deg"); });
    });
  }
}

/* ---------------------------------------------------------
   3. COMPÉTENCES — constellation interactive
   --------------------------------------------------------- */
export function constellation() {
  const zone = document.getElementById("constellation");
  const liste = document.getElementById("competences-liste");
  if (!zone) return;

  // Version liste (affichée sur mobile)
  if (liste) {
    liste.innerHTML = competences.map((c, i) => `
      <div class="comp-carte" style="--c:${PALETTE[i % 4]}">
        <div class="comp-carte__titre"><span>${c.titre}</span><small>${c.sous}</small></div>
        <div class="case__outils">${c.outils.map((o) => `<span class="outil">${o}</span>`).join("")}</div>
      </div>`).join("");
  }

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.classList.add("constellation__liens");
  svg.setAttribute("aria-hidden", "true");
  const hub = document.createElement("div");
  hub.className = "constellation__centre";
  hub.innerHTML = `<span class="constellation__moi">youssouf.stack</span><strong class="constellation__actif"></strong><small class="constellation__sous"></small>`;
  const couche = document.createElement("div");
  couche.className = "constellation__outils";
  zone.append(svg, hub, couche);

  const noeuds = competences.map((c, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "constellation__noeud";
    b.style.setProperty("--c", PALETTE[i % 4]);
    b.textContent = c.titre;
    b.setAttribute("aria-pressed", "false");
    zone.append(b);
    return b;
  });

  let actif = 0, W = 0, H = 0, positions = [];

  function placer() {
    W = zone.clientWidth; H = zone.clientHeight;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const rx = W / 2 - 160, ry = H / 2 - 46;
    positions = noeuds.map((b, i) => {
      const a = (i / noeuds.length) * Math.PI * 2 - Math.PI / 2;
      const x = W / 2 + Math.cos(a) * rx, y = H / 2 + Math.sin(a) * ry;
      b.style.left = `${x}px`; b.style.top = `${y}px`;
      return { x, y };
    });
    activer(actif, false);
  }

  function ligne(x1, y1, x2, y2, cls, couleur) {
    const l = document.createElementNS(ns, "line");
    l.setAttribute("x1", x1); l.setAttribute("y1", y1); l.setAttribute("x2", x2); l.setAttribute("y2", y2);
    l.setAttribute("class", cls);
    if (couleur) l.style.stroke = couleur;
    svg.append(l);
  }

  function activer(i, anime = true) {
    actif = i;
    const c = competences[i], couleur = PALETTE[i % 4];
    noeuds.forEach((b, j) => { b.classList.toggle("actif", j === i); b.setAttribute("aria-pressed", String(j === i)); });
    zone.style.setProperty("--actif", couleur);
    hub.querySelector(".constellation__actif").textContent = c.titre;
    hub.querySelector(".constellation__sous").textContent = c.sous;

    svg.innerHTML = "";
    const cx = W / 2, cy = H / 2;
    positions.forEach((p, j) => ligne(cx, cy, p.x, p.y, j === i ? "lien lien--actif" : "lien", j === i ? couleur : null));

    couche.innerHTML = "";
    const n = c.outils.length;
    const rx = Math.min(250, W * 0.24), ry = Math.min(150, H * 0.26);
    c.outils.forEach((o, k) => {
      const a = (k / n) * Math.PI * 2 + Math.PI / n;
      const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
      ligne(cx, cy, x, y, "lien lien--outil", couleur);
      const s = document.createElement("span");
      s.className = "constellation__outil";
      s.textContent = o;
      s.style.left = `${x}px`; s.style.top = `${y}px`;
      s.style.setProperty("--d", anime ? `${k * 70}ms` : "0ms");
      s.style.setProperty("--f", `${3 + (k % 3)}s`);
      couche.append(s);
    });
  }

  noeuds.forEach((b, i) => {
    b.addEventListener("click", () => { activer(i); pause = Date.now() + 10000; });
    b.addEventListener("mouseenter", () => { if (souris) { activer(i); pause = Date.now() + 10000; } });
  });

  // Défilement automatique des catégories tant que personne n'interagit
  let pause = 0, visible = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(zone);
  if (!reduit) setInterval(() => {
    if (visible && Date.now() > pause && !zone.matches(":hover")) activer((actif + 1) % noeuds.length);
  }, 3200);

  let minuteur;
  addEventListener("resize", () => { clearTimeout(minuteur); minuteur = setTimeout(placer, 150); });
  placer();
}

/* ---------------------------------------------------------
   4. DISTINCTIONS — grille de badges + visionneuse
   --------------------------------------------------------- */
export function afficherBadges() {
  const grille = document.getElementById("liste-certifs");
  const autres = document.getElementById("certifs-autres");
  if (!grille) return;
  const avecImage = certifications.filter((c) => c.image);
  const sansImage = certifications.filter((c) => !c.image);

  grille.innerHTML = avecImage.map((c, i) => `
    <button type="button" class="badge-cert" data-index="${certifications.indexOf(c)}" style="--delai:${i}">
      <span class="badge-cert__img"><img src="${c.image}" alt="" loading="lazy"></span>
      <span class="badge-cert__corps">
        <span class="badge-cert__type">${c.type === "cours" ? "Attestation de cours" : "Certification"}</span>
        <span class="badge-cert__nom">${c.nom}</span>
        <span class="badge-cert__org">${c.organisme}${c.date ? " · " + c.date : ""}</span>
      </span>
      <span class="badge-cert__voir">voir ↗</span>
    </button>`).join("");

  if (autres) autres.innerHTML = sansImage.length
    ? `<span class="badges__label">$ en_attente :</span>` + sansImage.map((c) => `<span class="badge">${c.nom} · ${c.organisme}</span>`).join("")
    : "";

  // Visionneuse
  const fenetre = document.createElement("dialog");
  fenetre.className = "visionneuse";
  fenetre.innerHTML = `<button type="button" class="visionneuse__fermer" aria-label="Fermer">✕</button><img class="visionneuse__img" alt=""><p class="visionneuse__legende"></p>`;
  document.body.append(fenetre);
  const img = fenetre.querySelector(".visionneuse__img");
  const legende = fenetre.querySelector(".visionneuse__legende");
  grille.querySelectorAll(".badge-cert").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = certifications[Number(btn.dataset.index)];
      img.src = c.image;
      img.alt = `Certificat ${c.nom} — ${c.organisme}`;
      legende.textContent = [c.nom, c.organisme, c.date, c.id ? `N° ${c.id}` : ""].filter(Boolean).join(" · ");
      fenetre.showModal();
    });
    if (souris && !reduit) {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
        btn.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`);
        btn.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 12}deg`);
      });
      btn.addEventListener("pointerleave", () => { btn.style.setProperty("--rx", "0deg"); btn.style.setProperty("--ry", "0deg"); });
    }
  });
  fenetre.querySelector(".visionneuse__fermer").addEventListener("click", () => fenetre.close());
  fenetre.addEventListener("click", (e) => { if (e.target === fenetre) fenetre.close(); });
}

/* ---------------------------------------------------------
   5. CONTACT — un vrai petit terminal
   --------------------------------------------------------- */
const LIENS = {
  email: { texte: "ymeite76@gmail.com", href: "mailto:ymeite76@gmail.com", copie: "ymeite76@gmail.com" },
  ecole: { texte: "youssouf.meite24@inphb.ci", href: "mailto:youssouf.meite24@inphb.ci", copie: "youssouf.meite24@inphb.ci" },
  linkedin: { texte: "linkedin.com/in/youssouf-meite-aab2031a8", href: "https://www.linkedin.com/in/youssouf-meite-aab2031a8" },
  github: { texte: "github.com/Meite76", href: "https://github.com/Meite76" },
  cv: { texte: "CV_Meite_Youssouf.pdf", href: "assets/cv/CV_Meite_Youssouf.pdf", telecharger: true },
};

export function terminalContact() {
  const corps = document.getElementById("terminal-corps");
  const form = document.getElementById("terminal-form");
  const champ = document.getElementById("terminal-input");
  if (!corps || !form || !champ) return;
  const historique = []; let position = 0;

  const ecrireLigne = (classe = "") => {
    const l = document.createElement("div");
    l.className = "terminal__ligne " + classe;
    corps.append(l);
    corps.scrollTop = corps.scrollHeight;
    return l;
  };
  const invite = (cmd) => {
    const l = ecrireLigne();
    l.innerHTML = `<span class="t-vert">➜</span> <span class="t-bleu">~</span> `;
    l.append(document.createTextNode(cmd));
    return l;
  };
  const sortieTexte = (t, classe = "t-sortie") => { ecrireLigne(classe).textContent = t; };
  const sortieLien = (cle) => {
    const L = LIENS[cle], l = ecrireLigne("t-sortie");
    const a = document.createElement("a");
    a.href = L.href; a.textContent = L.texte;
    if (L.href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
    if (L.telecharger) a.setAttribute("download", "");
    l.append(a);
    if (L.copie) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "t-copier"; b.textContent = "[copier]";
      b.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(L.copie); b.textContent = "[copié ✓]"; }
        catch { b.textContent = "[sélectionne le texte]"; }
      });
      l.append(" ", b);
    }
  };

  const commandes = {
    help: () => {
      sortieTexte("Commandes disponibles :");
      [["whoami", "qui suis-je"], ["email", "mon e-mail"], ["ecole", "mon e-mail INP-HB"], ["linkedin", "mon profil LinkedIn"],
       ["github", "mes dépôts"], ["cv", "télécharger mon CV"], ["dispo", "ma disponibilité"], ["clear", "effacer l'écran"]]
        .forEach(([c, d]) => sortieTexte(`  ${c.padEnd(10, " ")} ${d}`, "t-pale"));
    },
    whoami: () => sortieTexte("Youssouf Meite — Data Scientist · Data Engineer · AI Engineer · Enseignant digital · Abidjan"),
    dispo: () => sortieTexte("● Disponible — ouvert à toutes les opportunités", "t-vert"),
    email: () => sortieLien("email"), ecole: () => sortieLien("ecole"), linkedin: () => sortieLien("linkedin"),
    github: () => sortieLien("github"), cv: () => sortieLien("cv"),
    clear: () => { corps.innerHTML = ""; },
  };
  const alias = { "contact --email": "email", "contact --linkedin": "linkedin", "contact --github": "github", "contact": "help", "aide": "help" };

  function executer(brut) {
    const cmd = brut.trim().toLowerCase();
    if (!cmd) return;
    invite(brut.trim());
    const nom = alias[cmd] || cmd;
    if (commandes[nom]) commandes[nom]();
    else sortieTexte(`commande introuvable : ${cmd} — tape help`, "t-erreur");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = champ.value;
    if (v.trim()) { historique.push(v); position = historique.length; }
    executer(v);
    champ.value = "";
  });
  champ.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && position > 0) { position--; champ.value = historique[position]; e.preventDefault(); }
    if (e.key === "ArrowDown") { position = Math.min(historique.length, position + 1); champ.value = historique[position] || ""; e.preventDefault(); }
  });
  document.querySelectorAll("[data-commande]").forEach((b) => b.addEventListener("click", () => executer(b.dataset.commande)));
  corps.addEventListener("click", () => { if (!getSelection().toString()) champ.focus({ preventScroll: true }); });

  // Démonstration automatique : les commandes se tapent toutes seules
  async function taper(cmd) {
    const l = invite("");
    for (const ch of cmd) { l.append(ch); await new Promise((r) => setTimeout(r, 45)); }
    const nom = alias[cmd] || cmd;
    commandes[nom]?.();
    await new Promise((r) => setTimeout(r, 350));
  }
  quandVisible(corps, async () => {
    if (reduit) { ["contact --email", "contact --linkedin", "contact --github"].forEach(executer); return; }
    for (const c of ["contact --email", "contact --linkedin", "contact --github"]) await taper(c);
    sortieTexte("Astuce : tape help pour voir toutes les commandes.", "t-pale");
  }, 0.4);
}
