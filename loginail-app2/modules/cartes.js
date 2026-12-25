/* ===== 01/12 (Marie) : LA CARTE DE FIDÉLITÉ « E · les ronds, en doux » (D183) et LA CARTE CADEAU « A · couleur pleine » (D182) =====
   Maquette qui fait foi : maquettes/fidelite-cadeau-0112/index.html.
   1 · Fidélité : UNE seule carte, partout la même (Réglages, fiche cliente, rendez-vous, image envoyée à la cliente) :
       carte blanche, nom du salon en Literata italique, petits ronds fins ; une visite faite = rose pâle + petit point ; le dernier = le cadeau
       (dessiné en trait fin) ; « 6 visites sur 10 » et en gris « Encore 4 avant votre cadeau : −10 € ». Plus d'étoile ✦, plus de dégradé.
       Un rond qui se remplit apparaît en douceur (0,5 s ; rien si l'iPhone demande moins d'animations).
       « Envoyer sa carte » = l'IMAGE de la carte + le texte (vouvoiement), par le menu de partage de l'iPhone.
   2 · Carte cadeau (Loginail Pro, Marie 01/12) : Réglages › Fidélité › « Carte cadeau ». Créer (montant, pour, de la part de, durée, payée par),
       numéro donné tout seul ; l'image = la carte + les conditions que la loi demande ; la vente s'écrit dans la caisse du jour (un ticket) ;
       le jour J, « Utiliser » ouvre « Encaisser » avec la carte déduite : le rendez-vous n'est pas compté une 2e fois ; le reste est gardé.
       Table Supabase « cartes_cadeaux » (serveur/sql/48-cartes-cadeaux.sql), chaque pro ne voit que les siennes.
   Pas Pro : elle voit la carte d'exemple à ses couleurs et « Activer Pro ». */
