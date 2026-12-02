/* =====================================================================
   WEB.JS — funcionament del web. No cal tocar-lo.
   · Omple les dades de js/configuracio.js (data, temps, llengües…).
   · Botons «Llum forta» i «Lletra gran» (es recorden en aquest mòbil).
   · Menú del mòbil.
   · Marcar aturades com a fetes (només en aquest mòbil).
   ===================================================================== */
{
  const C = (typeof RUTA === "object" && RUTA) ? RUTA : {};
  const CLAU_PREF = "p5s-preferencies";
  const CLAU_FETES = "p5s-fetes";

  // Memòria del navegador: pot no existir o fallar; el web funciona igual.
  const llegeix = (clau, perDefecte) => {
    try { const v = JSON.parse(localStorage.getItem(clau)); return v ?? perDefecte; }
    catch (e) { return perDefecte; }
  };
  const desa = (clau, valor) => {
    try { localStorage.setItem(clau, JSON.stringify(valor)); } catch (e) { /* res */ }
  };

  // Llegeix «aturades.vista.temps» dins la configuració
  const valor = (cami) => cami.split(".").reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), C);

  // ---------------------------------------------- 1. Dades de la configuració
  for (const el of document.querySelectorAll("[data-c]")) {
    const v = valor(el.dataset.c);
    if (typeof v === "string" && v.trim() !== "") el.textContent = v;
  }
  // Blocs que només surten si tenen text (avís general i notes del professorat)
  for (const el of document.querySelectorAll("[data-opcional]")) {
    const v = valor(el.dataset.opcional);
    const desti = el.querySelector("[data-text]") || el;
    if (typeof v === "string" && v.trim() !== "") { desti.textContent = v; el.hidden = false; }
    else el.hidden = true;
  }

  // ---------------------------------------------- 2. Llum forta i lletra gran
  const arrel = document.documentElement;
  const pref = llegeix(CLAU_PREF, {});
  const lligaBoto = (id, classe) => {
    const b = document.getElementById(id);
    if (!b) return;
    b.setAttribute("aria-pressed", arrel.classList.contains(classe) ? "true" : "false");
    b.addEventListener("click", () => {
      const actiu = arrel.classList.toggle(classe);
      b.setAttribute("aria-pressed", actiu ? "true" : "false");
      pref[classe] = actiu;
      desa(CLAU_PREF, pref);
    });
  };
  lligaBoto("b-sol", "sol");
  lligaBoto("b-lletra", "gran");

  // ---------------------------------------------- 3. Menú del mòbil
  const bMenu = document.getElementById("b-menu");
  const menu = document.getElementById("menu");
  if (bMenu && menu) {
    const tanca = () => { menu.classList.remove("obert"); bMenu.setAttribute("aria-expanded", "false"); };
    bMenu.addEventListener("click", () => {
      const obert = menu.classList.toggle("obert");
      bMenu.setAttribute("aria-expanded", obert ? "true" : "false");
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("obert")) { tanca(); bMenu.focus(); } });
    document.addEventListener("click", (e) => { if (!menu.contains(e.target) && !bMenu.contains(e.target)) tanca(); });
    for (const a of menu.querySelectorAll("a")) a.addEventListener("click", tanca);
  }

  // ---------------------------------------------- 4. Aturades fetes
  let fetes = llegeix(CLAU_FETES, []);
  if (!Array.isArray(fetes)) fetes = [];
  const pinta = () => {
    for (const el of document.querySelectorAll("[data-estat]")) {
      el.classList.toggle("es-feta", fetes.includes(el.dataset.estat));
    }
    for (const b of document.querySelectorAll("[data-feta]")) {
      const feta = fetes.includes(b.dataset.feta);
      b.setAttribute("aria-pressed", feta ? "true" : "false");
      const t = b.querySelector("[data-text]");
      if (t) t.textContent = feta ? "Aturada feta" : "Marca l'aturada com a feta";
    }
    const r = document.getElementById("reinicia");
    if (r) r.hidden = fetes.length === 0;
  };
  for (const b of document.querySelectorAll("[data-feta]")) {
    b.addEventListener("click", () => {
      const id = b.dataset.feta;
      fetes = fetes.includes(id) ? fetes.filter((x) => x !== id) : fetes.concat(id);
      desa(CLAU_FETES, fetes);
      pinta();
    });
  }
  const reinicia = document.getElementById("reinicia");
  if (reinicia) reinicia.addEventListener("click", () => { fetes = []; desa(CLAU_FETES, fetes); pinta(); });
  pinta();
}

/* ---------------------------------------------- 5. Versió imprimible */
{
  const boto = document.getElementById("imprimeix");
  const espai = document.getElementById("amb-espai");
  if (espai) {
    const aplica = () => document.body.classList.toggle("sense-espai", !espai.checked);
    espai.addEventListener("change", aplica);
    aplica();
  }
  if (boto) {
    boto.addEventListener("click", () => {
      try { window.print(); } catch (e) { /* el navegador no ho permet: hi ha la nota d'ajuda */ }
    });
  }
}
