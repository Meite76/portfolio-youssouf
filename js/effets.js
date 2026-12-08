// ==========================================================
// EFFETS — intro, header, curseur, projecteur, réseau de données
// ==========================================================
const souris = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- Écran d'intro avec compteur 0 → 100 ----
   Renvoie une promesse résolue quand le rideau se lève : main.js s'en sert
   pour lancer les compteurs et le texte animé APRÈS l'intro (sinon ils
   s'animeraient cachés derrière l'écran d'intro). */
export function preloader() {
  return new Promise((resoudre) => {
    const p = document.getElementById("preloader");
    if (!p) { document.body.classList.remove("chargement"); resoudre(); return; }
    const compteur = p.querySelector(".preloader__compteur");
    const debut = performance.now();
    const duree = 1500;

    (function compter(t) {
      const v = Math.min(100, Math.round(((t - debut) / duree) * 100));
      if (compteur) compteur.textContent = String(v).padStart(3, "0");
      if (v < 100) requestAnimationFrame(compter);
    })(debut);

    let fini = false;
    const finir = () => {
      if (fini) return;
      fini = true;
      setTimeout(() => {
        p.classList.add("fini");
        document.body.classList.remove("chargement");
        resoudre();
        setTimeout(() => p.remove(), 1100);
      }, Math.max(0, duree + 200 - (performance.now() - debut)));
    };
    if (document.readyState === "complete") finir(); else window.addEventListener("load", finir);
    setTimeout(finir, 4000);
  });
}

/* ---- Barre de progression kente ---- */
export function progression() {
  const barre = document.getElementById("progression");
  if (!barre) return;
  const maj = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    barre.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener("scroll", maj, { passive: true });
  addEventListener("resize", maj);
  maj();
}

/* ---- Header : se cache en descendant, revient en remontant ---- */
export function headerAuto() {
  const header = document.getElementById("header");
  if (!header) return;
  let dernier = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY;
    header.classList.toggle("cache", y > dernier && y > 300 && !document.body.classList.contains("menu-ouvert"));
    dernier = y;
  }, { passive: true });
}

/* ---- Navigation : pastille glissante + lien actif + menu mobile ---- */
export function navigation() {
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  if (!nav || !burger) return;
  const indic = nav.querySelector(".nav__indicateur");
  const liens = [...nav.querySelectorAll(".nav__lien")];

  const placer = (lien) => {
    if (!indic) return;
    if (!lien) { indic.style.opacity = 0; return; }
    indic.style.opacity = 1;
    indic.style.width = `${lien.offsetWidth}px`;
    indic.style.transform = `translateX(${lien.offsetLeft}px)`;
  };
  let actif = null;
  liens.forEach((l) => {
    l.addEventListener("mouseenter", () => placer(l));
    l.addEventListener("mouseleave", () => placer(actif));
  });
  addEventListener("resize", () => placer(actif));

  const obs = new IntersectionObserver((entrees) => {
    entrees.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      actif = liens.find((l) => l.getAttribute("href") === `#${target.id}`) || null;
      liens.forEach((l) => l.classList.toggle("actif", l === actif));
      placer(actif);
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => obs.observe(s));

  const fermer = () => {
    nav.classList.remove("ouverte");
    burger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-ouvert");
    document.body.style.overflow = "";
  };
  burger.addEventListener("click", () => {
    const ouvert = nav.classList.toggle("ouverte");
    burger.setAttribute("aria-expanded", String(ouvert));
    document.body.classList.toggle("menu-ouvert", ouvert);
    document.body.style.overflow = ouvert ? "hidden" : "";
  });
  liens.forEach((l) => l.addEventListener("click", fermer));
  addEventListener("keydown", (e) => e.key === "Escape" && fermer());
}

/* ---- Effet projecteur : les cartes s'éclairent autour de la souris ---- */
export function projecteur() {
  if (!souris || reduit) return;
  document.querySelectorAll(".zone-projecteur").forEach((zone) => {
    zone.addEventListener("pointermove", (e) => {
      zone.querySelectorAll(".carte").forEach((c) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--x", `${e.clientX - r.left}px`);
        c.style.setProperty("--y", `${e.clientY - r.top}px`);
      });
    });
  });
}

