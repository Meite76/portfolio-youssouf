// ==========================================================
// ANIMATIONS — texte, compteurs, apparitions, sceau, timeline
// ==========================================================
const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- Lettres du nom qui montent une par une ---- */
export function lettresNom() {
  if (reduit) return;
  let n = 0;
  document.querySelectorAll("[data-lettres]").forEach((el) => {
    // Les lecteurs d'écran ignorent aria-label sur un simple <span> : on nomme
    // donc le titre <h1> entier, et on cache les lettres découpées.
    const titre = el.closest("h1, h2");
    if (titre && !titre.hasAttribute("aria-label")) {
      titre.setAttribute("aria-label", titre.textContent.trim().replace(/\s+/g, " "));
    }
    el.setAttribute("aria-hidden", "true");

    const decouper = (noeud) => {
      [...noeud.childNodes].forEach((enfant) => {
        if (enfant.nodeType === Node.TEXT_NODE && enfant.parentElement.closest(".texte-degrade")) {
          // texte en dégradé : on l'anime d'un bloc pour garder un dégradé continu
          const s = document.createElement("span");
          s.className = "lettre texte-degrade";
          s.style.setProperty("--n", n + 1);
          n += 3;
          s.textContent = enfant.textContent;
          enfant.replaceWith(s);
        } else if (enfant.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          [...enfant.textContent].forEach((c) => {
            if (c === " ") { frag.append(" "); return; }
            const s = document.createElement("span");
            s.className = "lettre";
            s.style.setProperty("--n", n++);
            s.textContent = c;
            frag.append(s);
          });
          enfant.replaceWith(frag);
        } else decouper(enfant);
      });
    };
    decouper(el);
  });
}

/* ---- Texte qui s'écrit tout seul ---- */
export function machineAEcrire() {
  const el = document.getElementById("machine");
  if (!el || reduit) return;
  const mots = JSON.parse(el.dataset.mots);
  let iMot = 0, iLettre = mots[0].length, efface = true;

  function tick() {
    const mot = mots[iMot];
    iLettre += efface ? -1 : 1;
    el.textContent = mot.slice(0, iLettre);
    let pause = efface ? 40 : 80;
    if (!efface && iLettre === mot.length) { efface = true; pause = 2200; }
    else if (efface && iLettre === 0) { efface = false; iMot = (iMot + 1) % mots.length; pause = 350; }
    setTimeout(tick, pause);
  }
  setTimeout(tick, 2500);   // appelé après l'intro : on laisse le 1er mot affiché un moment
}

/* ---- Halo doré qui suit la souris dans le hero ---- */
export function haloSouris() {
  const hero = document.querySelector(".hero");
  if (!hero || reduit) return;
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
    hero.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
}

/* ---- Compteurs ---- */
export function compteurs() {
  if (reduit) return;
  const obs = new IntersectionObserver((entrees) => {
    entrees.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      obs.unobserve(target);
      const fin = Number(target.dataset.compteur);
      const debut = performance.now();
      (function frame(t) {
        const p = Math.min((t - debut) / 1600, 1);
        target.textContent = Math.max(1, Math.round(fin * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(frame); else target.textContent = fin;
      })(debut);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-compteur]").forEach((el) => obs.observe(el));
}

/* ---- Apparition au défilement ---- */
export function revelerAuScroll() {
  const obs = new IntersectionObserver((entrees) => {
    entrees.forEach(({ isIntersecting, target }) => {
      if (isIntersecting) { target.classList.add("visible"); obs.unobserve(target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".revele").forEach((el) => obs.observe(el));
}

/* ---- Titres cryptés qui se déchiffrent ---- */
export function dechiffrer() {
  const els = document.querySelectorAll("[data-dechiffre]");
  const glyphes = "◆◇◈⬖⬗△▽○●⌬⟁ΣΔΨΩ#%&01";
  const hasard = () => glyphes[Math.floor(Math.random() * glyphes.length)];
  els.forEach((el) => { el.dataset.final = el.textContent; el.setAttribute("aria-label", el.textContent); });
  if (reduit) return;

  els.forEach((el) => { el.classList.add("chiffre"); el.textContent = el.dataset.final.replace(/\S/g, hasard); });

  const animer = (el) => {
    const final = el.dataset.final;
    const duree = 1100 + final.length * 22;
    const debut = performance.now();
    (function frame(t) {
      const p = Math.min((t - debut) / duree, 1);
      const nb = Math.floor(p * final.length);
      let s = "";
      for (let i = 0; i < final.length; i++) {
        s += final[i] === " " || i < nb ? final[i] : (Math.random() < 0.35 ? hasard() : (el.textContent[i] || hasard()));
      }
      el.textContent = s;
      if (p < 1) requestAnimationFrame(frame); else { el.textContent = final; el.classList.remove("chiffre"); }
    })(debut);
  };

  const obs = new IntersectionObserver((entrees) => {
    entrees.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      obs.unobserve(target);
      setTimeout(() => animer(target), 350);
    });
  }, { threshold: 0.5 });
  els.forEach((el) => obs.observe(el));
}

/* ---- Sceau adinkra : se dessine + tourne avec le défilement ---- */
export function sceauMystere() {
  const sceau = document.getElementById("sceau");
  if (!sceau) return;
  const section = sceau.closest("section");
  new IntersectionObserver(([e], obs) => {
    if (e.isIntersecting) { sceau.classList.add("actif"); obs.disconnect(); }
  }, { threshold: 0.15 }).observe(section);
  if (reduit) return;

  let attente = false;
  window.addEventListener("scroll", () => {
    if (attente) return;
    attente = true;
    requestAnimationFrame(() => {
      const r = section.getBoundingClientRect();
      const p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
      sceau.style.setProperty("--rot-scroll", `${p * 90}deg`);
      attente = false;
    });
  }, { passive: true });
}

/* ---- Timeline : la ligne se remplit et les points s'allument ---- */
export function timeline() {
  const tl = document.querySelector(".timeline");
  if (!tl) return;
  const remplissage = tl.querySelector(".timeline__remplissage");
  const postes = tl.querySelectorAll(".poste");

  const maj = () => {
    const r = tl.getBoundingClientRect();
    const repere = window.innerHeight * 0.6;
    const p = Math.min(Math.max((repere - r.top) / r.height, 0), 1);
    remplissage.style.setProperty("--remplissage", p);
    postes.forEach((poste) => {
      poste.classList.toggle("atteint", poste.getBoundingClientRect().top + 40 < repere);
    });
  };
  window.addEventListener("scroll", maj, { passive: true });
  window.addEventListener("resize", maj);
  maj();
}