(function () {
  const st = document.createElement("style");
  st.textContent = `
#E .cf{background:#fff;border-radius:16px;padding:22px 20px 20px;text-align:center;color:#1E1C1B}
#E .cf-salon{font:500 19px/1.2 'Literata Italique',Georgia,serif;overflow-wrap:anywhere}
#E .cf-eti{font-size:12px;color:#776D64;margin-top:2px;font-weight:300}
#E .cf-rang{display:grid;grid-template-columns:repeat(var(--cf-col,5),22px);justify-content:center;gap:14px 16px;margin:18px 0 16px}
#E .cf-rang.long{gap:12px 12px}
#E .cf-p{width:22px;height:22px;border-radius:50%;border:1px solid #E4DCD5;display:grid;place-items:center;transition:background .4s,border-color .4s}
#E .cf-rang.long .cf-p{width:20px;height:20px}
#E .cf-p.ok{background:var(--v-rose,#F5E6E4);border-color:color-mix(in srgb,var(--v-acc,#B5475E) 30%,var(--v-rose,#F5E6E4))}
#E .cf-p.ok:before{content:"";width:6px;height:6px;border-radius:50%;background:var(--v-acc,#B5475E);opacity:.75}
#E .cf-p.cad{border-color:color-mix(in srgb,var(--v-acc,#B5475E) 45%,#fff)}
#E .cf-p.cad svg{width:13px;height:13px;stroke:var(--v-acc,#B5475E);fill:none;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
#E .cf-p.cad.ok:before{display:none}
#E .cf-p.pop{animation:cfDoux .5s ease-out}
@keyframes cfDoux{0%{transform:scale(.7);opacity:.3}100%{transform:scale(1);opacity:1}}
#E .cf-txt{font-size:14.5px;font-weight:400}#E .cf-txt small{display:block;font-size:12.5px;color:#776D64;font-weight:300;margin-top:3px}
#E .cf.petite{padding:16px 16px 14px}#E .cf.petite .cf-rang{margin:12px 0 10px}
#E .cf-leg{text-align:center;font-size:12.5px;color:#776D64;margin:8px 0 14px}
#E .cf-mini{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}
#E .cf-mini i{width:11px;height:11px;border-radius:50%;border:1px solid #E4DCD5;position:relative;transition:background .35s}
#E .cf-mini.serre{gap:3px;flex-wrap:nowrap}#E .cf-mini.serre i{width:9px;height:9px;flex:none}
#E .cf-mini i.ok{background:var(--v-rose,#F5E6E4);border-color:color-mix(in srgb,var(--v-acc,#B5475E) 35%,var(--v-rose,#F5E6E4))}
#E .cf-mini i.ok:after{content:"";position:absolute;inset:0;margin:auto;width:3px;height:3px;border-radius:50%;background:var(--v-acc,#B5475E)}
#E .cf-mini i.pop{animation:cfDoux .5s ease-out}
#E .cf-env{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:50px;margin-top:10px;border:0;border-radius:14px;background:var(--v-acc,#B5475E);color:#fff;font:inherit;font-size:16px;font-weight:500;cursor:pointer}
#E .cf-env svg,#E .cc-btn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex:none}
/* le rendez-vous : « Fidélité · 6 sur 10 » + petits ronds + « + 1 » */
#E .rv-fid{display:flex;align-items:center;gap:12px;background:#fff;border-radius:14px;padding:12px 14px;margin-top:12px;font-size:14.5px}
#E .rv-fid .t{flex:1;min-width:0;text-align:left}#E .rv-fid .t small{display:block;color:#776D64;font-size:12.5px}
#E .rv-fid button{flex:none;height:36px;padding:0 14px;border:0;border-radius:18px;background:var(--v-rose,#F5E6E4);color:var(--v-acc,#B5475E);font:inherit;font-weight:500;font-size:14px;cursor:pointer}
#E .ph-carte .t{flex:1;min-width:0;text-align:left}#E .ph-carte .t small{display:block;color:#776D64;font-size:12.5px}
/* ---------- la carte cadeau ---------- */
#E .cc-carte{aspect-ratio:1.586;border-radius:16px;background:var(--v-acc,#B5475E);color:#fff;padding:16px 18px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;text-align:left}
#E .cc-carte .h{display:flex;justify-content:space-between;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;opacity:.8}
#E .cc-carte .m{font:400 46px/1 'Literata Italique',Georgia,serif;margin-top:4px}
#E .cc-carte .pq{font-size:13.5px;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#E .cc-carte .b{display:flex;justify-content:space-between;align-items:flex-end;font-size:11px;gap:8px}
#E .cc-carte .b>span:last-child{opacity:.85;text-align:right;white-space:nowrap}
#E .cc-carte .b .salon{font:400 15px 'Literata Italique',Georgia,serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
#E .cc-carte .cercle{position:absolute;right:-60px;top:-60px;width:190px;height:190px;border-radius:50%;border:1px solid rgba(255,255,255,.22)}
#E .cc-carte .cercle+.cercle{right:-30px;top:-30px;width:130px;height:130px}
#E .cc-carte .us{position:absolute;inset:0;display:grid;place-items:center;background:rgba(255,255,255,.55);animation:ccFondu .3s}
#E .cc-carte .us span{border:2px solid #1E1C1B;color:#1E1C1B;padding:6px 14px;border-radius:8px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;font-size:14px;transform:rotate(-8deg);background:#fff}
@keyframes ccFondu{from{opacity:0}}
#E .cc-img{background:#fff;border-radius:16px;overflow:hidden;border:1px solid #ECE6E1}
#E .cc-img .cc-carte{border-radius:0;box-shadow:none}
#E .cc-cond{padding:10px 14px 12px;font-size:10.5px;line-height:1.45;color:#4A4440;text-align:left}#E .cc-cond b{font-weight:500;color:#1E1C1B}
#E .cc-leg{text-align:center;font-size:12.5px;color:#776D64;margin:8px 0 2px}
#E .cc-k{font-size:12.5px;color:#776D64;margin:18px 4px 7px;text-align:left}
#E .cc-bl{background:#fff;border-radius:14px;overflow:hidden;text-align:left}
#E .cc-l{display:flex;align-items:center;gap:12px;padding:11px 14px;border-top:1px solid #ECE6E1;min-height:48px;width:100%;background:none;border-left:0;border-right:0;border-bottom:0;font:inherit;color:inherit;text-align:left;cursor:pointer}
#E .cc-bl>.cc-l:first-child{border-top:0}
#E .cc-l .pc{width:44px;height:28px;border-radius:5px;background:var(--v-acc,#B5475E);flex:none}
#E .cc-l .t{flex:1;min-width:0;font-size:14.5px}#E .cc-l .t small{display:block;color:#776D64;font-size:12.5px}
#E .cc-l .e{font-weight:500;font-size:15px;white-space:nowrap}
#E .cc-l.fin{opacity:.5}
#E .cc-l .v{color:#776D64;font-size:14.5px;white-space:nowrap}
#E .cc-vide{padding:14px;font-size:13.5px;color:#776D64}
#E .cc-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:50px;border:0;border-radius:14px;background:var(--v-acc,#B5475E);color:#fff;font:inherit;font-size:16px;font-weight:500;cursor:pointer;padding:0 14px}
#E .cc-btn.clair{background:#fff;color:var(--v-acc,#B5475E)}
#E .cc-btn+.cc-btn{margin-top:8px}
#E .cc-btn[disabled]{opacity:.45}
#E .cc-puces{display:flex;flex-wrap:wrap;gap:8px;padding:12px 14px}
#E .cc-puces button{padding:7px 13px;border-radius:20px;border:1px solid #ECE6E1;background:#fff;font:inherit;font-size:14px;color:inherit;cursor:pointer}
#E .cc-puces button.on{background:var(--v-acc,#B5475E);border-color:var(--v-acc,#B5475E);color:#fff}
#E .cc-champ{display:flex;align-items:center;gap:10px;padding:12px 14px;border-top:1px solid #ECE6E1;font-size:15px}
#E .cc-champ:first-child{border-top:0}
#E .cc-champ label{width:104px;flex:none;color:#776D64;font-size:14px}
#E .cc-champ input{flex:1;border:0;font:inherit;font-size:16px;background:none;outline:none;min-width:0;padding:0;color:#1E1C1B}
#E .cc-loi{display:flex;gap:8px;align-items:flex-start;font-size:12.5px;color:#776D64;padding:10px 14px;border-top:1px solid #ECE6E1;text-align:left}
#E .cc-loi:first-child{border-top:0}
#E .cc-loi svg{stroke:var(--v-acc,#B5475E);width:16px;height:16px;margin-top:1px;flex:none;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
#E .cc-retour{display:inline-flex;align-items:center;gap:2px;border:0;background:none;color:var(--v-acc,#B5475E);font:inherit;font-size:15px;padding:4px 0;margin:0 0 4px;cursor:pointer}
#E .cc-retour svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
/* « Encaisser » : payer avec une carte cadeau */
#E .k-cc{margin-top:12px;background:#fff;border-radius:14px;overflow:hidden;text-align:left}
#E .k-cc .cc-l{cursor:pointer}
#E .k-cc-ouvre{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:12px;min-height:44px;border:1px dashed color-mix(in srgb,var(--v-acc,#B5475E) 45%,#fff);border-radius:14px;background:none;color:var(--v-acc,#B5475E);font:inherit;font-size:14.5px;cursor:pointer}
#E .k-cc-ouvre svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
#E .k-cc-a{display:flex;align-items:center;gap:10px;padding:12px 14px;font-size:14.5px}
#E .k-cc-a .t{flex:1;min-width:0}#E .k-cc-a .t small{display:block;color:#776D64;font-size:12.5px}
#E .k-cc-a b{font-weight:500;white-space:nowrap}
#E .k-cc-a button{border:0;background:none;color:#776D64;font:inherit;font-size:13px;text-decoration:underline;cursor:pointer;padding:4px}

/* ===== proposition B · Ruban (la carte est emballée comme un cadeau) ===== */
#E .cc-carte.ruban{--ac:var(--v-acc,#B5475E);aspect-ratio:1.586;border-radius:18px;color:#fff;padding:18px 20px 16px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;text-align:left;isolation:isolate;
  background:radial-gradient(120% 100% at 0% 0%,color-mix(in srgb,var(--ac) 70%,#fff) 0%,transparent 60%),linear-gradient(150deg,var(--ac) 30%,color-mix(in srgb,var(--ac) 78%,#000));
  box-shadow:0 14px 30px -14px color-mix(in srgb,var(--ac) 70%,transparent)}
#E .cc-carte.ruban .reflet{display:none}
#E .cc-carte.ruban .rv{position:absolute;top:0;bottom:0;right:20%;width:24px;z-index:-1;background:linear-gradient(90deg,rgba(255,255,255,.6),rgba(255,255,255,.97) 38%,rgba(255,255,255,.8) 62%,rgba(255,255,255,.66));box-shadow:0 0 6px rgba(0,0,0,.12)}
#E .cc-carte.ruban .noeud{position:absolute;right:calc(20% + 12px - 56px);top:6%;width:112px;height:85px;z-index:-1;filter:drop-shadow(0 3px 4px rgba(0,0,0,.18));transform-origin:50% 55%;animation:ccNoeud .7s .15s cubic-bezier(.3,1.5,.5,1) both}
@keyframes ccNoeud{from{transform:scale(.6) rotate(-8deg);opacity:0}}
#E .cc-carte.ruban .haut{display:flex;justify-content:space-between;max-width:64%}
#E .cc-carte.ruban .salon{font:500 16px/1.2 Jost,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
#E .cc-carte.ruban .n{display:none}
#E .cc-carte.ruban .m{font:300 60px/1 Jost,sans-serif;letter-spacing:-.035em;margin-top:2px}
#E .cc-carte.ruban .m span{font-size:.45em;font-weight:300;letter-spacing:0;margin-left:6px;vertical-align:.85em}
#E .cc-carte.ruban .bas{display:flex;flex-direction:column;gap:6px;max-width:68%;font:400 13px/1.3 Jost,sans-serif}
#E .cc-carte.ruban .qui b{display:block;font-weight:500;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .cc-carte.ruban small{display:block;font-size:11.5px;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .cc-carte.ruban .d{font-size:11.5px;opacity:.8;white-space:nowrap}#E .cc-carte.ruban .d small{display:inline;opacity:1;margin-right:4px}
#E .cc-l .pc{position:relative;overflow:hidden;background:linear-gradient(150deg,var(--v-acc,#B5475E) 30%,color-mix(in srgb,var(--v-acc,#B5475E) 78%,#000))}
#E .cc-l .pc:after{content:"";position:absolute;top:0;bottom:0;right:22%;width:5px;background:rgba(255,255,255,.85)}
@media (prefers-reduced-motion:reduce){#E .cc-carte.ruban .noeud{animation:none}}
@media (prefers-reduced-motion:reduce){#E .cf-p.pop,#E .cf-mini i.pop,#E .cc-carte .us{animation:none}#E .cf-p,#E .cf-mini i{transition:none}}
/* 14/12 (D283) · carte cadeau PRESTATION : choix « Un montant / Une prestation », liste des prestations, nom en grand sur la carte (sans prix) */
#E .cc-seg{position:relative;display:flex;padding:3px;border-radius:12px;background:rgba(28,43,75,.08)}
#E .cc-seg i{position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:9px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.12),0 0 0 .5px rgba(0,0,0,.04);transition:transform .32s cubic-bezier(.32,.72,0,1)}
#E .cc-seg.p i{transform:translateX(100%)}
#E .cc-seg button{position:relative;flex:1;min-height:38px;border:0;border-radius:9px;background:none;font:inherit;font-size:15px;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
#E .cc-seg button.on{font-weight:500}
#E .cc-pr{display:flex;align-items:center;gap:12px;width:100%;min-height:50px;padding:10px 14px;border:0;border-top:1px solid #ECE6E1;background:none;font:inherit;font-size:15px;color:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
#E .cc-bl>.cc-pr:first-child{border-top:0}
#E .cc-pr:active{background:rgba(28,43,75,.04)}
#E .cc-pr .o{flex:none;width:22px;height:22px;border-radius:50%;border:1.5px solid #CBD3DE;display:grid;place-items:center;transition:background .18s,border-color .18s}
#E .cc-pr .o svg{width:14px;height:14px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;opacity:0;transform:scale(.6);transition:opacity .18s,transform .22s cubic-bezier(.3,1.4,.5,1)}
#E .cc-pr.on .o{background:var(--v-acc,#1C2B4B);border-color:var(--v-acc,#1C2B4B)}
#E .cc-pr.on .o svg{opacity:1;transform:none}
#E .cc-pr .t{flex:1;min-width:0}
#E .cc-pr .e{white-space:nowrap;color:#776D64}
#E .cc-pr.on .e{color:inherit;font-weight:500}
#E .cc-carte.ruban .pm{font:300 30px/1.08 Jost,sans-serif;letter-spacing:-.02em;max-width:64%;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;margin-top:4px}
#E .cc-carte.ruban .pm.vide{opacity:.55}
#E .cc-carte.ruban .mid{display:flex;flex-direction:column}
@media (prefers-reduced-motion:reduce){#E .cc-seg i,#E .cc-pr .o,#E .cc-pr .o svg{transition:none}}`;
  document.head.appendChild(st);

  const esc2 = s => (typeof esc === "function" ? esc(s) : String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])));
  const IC = {
    cad: '<rect x="3.5" y="9" width="17" height="11.5" rx="1.5"/><path d="M12 9v11.5M3.5 13h17M12 9c-1.6-3.6-5.6-3.6-5.6-1.2S10.4 9 12 9zm0 0c1.6-3.6 5.6-3.6 5.6-1.2S13.6 9 12 9z"/>',
    env: '<path d="M4 12l16-8-6 16-2.5-6.5z"/><path d="M11.5 13.5L20 4"/>', photo: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 15.5l-5-5-9 8.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', ret: '<path d="M15 5l-7 7 7 7"/>'
  };
  const sv = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const nomSalon = () => (S.profil && S.profil.nom_salon) || ((S.site && S.site.donnees && S.site.donnees.nom) || "") || "Mon salon";
  const doux = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  const couleur = (k, d) => { try { const v = getComputedStyle(E).getPropertyValue(k).trim(); return v || d; } catch (e) { return d; } };

  /* =====================================================================================
     1 · LA CARTE DE FIDÉLITÉ
     ===================================================================================== */
  const colonnes = n => n <= 10 ? 5 : n <= 16 ? 8 : 10;
  const phrase = (fait, n, cadeau, pret) => pret ? { a: "Carte complète", b: "Votre cadeau : " + cadeau }
    : { a: `${fait} visite${fait > 1 ? "s" : ""} sur ${n}`, b: `Encore ${n - fait} avant votre cadeau : ${cadeau}` };
  /* o = { salon, n, fait, cadeau, pret, petite, pop } */
  function carteFid(o) {
    const n = Math.max(1, +o.n || 10), fait = Math.max(0, Math.min(n, +o.fait || 0)), pret = !!o.pret || fait >= n, p = phrase(fait, n, o.cadeau || "votre cadeau", pret);
    const pts = Array.from({ length: n }, (_, i) => { const der = i === n - 1; return `<i class="cf-p${i < fait ? " ok" : ""}${der ? " cad" : ""}${o.pop && i === fait - 1 && !doux() ? " pop" : ""}">${der ? sv(IC.cad) : ""}</i>`; }).join("");
    return `<div class="cf${o.petite ? " petite" : ""}"><div class="cf-salon">${esc2(o.salon || nomSalon())}</div><div class="cf-eti">Carte de fidélité</div>
      <div class="cf-rang${n > 10 ? " long" : ""}" style="--cf-col:${colonnes(n)}">${pts}</div><div class="cf-txt">${esc2(p.a)}<small>${esc2(p.b)}</small></div></div>`;
  }
  const miniFid = (fait, n, pop) => `<div class="cf-mini${n > 8 ? " serre" : ""}" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i class="${i < fait ? "ok" : ""}${pop && i === fait - 1 && !doux() ? " pop" : ""}"></i>`).join("")}</div>`;
  /* la carte d'une cliente (état de __fid, fiche.js) */
  const deCliente = (c, plus) => { const e = __fid.etat(c); return Object.assign({ salon: nomSalon(), n: e.f.n, fait: e.fait, cadeau: e.f.cadeau, pret: e.pret }, plus || {}); };
  window.__carteFid = { html: carteFid, mini: miniFid, deCliente };

  /* ---------- l'image de la carte (pour le message à la cliente) ---------- */
  async function polices() { try { await Promise.all(["500 19px 'Literata Italique'", "400 46px 'Literata Italique'", "300 12px Jost", "400 15px Jost", "500 15px Jost", "300 60px Jost", "500 16px Jost", "400 11.5px Jost"].map(f => document.fonts.load(f))); } catch (e) {} }
  const rr = (x, a, b, w, h, r) => { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };
  const coupe = (x, t, l) => { if (x.measureText(t).width <= l) return t; while (t.length > 1 && x.measureText(t + "…").width > l) t = t.slice(0, -1); return t + "…"; };
  const lignes = (x, t, l) => { const m = String(t).split(" "), out = []; let c = ""; m.forEach(w => { const e = c ? c + " " + w : w; if (x.measureText(e).width > l && c) { out.push(c); c = w; } else c = e; }); if (c) out.push(c); return out; };
  /* le petit paquet cadeau (le même dessin que dans la page), en trait fin */
  const CAD_D = (IC.cad.match(/<path d="([^"]+)"/) || [])[1];
  const cadeauPath = (x, cx, cy, s, coul) => { x.save(); x.translate(cx - s / 2, cy - s / 2); x.scale(s / 24, s / 24); x.strokeStyle = coul; x.lineWidth = 1.5 * 24 / s * .62; x.lineCap = "round"; x.lineJoin = "round";
    rr(x, 3.5, 9, 17, 11.5, 1.5); x.stroke(); try { x.stroke(new Path2D(CAD_D)); } catch (e) {} x.restore(); };
  async function imageFid(o) {
    await polices();
    const W = 340, n = Math.max(1, +o.n || 10), col = colonnes(n), lg = Math.ceil(n / col), d = n > 10 ? 20 : 22, gx = n > 10 ? 12 : 16, gy = n > 10 ? 12 : 14, H = 22 + 24 + 18 + 18 + lg * d + (lg - 1) * gy + 16 + 20 + 20 + 22, k = 3;
    const cv = document.createElement("canvas"); cv.width = W * k; cv.height = H * k; const x = cv.getContext("2d"); x.scale(k, k);
    const acc = couleur("--v-acc", "#B5475E"), rose = couleur("--v-rose", "#F5E6E4");
    x.fillStyle = "#fff"; rr(x, 0, 0, W, H, 16); x.fill(); x.textAlign = "center"; x.textBaseline = "alphabetic";
    let y = 22 + 19; x.fillStyle = "#1E1C1B"; x.font = "500 19px 'Literata Italique', Georgia, serif"; x.fillText(coupe(x, o.salon || nomSalon(), W - 40), W / 2, y);
    y += 18; x.fillStyle = "#776D64"; x.font = "300 12px Jost, sans-serif"; x.fillText("Carte de fidélité", W / 2, y);
    y += 18; const fait = Math.min(n, +o.fait || 0), larg = col * d + (col - 1) * gx, x0 = (W - larg) / 2;
    for (let i = 0; i < n; i++) { const c = i % col, l = Math.floor(i / col), cx = x0 + c * (d + gx) + d / 2, cy = y + l * (d + gy) + d / 2, ok = i < fait, der = i === n - 1;
      x.beginPath(); x.arc(cx, cy, d / 2 - .5, 0, 7); if (ok) { x.fillStyle = rose; x.fill(); } x.lineWidth = 1; x.strokeStyle = der ? mix(acc, "#ffffff", .45) : ok ? mix(acc, rose, .3) : "#E4DCD5"; x.stroke();
      if (der) cadeauPath(x, cx, cy, 13, acc); else if (ok) { x.beginPath(); x.arc(cx, cy, 3, 0, 7); x.globalAlpha = .75; x.fillStyle = acc; x.fill(); x.globalAlpha = 1; } }
    y += lg * d + (lg - 1) * gy + 16 + 15; const p = phrase(fait, n, o.cadeau || "votre cadeau", !!o.pret || fait >= n);
    x.fillStyle = "#1E1C1B"; x.font = "400 15px Jost, sans-serif"; x.fillText(coupe(x, p.a, W - 30), W / 2, y);
    y += 20; x.fillStyle = "#776D64"; x.font = "300 12.5px Jost, sans-serif"; x.fillText(coupe(x, p.b, W - 30), W / 2, y);
    return await new Promise(r => cv.toBlob(b => r(b), "image/png"));
  }
  function mix(a, b, t) { const h = s => { s = s.replace("#", ""); if (s.length === 3) s = s.split("").map(c => c + c).join(""); return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16)); };
    try { const A = h(a), B = h(b); return "rgb(" + A.map((v, i) => Math.round(v * t + B[i] * (1 - t))).join(",") + ")"; } catch (e) { return a; } }

  /* ---------- partager : l'image + le texte (menu de partage de l'iPhone) ; sinon le SMS en texte comme avant ---------- */
  async function partageImage(blob, nomFichier, texte, repliSms) {
    try { const f = new File([blob], nomFichier, { type: blob.type });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share(texte ? { files: [f], text: texte } : { files: [f] }); return true; } }
    catch (e) { if (e && e.name === "AbortError") return true; console.warn(e); }
    if (repliSms) { location.href = repliSms; return true; }
    if (typeof partageFichier === "function") { partageFichier(blob, nomFichier, "Image enregistrée ✓"); return true; }
    return false;
  }
  const texteFid = (c, e, merci) => { const s = nomSalon();
    return (e.pret ? `Bonjour ${c.prenom || ""}, ${merci ? "merci pour votre visite ! " : ""}votre carte de fidélité est complète : ${e.f.cadeau} à votre prochain rendez-vous. À bientôt ! ${s}`
      : `Bonjour ${c.prenom || ""}, ${merci ? "merci pour votre visite ! V" : "v"}oici votre carte de fidélité : ${e.fait} visite${e.fait > 1 ? "s" : ""} sur ${e.f.n}. Encore ${e.reste} avant votre cadeau (${e.f.cadeau}). À bientôt ! ${s}`).replace(/\s+/g, " ").trim(); };
  const telSms = t => String(t || "").replace(/[^\d+]/g, "");
  async function envoieFid(c, merci, bouton) {
    if (!c || !window.__fid) return; const av = bouton && bouton.innerHTML; if (bouton) { bouton.disabled = true; bouton.textContent = "Un instant…"; }
    try { if (typeof chargeVisites === "function") { try { await chargeVisites(); } catch (x) {} }
      const e = __fid.etat(c), txt = texteFid(c, e, merci), b = await imageFid(deCliente(c));
      await partageImage(b, "carte-de-fidelite.png", txt, c.telephone ? `sms:${telSms(c.telephone)}&body=${encodeURIComponent(txt)}` : null); }
    catch (x) { console.error(x); dit("Oups, l’image ne s’est pas faite. Réessaie."); }
    if (bouton && bouton.isConnected) { bouton.disabled = false; bouton.innerHTML = av; } }
  window.__carteFid.envoie = envoieFid; window.__carteFid.image = imageFid;
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-cf-envoie]"); if (!b) return; e.stopPropagation(); e.preventDefault();
    const c = S.clientes.find(x => x.id === b.dataset.cfEnvoie); envoieFid(c, b.hasAttribute("data-merci"), b); }, true);

  /* =====================================================================================
     2 · LA CARTE CADEAU
     ===================================================================================== */
  const PRO = () => !!(window.LP_PRO && LP_PRO.est());
  const G = { liste: null, charge: null, erreur: false };
  const euro = n => { const v = Math.round((+n || 0) * 100) / 100; return (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(".", ",")) + " €"; };
  const num = c => String(c.numero || 0).padStart(4, "0");
  const dateFr = d => { const x = typeof d === "string" ? new Date(d.length === 10 ? d + "T12:00:00" : d) : d; return String(x.getDate()).padStart(2, "0") + "/" + String(x.getMonth() + 1).padStart(2, "0") + "/" + x.getFullYear(); };
  const isoJour = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const plusMois = (d, m) => { const x = new Date(d.getFullYear(), d.getMonth() + m, d.getDate()); return x; };
  const expiree = c => c.valable_jusqu && c.valable_jusqu < isoJour(new Date());
  const enCours = c => +c.reste > 0 && !expiree(c);
  /* 20/12 (sql/82) : achetée sur son site, puis l'acheteuse a changé d'avis dans les 14 jours (loi) : remboursée par Stripe, plus rien dessus */
  /* 25/12 : une carte remboursée ne se remet jamais en service (« Annuler l’utilisation » rendait l’argent une 2e fois) */
  const REMBOURSEE = c => !!c.renoncee_le || (c.utilisations || []).some(u => u && u.renonce);
  const RENONCE = c => `L’acheteuse a changé d’avis le ${dateFr(c.renoncee_le)} (14 jours, la loi) : elle est remboursée sur sa carte bancaire. La carte ne peut plus servir.`;
  const MOY = { especes: "Espèces", carte: "Carte", virement: "Virement", en_ligne: "Payée en ligne" };   /* 20/12 (sql/82) : achetée sur son site */
  /* 14/12 (D283) : une carte « prestation » (presta = son nom, presta_id) : le prix n'est JAMAIS écrit sur la carte ni sur l'image ;
     elle sert une seule fois ; le jour J elle paie la prestation en entier, même si son prix a monté (prixAuj) */
  const estP = c => !!(c && c.presta);
  /* ses prestations, dans son ordre ; jamais les options seules (nail art, chrome… : LOGI_PRESTA.estPlus, comme Partager mes dispos) */
  const PRESTAS = () => { const LP = window.LOGI_PRESTA; return (S.prestations || []).filter(p => !(LP && LP.estPlus && LP.estPlus(p))).sort((a, b) => (a.ordre || 0) - (b.ordre || 0)); };
  const prixAuj = c => { const p = (S.prestations || []).find(x => x.id === c.presta_id) || (S.prestations || []).find(x => x.nom === c.presta); return p ? +p.prix : +c.montant; };
  async function charge(force) {
    if (G.liste && !force) return G.liste; if (G.charge && !force) return G.charge;
    G.charge = (async () => { try { const { data, error } = await sb.from("cartes_cadeaux").select("*").order("numero", { ascending: false }); if (error) throw error; G.liste = data || []; G.erreur = false; }
      catch (e) { console.warn(e); G.liste = G.liste || []; G.erreur = true; } G.charge = null; return G.liste; })();
    return G.charge; }

  /* la carte, à ses couleurs */
  function carteCad(c, montrerUs) {
    const reste = c.reste != null ? +c.reste : +c.montant, entame = reste < +c.montant && reste > 0, m = euro(c.montant).replace(" €", "");
    const date = c.valable_jusqu ? dateFr(c.valable_jusqu) : "";
    return `<div class="cc-carte ruban"><i class="reflet"></i><i class="rv"></i><svg class="noeud" viewBox="0 0 84 64" aria-hidden="true"><defs><linearGradient id="ccSat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".86"/><stop offset="1" stop-color="#fff" stop-opacity=".7"/></linearGradient></defs><path d="M39 33 31 62l6-4 4 5 1-29z" fill="url(#ccSat)"/><path d="M45 33l8 28-6-3-4 5-1-29z" fill="url(#ccSat)" opacity=".9"/><path d="M42 31C30 6 6 6 9 22c2 11 18 12 33 9z" fill="url(#ccSat)"/><path d="M42 31C54 6 78 6 75 22c-2 11-18 12-33 9z" fill="url(#ccSat)" opacity=".92"/><path d="M40 29C31 16 18 13 15 19M44 29c9-13 22-16 25-10" fill="none" stroke="#000" stroke-opacity=".1" stroke-width="1.4" stroke-linecap="round"/><ellipse cx="42" cy="31" rx="6.5" ry="7.5" fill="#fff"/><ellipse cx="42" cy="31" rx="6.5" ry="7.5" fill="none" stroke="#000" stroke-opacity=".08"/></svg><div class="haut"><span class="salon">${esc2(nomSalon())}</span><span class="n">n° ${c.numero ? num(c) : "····"}</span></div>
      ${estP(c) || c.sorte === "presta" ? `<div class="mid"><div class="pm${c.presta ? "" : " vide"}">${esc2(c.presta || "Choisis la prestation")}</div></div>` : `<div class="m">${m}<span>€</span></div>`}
      <div class="bas"><div class="qui"><b>Pour ${esc2(c.pour || "…")}</b>${c.de ? `<small>De la part de ${esc2(c.de)}</small>` : ""}</div><div class="d">${entame && !estP(c) ? `<small>Reste</small>${euro(reste)}` : `<small>Valable jusqu’au</small>${date}`}</div></div>
      ${montrerUs && !enCours(c) ? `<div class="us"><span>${+c.reste > 0 ? "Expirée" : "Utilisée"}</span></div>` : ""}</div>`;
  }
  /* ce qui est écrit sous la carte (la loi) : nom, adresse, téléphone du salon pris dans les Réglages */
  const adresseSalon = () => { const lg = typeof legal === "function" ? legal() : {}, t = (S.profil && S.profil.telephone) || ((S.site && S.site.donnees && (S.site.donnees.telephone || S.site.donnees.tel)) || "");
    return [lg.adresse, t].filter(Boolean).join(" · "); };
  const condTexte = c => estP(c) ? ({ titre: `Carte cadeau n° ${num(c)} · ${c.presta}, chez ${nomSalon()}.`,
    corps: `Faite le ${dateFr(c.faite_le || new Date())}, valable jusqu'au ${dateFr(c.valable_jusqu)} inclus. À utiliser sur rendez-vous, en une seule fois. La prestation est garantie, même si son prix change. Pour une autre prestation : plus chère, la différence est à payer ; moins chère, la différence n'est pas rendue. Ni remboursable, ni échangeable contre de l'argent.`,
    salon: nomSalon(), adr: adresseSalon() }) : ({ titre: `Carte cadeau n° ${num(c)} · ${euro(c.montant)} sur toutes les prestations de ${nomSalon()}.`,
    corps: `Faite le ${dateFr(c.faite_le || new Date())}, valable jusqu'au ${dateFr(c.valable_jusqu)} inclus. À utiliser sur rendez-vous, en une ou plusieurs fois : le reste est gardé sur la carte jusqu'à cette date ; si la prestation coûte plus, la différence est à payer. Ni remboursable, ni échangeable contre de l'argent.`,
    salon: nomSalon(), adr: adresseSalon() });
  const conditions = c => { const t = condTexte(c); return `<div class="cc-cond"><b>${esc2(t.titre)}</b> ${esc2(t.corps)} <b>${esc2(t.salon)}</b>${t.adr ? " · " + esc2(t.adr) : ""}</div>`; };
  const imageCadHtml = c => `<div class="cc-img">${carteCad(c)}${conditions(c)}</div>`;

  /* l'image envoyée : la carte + les conditions */
  async function imageCad(c) {
    await polices();
    const W = 340, Hc = Math.round(W / 1.586), k = 3, acc = couleur("--v-acc", "#B5475E"), t = condTexte(c);
    /* les mots des conditions, chacun avec sa graisse (titre et nom du salon en plus foncé), rangés en lignes */
    const m = document.createElement("canvas").getContext("2d"), mots = [];
    [[t.titre, 1], [t.corps, 0], [t.salon, 1], [t.adr ? "· " + t.adr : "", 0]].forEach(([s, g]) => String(s).split(" ").filter(Boolean).forEach(w => mots.push({ w, g })));
    const L = []; let cur = [], lw = 0;
    mots.forEach(o => { m.font = (o.g ? "500" : "400") + " 10.5px Jost, sans-serif"; const ww = m.measureText(o.w + " ").width; if (lw + m.measureText(o.w).width > W - 28 && cur.length) { L.push(cur); cur = []; lw = 0; } o.lx = lw; cur.push(o); lw += ww; });
    if (cur.length) L.push(cur);
    const Hk = 10 + L.length * 15.2 + 12, H = Hc + Hk;
    const cv = document.createElement("canvas"); cv.width = W * k; cv.height = H * k; const x = cv.getContext("2d"); x.scale(k, k);
    x.save(); rr(x, 0, 0, W, H, 16); x.clip(); x.fillStyle = "#fff"; x.fillRect(0, 0, W, H);
    /* la carte « Ruban » : le même dessin que dans l'appli (fond à la couleur, ruban et nœud blancs) */
    x.fillStyle = acc; const hex = /^#[0-9a-f]{6}$/i.test(x.fillStyle) ? x.fillStyle : "#B5475E", fonce = mix(hex, "#000000", .78), clair = mix(hex, "#ffffff", .7);
    const an = 150 * Math.PI / 180, lg = Math.abs(W * Math.sin(an)) + Math.abs(Hc * Math.cos(an)), dx = Math.sin(an) * lg / 2, dy = -Math.cos(an) * lg / 2;
    const gf = x.createLinearGradient(W / 2 - dx, Hc / 2 - dy, W / 2 + dx, Hc / 2 + dy); gf.addColorStop(.3, hex); gf.addColorStop(1, fonce); x.fillStyle = gf; x.fillRect(0, 0, W, Hc);
    x.save(); x.scale(1.2 * W / Hc, 1); const gr = x.createRadialGradient(0, 0, 0, 0, 0, Hc); gr.addColorStop(0, clair); gr.addColorStop(.6, clair.replace("rgb(", "rgba(").replace(")", ",0)")); x.fillStyle = gr; x.fillRect(0, 0, W, Hc); x.restore();
    x.save(); rr(x, 0, 0, W, Hc, 0); x.clip();
    const rx = W * .8 - 24, gv = x.createLinearGradient(rx, 0, rx + 24, 0); [[0, .6], [.38, .97], [.62, .8], [1, .66]].forEach(([o, al]) => gv.addColorStop(o, "rgba(255,255,255," + al + ")"));
    x.shadowColor = "rgba(0,0,0,.12)"; x.shadowBlur = 6; x.fillStyle = gv; x.fillRect(rx, 0, 24, Hc); x.shadowBlur = 0;
    x.save(); x.translate(rx + 12 - 56, Hc * .06); x.scale(112 / 84, 85 / 64); x.shadowColor = "rgba(0,0,0,.18)"; x.shadowBlur = 4 * 84 / 112; x.shadowOffsetY = 3;
    const gs = x.createLinearGradient(0, 0, 84, 64); gs.addColorStop(0, "#fff"); gs.addColorStop(.55, "rgba(255,255,255,.86)"); gs.addColorStop(1, "rgba(255,255,255,.7)");
    [["M39 33 31 62l6-4 4 5 1-29z", 1], ["M45 33l8 28-6-3-4 5-1-29z", .9], ["M42 31C30 6 6 6 9 22c2 11 18 12 33 9z", 1], ["M42 31C54 6 78 6 75 22c-2 11-18 12-33 9z", .92]].forEach(([d, al]) => { x.globalAlpha = al; x.fillStyle = gs; try { x.fill(new Path2D(d)); } catch (e) {} });
    x.globalAlpha = 1; x.shadowColor = "transparent"; x.strokeStyle = "rgba(0,0,0,.1)"; x.lineWidth = 1.4; x.lineCap = "round"; try { x.stroke(new Path2D("M40 29C31 16 18 13 15 19M44 29c9-13 22-16 25-10")); } catch (e) {}
    x.beginPath(); x.ellipse(42, 31, 6.5, 7.5, 0, 0, 7); x.fillStyle = "#fff"; x.fill(); x.strokeStyle = "rgba(0,0,0,.08)"; x.lineWidth = 1; x.stroke(); x.restore(); x.restore();
    /* les écritures, comme sur la carte de l'appli */
    const lib = W * .64, reste = c.reste != null ? +c.reste : +c.montant, entame = reste < +c.montant && reste > 0;
    x.fillStyle = "#fff"; x.textBaseline = "alphabetic"; x.textAlign = "left";
    x.font = "500 16px Jost, sans-serif"; x.fillText(coupe(x, nomSalon(), lib), 20, 35);
    if (estP(c)) { x.font = "300 30px Jost, sans-serif"; if ("letterSpacing" in x) x.letterSpacing = "-.6px";
      const mots = String(c.presta).split(" "), ls = []; let cur = ""; mots.forEach(w => { const t = cur ? cur + " " + w : w; if (x.measureText(t).width > lib - 20 && cur) { ls.push(cur); cur = w; } else cur = t; }); if (cur) ls.push(cur);
      const l2 = ls.slice(0, 2); if (ls.length > 2) l2[1] = coupe(x, ls.slice(1).join(" "), lib - 20);
      const y0 = l2.length > 1 ? 84 : 100; l2.forEach((t, i) => x.fillText(t, 20, y0 + i * 32)); if ("letterSpacing" in x) x.letterSpacing = "0px"; }
    else { const mt = euro(c.montant).replace(" €", ""); x.font = "300 60px Jost, sans-serif"; if ("letterSpacing" in x) x.letterSpacing = "-2.1px"; x.fillText(mt, 20, 111);
    const lm = x.measureText(mt).width; if ("letterSpacing" in x) x.letterSpacing = "0px"; x.font = "300 27px Jost, sans-serif"; x.fillText("€", 20 + lm + 4, 111 - 23); }
    x.font = "500 14.5px Jost, sans-serif"; x.fillText(coupe(x, "Pour " + (c.pour || ""), W * .68 - 20), 20, c.de ? Hc - 53 : Hc - 38);
    x.globalAlpha = .8; x.font = "400 11.5px Jost, sans-serif"; if (c.de) x.fillText(coupe(x, "De la part de " + c.de, W * .68 - 20), 20, Hc - 38);
    x.fillText(entame && !estP(c) ? "Reste " + euro(reste) : "Valable jusqu’au " + dateFr(c.valable_jusqu), 20, Hc - 19); x.globalAlpha = 1;
    /* les conditions : le titre et le nom du salon en plus foncé */
    x.textAlign = "left"; let y = Hc + 10 + 11;
    L.forEach(l => { l.forEach(o => { x.font = (o.g ? "500" : "400") + " 10.5px Jost, sans-serif"; x.fillStyle = o.g ? "#1E1C1B" : "#4A4440"; x.fillText(o.w, 14 + o.lx, y); }); y += 15.2; });
    x.restore(); x.strokeStyle = "#ECE6E1"; x.lineWidth = 1; rr(x, .5, .5, W - 1, H - 1, 16); x.stroke();
    return await new Promise(r => cv.toBlob(b => r(b), "image/png"));
  }
  const texteCad = c => estP(c) ? `Bonjour ${c.pour || ""}, voici votre carte cadeau pour une prestation « ${c.presta} »${c.de ? " de la part de " + c.de : ""}, valable jusqu'au ${dateFr(c.valable_jusqu)} chez ${nomSalon()}. Réservez quand vous voulez !`.replace(/\s+/g, " ") : `Bonjour ${c.pour || ""}, voici votre carte cadeau de ${euro(c.montant)}${c.de ? " de la part de " + c.de : ""}, valable jusqu'au ${dateFr(c.valable_jusqu)} chez ${nomSalon()}. Réservez quand vous voulez !`.replace(/\s+/g, " ");

  /* ---------- les écrans (dans la fenêtre du bas) ---------- */
  let VUE = { e: "liste", id: null }, N = null;
  const retour = (vers, txt) => `<button class="cc-retour" data-cc="${vers}">${sv(IC.ret)}${txt}</button>`;
  const exemple = () => ({ montant: 50, reste: 50, pour: "Léa", de: "Julien", numero: 7, valable_jusqu: isoJour(plusMois(new Date(), 12)) });
  const ligneCarte = c => { const fin = !enCours(c), r = +c.reste;
    return `<button class="cc-l${fin ? " fin" : ""}" data-cc="ouvre" data-id="${c.id}"><span class="pc"></span><div class="t">${esc2(c.pour || "—")}${c.de ? " · de " + esc2(c.de) : ""}<small>${fin && estP(c) ? esc2(c.presta) + " · " : ""}${fin ? (r > 0 ? "Expirée le " + dateFr(c.valable_jusqu) : "Utilisée" + (c.utilisee_le ? " le " + dateFr(c.utilisee_le) : "")) : (estP(c) ? esc2(c.presta) + " · " : r < +c.montant ? `Reste ${euro(r)} · ` : "") + "jusqu'au " + dateFr(c.valable_jusqu)} · n° ${num(c)}</small></div><span class="e">${euro(c.montant)}</span></button>`; };
  function ecranListe() {
    const pro = PRO(), L = G.liste || [], cours = L.filter(enCours), fins = L.filter(c => !enCours(c));
    return `<h3>Carte cadeau</h3><div class="sous">Tes clientes l’offrent, tu l’encaisses tout de suite.</div>${carteCad(exemple())}<p class="cc-leg">Ta carte, à tes couleurs</p>
      ${pro ? `<div style="margin-top:14px"><button class="cc-btn" data-cc="creer">${sv(IC.plus)}Créer une carte cadeau</button></div>
        ${G.liste == null ? `<div class="cc-vide">Je cherche tes cartes cadeaux…</div>` : G.erreur && !L.length ? `<div class="cc-k">Mes cartes</div><div class="cc-bl"><div class="cc-vide">Tes cartes ne se chargent pas. Vérifie ta connexion et réessaie.</div></div>`
        : `<div class="cc-k">En cours</div><div class="cc-bl">${cours.length ? cours.map(ligneCarte).join("") : `<div class="cc-vide">Aucune pour l’instant.</div>`}</div>
          ${fins.length ? `<div class="cc-k">Utilisées</div><div class="cc-bl">${fins.slice(0, 30).map(ligneCarte).join("")}</div>` : ""}`}`
      : `<div style="margin-top:14px"><button class="cc-btn" data-pro-ouvre>Créer mes cartes avec Loginail Plus</button></div>
        <p class="cc-leg">Montant, numéro, date limite et conditions de la loi s’écrivent tout seuls. La vente s’écrit dans ta caisse.</p>`}`;
  }
  function ecranCreer() {
    const n = N, fin = isoJour(plusMois(new Date(), n.duree)), apercu = Object.assign({}, n, { valable_jusqu: fin, reste: n.montant }), P = n.sorte === "presta";
    return `${retour("liste", "Carte cadeau")}<h3>Nouvelle carte</h3><div id="cc-apercu" style="margin-top:10px">${carteCad(apercu)}</div>
      <div class="cc-k">La carte offre</div><div class="cc-seg${(n.segAvant != null ? n.segAvant : P) ? " p" : ""}" role="radiogroup"><i></i><button type="button" role="radio" aria-checked="${!P}" data-cc="sorte" data-s="montant" class="${P ? "" : "on"}">Un montant</button><button type="button" role="radio" aria-checked="${P}" data-cc="sorte" data-s="presta" class="${P ? "on" : ""}">Une prestation</button></div>
      ${P ? `<div class="cc-bl" style="margin-top:8px" role="radiogroup" aria-label="La prestation offerte">${PRESTAS().map(p => `<button type="button" role="radio" aria-checked="${n.presta_id === p.id}" class="cc-pr${n.presta_id === p.id ? " on" : ""}" data-cc="pr" data-p="${p.id}"><span class="o">${sv(IC.ok)}</span><span class="t">${esc2(p.nom)}</span><span class="e">${euro(p.prix)}</span></button>`).join("")}</div>${PRESTAS().length ? "" : `<p class="cc-leg" style="text-align:left;margin:8px 4px">Ajoute d’abord tes prestations dans Mon site › Mes prestations.</p>`}
        <p class="cc-leg" style="text-align:left;margin:8px 4px">Elle sert une seule fois. Le prix d’aujourd’hui${n.presta ? " (" + euro(n.montant) + ")" : ""} s’écrit dans ta caisse.</p>`
      : `<div class="cc-bl" style="margin-top:8px"><div class="cc-puces">${[30, 50, 80].map(m => `<button data-cc="m" data-m="${m}" class="${!n.autre && n.montant === m ? "on" : ""}">${m} €</button>`).join("")}<button data-cc="autre" class="${n.autre ? "on" : ""}">Autre</button></div>
        ${n.autre ? `<div class="cc-champ"><label for="cc-mt">Montant</label><input id="cc-mt" inputmode="decimal" autocomplete="off" placeholder="Ex. 65" value="${n.montant ? String(n.montant).replace(".", ",") : ""}"><span>€</span></div>` : ""}</div>`}
      <div class="cc-k">Pour qui</div><div class="cc-bl">
        <div class="cc-champ"><label for="cc-pour">Pour</label><input id="cc-pour" maxlength="24" autocomplete="off" autocapitalize="words" placeholder="Son prénom" value="${esc2(n.pour)}"></div>
        <div class="cc-champ"><label for="cc-de">De la part de</label><input id="cc-de" maxlength="24" autocomplete="off" autocapitalize="words" placeholder="Facultatif" value="${esc2(n.de)}"></div></div>
      <div class="cc-k">Valable</div><div class="cc-bl"><div class="cc-puces">${[[6, "6 mois"], [12, "1 an"], [24, "2 ans"]].map(d => `<button data-cc="duree" data-d="${d[0]}" class="${n.duree === d[0] ? "on" : ""}">${d[1]}</button>`).join("")}</div>
        <div class="cc-champ" style="border-top:1px solid #ECE6E1"><label>Jusqu’au</label><span style="flex:1">${dateFr(fin)}</span></div></div>
      <div class="cc-k">Payée par</div><div class="cc-bl"><div class="cc-puces">${Object.keys(MOY).map(k => `<button data-cc="paye" data-p="${k}" class="${n.paye === k ? "on" : ""}">${MOY[k]}</button>`).join("")}</div></div>
      <p class="cc-leg" style="text-align:left;margin:8px 4px">Elle s’écrit toute seule dans ta caisse d’aujourd’hui.</p>
      <div style="margin-top:12px"><button class="cc-btn" data-cc="cree">Créer la carte</button></div>`;
  }
  function ecranPrete(c) {
    return `${retour("liste", "Carte cadeau")}<h3>C’est prêt</h3><div style="margin-top:10px">${imageCadHtml(c)}</div><p class="cc-leg">L’image que reçoit ${esc2(c.pour || "la cliente")}, conditions comprises</p>
      <div style="margin-top:14px"><button class="cc-btn" data-cc="envoie" data-id="${c.id}">${sv(IC.env)}Envoyer</button><button class="cc-btn clair" data-cc="enreg" data-id="${c.id}">${sv(IC.photo)}Enregistrer l’image</button></div>
      <div class="cc-k">Ce que la loi demande</div><div class="cc-bl">${[estP(c) ? "La prestation et le numéro" : "Montant et numéro", "Date où elle est faite + date limite", "Nom, adresse et téléphone du salon", estP(c) ? "Conditions écrites (une seule fois, différence, pas remboursable)" : "Conditions écrites (reste, différence, pas remboursable)", `Vente notée dans ta caisse (${(MOY[c.paye_par] || "").toLowerCase()}, ${euro(c.montant)})`].map(t => `<div class="cc-loi">${sv(IC.ok)}${t}</div>`).join("")}</div>
      ${adresseSalon() ? "" : `<p class="cc-leg" style="color:#A04A4A">Ajoute l’adresse et le téléphone de ton salon dans Mon site › Le salon : la loi demande qu’ils soient écrits.</p>`}`;
  }
  /* les rendez-vous d'aujourd'hui pas encore encaissés (pour « Utiliser »)
     09/12 (Marie : « j'ai Utiliser sur 4 clientes, c'est chelou ») : SEULEMENT ceux de la cliente à qui la carte est offerte
     (« Pour Léa » = la cliente Léa ; « Pour Léa Dubois » = Léa Dubois ; accents et majuscules ne comptent pas). Sinon : le montant à la main. */
  const nz = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  const estPour = (c, cli) => { const p = nz(c.pour), pr = nz(cli && cli.prenom), tout = nz(cli && ((cli.prenom || "") + " " + (cli.nom || "")));
    return !!(p && pr) && (p === pr || p === tout || (p.startsWith(pr + " ") && tout.startsWith(p))); };
  const cliDe = r => r.clientes || (S.clientes || []).find(x => x.id === r.cliente_id);
  const aPayerAuj = c => { const auj = new Date();
    return (S.rdv || []).filter(r => memeJour(new Date(r.debut), auj) && r.statut !== "annule" && r.statut !== "absente" && !(typeof ticketDe === "function" && ticketDe(r)) && estPour(c, cliDe(r)))
      .sort((a, b) => a.debut.localeCompare(b.debut)); };
  const hm2 = d => d.getHours() + "h" + String(d.getMinutes()).padStart(2, "0");
  function ecranCarteP(c) {
    const ok = enCours(c), us = c.utilisations || [], rdvs = ok && typeof CAISSE === "function" && CAISSE() ? aPayerAuj(c).slice(0, 2) : [], pa = prixAuj(c);
    return `${retour("liste", "Carte cadeau")}<h3>Carte ${/^[aeiouyhéèêàâîïôû]/i.test(c.pour || "") ? "d’" : "de "}${esc2(c.pour || "…")}</h3><div style="margin-top:10px">${carteCad(c, true)}</div>
      <div class="cc-k">La carte</div><div class="cc-bl">
        <div class="cc-l" style="cursor:default"><div class="t">Prestation offerte</div><span class="v" style="color:#1E1C1B;font-weight:500;white-space:normal;text-align:right;max-width:58%">${esc2(c.presta)}</span></div>
        <div class="cc-l" style="cursor:default"><div class="t">Payée le ${dateFr(c.faite_le || c.cree_le)}<small>${MOY[c.paye_par] || ""} · déjà dans ta caisse</small></div><span class="v">${euro(c.montant)}</span></div>
        <div class="cc-l" style="cursor:default"><div class="t">Valable jusqu’au</div><span class="v">${dateFr(c.valable_jusqu)}</span></div>
        <div class="cc-l" style="cursor:default"><div class="t">Numéro</div><span class="v">${num(c)}</span></div></div>
      ${ok ? `<div style="margin-top:16px">${rdvs.map(x => `<button class="cc-btn" data-cc="utiliser" data-id="${c.id}" data-rdv="${x.id}">${sv(IC.ok)}Utiliser pour ce rendez-vous</button><p class="cc-leg" style="margin-bottom:10px">${esc2(typeof nomRdv === "function" ? nomRdv(x) : "")} · ${hm2(new Date(x.debut))} · ${esc2(typeof titreRdv === "function" ? titreRdv(x) : "")}</p>`).join("")}
        <button class="cc-btn${rdvs.length ? " clair" : ""}" data-cc="utiliser-p" data-id="${c.id}">${rdvs.length ? "Utiliser sans rendez-vous" : sv(IC.ok) + "Utiliser la carte"}</button>
        <p class="cc-leg">La prestation est payée en entier${pa > +c.montant ? ` (aujourd’hui ${euro(pa)} : la carte la couvre quand même)` : ""}. La carte ne sert qu’une fois.</p></div>`
      : `<p class="cc-leg" style="margin-top:14px">${c.renoncee_le ? RENONCE(c) : +c.reste > 0 ? "La date limite est passée : l’argent reste au salon, rien à rembourser." : `Utilisée${c.utilisee_le ? " le " + dateFr(c.utilisee_le) : ""} : elle est dans « Utilisées » et ne peut plus servir.`}</p>`}
      ${us.length ? `<div class="cc-k">Utilisée</div><div class="cc-bl">${us.slice().reverse().map(u => `<div class="cc-l" style="cursor:default"><div class="t">${dateFr(u.le)}<small>${u.renonce ? "Remboursée (achat annulé)" : u.ticket ? "Ticket n° " + esc2(u.ticket) : "Sans rendez-vous"}${u.qui ? " · " + esc2(u.qui) : ""}</small></div><span class="v">${esc2(c.presta)}</span></div>`).join("")}</div>
        ${REMBOURSEE(c) ? "" : `<div style="margin-top:10px"><button class="cc-btn clair" data-cc="annule" data-id="${c.id}">Annuler l’utilisation (erreur)</button></div>`}` : ""}
      <div style="margin-top:10px"><button class="cc-btn clair" data-cc="prete" data-id="${c.id}">${sv(IC.env)}Renvoyer l’image</button></div>`;
  }
  function ecranCarte(c) { if (estP(c)) return ecranCarteP(c);
    const r = +c.reste, ok = enCours(c), us = c.utilisations || [], rdvs = ok && typeof CAISSE === "function" && CAISSE() ? aPayerAuj(c).slice(0, 2) : [];
    return `${retour("liste", "Carte cadeau")}<h3>${esc2(c.pour || "Carte")} · ${euro(c.montant)}</h3><div style="margin-top:10px">${carteCad(c, true)}</div>
      <div class="cc-k">La carte</div><div class="cc-bl">
        <div class="cc-l" style="cursor:default"><div class="t">Reste sur la carte</div><span class="v" style="color:#1E1C1B;font-weight:500">${euro(r)}</span></div>
        <div class="cc-l" style="cursor:default"><div class="t">Valable jusqu’au</div><span class="v">${dateFr(c.valable_jusqu)}</span></div>
        <div class="cc-l" style="cursor:default"><div class="t">Numéro</div><span class="v">${num(c)}</span></div>
        <div class="cc-l" style="cursor:default"><div class="t">Payée le ${dateFr(c.faite_le || c.cree_le)}</div><span class="v">${MOY[c.paye_par] || ""}</span></div></div>
      ${ok ? `<div style="margin-top:16px">${rdvs.map(x => { const p = +x.prix || 0, u = Math.min(r, p || r); return `<button class="cc-btn" data-cc="utiliser" data-id="${c.id}" data-rdv="${x.id}">${sv(IC.ok)}Utiliser ${euro(u)}</button><p class="cc-leg" style="margin-bottom:10px">${esc2(typeof nomRdv === "function" ? nomRdv(x) : "")} · ${hm2(new Date(x.debut))} · ${esc2(typeof titreRdv === "function" ? titreRdv(x) : "")}</p>`; }).join("")}
        <div class="cc-k" style="margin-top:${rdvs.length ? 6 : 0}px">${rdvs.length ? "Ou un autre montant" : "Utiliser la carte"}</div><div class="cc-bl"><div class="cc-champ"><label for="cc-u">Montant</label><input id="cc-u" inputmode="decimal" autocomplete="off" placeholder="${String(Math.min(r, 45)).replace(".", ",")}"><span>€</span></div></div>
        <button class="cc-btn${rdvs.length ? " clair" : ""}" style="margin-top:8px" data-cc="utiliser-m" data-id="${c.id}">Utiliser ce montant</button>
        ${r < +c.montant ? `<p class="cc-leg">Il reste ${euro(r)} pour la prochaine fois.</p>` : ""}</div>`
      : `<p class="cc-leg" style="margin-top:14px">${c.renoncee_le ? RENONCE(c) : r > 0 ? "La date limite est passée : l’argent reste au salon, rien à rembourser." : "Plus rien sur la carte : elle est dans « Utilisées »."}</p>`}
      ${us.length ? `<div class="cc-k">Utilisée</div><div class="cc-bl">${us.slice().reverse().map(u => `<div class="cc-l" style="cursor:default"><div class="t">${dateFr(u.le)}<small>${u.renonce ? "Remboursée (achat annulé)" : u.ticket ? "Ticket n° " + esc2(u.ticket) : "À la main"}${u.qui ? " · " + esc2(u.qui) : ""}</small></div><span class="v">− ${euro(u.montant)}</span></div>`).join("")}</div>
        ${REMBOURSEE(c) ? "" : `<div style="margin-top:10px"><button class="cc-btn clair" data-cc="annule" data-id="${c.id}">Annuler la dernière utilisation (erreur)</button></div>`}` : ""}
      <div style="margin-top:10px"><button class="cc-btn clair" data-cc="prete" data-id="${c.id}">${sv(IC.env)}Renvoyer l’image</button></div>`;
  }
  function montre() {
    const c = VUE.id && (G.liste || []).find(x => x.id === VUE.id);
    const h = VUE.e === "creer" ? ecranCreer() : VUE.e === "prete" && c ? ecranPrete(c) : VUE.e === "carte" && c ? ecranCarte(c) : ecranListe();
    ouvre(`<div class="cc-ecran">${h}</div>`); if (VUE.e === "liste") indiceCC(); }
  async function ouvreCadeau() { VUE = { e: "liste", id: null }; montre(); if (PRO()) { await charge(true); if (E.querySelector(".fc .cc-ecran") && VUE.e === "liste") montre(); } }
  window.__carteCadeau = { ouvre: ouvreCadeau, charge, image: imageCad, liste: () => G.liste };

  /* ---------- créer ---------- */
  async function cree(bouton) {
    const n = N; if (!PRO()) return LP_PRO && LP_PRO.ouvre();
    if (n.sorte === "presta" && !n.presta) { dit("Choisis la prestation offerte"); return; }
    if (!(+n.montant > 0) || +n.montant >= 10000) { dit("Écris le montant de la carte"); const i = document.getElementById("cc-mt"); if (i) i.focus(); return; }
    if (!String(n.pour || "").trim()) { dit("Écris pour qui est la carte"); const i = document.getElementById("cc-pour"); if (i) i.focus(); return; }
    bouton.disabled = true; bouton.textContent = "Un instant…";
    try {
      await charge(true); if (G.erreur) throw new Error("liste");
      const auj = new Date(), base = { montant: Math.round(+n.montant * 100) / 100, reste: Math.round(+n.montant * 100) / 100, pour: n.pour.trim().slice(0, 24), de: (n.de || "").trim().slice(0, 24) || null,
        faite_le: isoJour(auj), valable_jusqu: isoJour(plusMois(auj, n.duree)), paye_par: n.paye, utilisations: [] };
      /* 14/12 (D283) : les colonnes presta / presta_id (serveur/sql/61-carte-prestation.sql) seulement pour une carte prestation :
         une carte « montant » s'écrit comme avant */
      if (n.sorte === "presta") Object.assign(base, { presta: n.presta, presta_id: n.presta_id || null });
      let c = null, essai = 0;
      while (!c && essai < 3) { essai++; const numero = (G.liste || []).reduce((m, x) => Math.max(m, +x.numero || 0), 0) + essai;
        const { data, error } = await sb.from("cartes_cadeaux").insert(Object.assign({ numero }, base)).select().single();
        if (error) { if (String(error.code) === "23505") { await charge(true); continue; } throw error; } c = data; }
      if (!c) throw new Error("numero");
      /* la vente dans la caisse du jour (un ticket : compte pour le livre des recettes et l'Urssaf le jour où elle est payée) */
      try { const lg = typeof legal === "function" ? legal() : {}; const { data: numero, error: e1 } = await sb.rpc("prochain_numero"); if (e1) throw e1;
        const details = Object.assign({}, lg, { cliente: "Carte cadeau pour " + c.pour, date_presta: auj.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }),
          lignes: [{ nom: "Carte cadeau n° " + num(c) + (estP(c) ? " · " + c.presta : ""), prix: +c.montant, qte: 1 }], carte_cadeau: { id: c.id, numero: num(c) } });
        const { data: t, error } = await sb.from("tickets").insert({ rendez_vous_id: null, numero, total: +c.montant, acompte_deduit: 0, paye_au_salon: +c.montant, moyen: c.paye_par, details }).select().single();
        if (error) throw error; S.tickets = [t].concat(S.tickets || []); c.ticket_id = t.id; await sb.from("cartes_cadeaux").update({ ticket_id: t.id }).eq("id", c.id); }
      catch (x) { console.error(x); dit("Carte créée, mais la vente n’est pas dans ta caisse : réessaie depuis Ma caisse"); }
      G.liste = [c].concat((G.liste || []).filter(x => x.id !== c.id)); VUE = { e: "prete", id: c.id }; N = null; montre();
      try { if (typeof rendu === "function") rendu(); } catch (x) {}
    } catch (x) { console.error(x); dit("Pas enregistré, réessaie"); if (bouton.isConnected) { bouton.disabled = false; bouton.textContent = "Créer la carte"; } }
  }
  /* ---------- utiliser (à la main) / annuler / l'utilisation venue d'« Encaisser » ---------- */
  async function enregistre(c, maj) { const { error } = await sb.from("cartes_cadeaux").update(maj).eq("id", c.id); if (error) { dit("Pas enregistré, réessaie"); return false; } Object.assign(c, maj); return true; }
  async function utilise(c, montant, info) {
    /* 14/12 (D283) : une carte prestation sert UNE fois, en entier. On ne l'écrit que si elle n'a pas encore servi sur le serveur
       (un autre téléphone a pu l'utiliser entre-temps) ; le serveur refuse aussi une 2e utilisation (serveur/sql/61-carte-prestation.sql) */
    if (estP(c)) { if (!(+c.reste > 0)) { dit("Cette carte a déjà servi"); return false; }
      const us = (c.utilisations || []).concat([Object.assign({ le: new Date().toISOString(), montant: Math.round((+montant || +c.montant) * 100) / 100 }, info || {})]);
      const maj = { reste: 0, utilisations: us, utilisee_le: new Date().toISOString() };
      const { data, error } = await sb.from("cartes_cadeaux").update(maj).eq("id", c.id).gt("reste", 0).select("id");
      if (error || !(data || []).length) { const deja = !error || /deja|servi/i.test(String(error.message || ""));
        if (deja) { c.reste = 0; G.liste = null; } dit(deja ? "Cette carte a déjà servi" : "Pas enregistré, réessaie"); return false; }
      Object.assign(c, maj); return true; }
    const m = Math.round(Math.min(+c.reste, montant) * 100) / 100; if (!(m > 0)) return false;
    const reste = Math.round((+c.reste - m) * 100) / 100, us = (c.utilisations || []).concat([Object.assign({ le: new Date().toISOString(), montant: m }, info || {})]);
    return enregistre(c, { reste, utilisations: us, utilisee_le: reste <= 0 ? new Date().toISOString() : null }); }
  async function annule(c) {
    /* 25/12 : on relit la carte avant (l'acheteuse a pu être remboursée, ou un autre téléphone a pu l'utiliser, depuis que l'écran est ouvert) */
    const { data: v, error } = await sb.from("cartes_cadeaux").select("*").eq("id", c.id).maybeSingle();
    if (error || !v) return dit("Pas enregistré, réessaie"); Object.assign(c, v);
    if (REMBOURSEE(c)) return dit("Cette carte est remboursée : elle ne peut plus servir");
    const us = (c.utilisations || []).slice(), u = us.pop(); if (!u) return;
    if (await enregistre(c, { reste: estP(c) ? +c.montant : Math.round((+c.reste + +u.montant) * 100) / 100, utilisations: us, utilisee_le: null })) dit(u.ticket ? `C’est remis sur la carte. Le ticket n° ${u.ticket} reste dans ta caisse.` : "C’est remis sur la carte ✓"); }

  /* « Encaisser » (app2.js) : payer tout ou partie avec une carte cadeau ; le ticket ne compte que ce qui est payé ce jour-là */
  let PRE = null, CHOIX = false;
  window.__ccEnc = {
    pre: () => { const c = PRE; PRE = null; CHOIX = false; return c; }, prix: c => Math.max(+c.reste || 0, prixAuj(c)),
    ligne: r => {
      if (!PRO()) return ""; if (G.liste == null) { charge().then(() => { const z = document.getElementById("k-cc"); if (z && K.r === r) z.innerHTML = __ccEnc.ligne(r); }); return ""; }
      const cours = G.liste.filter(enCours); if (!K.cc && !cours.length) return "";
      if (K.cc) return `<div class="k-cc"><div class="k-cc-a"><div class="t">Carte cadeau n° ${num(K.cc)}<small>Pour ${esc2(K.cc.pour || "")} · ${estP(K.cc) ? esc2(K.cc.presta) + " offerte" : "reste " + euro(K.cc.reste) + " dessus"}</small></div><b data-k-cc></b><button type="button" data-cc="k-enleve">Enlever</button></div>
        <div class="k-cc-a" style="border-top:1px solid #ECE6E1"><div class="t">Reste à payer</div><b data-k-reste></b></div></div>`;
      if (!CHOIX) return `<button type="button" class="k-cc-ouvre" data-cc="k-choix">${sv(IC.cad)}Payer avec une carte cadeau</button>`;
      const p = String((r.clientes && r.clientes.prenom) || "").toLowerCase(), tri = cours.slice().sort((a, b) => (String(a.pour).toLowerCase() === p ? 0 : 1) - (String(b.pour).toLowerCase() === p ? 0 : 1));
      return `<div class="k-cc">${tri.slice(0, 8).map(c => `<button type="button" class="cc-l" data-cc="k-prend" data-id="${c.id}"><span class="pc"></span><div class="t">${esc2(c.pour)}${c.de ? " · de " + esc2(c.de) : ""}<small>n° ${num(c)}${estP(c) ? " · " + esc2(c.presta) : ""} · jusqu’au ${dateFr(c.valable_jusqu)}</small></div><span class="e">${estP(c) ? "Prestation" : euro(c.reste)}</span></button>`).join("")}</div>`;
    },
    utilise: async (c, montant, r, t) => { if (!c || !(montant > 0)) return; const v = (G.liste || []).find(x => x.id === c.id) || c;
      return utilise(v, montant, { ticket: t && t.numero, rdv: r && r.id, qui: typeof nomRdv === "function" && r ? nomRdv(r) : "" }); },
    /* juste avant d'écrire le ticket : une carte prestation déjà utilisée (sur un autre téléphone) n'est plus déduite */
    libre: async c => { if (!estP(c)) return true; const { data, error } = await sb.from("cartes_cadeaux").select("reste").eq("id", c.id).maybeSingle();
      if (error || !data) return !!error; if (+data.reste > 0) return true; c.reste = 0; G.liste = null; return false; }
  };
  const redessineK = () => { const z = document.getElementById("k-cc"); if (z && K.r) z.innerHTML = __ccEnc.ligne(K.r); if (typeof majFinal === "function") majFinal(); };

  /* ---------- 09/12 (Marie : « quand on glisse, ça propose d'effacer, et on met Effacer oui ou non ») ----------
     Une carte de la liste glissée vers la gauche : le rouge « Effacer » apparaît derrière (même geste que la liste d'attente, retours-0512.js :
     la ligne suit le doigt 1:1, puis un ressort qui garde l'élan). Toucher « Effacer » (ou glisser jusqu'au bout) → « Effacer la carte de Léa ? Non / Oui, effacer ».
     La vente reste dans la caisse (un ticket ne s'efface jamais).
     23/12 : la bande n'est plus rouge et n'a plus de mot : bleu nuit + corbeille (règle de Marie du 22/12, glisse-supprimer.js). */
  const POUB = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/></svg>';
  const st3 = document.createElement("style");
  st3.textContent = `
#E .cc-ecran .cc-bl{position:relative}
#E .cc-ecran .cc-bl>.cc-l[data-cc="ouvre"]{position:relative;z-index:1;background:#fff;touch-action:pan-y;will-change:transform;-webkit-user-select:none;user-select:none}
#E .cc-ecran .cc-bl>.cc-l.cc-part{transition:height .26s ease,min-height .26s ease,padding .26s ease,opacity .2s;overflow:hidden;opacity:0}
#E .cc-eff{position:absolute;right:0;z-index:0;display:flex;align-items:center;justify-content:flex-start;width:0;overflow:hidden;border:0;padding:0;background:var(--n9-nuit,#1C2B4B);color:#fff;font:500 15px Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}
#E .cc-eff>span{flex:none;display:flex;align-items:center;justify-content:center;gap:6px;width:96px;height:100%;will-change:transform}
#E .cc-eff:active{background:#14203A}
#E .cc-eff svg{width:21px;height:21px}
.cc-sup-fond{position:fixed;inset:0;z-index:320;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(30,20,22,.4);touch-action:none;cursor:pointer;animation:ccSupF .18s ease both}
.cc-sup-boite{box-sizing:border-box;cursor:default;width:100%;max-width:340px;border-radius:24px;background:#fff;padding:22px 18px 18px;text-align:center;font:300 14px/1.5 Jost,sans-serif;color:var(--v-doux,#6B625C);animation:ccSupB .22s cubic-bezier(.2,.85,.25,1) both}
.cc-sup-boite b{display:block;margin-bottom:6px;font-weight:500;font-size:17px;line-height:1.3;color:var(--v-fonce,#1E1C1B);overflow-wrap:anywhere}
.cc-sup-boite p{margin:0}.cc-sup-boite p.rouge{margin-top:6px;color:#A33A2E;font-weight:500}
.cc-sup-bts{display:flex;gap:8px;margin-top:18px}.cc-sup-bts button{flex:1;min-height:48px;border:0;border-radius:99px;padding:13px 4px;white-space:nowrap;font:400 15px/1.2 Jost,sans-serif;background:#F3EEE9;color:var(--v-fonce,#1E1C1B);cursor:pointer}
.cc-sup-bts [data-ccs="oui"]{background:#A33A2E;color:#fff}.cc-sup-bts button[disabled]{opacity:.6}
@keyframes ccSupF{from{opacity:0}}@keyframes ccSupB{from{opacity:0;transform:scale(.94)}}
@media (prefers-reduced-motion:reduce){.cc-sup-fond,.cc-sup-boite{animation:none}#E .cc-ecran .cc-bl>.cc-l.cc-part{transition:none}}`;
  document.head.appendChild(st3);
  const vibre = g => { try { window.tic && tic(g || "choix"); } catch (_) {} };
  const OUV = -96, RK = 380, RC = 2 * Math.sqrt(380) * .82;   /* ressort : à peine un rebond */
  let GL = null, MANGE = 0;
  const ligneCC = t => t && t.closest && t.closest('.fc .cc-ecran .cc-bl>.cc-l[data-cc="ouvre"]');
  const large = l => l.offsetWidth || 340, loin = l => -Math.max(170, large(l) * .6);
  const rouge = l => { if (l._b && l._b.isConnected) return l._b; const bl = l.parentElement;
    bl.insertAdjacentHTML("beforeend", `<button type="button" class="cc-eff" data-id="${l.dataset.id}"><span>${POUB}</span></button>`);
    const b = bl.lastElementChild; b.style.top = l.offsetTop + "px"; b.style.height = l.offsetHeight + "px"; b.setAttribute("aria-label", "Effacer cette carte cadeau"); return (l._b = b); };
  const pose = (l, x) => { l._x = x; l.style.transform = x ? `translateX(${x}px)` : ""; const b = l._b; if (!b) return;
    const w = Math.min(large(l), Math.max(0, -x)); b.style.width = w + "px"; b.firstElementChild.style.transform = w < 96 ? `translateX(${w - 96}px)` : ""; };
  const arrete = l => { if (l && l._raf) cancelAnimationFrame(l._raf); if (l) l._raf = 0; };
  function ressort(l, cible, v0, fin) {
    arrete(l); let x = l._x || 0, v = v0 || 0, t0 = performance.now();
    if (doux()) { pose(l, cible); if (fin) fin(); return; }
    const pas = t => { let dt = Math.min(.05, (t - t0) / 1000); t0 = t;
      while (dt > 0) { const h = Math.min(.004, dt); v += (-RK * (x - cible) - RC * v) * h; x += v * h; dt -= h; }
      if (Math.abs(x - cible) < .4 && Math.abs(v) < 10) { l._raf = 0; pose(l, cible); if (fin) fin(); return; }
      pose(l, x); l._raf = requestAnimationFrame(pas); };
    l._raf = requestAnimationFrame(pas);
  }
  const range = l => { if (!l) return; const b = l._b; l._b = null; if (b) b.remove(); l.style.transform = ""; l._x = 0; };
  const referme = (l, vite, v0) => { if (!l) return; l.classList.remove("cc-ouv"); if (vite) { arrete(l); range(l); return; } ressort(l, 0, v0, () => range(l)); };
  const refermeTout = sauf => E.querySelectorAll(".cc-ecran .cc-l.cc-ouv").forEach(x => { if (x !== sauf) referme(x); });
  /* ---------- 23/12 (tour « plus intuitive », Marie : « ok ») : le geste se montre tout seul ----------
     Rien n'annonçait qu'une carte s'efface en la glissant. La 1re carte de la liste glisse un peu toute seule, montre la corbeille, et revient. Pas de phrase.
     Une fois par jour, 3 jours au plus, et plus jamais dès qu'elle a glissé une carte elle-même (mêmes règles que glisse-supprimer.js, Marie, 22/12 :
     « un petit effet pour qu'elle comprenne »). Un doigt posé pendant ce temps prend la main. */
  const CLE_I = "loginail-cc-glisse-indice", memI = () => { try { return JSON.parse(localStorage.getItem(CLE_I)) || {}; } catch (_) { return {}; } };
  const noteI = o => { try { localStorage.setItem(CLE_I, JSON.stringify(o)); } catch (_) {} };
  const saitCC = () => { const m = memI(); if (!m.su) noteI({ ...m, su: 1 }); };
  let IND = null, tI = 0, tI2 = 0;
  const finIndice = () => { clearTimeout(tI); clearTimeout(tI2); const l = IND; IND = null; if (l && l.isConnected) l.classList.add("cc-ouv"); };   /* un doigt arrive : comme si elle l'avait ouverte */
  function indiceCC() {
    clearTimeout(tI); tI = setTimeout(() => {
      if (IND || GL || document.hidden || VUE.e !== "liste" || document.querySelector(".cc-sup-fond")) return;
      const m = memI(), j = new Date().toDateString(); if (m.su || (m.n || 0) >= 3 || m.j === j) return;
      const l = E.querySelector('.fc .cc-ecran .cc-bl>.cc-l[data-cc="ouvre"]'); if (!l || l._x || l.classList.contains("cc-part")) return;
      const b = l.getBoundingClientRect(), t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); if (!b.height || !t || !l.contains(t)) return;   /* bien à l'écran, rien par-dessus */
      noteI({ ...m, n: (m.n || 0) + 1, j }); IND = l; rouge(l);
      ressort(l, OUV, 0, () => { tI2 = setTimeout(() => { if (IND !== l) return; IND = null; referme(l); }, 650); });
    }, 900);
  }
  E.addEventListener("pointerdown", e => {
    if (e.button) return; if (IND) finIndice(); const l = ligneCC(e.target); refermeTout(l);
    if (!l || l.classList.contains("cc-part")) return; arrete(l);
    GL = { l, x: e.clientX, y: e.clientY, x0: l._x || 0, dx: l._x || 0, sens: 0, loin: false, h: [[e.clientX, e.timeStamp]] };
  }, { passive: true });
  E.addEventListener("pointermove", e => {
    if (!GL) return; const dx = e.clientX - GL.x, dy = e.clientY - GL.y;
    if (!GL.sens) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; GL.sens = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (GL.sens === "x") { saitCC(); try { GL.l.setPointerCapture(e.pointerId); } catch (_) {} rouge(GL.l); GL.x = e.clientX - (GL.dx - GL.x0); }
      else if (!GL.x0) { GL = null; return; } }
    if (GL.sens !== "x") return;
    const W = large(GL.l); let v = GL.x0 + (e.clientX - GL.x); if (v > 0) v *= .2; if (v < -W) v = -W + (v + W) * .25;   /* résistance aux bords */
    const lo = v < loin(GL.l); if (lo !== GL.loin) { GL.loin = lo; vibre(lo ? "moyen" : "choix"); }
    GL.dx = v; pose(GL.l, v); GL.h.push([e.clientX, e.timeStamp]); if (GL.h.length > 6) GL.h.shift();
  }, { passive: true });
  const lache = e => {
    if (!GL) return; const g = GL; GL = null; if (g.sens !== "x") return;
    const h = g.h.filter(p => p[1] >= g.h[g.h.length - 1][1] - 100), p0 = h[0], p1 = h[h.length - 1];
    let vit = p1[1] > p0[1] ? (p1[0] - p0[0]) / (p1[1] - p0[1]) * 1000 : 0; if (e && e.type === "pointercancel") vit = 0;
    MANGE = Date.now();   /* le doigt levé après un glissé n'ouvre pas la carte */
    const fin = g.dx + vit * .16;
    if (fin < OUV / 2 || g.loin) { if (!g.l.classList.contains("cc-ouv")) vibre(); g.l.classList.add("cc-ouv"); ressort(g.l, OUV, vit);
      if (g.loin && vit < 300) question(g.l.dataset.id); }   /* tout au bout : la question tout de suite */
    else referme(g.l, false, vit);
  };
  E.addEventListener("pointerup", lache); E.addEventListener("pointercancel", lache);
  /* la question au milieu de l'écran */
  const fermeQ = () => document.querySelectorAll(".cc-sup-fond").forEach(x => x.remove());
  function question(id) {
    const c = (G.liste || []).find(x => x.id === id); if (!c) return; fermeQ();
    const reste = enCours(c) && +c.reste > 0;
    document.body.insertAdjacentHTML("beforeend", `<div class="cc-sup-fond" data-id="${esc2(id)}"><div class="cc-sup-boite" role="alertdialog" aria-modal="true" aria-labelledby="cc-sup-t">
      <b id="cc-sup-t">Effacer la carte de ${esc2(c.pour || "cette cliente")}&nbsp;?</b><p>Carte n° ${num(c)} de ${euro(c.montant)}. La vente reste dans ta caisse.</p>
      ${reste ? `<p class="rouge">Il reste ${euro(c.reste)} dessus&nbsp;: la carte ne pourra plus servir.</p>` : ""}
      <div class="cc-sup-bts"><button data-ccs="non">Non</button><button data-ccs="oui">Oui, effacer</button></div></div></div>`);
  }
  async function efface(id, bouton) {
    const c = (G.liste || []).find(x => x.id === id); if (!c) return fermeQ(); bouton.disabled = true;
    const { error } = await sb.from("cartes_cadeaux").delete().eq("id", id);
    fermeQ(); if (error) { console.warn(error); refermeTout(); return dit("Pas de connexion : réessaie"); }
    const l = E.querySelector(`.fc .cc-ecran .cc-l[data-cc="ouvre"][data-id="${id}"]`);
    if (l && !doux()) { const b = l._b; l.style.height = l.offsetHeight + "px"; l.getBoundingClientRect(); l.classList.add("cc-part"); l.style.height = l.style.minHeight = "0px"; l.style.paddingTop = l.style.paddingBottom = "0px";
      if (b) { b.style.transition = "height .26s ease"; b.style.height = "0px"; } }
    G.liste = (G.liste || []).filter(x => x.id !== id); vibre("succes");
    setTimeout(() => { if (E.querySelector(".fc .cc-ecran") && VUE.e === "liste") montre(); dit("Carte effacée"); }, l && !doux() ? 260 : 0);
  }
  document.addEventListener("touchend", e => { const t = e.target; if (!t.classList || !t.classList.contains("cc-sup-fond")) return;
    e.preventDefault(); e.stopPropagation(); if (!t.querySelector("[disabled]")) { fermeQ(); refermeTout(); } }, { capture: true, passive: false });
  document.addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    const fond = t.closest(".cc-sup-fond");
    if (fond) { e.stopImmediatePropagation(); e.preventDefault(); const q = t.closest("[data-ccs]");
      if (q && q.dataset.ccs === "oui") return efface(fond.dataset.id, q);
      if (fond.querySelector("[disabled]")) return;
      if (q || t === fond) { fermeQ(); refermeTout(); } return; }
    const b = t.closest(".cc-eff"); if (b) { e.stopImmediatePropagation(); e.preventDefault(); return question(b.dataset.id); }
    const l = ligneCC(t);
    if (l && (Date.now() - MANGE < 450 || l.classList.contains("cc-ouv"))) { e.stopImmediatePropagation(); e.preventDefault(); if (l.classList.contains("cc-ouv") && Date.now() - MANGE >= 450) referme(l); return; }
    if (!l && E.querySelector(".cc-ecran .cc-l.cc-ouv")) refermeTout();
  }, true);

  /* ---------- les touchers ---------- */
  document.addEventListener("click", async e => {
    const a = e.target.closest && e.target.closest("[data-cc]"); if (!a) return; e.stopPropagation(); e.preventDefault();
    const k = a.dataset.cc, c = a.dataset.id && (G.liste || []).find(x => x.id === a.dataset.id);
    if (k === "ouvre-reglages") return ouvreCadeau();
    if (k === "liste") { VUE = { e: "liste", id: null }; return montre(); }
    if (k === "creer") { N = { montant: 50, autre: false, pour: "", de: "", duree: 12, paye: "especes", sorte: "montant" }; VUE = { e: "creer", id: null }; return montre(); }
    if (k === "m") { N.montant = +a.dataset.m; N.autre = false; return montre(); }
    if (k === "sorte") { const P = a.dataset.s === "presta"; if ((N.sorte === "presta") === P) return; N.sorte = P ? "presta" : "montant";
      if (P) { N.m0 = N.montant; N.autre0 = N.autre; const p = PRESTAS().find(x => x.id === N.presta_id); N.montant = p ? +p.prix : 0; } else { N.montant = N.m0 || 50; N.autre = !!N.autre0; }
      const y = (E.querySelector(".fc .cc-ecran") || {}).parentElement; const sy = y ? y.scrollTop : 0; N.segAvant = !P; montre(); delete N.segAvant; const y2 = (E.querySelector(".fc .cc-ecran") || {}).parentElement; if (y2) y2.scrollTop = sy;
      /* le fond blanc glisse de l'ancienne case vers la nouvelle (0,32 s ; immédiat si « Moins d'animations », règle CSS plus haut) */
      const sg = E.querySelector(".fc .cc-seg"); if (sg) { void sg.offsetWidth; sg.classList.toggle("p", P); } return; }
    if (k === "pr") { const p = PRESTAS().find(x => x.id === a.dataset.p); if (!p) return; N.presta_id = p.id; N.presta = p.nom; N.montant = +p.prix;
      a.parentElement.querySelectorAll(".cc-pr").forEach(b => { const on = b === a; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); });
      const z = document.getElementById("cc-apercu"); if (z) z.innerHTML = carteCad(Object.assign({}, N, { valable_jusqu: isoJour(plusMois(new Date(), N.duree)), reste: N.montant }));
      const lg = a.parentElement.nextElementSibling; if (lg && lg.classList.contains("cc-leg")) lg.textContent = `Elle sert une seule fois. Le prix d’aujourd’hui (${euro(p.prix)}) s’écrit dans ta caisse.`; return; }
    if (k === "utiliser-p" && c) { a.disabled = true; if (await utilise(c, prixAuj(c), {})) dit("Carte utilisée ✓ · elle est dans « Utilisées »"); return montre(); }
    if (k === "autre") { N.autre = true; N.montant = 0; montre(); const i = document.getElementById("cc-mt"); if (i) i.focus(); return; }
    if (k === "duree") { N.duree = +a.dataset.d; return montre(); }
    if (k === "paye") { N.paye = a.dataset.p; E.querySelectorAll('[data-cc="paye"]').forEach(b => b.classList.toggle("on", b === a)); return; }
    if (k === "cree") return cree(a);
    if (k === "ouvre" && c) { VUE = { e: "carte", id: c.id }; return montre(); }
    if (k === "prete" && c) { VUE = { e: "prete", id: c.id }; return montre(); }
    if ((k === "envoie" || k === "enreg") && c) { const av = a.innerHTML; a.disabled = true; a.textContent = "Un instant…";
      try { const b = await imageCad(c); await partageImage(b, `carte-cadeau-${num(c)}.png`, k === "envoie" ? texteCad(c) : "", null); if (k === "enreg" && navigator.canShare) dit("Touche « Enregistrer l’image » pour la garder dans tes Photos"); }
      catch (x) { console.error(x); dit("Oups, l’image ne s’est pas faite. Réessaie."); }
      if (a.isConnected) { a.disabled = false; a.innerHTML = av; } return; }
    if (k === "utiliser" && c) { const r = (S.rdv || []).find(x => x.id === a.dataset.rdv); if (!r || typeof feuilleEncaisser !== "function") return; PRE = c; feuilleEncaisser(r.id); return; }
    if (k === "utiliser-m" && c) { const i = document.getElementById("cc-u"), v = +String((i && i.value) || "").replace(/[\s€]/g, "").replace(",", ".");
      if (!(v > 0)) { dit("Écris le montant à enlever de la carte"); if (i) i.focus(); return; }
      if (v > +c.reste) { dit(`Il ne reste que ${euro(c.reste)} sur la carte`); return; }
      a.disabled = true; if (await utilise(c, v)) { dit(+c.reste > 0 ? `− ${euro(v)} · il reste ${euro(c.reste)}` : "Carte utilisée en entier ✓"); } montre(); return; }
    if (k === "annule" && c) { a.disabled = true; await annule(c); return montre(); }
    if (k === "k-choix") { CHOIX = true; return redessineK(); }
    if (k === "k-prend" && c) { K.cc = c; CHOIX = false; return redessineK(); }
    if (k === "k-enleve") { K.cc = null; CHOIX = false; return redessineK(); }
  }, true);
  document.addEventListener("input", e => { const t = e.target; if (!N || !t.id || !t.id.startsWith("cc-")) return;
    if (t.id === "cc-mt") N.montant = +String(t.value).replace(/[\s€]/g, "").replace(",", ".") || 0; else if (t.id === "cc-pour") N.pour = t.value; else if (t.id === "cc-de") N.de = t.value; else return;
    const z = document.getElementById("cc-apercu"); if (z) z.innerHTML = carteCad(Object.assign({}, N, { valable_jusqu: isoJour(plusMois(new Date(), N.duree)), reste: N.montant })); });

  /* =====================================================================================
     3 · LES RÉGLAGES : la carte de fidélité (au-dessus de ses réglages) + la ligne « Carte cadeau »
     ===================================================================================== */
  const ICC = '<span class="s5-ic"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + IC.cad + "</svg></span>";
  const CADENAS = '<svg viewBox="0 0 12 13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="1.3" y="5.6" width="9.4" height="6.6" rx="2"/><path d="M3.4 5.6V4a2.6 2.6 0 0 1 5.2 0v1.6"/></svg>';
  const re0 = VUES.re;
  VUES.re = () => { const h = re0(), f = document.createElement("div"); f.innerHTML = h; const sw = f.querySelector('[data-fi="fid-on"]'), liste = sw && sw.closest(".liste"); if (!liste) return h;
    if (sw.classList.contains("on")) { const n = Math.max(1, +((liste.querySelector(".fi-pas b") || {}).textContent || 10)), perso = ((liste.querySelector("#fi-cad") || {}).value || "").trim();
      const cad = perso || ((liste.querySelector(".fi-puces .on") || {}).textContent || "votre cadeau"), fait = Math.max(1, Math.min(6, n - 1));
      liste.insertAdjacentHTML("beforebegin", `<div class="cf-reglage">${carteFid({ salon: nomSalon(), n, fait, cadeau: cad })}<p class="cf-leg">Ce que voit ta cliente</p></div>`); }
    const pro = PRO();
    liste.insertAdjacentHTML("beforeend", `<div class="ligne cc-reg" data-cc="ouvre-reglages" role="button">${ICC}<div class="t">Carte cadeau<span>${pro ? "Créer, envoyer, utiliser tes cartes" : "Tes clientes l’offrent, tu l’encaisses"}</span></div>${pro ? '<span class="fl" style="opacity:.4">›</span>' : `<span class="pro-cad">${CADENAS}Plus</span>`}</div>`);
    return f.innerHTML; };
  const st2 = document.createElement("style");
  st2.textContent = `#E .cc-reg{cursor:pointer}#E .cc-reg .s5-ic{background:var(--v-rose,#F5E6E4);color:var(--v-acc,#B5475E)}#E .cf-reglage{margin:0 0 12px}`;
  document.head.appendChild(st2);
})();