/* ---- Curseur personnalisé ---- */
export function curseur() {
  if (!souris || reduit) return;
  const point = Object.assign(document.createElement("div"), { className: "curseur" });
  const anneau = Object.assign(document.createElement("div"), { className: "curseur-anneau" });
  anneau.textContent = "Voir";
  document.body.append(point, anneau);
  // caché tant que la souris n'a pas bougé (sinon il apparaît dans le coin en haut à gauche)
  document.body.classList.add("curseur-actif", "curseur-cache");

  let x = innerWidth / 2, y = innerHeight / 2, ax = x, ay = y;
  addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    point.style.transform = `translate(${x}px, ${y}px)`;
    document.body.classList.remove("curseur-cache");
  });
  (function suivre() {
    ax += (x - ax) * 0.16; ay += (y - ay) * 0.16;
    anneau.style.transform = `translate(${ax}px, ${ay}px)`;
    requestAnimationFrame(suivre);
  })();

  document.addEventListener("pointerover", (e) => {
    const surProjet = !!e.target.closest(".projet");
    anneau.classList.toggle("voir", surProjet);
    anneau.classList.toggle("survol", !surProjet && !!e.target.closest("a, button, .role, .outil, .certif"));
  });
  addEventListener("pointerdown", () => anneau.classList.add("clic"));
  addEventListener("pointerup", () => anneau.classList.remove("clic"));
  document.documentElement.addEventListener("mouseleave", () => document.body.classList.add("curseur-cache"));
}

/* ---- Boutons magnétiques ---- */
export function boutonsMagnetiques() {
  if (!souris || reduit) return;
  document.querySelectorAll(".btn").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.setProperty("--bx", `${(e.clientX - r.left - r.width / 2) * 0.25}px`);
      b.style.setProperty("--by", `${(e.clientY - r.top - r.height / 2) * 0.35}px`);
    });
    b.addEventListener("pointerleave", () => { b.style.setProperty("--bx", "0px"); b.style.setProperty("--by", "0px"); });
  });
}

/* ---- Réseau de données vivant (canvas du hero) ---- */
export function reseauDonnees() {
  const canvas = document.getElementById("reseau");
  if (!canvas || reduit) return;
  const ctx = canvas.getContext("2d");
  const hero = canvas.closest(".hero");
  const m = { x: -9999, y: -9999 };
  let w, h, pts = [], actif = true;

  function dimensionner() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const nb = Math.round(Math.min(95, (w * h) / 14000));
    pts = Array.from({ length: nb }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.6,
      chaud: Math.random() < 0.18,
    }));
  }

  hero.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    m.x = e.clientX - r.left; m.y = e.clientY - r.top;
  });
  hero.addEventListener("pointerleave", () => { m.x = m.y = -9999; });

  function dessiner() {
    if (!actif) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
      if (d < 120 && d > 0) { p.x += (dx / d) * 0.9; p.y += (dy / d) * 0.9; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.chaud ? "rgba(254,188,46,.9)" : "rgba(61,255,138,.75)";
      ctx.fill();
    }
    ctx.lineWidth = 0.6;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < 125) {
          ctx.strokeStyle = `rgba(61,255,138,${(1 - d / 125) * 0.28})`;
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
        }
      }
      const ds = Math.hypot(pts[i].x - m.x, pts[i].y - m.y);
      if (ds < 180) {
        ctx.strokeStyle = `rgba(157,255,194,${(1 - ds / 180) * 0.55})`;
        ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(m.x, m.y); ctx.stroke();
      }
    }
    requestAnimationFrame(dessiner);
  }

  new IntersectionObserver(([e]) => {
    const avant = actif;
    actif = e.isIntersecting;
    if (actif && !avant) requestAnimationFrame(dessiner);
  }).observe(canvas);

  let minuteur;
  addEventListener("resize", () => { clearTimeout(minuteur); minuteur = setTimeout(dimensionner, 200); });
  dimensionner();
  requestAnimationFrame(dessiner);
}

/* ---- Copier l'e-mail en un clic ---- */
export function copierEmail() {
  const toast = document.getElementById("toast");
  if (!toast) return;
  let minuteur;
  document.querySelectorAll("[data-copier]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copier);
        toast.textContent = "✓ E-mail copié !";
      } catch {
        toast.textContent = btn.dataset.copier;
      }
      toast.classList.add("visible");
      clearTimeout(minuteur);   // plusieurs clics rapides : le toast reste affiché 2,2 s après le dernier
      minuteur = setTimeout(() => toast.classList.remove("visible"), 2200);
    });
  });
}
