/* Mon site (D203, 03/12) : tout sur un écran, page par page ; en descendant, son site dans un téléphone en 3D.
   Repris de la maquette validée site/idees/mon-site-0312/maquette-ms.js (version L). « Changer mon look » = le studio de D195 (glisser-site.js). */
/* MAQUETTE (03/12, Marie : « Mon site, propose-moi autre chose en fluide ») — pas dans l'appli en ligne.
   Posé par-dessus la VRAIE appli : les boutons touchent les vrais écrans (Prestations, Photos, Personnaliser, Mettre en ligne…).
   ?ms=A : « Vitrine »  ·  ?ms=B : « Cartes à glisser » */
(function () {
  const V = "L";   /* D203 : seule la version L (« tout sur un écran + son site dans un téléphone en 3D ») est gardée */
  /* lien d'essai : ?ouvre=si ouvre tout de suite l'onglet Mon site */
  if (/[?&]ouvre=si/.test(location.search)) { let n = 0; const t0 = setInterval(() => { const bt = document.querySelectorAll("nav.ong button")[3]; if (bt || ++n > 60) { clearInterval(t0); if (bt) bt.click(); } }, 200); }
  const ACC = "var(--v-acc,#B5475E)", FONCE = "var(--v-fonce,#2A1B1E)", DOUX = "var(--v-doux,#776D64)", PALE = "var(--v-rose,#F5E6E4)";
  const css = `
#gl-bulle,#gl-poignee{display:none!important}#E:not(.msx-studio) #gl-scene,#E:not(.msx-studio) .gl-barre{display:none!important}
#E.msx-studio{--gl-h:0px!important;--gl-top:0px!important}
html body #E:not(.msx-studio) .vue[data-p="si"].msx-on{transform:none!important;translate:none!important}html body #E .vue[data-p="si"].msx-on{top:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;padding-top:0!important}
html body #E .vue[data-p="si"].msx-on>:not(.msx){display:none!important}
#E .msx{padding:calc(env(safe-area-inset-top,0px) + 22px) 18px 150px;font-family:Jost,-apple-system,system-ui,sans-serif;color:${FONCE}}
#E .msx button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
#E .msx .pr{transition:transform .12s ease-out}#E .msx .pr:active{transform:scale(.97)}
#E .msx .pill{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:99px;background:rgba(255,255,255,.75);font-size:12.5px;color:${DOUX}}
#E .msx .pill i{width:7px;height:7px;border-radius:50%;background:#E0A14B}#E .msx .pill.ok i{background:#3FA66B}
#E .msx h1{margin:8px 0 2px;font:700 22px/1.15 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em}
#E .msx .url{font-size:13px;color:${DOUX}}
#E .msx .go{display:block;width:100%;height:54px;border-radius:99px;background:${ACC}!important;color:#fff!important;font-size:16.5px!important;font-weight:500!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.35),0 10px 24px -8px color-mix(in srgb,${ACC} 60%,transparent)}
#E .msx .k{margin:26px 4px 9px;font-size:13px;color:${DOUX}}
#E .msx .liste{border-radius:18px;background:#fff;overflow:hidden}
#E .msx .lg{display:flex;align-items:center;gap:12px;width:100%;padding:13px 15px;text-align:left;border-bottom:.5px solid rgba(0,0,0,.07)!important}
#E .msx .lg:last-child{border-bottom:0!important}#E .msx .lg b{flex:1;font-weight:400;font-size:15.5px}#E .msx .lg small{font-size:13px;color:${DOUX}}#E .msx .lg em{font-style:normal;color:#C9BFB6}
#E .msx .alerte{display:flex;align-items:center;gap:10px;width:100%;margin-top:14px;padding:12px 15px;border-radius:16px;background:#FFF4E3;text-align:left;font-size:14px;color:#8A5A14}
#E .msx .alerte i{flex:none;width:8px;height:8px;border-radius:50%;background:#E0A14B}#E .msx .alerte span{flex:1}

/* ---------- A · Vitrine ---------- */
#E .msx-a .haut{text-align:center}
#E .msx-a .hero{position:relative;display:block;width:100%;height:min(44vh,370px);margin-top:16px;border-radius:30px;overflow:hidden;background:#E9E1DC center/cover;touch-action:pan-x;
  box-shadow:0 24px 40px -28px rgba(40,20,25,.55);will-change:transform;transform-origin:50% 0}
#E .msx-a .hero::after{content:"";position:absolute;inset:auto 0 0;height:46%;background:linear-gradient(transparent,rgba(20,12,14,.55))}
#E .msx-a .tire{position:absolute;top:12px;left:50%;transform:translateX(-50%);z-index:2;display:flex;align-items:center;gap:6px;padding:7px 13px;border-radius:99px;font-size:13px;color:#fff;white-space:nowrap;
  background:rgba(30,20,22,.38);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);transition:opacity .3s}
#E .msx-a .hero-bas{position:absolute;left:14px;right:14px;bottom:14px;z-index:2;display:flex;gap:8px}
#E .msx-a .verre{flex:1;height:46px;border-radius:99px;color:#fff!important;font-size:15px!important;border:.5px solid rgba(255,255,255,.55)!important;
  background:rgba(255,255,255,.22)!important;-webkit-backdrop-filter:blur(16px) saturate(160%);backdrop-filter:blur(16px) saturate(160%)}
#E .msx-a .pastilles{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -18px;padding:2px 18px 6px;scrollbar-width:none}
#E .msx-a .pastilles::-webkit-scrollbar{display:none}
#E .msx-a .pa{flex:none;width:122px;scroll-snap-align:start;border-radius:20px;background:#fff;overflow:hidden;text-align:left}
#E .msx-a .pa .im{height:92px;background:${PALE} center/cover;display:grid;place-items:center;color:${ACC}}
#E .msx-a .pa .gr{display:grid;grid-template-columns:1fr 1fr;gap:2px;height:92px}#E .msx-a .pa .gr span{background:#eee center/cover}
#E .msx-a .pa .li{height:92px;padding:10px 11px 0;background:${PALE};font-size:11.5px;line-height:1.55;color:${FONCE};overflow:hidden}
#E .msx-a .pa .li div{display:flex;justify-content:space-between;gap:6px;white-space:nowrap}#E .msx-a .pa .li div span:first-child{overflow:hidden;text-overflow:ellipsis}
#E .msx-a .pa b{display:block;padding:9px 11px 0;font-weight:500;font-size:14px}#E .msx-a .pa small{display:block;padding:1px 11px 11px;font-size:12px;color:${DOUX};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .msx-a .bas-go{margin-top:14px}
#E .msx-a .entre{animation:msx-in .5s cubic-bezier(.2,.9,.25,1) both}#E .msx-a .entre2{animation-delay:.06s}#E .msx-a .entre3{animation-delay:.12s}
@keyframes msx-in{from{opacity:0;transform:translateY(14px) scale(.985)}}

/* ---------- B · Cartes à glisser ---------- */
#E .msx-b{padding-left:0;padding-right:0}
#E .msx-b .haut{padding:0 22px;display:flex;align-items:flex-end;justify-content:space-between;gap:10px}
#E .msx-b .haut h1{margin:4px 0 0;font-size:24px}
#E .msx .rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:18px calc((100% - 76%) / 2) 10px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
#E .msx .rail::-webkit-scrollbar{display:none}
#E .msx .ca{position:relative;display:block;cursor:pointer;flex:none;width:76%;height:min(54vh,440px);scroll-snap-align:center;border-radius:28px;overflow:hidden;background:#fff;text-align:left;
  box-shadow:0 22px 40px -30px rgba(40,20,25,.6);transform:scale(var(--s,1));transition:transform .08s linear;will-change:transform}
#E .msx .ca .cph{position:absolute;inset:0;background:${PALE} center/cover}
#E .msx .ca .cph::after{content:"";position:absolute;inset:auto 0 0;height:50%;background:linear-gradient(transparent,rgba(20,12,14,.6))}
#E .msx .ca .ctx{position:absolute;left:18px;right:18px;bottom:18px;z-index:2;color:#fff}
#E .msx .ca .ctx b{display:block;font:700 21px/1.15 LoginailTitre,Jost,sans-serif}#E .msx .ca .ctx small{font-size:13.5px;opacity:.9}
#E .msx .ca .cmo{position:absolute;top:14px;right:14px;z-index:2;padding:6px 12px;border-radius:99px;font-size:13px;color:#fff;background:rgba(30,20,22,.35);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
#E .msx .ca.clair .ctx{color:${FONCE}}#E .msx .ca.clair .cmo{color:${ACC};background:${PALE}}
#E .msx .ca .ccorps{position:absolute;inset:58px 18px 86px;overflow:hidden}
#E .msx .ca .presta{display:flex;justify-content:space-between;gap:10px;padding:11px 0;border-bottom:.5px solid rgba(0,0,0,.08);font-size:15px}#E .msx .ca .presta span:last-child{color:${ACC};white-space:nowrap}
#E .msx .ca .grille{display:grid;grid-template-columns:1fr 1fr;gap:6px;height:100%}#E .msx .ca .grille span{border-radius:14px;background:#eee center/cover}
#E .msx .ca .gros{font:700 44px/1 LoginailTitre,Jost,sans-serif;color:${ACC}}
#E .msx .ca .alerte-c{background:#FFF4E3}#E .msx .ca .alerte-c .ctx{color:#8A5A14}
#E .msx .points{display:flex;justify-content:center;gap:6px;margin:4px 0 0}#E .msx .points i{width:6px;height:6px;border-radius:3px;background:rgba(0,0,0,.15);transition:width .25s,background .25s}
#E .msx .points i.on{width:18px;background:${ACC}}
#E .msx-b .pied{padding:0 18px}#E .msx-b .go{margin-top:18px}
/* ---------- C · Vitrine + cartes qui s'ouvrent en grand ---------- */
#E .msx-c .rail{margin:0 -18px;padding:4px 18px 10px;scroll-padding:0 18px}
#E .msx-c .ca{width:64%;height:300px;scroll-snap-align:start}
#E .msx-c .ca .ctx b{font-size:18px}#E .msx-c .ca .presta{font-size:13.5px;padding:8px 0}#E .msx-c .ca .presta span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .msx-c .ca .ccorps{inset:50px 16px 74px}
#E .msx .msx-zoom{position:fixed!important;z-index:9999;pointer-events:none;box-shadow:0 30px 60px -20px rgba(0,0,0,.4)!important}
/* ---------- D · les pages de ton site ---------- */
#E .msx-d{padding-left:0;padding-right:0}
#E .msx-d .haut{padding:0 18px;display:flex;align-items:center;justify-content:space-between}
#E .msx-d .dsegs{display:flex;gap:4px;padding:12px 18px 0}#E .msx-d .dsegs i{flex:1;height:3px;border-radius:2px;background:rgba(0,0,0,.12);transition:background .25s}#E .msx-d .dsegs i.on{background:var(--v-acc,#B5475E)}
#E .msx-d .dpager{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-top:10px}#E .msx-d .dpager::-webkit-scrollbar{display:none}
#E .msx-d .dpg{position:relative;flex:none;width:100%;height:min(58vh,480px);scroll-snap-align:center;padding:0 14px;box-sizing:border-box}
#E .msx-d .din{position:relative;height:100%;border-radius:28px;overflow:hidden;background:#fff;box-shadow:0 20px 40px -30px rgba(40,20,25,.6)}
#E .msx-d .cph{position:absolute;inset:0;z-index:0;pointer-events:none;background:var(--v-rose,#F5E6E4) center/cover}
#E .msx-d .cph.fonce::after{content:"";position:absolute;inset:auto 0 0;height:55%;background:linear-gradient(transparent,rgba(20,12,14,.6))}
#E .msx-d .dtitre{pointer-events:none;position:absolute;left:20px;right:20px;bottom:76px;color:#fff;font:700 30px/1.05 LoginailTitre,Jost,sans-serif;z-index:2}
#E .msx-d .dsec{padding:24px 20px 80px;height:100%;box-sizing:border-box;overflow:hidden}
#E .msx-d .dsec h2{margin:0 0 14px;font:700 20px LoginailTitre,Jost,sans-serif;color:var(--v-fonce,#2A1B1E)}
#E .msx-d .dsec .presta{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:.5px solid rgba(0,0,0,.08);font-size:15px}#E .msx-d .dsec .presta span:last-child{color:var(--v-acc,#B5475E)}
#E .msx-d .dsec .grille{display:grid;grid-template-columns:1fr 1fr;gap:6px}#E .msx-d .dsec .grille span{aspect-ratio:1;border-radius:12px;background:#eee center/cover}
#E .msx-d .dsec .gros{font:700 54px/1 LoginailTitre,Jost,sans-serif;color:var(--v-acc,#B5475E)}#E .msx-d .dsec p{margin:8px 0 0;font-size:15px;color:var(--v-doux,#776D64)}
#E .msx-d .dmodif{position:absolute!important;left:50%;bottom:16px;transform:translateX(-50%);z-index:5!important;display:flex;align-items:center;gap:7px;height:44px;padding:0 20px;border-radius:99px;white-space:nowrap;
  background:rgba(255,255,255,.82)!important;-webkit-backdrop-filter:blur(16px) saturate(160%);backdrop-filter:blur(16px) saturate(160%);color:var(--v-acc,#B5475E)!important;font-size:15px!important;font-weight:500!important;box-shadow:0 6px 18px -8px rgba(0,0,0,.35)}
#E .msx-d .dmodif:active{transform:translateX(-50%) scale(.96)}
#E .msx-d .pied{padding:0 18px}#E .msx-d .go{margin-top:16px}/* ---------- E · deux onglets : Mon look / Mes infos ---------- */
#E .msx-e{padding-left:0;padding-right:0}
#E .msx-e .etete{padding:0 20px}#E .msx-e .etete h1{margin:0;font-size:24px}#E .msx-e .etat{margin-top:3px;font-size:13.5px;color:var(--v-doux,#776D64)}
#E .msx-e .seg{position:sticky;top:calc(env(safe-area-inset-top,0px) + 8px);z-index:6;display:grid;grid-template-columns:1fr 1fr;margin:14px 20px 0;padding:3px;border-radius:12px;background:rgba(118,118,128,.12);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
#E .msx-e .seg button{position:relative;z-index:1;height:34px;font-size:14.5px!important;font-weight:500!important;color:var(--v-fonce,#2A1B1E)!important}
#E .msx-e .seg .curseur{position:absolute;top:3px;left:3px;width:calc(50% - 3px);height:34px;border-radius:9px;background:#fff;box-shadow:0 3px 8px rgba(0,0,0,.12),0 1px 1px rgba(0,0,0,.04);will-change:transform}
#E .msx-e .seg .rouge{display:inline-block;width:7px;height:7px;margin-left:6px;border-radius:50%;background:#E0A14B;vertical-align:2px}
#E .msx-e .vol{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;align-items:flex-start}#E .msx-e .vol::-webkit-scrollbar{display:none}
#E .msx-e .pan{flex:none;width:100%;scroll-snap-align:start;scroll-snap-stop:always;padding:14px 18px 0;box-sizing:border-box}
#E .msx-e .ehero{position:relative;height:min(50vh,420px);border-radius:28px;overflow:hidden;background:#E9E1DC center/cover;touch-action:pan-x;box-shadow:0 24px 40px -28px rgba(40,20,25,.55);will-change:transform}
#E .msx-e .ehero::after{content:"";position:absolute;inset:auto 0 0;height:50%;background:linear-gradient(transparent,rgba(20,12,14,.55))}
#E .msx-e .ehero .enom{position:absolute;left:18px;right:18px;bottom:76px;z-index:2;color:#fff;font:700 26px/1.1 LoginailTitre,Jost,sans-serif}
#E .msx-e .ehero .tire{position:absolute;top:12px;left:50%;transform:translateX(-50%);z-index:2;padding:7px 13px;border-radius:99px;font-size:13px;color:#fff;white-space:nowrap;background:rgba(30,20,22,.38);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);transition:opacity .3s}
#E .msx-e .ehero .hero-bas{position:absolute;left:14px;right:14px;bottom:14px;z-index:2;display:flex;gap:8px}
#E .msx-e .verre{flex:1;height:46px;border-radius:99px;color:#fff!important;font-size:15px!important;border:.5px solid rgba(255,255,255,.55)!important;background:rgba(255,255,255,.22)!important;-webkit-backdrop-filter:blur(16px) saturate(160%);backdrop-filter:blur(16px) saturate(160%)}
#E .msx-e .go{margin-top:14px}
#E .msx-e .reste{margin:0 0 4px;padding:14px 16px;border-radius:18px;background:#FFF4E3;color:#8A5A14}
#E .msx-e .reste h3{margin:0 0 6px;font-size:15.5px;font-weight:500}
#E .msx-e .reste button{display:flex;align-items:center;gap:10px;width:100%;padding:8px 0 2px;text-align:left;font-size:15px!important;color:#8A5A14!important}
#E .msx-e .reste button i{flex:none;width:8px;height:8px;border-radius:50%;background:#E0A14B}#E .msx-e .reste button span{flex:1}
#E .msx-e .k:first-child{margin-top:6px}/* ---------- E2 / F : la façon Apple (photo d'un bord à l'autre, verre, ronds, listes sans boîtes) ---------- */
html body #E .vue[data-p="si"].msx-on.msx-plein{padding:0!important}
#E .msx-ap{padding:0 0 150px!important}
#E .msx-ap .aphoto{position:relative;height:min(62vh,520px);background:#E9E1DC center/cover;touch-action:pan-x;will-change:transform;transform-origin:50% 0}
#E .msx-ap .aphoto::after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(20,12,14,.28),transparent 22%,transparent 50%,rgba(20,12,14,.62))}
#E .msx-ap .atitre{position:absolute;left:22px;right:22px;bottom:78px;z-index:2;color:#fff}
#E .msx-ap .atitre h1{margin:0;color:#fff;font:700 30px/1.08 LoginailTitre,Jost,sans-serif;letter-spacing:-.015em}
#E .msx-ap .atitre div{margin-top:4px;font-size:14.5px;opacity:.92}
#E .msx-ap .tire{position:absolute;top:calc(env(safe-area-inset-top,0px) + 14px);left:50%;transform:translateX(-50%);z-index:2;padding:8px 14px;border-radius:99px;font-size:13px;color:#fff;white-space:nowrap;background:rgba(255,255,255,.18);border:.5px solid rgba(255,255,255,.35);-webkit-backdrop-filter:blur(18px) saturate(170%);backdrop-filter:blur(18px) saturate(170%);transition:opacity .3s}
/* le sélecteur en verre, posé à cheval sur le bas de la photo */
#E .msx-ap .aseg{position:absolute;left:22px;right:22px;bottom:16px;z-index:3;display:grid;grid-template-columns:1fr 1fr;padding:4px;border-radius:99px;
  background:rgba(255,255,255,.22);border:.5px solid rgba(255,255,255,.45);-webkit-backdrop-filter:blur(22px) saturate(180%);backdrop-filter:blur(22px) saturate(180%);box-shadow:inset 0 1px 0 rgba(255,255,255,.35)}
#E .msx-ap .aseg button{position:relative;z-index:1;height:42px;border-radius:99px;font-size:15.5px!important;font-weight:500!important;color:#fff!important;transition:color .25s}
#E .msx-ap .aseg button[aria-selected="true"]{color:var(--v-fonce,#2A1B1E)!important}
#E .msx-ap .aseg .curseur{position:absolute;top:4px;left:4px;width:calc(50% - 4px);height:42px;border-radius:99px;background:rgba(255,255,255,.92);box-shadow:0 4px 14px rgba(0,0,0,.14);will-change:transform}
#E .msx-ap .aseg .rouge{display:inline-block;width:7px;height:7px;margin-left:6px;border-radius:50%;background:#E0A14B;vertical-align:2px}
#E .msx-ap .vol{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;align-items:flex-start}#E .msx-ap .vol::-webkit-scrollbar{display:none}
#E .msx-ap .pan{flex:none;width:100%;scroll-snap-align:start;scroll-snap-stop:always;padding:26px 22px 0;box-sizing:border-box}
/* trois boutons ronds, comme sur l'iPhone */
#E .msx .ronds{display:flex;justify-content:center;align-items:flex-start;gap:26px;margin-bottom:2px}
#E .msx .rond{display:flex!important;flex-direction:column;align-items:center;justify-content:flex-start;gap:8px;height:auto!important;min-height:0!important;width:auto!important;line-height:1.2!important;font-size:13px!important;color:var(--v-fonce,#2A1B1E)!important}
#E .msx .rond i{display:grid;place-items:center;width:62px;height:62px;border-radius:50%;background:color-mix(in srgb,var(--v-acc,#B5475E) 12%,#fff);color:var(--v-acc,#B5475E);transition:transform .12s ease-out}
#E .msx .rond:active i{transform:scale(.92)}
#E .msx-ap .go,#E .msx-f .go{margin-top:28px;height:56px}
/* listes sans boîtes : des lignes, une icône ronde, un trait fin */
#E .msx .al{display:flex;align-items:center;gap:14px;width:100%;min-height:56px;text-align:left}
#E .msx .al i{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:color-mix(in srgb,var(--v-acc,#B5475E) 11%,#fff);color:var(--v-acc,#B5475E)}
#E .msx .al span{flex:1;display:flex;align-items:center;gap:10px;min-height:56px;border-bottom:.5px solid rgba(0,0,0,.09)}
#E .msx .al:last-child span{border-bottom:0}
#E .msx .al b{flex:1;font-weight:400;font-size:16px}#E .msx .al small{font-size:14px;color:var(--v-doux,#776D64);white-space:nowrap}#E .msx .al em{font-style:normal;color:#C7C0BA;font-size:18px}
#E .msx .al.manque i{background:#FFF1DC;color:#D08A1F}#E .msx .al.manque b{color:#8A5A14}
#E .msx .at{margin:26px 0 2px;font-size:14px;color:var(--v-doux,#776D64)}#E .msx .at:first-child{margin-top:0}
#E .msx .areste{margin:0 0 8px;font:600 17px/1.3 Jost,system-ui,sans-serif;color:#8A5A14}
/* F : la photo prend tout l'écran, un panneau en verre se tire du bas (comme Plans) */
html body #E .vue[data-p="si"].msx-on.msx-plein.msx-fix{overflow:hidden!important}
#E .msx-f{position:relative;height:100%;min-height:100%;padding:0!important;overflow:hidden}
#E .msx-f .fphoto{position:absolute;inset:0;background:#E9E1DC center/cover;transform-origin:50% 30%;will-change:transform,filter}
#E .msx-f .fphoto::after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(20,12,14,.35),transparent 30%)}
#E .msx-f .ftitre{position:absolute;left:22px;right:22px;top:calc(env(safe-area-inset-top,0px) + 24px);z-index:2;color:#fff}
#E .msx-f .ftitre h1{margin:0;color:#fff;font:700 28px/1.08 LoginailTitre,Jost,sans-serif;text-shadow:0 2px 14px rgba(0,0,0,.25)}#E .msx-f .ftitre div{margin-top:4px;font-size:14.5px;opacity:.95}
#E .msx-f .fvoir{position:absolute;right:18px;top:calc(env(safe-area-inset-top,0px) + 24px);z-index:3;height:40px;padding:0 16px!important;border-radius:99px;color:#fff!important;font-size:14.5px!important;background:rgba(255,255,255,.2)!important;border:.5px solid rgba(255,255,255,.45)!important;-webkit-backdrop-filter:blur(18px) saturate(170%);backdrop-filter:blur(18px) saturate(170%)}
#E .msx-f .feuille2{position:absolute;left:8px;right:8px;top:0;height:calc(100% - 20px);z-index:4;border-radius:38px;touch-action:none;will-change:transform;
  background:rgba(252,250,249,.78);border:.5px solid rgba(255,255,255,.7);-webkit-backdrop-filter:blur(30px) saturate(180%);backdrop-filter:blur(30px) saturate(180%);box-shadow:0 -10px 40px rgba(0,0,0,.18)}
#E .msx-f .fpoig{display:block;width:40px;height:5px;margin:10px auto 0;border-radius:3px;background:rgba(0,0,0,.18)}
#E .msx-f .fcorps{height:calc(100% - 15px);overflow:hidden;padding:18px 22px 160px;box-sizing:border-box;overscroll-behavior:contain}
#E .msx-f.haut .fcorps{overflow-y:auto;touch-action:pan-y}
/* H : « Mon look » en 4 carrés doux (ce que change Personnaliser), comme les cartes blanches de l'appli */
#E .msx .tuiles{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#E .msx .tu{position:relative;display:flex!important;flex-direction:column;justify-content:flex-end;align-items:flex-start;height:auto!important;aspect-ratio:1/.92;padding:14px!important;border-radius:24px!important;overflow:hidden;text-align:left;background:#fff!important;box-shadow:0 1px 2px rgba(40,20,25,.05),0 12px 28px -20px rgba(40,20,25,.35);transition:transform .12s ease-out}
#E .msx .tu:active{transform:scale(.97)}
#E .msx .tu .tv{position:absolute;left:10px;right:10px;top:10px;bottom:52px;border-radius:16px;background:var(--v-rose,#F5E6E4) center/cover;display:grid;place-items:center;overflow:hidden}
#E .msx .tu b{font-weight:500;font-size:15.5px;color:var(--v-fonce,#2A1B1E);line-height:1.2}
#E .msx .tu small{font-size:12.5px;color:var(--v-doux,#776D64);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
#E .msx .tu .aa{font:700 40px/1 LoginailTitre,Jost,sans-serif;color:var(--v-acc,#B5475E)}
#E .msx .tu .pts{display:flex;gap:6px}#E .msx .tu .pts i{width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(255,255,255,.8)}
#E .msx .tu .fd{font-size:12px;color:var(--v-acc,#B5475E);padding:0 10px;text-align:center;line-height:1.3}
#E .msx .duo{display:flex;gap:10px;margin-top:12px}
#E .msx .duo button{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;height:48px;border-radius:99px;background:color-mix(in srgb,var(--v-acc,#B5475E) 10%,#fff)!important;color:var(--v-acc,#B5475E)!important;font-size:15px!important;font-weight:500!important}
#E .msx-ap .tuiles+.go,#E .msx-ap .duo+.go{margin-top:20px}
/* I : « Mon look » = les pages de ton site, une par une, à glisser */
#E .msx-ap .rail{margin:0 -22px;padding:2px 11% 8px;overscroll-behavior-x:contain}
#E .msx-ap .ca{width:78%;height:min(46vh,380px)}
#E .msx-ap .ca .ccorps{inset:22px 18px 74px}
#E .msx-ap .ca .ccorps h2{margin:0 0 10px;font:700 20px LoginailTitre,Jost,sans-serif;color:var(--v-fonce,#2A1B1E)}
#E .msx-ap .ca .presta{font-size:14.5px;padding:9px 0}#E .msx-ap .ca .presta span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .msx-ap .ca .ccorps p{margin:0;font-size:14.5px;line-height:1.45;color:var(--v-doux,#776D64)}
#E .msx-ap .ca .pmod{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:3;display:flex;align-items:center;height:42px;padding:0 20px;border-radius:99px;white-space:nowrap;font-size:14.5px;font-weight:500;color:var(--v-acc,#B5475E);background:rgba(255,255,255,.88);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 6px 18px -8px rgba(0,0,0,.35);pointer-events:none}
#E .msx-ap .ca .pnom{position:absolute;left:18px;right:18px;bottom:72px;z-index:2;color:#fff;font:700 24px/1.1 LoginailTitre,Jost,sans-serif}
#E .msx-ap .points{margin-top:8px}
/* J : tout en pages (le look et les infos réunis), chaque page s'ouvre en demi-feuille */
#E .msx-j .jmanque{display:flex;align-items:center;gap:12px;width:calc(100% - 44px);margin:18px 22px 0;padding:12px 14px!important;border-radius:18px!important;background:#FFF4E3!important;text-align:left;color:#8A5A14!important}
#E .msx-j .jmanque i{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#FFE6C2;color:#D08A1F}
#E .msx-j .jmanque span{flex:1;font-size:14.5px;line-height:1.3}#E .msx-j .jmanque b{display:block;font-weight:500;font-size:15.5px}
#E .msx-j .jcorps{padding:18px 22px 0}
#E .msx-j .rail{margin:0 -22px;padding:2px 11% 8px;overscroll-behavior-x:contain}
#E .msx-j .ca{width:78%;height:min(42vh,350px)}
#E .msx-j .ca .ccorps{inset:22px 18px 74px}
#E .msx-j .ca .ccorps h2{margin:0 0 10px;font:700 20px LoginailTitre,Jost,sans-serif;color:var(--v-fonce,#2A1B1E)}
#E .msx-j .ca .presta{font-size:14.5px;padding:9px 0}#E .msx-j .ca .presta span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .msx-j .ca .ccorps p{margin:0;font-size:14.5px;line-height:1.45;color:var(--v-doux,#776D64)}
#E .msx-j .ca .gros{font:700 46px/1 LoginailTitre,Jost,sans-serif;color:var(--v-acc,#B5475E);margin:6px 0 4px}
#E .msx-j .ca .pmod{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:3;display:flex;align-items:center;height:42px;padding:0 20px;border-radius:99px;white-space:nowrap;font-size:14.5px;font-weight:500;color:var(--v-acc,#B5475E);background:rgba(255,255,255,.88);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 6px 18px -8px rgba(0,0,0,.35);pointer-events:none}
#E .msx-j .ca .pnom{position:absolute;left:18px;right:18px;bottom:72px;z-index:2;color:#fff;font:700 26px/1.1 LoginailTitre,Jost,sans-serif}
#E .msx-j .ca .jmoi{float:right;width:64px;height:64px;margin:0 0 6px 10px;border-radius:50%;background:#eee center/cover}
#E .msx-j .points{margin-top:8px}#E .msx-j .go{margin-top:20px}
#E .msx-j .at{margin-top:30px}
/* la demi-feuille « Mon look » */
.jl-fond{position:fixed;inset:0;z-index:10000;background:rgba(20,12,14,.32);opacity:0;transition:opacity .5s cubic-bezier(.32,.72,0,1)}
.jl-f{position:fixed;left:0;right:0;bottom:0;z-index:10001;max-height:74vh;display:flex;flex-direction:column;border-radius:30px 30px 0 0;background:#FCFAF9;box-shadow:0 -10px 40px rgba(0,0,0,.15);transform:translateY(100%);transition:transform .5s cubic-bezier(.32,.72,0,1);font-family:Jost,-apple-system,system-ui,sans-serif;color:var(--v-fonce,#2A1B1E);will-change:transform}
.jl-f .jl-tete{flex:none;padding:10px 22px 6px;touch-action:none;cursor:grab}
.jl-f .jl-poig{display:block;width:40px;height:5px;margin:0 auto 14px;border-radius:3px;background:rgba(0,0,0,.16)}
.jl-f h2{margin:0;font:700 22px LoginailTitre,Jost,sans-serif}
.jl-f .jl-corps{overflow-y:auto;padding:4px 0 calc(env(safe-area-inset-bottom,0px) + 20px);overscroll-behavior:contain}
.jl-f .jl-k{margin:18px 22px 10px;font-size:14px;color:var(--v-doux,#776D64)}
.jl-f .jl-rang{display:flex;gap:8px;overflow-x:auto;padding:0 22px 4px;scrollbar-width:none}.jl-f .jl-rang::-webkit-scrollbar{display:none}
.jl-f .jl-rang button{flex:none;font:inherit;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent;height:44px;padding:0 18px;border-radius:99px;background:#fff;color:var(--v-fonce,#2A1B1E);font-size:15px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08);transition:transform .12s ease-out}
.jl-f .jl-rang button:active{transform:scale(.96)}
.jl-f .jl-rang button.on{background:var(--v-acc,#B5475E);color:#fff;box-shadow:none}
.jl-f .jl-pol button{height:52px;font-size:22px;padding:0 20px}
.jl-f .jl-coul{padding-top:6px;padding-bottom:8px}.jl-f .jl-coul button{width:44px;padding:0;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.jl-f .jl-coul button.on{box-shadow:0 0 0 3px #FCFAF9,0 0 0 5px var(--v-acc,#B5475E)}
.jl-f .jl-bas{display:flex;gap:10px;padding:22px 22px 0}
.jl-f .jl-bas button{flex:1;font:inherit;border:0;cursor:pointer;height:50px;border-radius:99px;font-size:15.5px;font-weight:500;background:color-mix(in srgb,var(--v-acc,#B5475E) 10%,#fff);color:var(--v-acc,#B5475E)}
.jl-f .jl-bas button.plein{background:var(--v-acc,#B5475E);color:#fff}
.jl-info .jl-txt{padding:6px 22px 10px;font-size:15px;color:var(--v-fonce,#2A1B1E)}
.jl-info .msh-mois{margin:0 0 14px;color:var(--v-doux,#776D64);font-size:14px}
.jl-info .msh-trois{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;text-align:center}.jl-info .msh-trois b{display:block;font:700 30px/1.1 LoginailTitre,Jost,sans-serif;color:var(--v-acc,#B5475E)}.jl-info .msh-trois span{font-size:13px;color:var(--v-doux,#776D64)}
.jl-info .msh-taux{margin:16px 0 0;font-size:14.5px}.jl-info .msh-taux em{font-style:normal;font-weight:600;color:var(--v-acc,#B5475E)}
.jl-info .msh-k{margin:20px 0 8px;font-size:14px;color:var(--v-doux,#776D64)}.jl-info .msh-src{display:flex;height:10px;border-radius:5px;overflow:hidden;gap:2px}
.jl-info .msh-leg{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:10px;font-size:13.5px}.jl-info .msh-leg i{display:inline-block;width:8px;height:8px;margin-right:6px;border-radius:50%}
.jl-info .msh-g{margin-top:18px;font-size:14.5px}.jl-info .msh-g em{font-style:normal;color:#E0A14B}.jl-info .msh-g s{text-decoration:none;opacity:.3}
@media (prefers-reduced-motion:reduce){.jl-f,.jl-fond{transition:none}}
/* K : pas de grande photo en haut ; les pages tout de suite ; ton site en entier en bas */
#E .msx-k{padding-top:calc(env(safe-area-inset-top,0px) + 22px)!important}
#E .msx-k .ktete{padding:0 22px}
#E .msx-k .ktete h1{margin:0;font:700 26px/1.12 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;color:var(--v-fonce,#2A1B1E)}
#E .msx-k .ktete div{margin-top:4px;font-size:14px;color:var(--v-doux,#776D64)}
#E .msx-k .jmanque{margin-top:16px}
#E .msx-k .apercu{position:relative;display:block;width:100%;height:min(64vh,520px);margin-top:12px;border-radius:30px;overflow:hidden;background:#E9E1DC center/cover;box-shadow:0 24px 40px -28px rgba(40,20,25,.55);cursor:pointer}
#E .msx-k .apercu::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 45%,rgba(20,12,14,.6))}
#E .msx-k .apercu .pnom{position:absolute;left:20px;right:20px;bottom:84px;z-index:2;color:#fff;font:700 30px/1.08 LoginailTitre,Jost,sans-serif}
#E .msx-k .apercu .kbas{position:absolute;left:14px;right:14px;bottom:14px;z-index:3;display:flex;gap:8px}
#E .msx-k .apercu .kbas button{flex:1;height:50px;border-radius:99px;color:#fff!important;font-size:15.5px!important;font-weight:500!important;border:.5px solid rgba(255,255,255,.55)!important;background:rgba(255,255,255,.22)!important;-webkit-backdrop-filter:blur(16px) saturate(160%);backdrop-filter:blur(16px) saturate(160%)}
/* L : tout pour modifier tient sur UN écran ; en descendant, le vrai site */
#E .msx-l{padding:0 0 0!important}
#E .msx-l .lecran{display:flex;flex-direction:column;height:calc(100svh - 104px - 62px);min-height:430px;padding-top:calc(env(safe-area-inset-top,0px) + 18px);box-sizing:border-box}
#E .msx-l .ltete{flex:none;display:flex;align-items:center;gap:12px;padding:0 22px}
#E .msx-l .ltete>div{flex:1;min-width:0}
#E .msx-l .ltete h1{margin:0;font:700 24px/1.12 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;color:var(--v-fonce,#2A1B1E);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .msx-l .ltete small{display:block;margin-top:3px;font-size:13.5px;color:var(--v-doux,#776D64)}
#E .msx-l .ltete .lpart{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:color-mix(in srgb,var(--v-acc,#B5475E) 11%,#fff)!important;color:var(--v-acc,#B5475E)!important}
#E .msx-l .jmanque{flex:none;margin-top:12px;padding:10px 14px!important}
#E .msx-l .jmanque i{width:30px;height:30px}
#E .msx-l .lmilieu{flex:1;min-height:0;display:flex;flex-direction:column;padding:14px 22px 0}
#E .msx-l .rail{flex:1;min-height:0;margin:0 -22px;padding:2px 11% 6px;overscroll-behavior-x:contain}
#E .msx-l .ca{width:78%;height:100%}
#E .msx-l .points{flex:none;margin-top:6px}
#E .msx-l .go{flex:none;margin-top:14px!important;height:54px}
/* la bande de 3 (réservations, adresse, infos légales) : elle dépasse en bas du 1er écran */
#E .msx-l .lbande{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:16px 18px 34px}
#E .msx-l .ltu{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;padding:14px 6px 13px!important;border-radius:22px!important;background:#fff!important;text-align:center;box-shadow:0 8px 22px -16px rgba(60,30,40,.45)}
#E .msx-l .lti{display:grid;place-items:center;width:46px;height:46px;margin-bottom:6px;border-radius:50%;background:color-mix(in srgb,var(--v-acc,#B5475E) 11%,#fff);color:var(--v-acc,#B5475E)}
#E .msx-l .lnb{font:700 21px/1 LoginailTitre,Jost,sans-serif}
#E .msx-l .ltu b{font:600 13.5px/1.2 Jost,sans-serif;color:var(--v-fonce,#2A1B1E)}
#E .msx-l .ltu small{max-width:100%;font-size:12px;color:var(--v-doux,#776D64);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .msx-l .ltu.lmanque{background:#FFF7EA!important}#E .msx-l .ltu.lmanque .lti{background:#FCE9C8;color:#B5741A}#E .msx-l .ltu.lmanque small{color:#B5741A;font-weight:500}
/* le téléphone qui arrive en 3D, avec son site dedans ; en descendant, son site défile dans le téléphone */
#E .msx-l .lsite{position:relative;margin-top:0}
#E .msx-l .ca .ccorps.centre{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;bottom:70px}#E .msx-l .ca .ccorps.centre .gros{font-size:64px;margin:10px 0 6px}#E .msx-l .ca .ccorps.centre p{max-width:15em}
#E .msx-l .points i{width:5px;height:5px}#E .msx-l .points i.on{width:14px}#E .msx-l .points{gap:5px}
#E .msx-l .ca .ladr{margin:4px 0 12px!important;font:600 19px/1.3 Jost,sans-serif!important;color:var(--v-acc,#B5475E)!important;word-break:break-all}
#E .msx-l .ca.lmanque{background:#FFF7EA}#E .msx-l .ca .lmq{margin:0 0 10px!important;font-weight:500;color:#B5741A!important}#E .msx-l .ca.lmanque .pmod{color:#B5741A}
#E .msx-l .lscene{position:sticky;top:0;height:var(--h,100svh);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:calc(env(safe-area-inset-top,0px) + 20px);box-sizing:border-box;overflow:hidden;perspective:1100px;
  background:radial-gradient(120% 70% at 50% 62%,color-mix(in srgb,var(--v-acc,#B5475E) 22%,#fff) 0%,color-mix(in srgb,var(--v-acc,#B5475E) 6%,#FBF8F6) 55%,#FBF8F6 100%)}
#E .msx-l .ltitre{margin:0 22px 14px;text-align:center;font:700 22px/1.15 LoginailTitre,Jost,sans-serif;color:var(--v-fonce,#2A1B1E);will-change:opacity,transform}
#E .msx-l .ltitre small{display:block;margin-top:4px;font:400 14px Jost,sans-serif;color:var(--v-doux,#776D64)}
#E .msx-l .ltel{position:relative;flex:none;width:var(--tw);height:var(--th);border-radius:calc(var(--tw) * .16);padding:calc(var(--tw) * .035);box-sizing:border-box;cursor:pointer;
  background:linear-gradient(145deg,#3a3537,#141213 45%,#2b2729);transform-style:preserve-3d;will-change:transform;
  box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.14),0 2px 0 rgba(255,255,255,.08),0 50px 70px -30px rgba(40,20,25,.55),0 18px 30px -18px rgba(40,20,25,.4)}
#E .msx-l .ltel.droit .lecr iframe{pointer-events:auto}#E .msx-l .ltel.droit .lreflet{opacity:0!important}
#E .msx-l .lecr{position:relative;width:100%;height:100%;border-radius:calc(var(--tw) * .13);overflow:hidden;background:#F4EEEB center/cover}
#E .msx-l .lecr iframe{position:absolute;left:0;top:0;width:393px;height:852px;border:0;pointer-events:none;background:#fff;transform-origin:0 0;transform:scale(var(--k))}
#E .msx-l .lile{position:absolute;z-index:3;left:50%;top:calc(var(--tw) * .045);width:30%;height:calc(var(--tw) * .085);transform:translateX(-50%);border-radius:99px;background:#0b0a0a}
#E .msx-l .lreflet{position:absolute;inset:0;z-index:2;border-radius:inherit;pointer-events:none;background:linear-gradient(115deg,rgba(255,255,255,.22) 0%,rgba(255,255,255,0) 32%);opacity:var(--r,.6)}
#E .msx-l .lvoir{margin-top:16px;height:46px;padding:0 22px!important;border-radius:99px;font-size:15px!important;font-weight:500!important;color:var(--v-acc,#B5475E)!important;background:rgba(255,255,255,.75)!important;
  -webkit-backdrop-filter:blur(16px) saturate(160%);backdrop-filter:blur(16px) saturate(160%);box-shadow:0 6px 18px -10px rgba(0,0,0,.35);will-change:opacity}
@media (prefers-reduced-transparency:reduce){#E .msx-ap .aseg,#E .msx-f .feuille2{background:#fff!important;-webkit-backdrop-filter:none;backdrop-filter:none}}@media (prefers-reduced-motion:reduce){#E .msx *{animation:none!important;transition:none!important}#E .msx .ca{transform:none!important}}
@media (prefers-reduced-transparency:reduce){#E .msx .verre,#E .msx-a .tire,#E .msx .ca .cmo{-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(30,20,22,.7)!important}}`;
  document.head.insertAdjacentHTML("beforeend", `<style id="maquette-ms">${css}</style>`);

  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const url = u => String(u || "").replace(/^\.\.\//, "https://loginail.fr/").replace(/"/g, "%22");
  const bg = u => u ? `style="background-image:url('${url(u)}')"` : "";
  const SVG = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const IC = { horloge: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', lieu: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>' };
  const ligneTxt = (v, k) => { const l = v.querySelector(`[data-a="${k}"] .t span`); return l ? l.textContent.trim() : ""; };

  function donnees(v) {
    let b = {}; try { b = JSON.parse(localStorage.getItem("loginail-brouillon")) || {}; } catch (e) {}
    const ph = (b.photos || []).map(p => p && p.url).filter(Boolean);
    const haut = ph[b.principale || 0] || ph[0] || "", salon = ph[b.salon != null ? b.salon : 0] || "";
    const ongles = ph.filter((u, i) => i !== (b.principale || 0) && i !== b.salon).slice(0, 4);
    const brouillon = /pas encore en ligne/i.test((v.querySelector(".v-haut .tete small") || {}).textContent || "");
    const slug = (S.site && S.site.slug) || "";
    const legal = ligneTxt(v, "ms-legal");
    return { b, nom: b.nom || (S.site && S.site.nom) || "Mon site", haut, salon, ongles, portrait: b.quiPhoto || "", brouillon, slug,
      legalManque: /manque/i.test(legal) ? legal : "", presta: (S.prestations || []).slice(0, 5), resa: ((v.querySelector(".msh b") || {}).textContent || "0").trim(),
      sub: k => ligneTxt(v, k) };
  }
  /* les vrais boutons de l'appli, cachés derrière la maquette */
  function agir(v, k) {
    const c = sel => { const e = v.querySelector(sel); if (e) { e.click(); return true; } return false; };
    if (k === "perso") { const b = document.createElement("button"); b.hidden = true; b.dataset.ms2 = "nouveau"; b.dataset.v = "perso"; b.dataset.ancien = "1"; v.appendChild(b); b.click(); b.remove(); return; }
    if (k === "voir") return c('.v-img[data-ms2="voir"]') || c('[data-ms2="voir"]');
    if (k === "go") return c(".vf-duo .vf-1") || c(".po-fete button");
    if (k === "resa" || k === "mes-resa") return c(".msh");
    c(`[data-a="${k}"]`);
  }

  function vitrine(d) {
    const lien = d.slug ? `loginail.fr/${esc(d.slug)}` : "";
    const pa = (k, haut, t, s) => `<button class="pa pr" data-k="${k}">${haut}<b>${t}</b><small>${esc(s)}</small></button>`;
    return `<div class="msx msx-a">
      <div class="haut entre"><span class="pill${d.brouillon ? "" : " ok"}"><i></i>${d.brouillon ? "Brouillon · toi seule le vois" : "En ligne"}</span>
        <h1>${esc(d.nom)}</h1><div class="url">${lien}</div></div>
      <div class="hero entre entre2" data-k="voir" role="button" aria-label="Voir mon site" ${bg(d.haut)}>
        <span class="tire"><svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 1.5v10M2.5 7.5 7 12l4.5-4.5"/></svg>Tire pour changer ton look</span>
        <div class="hero-bas"><button class="verre pr" data-k="voir">Voir mon site</button><button class="verre pr" data-k="perso">Personnaliser</button></div></div>
      ${d.legalManque ? `<button class="alerte pr" data-k="ms-legal"><i></i><span><b>Obligatoire :</b> ${esc(d.legalManque.replace(/^Il /,"il "))}</span><em>›</em></button>` : ""}
      ${d.brouillon ? `<div class="bas-go"><button class="go pr" data-k="go">Mettre mon site en ligne</button></div>` : ""}
      <div class="k">Sur ton site</div>
      <div class="pastilles entre entre3">
        ${pa("ms-presta", `<div class="li">${d.presta.map(p => `<div><span>${esc(p.nom)}</span><span>${esc(p.prix)} €</span></div>`).join("")}</div>`, "Prestations", d.sub("ms-presta"))}
        ${pa("ms-photos", `<div class="gr">${d.ongles.map(u => `<span ${bg(u)}></span>`).join("")}</div>`, "Mes photos", d.sub("ms-photos"))}
        ${pa("ms-salon", `<div class="im" ${bg(d.salon)}></div>`, "Mon salon", d.sub("ms-salon"))}
        ${pa("ms-horaires", `<div class="im">${SVG(IC.horloge)}</div>`, "Horaires", d.sub("ms-horaires"))}
        ${pa("ms-apropos", `<div class="im" ${bg(d.portrait)}></div>`, "À propos", d.sub("ms-apropos"))}
        ${pa("ms-adresse", `<div class="im">${SVG(IC.lieu)}</div>`, "Adresse", d.sub("ms-adresse"))}
      </div>
      <div class="k">Le reste</div>
      <div class="liste">
        <button class="lg" data-k="resa"><b>Réservations ce mois</b><small>${esc(d.resa)}</small><em>›</em></button>
        <button class="lg" data-k="bio"><b>Copier le lien de mon site</b><em>›</em></button>
        <button class="lg" data-k="ms-bon"><b>Bon à savoir</b><small>${esc(d.sub("ms-bon").split("·")[0])}</small><em>›</em></button>
        <button class="lg" data-k="ms-photo"><b>Ma photo</b><small>${esc(d.sub("ms-photo"))}</small><em>›</em></button>
        <button class="lg" data-k="site"><b>Mon adresse web</b><small>${esc(d.sub("site"))}</small><em>›</em></button>
      </div>
    </div>`;
  }

  function cartes(d) {
    const ca = (k, cls, corps, t, s, fond) => `<div class="ca ${cls} pr" role="button" tabindex="0" data-k="${k}">${fond || ""}${corps ? `<div class="ccorps">${corps}</div>` : ""}<span class="cmo">${k === "voir" ? "Voir ›" : "Modifier"}</span><span class="ctx"><b>${t}</b><small>${esc(s)}</small></span></div>`;
    const L = [
      ca("voir", "", "", esc(d.nom), d.brouillon ? "Brouillon · toi seule le vois" : "En ligne", `<div class="cph" ${bg(d.haut)}></div>`),
      ca("perso", "", "", "Mon look", "En-tête · fond · écriture · charms", `<div class="cph" ${bg(d.salon)}></div>`),
      ca("ms-presta", "clair", d.presta.map(p => `<div class="presta"><span>${esc(p.nom)}</span><span>${esc(p.prix)} €</span></div>`).join(""), "Prestations", d.sub("ms-presta")),
      ca("ms-photos", "clair", `<div class="grille">${d.ongles.map(u => `<span ${bg(u)}></span>`).join("")}</div>`, "Mes photos", d.sub("ms-photos")),
      ca("ms-horaires", "clair", `<div class="gros">${esc((d.sub("ms-horaires").match(/\d+/) || ["?"])[0])}</div><div style="margin-top:6px;color:var(--v-doux,#776D64)">jours ouverts</div>`, "Horaires", d.sub("ms-horaires")),
      ca("ms-apropos", "", "", "À propos de moi", d.sub("ms-apropos"), `<div class="cph" ${bg(d.portrait)}></div>`)];
    if (d.legalManque) L.splice(1, 0, ca("ms-legal", "clair alerte-c", `<div class="gros" style="color:#E0A14B">!</div>`, "Obligatoire", d.legalManque));
    return `<div class="msx msx-b">
      <div class="haut"><div><span class="pill${d.brouillon ? "" : " ok"}"><i></i>${d.brouillon ? "Brouillon" : "En ligne"}</span><h1>Mon site</h1></div>
        <button class="pill pr" data-k="resa">${esc(d.resa)} réservations ›</button></div>
      <div class="rail">${L.join("")}</div>
      <div class="points">${L.map((x, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>
      <div class="pied">
        ${d.brouillon ? `<button class="go pr" data-k="go">Mettre mon site en ligne</button>` : ""}
        <div class="k">Le reste</div>
        <div class="liste">
          <button class="lg" data-k="bio"><b>Copier le lien de mon site</b><em>›</em></button>
          <button class="lg" data-k="ms-adresse"><b>Adresse</b><small>${esc(d.sub("ms-adresse").split("·")[0])}</small><em>›</em></button>
          <button class="lg" data-k="ms-bon"><b>Bon à savoir</b><em>›</em></button>
          <button class="lg" data-k="ms-photo"><b>Ma photo</b><small>${esc(d.sub("ms-photo"))}</small><em>›</em></button>
          <button class="lg" data-k="site"><b>Mon adresse web</b><small>${esc(d.sub("site"))}</small><em>›</em></button>
        </div></div></div>`;
  }

  /* C : le haut de A, puis les cartes de B ; toucher une carte = elle s'ouvre en grand, puis l'écran de l'appli prend sa place */
  function carte(d, k, cls, corps, t, s, fond) { return `<div class="ca ${cls} pr" role="button" tabindex="0" data-k="${k}">${fond || ""}${corps ? `<div class="ccorps">${corps}</div>` : ""}<span class="cmo">Modifier</span><span class="ctx"><b>${t}</b><small>${esc(s)}</small></span></div>`; }
  function hybride(d) {
    const a = vitrine(d), coupe = a.indexOf('<div class="k">Sur ton site</div>'), fin = a.indexOf('<div class="k">Le reste</div>');
    const L = [];
    if (d.legalManque) L.push(carte(d, "ms-legal", "clair alerte-c", `<div class="gros" style="color:#E0A14B">!</div>`, "Obligatoire", d.legalManque));
    L.push(carte(d, "ms-presta", "clair", d.presta.slice(0, 4).map(p => `<div class="presta"><span>${esc(p.nom)}</span><span>${esc(p.prix)} €</span></div>`).join(""), "Prestations", d.sub("ms-presta")),
      carte(d, "ms-photos", "clair", `<div class="grille">${d.ongles.map(u => `<span ${bg(u)}></span>`).join("")}</div>`, "Mes photos", d.sub("ms-photos")),
      carte(d, "ms-salon", "", "", "Mon salon", d.sub("ms-salon"), `<div class="cph" ${bg(d.salon)}></div>`),
      carte(d, "ms-horaires", "clair", `<div class="gros">${esc((d.sub("ms-horaires").match(/\d+/) || ["?"])[0])}</div><div style="margin-top:6px;color:var(--v-doux,#776D64)">jours ouverts</div>`, "Horaires", d.sub("ms-horaires")),
      carte(d, "ms-apropos", "", "", "À propos de moi", d.sub("ms-apropos"), `<div class="cph" ${bg(d.portrait)}></div>`));
    return a.slice(0, coupe).replace('class="msx msx-a"', 'class="msx msx-a msx-c"').replace(/<button class="alerte[\s\S]*?<\/button>/, "")
      + `<div class="k">Sur ton site</div><div class="rail">${L.join("")}</div>` + a.slice(fin);
  }
  function zoom(m, card, ensuite) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return ensuite();
    const r = card.getBoundingClientRect(), c = card.cloneNode(true), EZ = "cubic-bezier(.2,.9,.25,1)";
    c.classList.add("msx-zoom"); c.removeAttribute("data-k");
    Object.assign(c.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", margin: 0, transform: "none", transition: "none" });
    m.appendChild(c); c.getBoundingClientRect();
    c.style.transition = ["left", "top", "width", "height", "border-radius"].map(p => `${p} .4s ${EZ}`).join(",") + ",opacity .22s ease";
    Object.assign(c.style, { left: "0px", top: "0px", width: innerWidth + "px", height: innerHeight + "px", borderRadius: "0px" });
    setTimeout(() => { ensuite(); setTimeout(() => { c.style.opacity = "0"; setTimeout(() => c.remove(), 240); }, 140); }, 380);
  }
  /* D : les pages de son site, l'une après l'autre ; « Modifier » ouvre la bonne page de l'appli */
  function pages(d) {
    const pg = (k, inner, lbl) => `<div class="dpg"><div class="din">${inner}<button class="dmodif pr" data-k="${k}">✎ ${lbl}</button></div></div>`;
    const P = [
      pg("perso", `<div class="cph fonce" ${bg(d.haut)}></div><div class="dtitre">${esc(d.nom)}</div>`, "Changer mon look"),
      pg("ms-presta", `<div class="dsec"><h2>Prestations</h2>${d.presta.map(p => `<div class="presta"><span>${esc(p.nom)}</span><span>${esc(p.prix)} €</span></div>`).join("")}</div>`, "Modifier mes prestations"),
      pg("ms-photos", `<div class="dsec"><h2>Mes photos</h2><div class="grille">${d.ongles.map(u => `<span ${bg(u)}></span>`).join("")}</div></div>`, "Modifier mes photos"),
      pg("ms-horaires", `<div class="dsec"><h2>Horaires</h2><div class="gros">${esc((d.sub("ms-horaires").match(/\d+/) || ["?"])[0])}</div><p>${esc(d.sub("ms-horaires"))}</p><h2 style="margin-top:28px">Adresse</h2><p>${esc(d.sub("ms-adresse"))}</p></div>`, "Modifier mes horaires"),
      pg("ms-apropos", `<div class="cph fonce" ${bg(d.portrait)}></div><div class="dtitre">À propos de moi</div>`, "Modifier mon texte")];
    if (d.legalManque) P.push(pg("ms-legal", `<div class="dsec" style="background:#FFF4E3;height:100%"><h2 style="color:#8A5A14">Obligatoire</h2><div class="gros" style="color:#E0A14B">!</div><p style="color:#8A5A14">${esc(d.legalManque)}.<br>Sans ça, ton site ne peut pas être en ligne.</p></div>`, "Compléter"));
    return `<div class="msx msx-d">
      <div class="haut"><span class="pill${d.brouillon ? "" : " ok"}"><i></i>${d.brouillon ? "Brouillon · toi seule le vois" : "En ligne"}</span><button class="pill pr" data-k="resa">${esc(d.resa)} réservations ›</button></div>
      <div class="dsegs">${P.map((x, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>
      <div class="dpager">${P.join("")}</div>
      <div class="pied">${d.brouillon ? `<button class="go pr" data-k="go">Mettre mon site en ligne</button>` : ""}
        <div class="k">Le reste</div><div class="liste">
          <button class="lg" data-k="voir"><b>Voir mon site en vrai</b><em>›</em></button>
          <button class="lg" data-k="bio"><b>Copier le lien de mon site</b><em>›</em></button>
          <button class="lg" data-k="ms-bon"><b>Bon à savoir</b><em>›</em></button>
          <button class="lg" data-k="ms-photo"><b>Ma photo</b><small>${esc(d.sub("ms-photo"))}</small><em>›</em></button>
          <button class="lg" data-k="site"><b>Mon adresse web</b><small>${esc(d.sub("site"))}</small><em>›</em></button></div></div></div>`;
  }
  function pager(m) {
    const r = m.querySelector(".dpager"), segs = [...m.querySelectorAll(".dsegs i")]; let raf = 0;
    r.addEventListener("scroll", () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const i = Math.round(r.scrollLeft / r.clientWidth); segs.forEach((s, j) => s.classList.toggle("on", j <= i)); }); }, { passive: true });
  }
  /* E : « Mon look » (ce qui se voit, pour le plaisir) et « Mes infos » (ce que dit son site + ce qui manque), côte à côte ; on glisse ou on touche */
  function onglets(d) {
    const lg = (k, t, s) => `<button class="lg" data-k="${k}"><b>${t}</b>${s ? `<small>${esc(s)}</small>` : ""}<em>›</em></button>`;
    const legalOk = !d.legalManque;
    return `<div class="msx msx-e">
      <div class="etete"><h1>Mon site</h1><div class="etat">${d.brouillon ? "Brouillon, toi seule le vois" : "En ligne"}</div></div>
      <div class="seg" role="tablist"><span class="curseur"></span><button role="tab" data-p="0">Mon look</button><button role="tab" data-p="1">Mes infos${legalOk ? "" : '<span class="rouge" aria-label="à compléter"></span>'}</button></div>
      <div class="vol">
        <section class="pan">
          <div class="ehero" data-k="voir" role="button" aria-label="Voir mon site" ${bg(d.haut)}>
            <span class="tire">Tire vers le bas pour changer ton look</span><div class="enom">${esc(d.nom)}</div>
            <div class="hero-bas"><button class="verre pr" data-k="voir">Voir mon site</button><button class="verre pr" data-k="perso">Personnaliser</button></div></div>
          ${d.brouillon ? `<button class="go pr" data-k="${legalOk ? "go" : "infos"}">Mettre mon site en ligne</button>` : ""}
        </section>
        <section class="pan">
          ${legalOk ? "" : `<div class="reste"><h3>Il te reste 1 chose avant la mise en ligne</h3><button data-k="ms-legal"><i></i><span>${esc(d.legalManque)}</span><em>›</em></button></div>`}
          <div class="k">Ce que dit ton site</div>
          <div class="liste">${lg("ms-presta", "Prestations et prix", d.sub("ms-presta"))}${lg("ms-photos", "Photos de mes ongles", d.sub("ms-photos"))}${lg("ms-salon", "Photo de mon salon", d.sub("ms-salon"))}${lg("ms-horaires", "Horaires", (d.sub("ms-horaires").match(/\d+ jours ouverts/) || [""])[0])}${lg("ms-adresse", "Adresse", d.sub("ms-adresse").split("·")[0].trim())}${lg("ms-apropos", "À propos de moi", "")}${lg("ms-photo", "Ma photo", d.sub("ms-photo"))}</div>
          <div class="k">Règles et papiers</div>
          <div class="liste">${lg("ms-bon", "Acompte et annulation", (d.sub("ms-bon").match(/\d+\s*€/) || [""])[0])}${legalOk ? lg("ms-legal", "Mes infos légales", "") : ""}</div>
          <div class="k">Partager</div>
          <div class="liste">${lg("bio", "Copier le lien de mon site", "")}${lg("site", "Mon adresse web", d.sub("site"))}${lg("resa", "Réservations ce mois", d.resa)}</div>
        </section>
      </div></div>`;
  }
  function ongletsVivants(v, m) {
    const vol = m.querySelector(".vol"), cur = m.querySelector(".seg .curseur, .aseg .curseur"), pans = [...m.querySelectorAll(".pan")];
    let raf = 0;
    /* le curseur suit le doigt 1:1 ; la hauteur suit la page montrée (pas de grand vide sous « Mon look ») */
    const maj = () => { raf = 0; const p = vol.scrollLeft / Math.max(1, vol.clientWidth); cur.style.transform = `translateX(${(p * 100).toFixed(2)}%)`;
      const i = Math.round(p); vol.style.height = pans[i].offsetHeight + "px"; m.querySelectorAll(".seg button, .aseg button").forEach((b, j) => b.setAttribute("aria-selected", j === i)); };
    vol.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(maj); }, { passive: true }); maj();
    const va = i => vol.scrollTo({ left: i * vol.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    m.querySelectorAll(".seg button, .aseg button").forEach(b => b.onclick = e => { e.stopPropagation(); va(+b.dataset.p); });
    m.__infos = () => va(1);
    /* G : toute la capsule se touche ; le côté où tombe le doigt choisit (même si le doigt bouge un peu) */
    const cap = m.querySelector(".aseg"); if (cap) { let x0 = null;
      cap.addEventListener("pointerdown", e => { x0 = e.clientX; });
      cap.addEventListener("pointerup", e => { if (x0 == null) return; const r = cap.getBoundingClientRect(); x0 = null; va(e.clientX > r.left + r.width / 2 ? 1 : 0); });
      cap.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
      cap.addEventListener("touchend", e => { const r = cap.getBoundingClientRect(), x = e.changedTouches[0].clientX; x0 = null; va(x > r.left + r.width / 2 ? 1 : 0); });
      cap.addEventListener("click", e => { e.stopPropagation(); const r = cap.getBoundingClientRect(); va(e.clientX > r.left + r.width / 2 ? 1 : 0); }); }
  }
  /* ---------- E2 et F : même contenu, rangé à la façon Apple ---------- */
  const ICO = { voir: '<circle cx="12" cy="12" r="3"/><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/>', pinceau: '<path d="M14.5 4.5l5 5L10 19H5v-5z"/><path d="M13 6l5 5"/>',
    partage: '<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M6 11v8.5h12V11"/>', presta: '<path d="M6 7h12M6 12h12M6 17h8"/>', photo: '<rect x="4" y="5.5" width="16" height="13" rx="4"/><circle cx="9.5" cy="10.5" r="1.6"/><path d="M5 17l4.5-3.5 3.5 2.5 2.5-2 3.5 3"/>',
    salon: '<path d="M4.5 11 12 4.5l7.5 6.5V19.5h-15z"/>', heure: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.8 1.8"/>', lieu: '<path d="M12 20.5s6.5-5.8 6.5-10.8a6.5 6.5 0 0 0-13 0c0 5 6.5 10.8 6.5 10.8z"/><circle cx="12" cy="9.7" r="2.2"/>',
    moi: '<circle cx="12" cy="9" r="3.4"/><path d="M5.5 19.5c1.3-3.3 3.8-4.6 6.5-4.6s5.2 1.3 6.5 4.6"/>', texte: '<path d="M5 6h14M5 10.5h14M5 15h9"/>', papier: '<path d="M7 3.5h7.5l3.5 3.5v13.5H7z"/><path d="M10 11h5M10 15h5"/>',
    euro: '<path d="M16.5 7a6 6 0 1 0 0 10M5.5 10.5h8M5.5 13.5h8"/>', lien: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>', cal: '<rect x="4.5" y="5.5" width="15" height="14" rx="4"/><path d="M4.5 10h15M9 3.5v4M15 3.5v4"/>', att: '<circle cx="12" cy="12" r="8"/><path d="M12 7.5v5.5M12 16h.01"/>' };
  const ic = (n, w) => `<svg viewBox="0 0 24 24" width="${w || 19}" height="${w || 19}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[n]}</svg>`;
  const al = (k, n, t, s, cls) => `<button class="al${cls ? " " + cls : ""}" data-k="${k}"><i>${ic(n)}</i><span><b>${t}</b>${s ? `<small>${esc(s)}</small>` : ""}<em>›</em></span></button>`;
  function lookHtml(d) {
    return `<div class="ronds"><button class="rond" data-k="voir"><i>${ic("voir", 24)}</i>Voir</button><button class="rond" data-k="perso"><i>${ic("pinceau", 24)}</i>Personnaliser</button><button class="rond" data-k="bio"><i>${ic("partage", 24)}</i>Partager</button></div>
      ${d.brouillon ? `<button class="go pr" data-k="${d.legalManque ? "infos" : "go"}">Mettre mon site en ligne</button>` : ""}`;
  }
  function infosHtml(d) {
    const h = (d.sub("ms-horaires").match(/\d+ jours ouverts/) || [""])[0];
    return `${d.legalManque ? `<div class="areste">Encore une chose avant la mise en ligne</div>${al("ms-legal", "att", "Mon nom et mon SIRET", "à compléter", "manque")}` : ""}
      <div class="at">Ce que dit ton site</div>
      ${al("ms-presta", "presta", "Prestations et prix", d.sub("ms-presta"))}${al("ms-photos", "photo", "Photos de mes ongles", d.sub("ms-photos"))}${al("ms-salon", "salon", "Photo de mon salon", "")}${al("ms-horaires", "heure", "Horaires", h)}${al("ms-adresse", "lieu", "Adresse", d.sub("ms-adresse").split("·")[0].trim())}${al("ms-apropos", "texte", "À propos de moi", "")}${al("ms-photo", "moi", "Ma photo", "")}
      <div class="at">Règles</div>
      ${al("ms-bon", "euro", "Acompte et annulation", (d.sub("ms-bon").match(/\d+\s*€/) || [""])[0])}${d.legalManque ? "" : al("ms-legal", "papier", "Mes infos légales", "")}
      <div class="at">Partager</div>
      ${al("site", "lien", "Mon adresse web", d.sub("site"))}${al("resa", "cal", "Réservations ce mois", d.resa)}`;
  }
  const COUL = { cerise: ["#B3123A", "#F7C9D2", "#5E8C3A"], rose: ["#D98AA0", "#F5E6E4", "#B5475E"] };
  function tuilesHtml(d) {
    const pts = (COUL[d.b.couleur] || COUL.rose).map(c => `<i style="background:${c}"></i>`).join("");
    const go = d.brouillon ? `<button class="go pr" data-k="${d.legalManque ? "infos" : "go"}">Mettre mon site en ligne</button>` : "";
    return `<div class="tuiles">
        <button class="tu" data-k="perso"><span class="tv" ${bg(d.haut)}></span><b>En-tête</b><small>ma grande photo</small></button>
        <button class="tu" data-k="perso"><span class="tv"><span class="fd">${esc(d.b.fond || "Mon fond")}</span></span><b>Fond</b><small>${esc(d.b.fond ? "derrière mon site" : "à choisir")}</small></button>
        <button class="tu" data-k="perso"><span class="tv" style="background:#fff;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)"><span class="aa">Aa</span></span><b>Écriture</b><small>titres et textes</small></button>
        <button class="tu" data-k="perso"><span class="tv" style="background:#fff;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)"><span class="pts">${pts}</span></span><b>Couleurs</b><small>suivent mon fond</small></button>
      </div>
      <div class="duo"><button class="pr" data-k="voir">${ic("voir", 18)}Voir</button><button class="pr" data-k="bio">${ic("partage", 18)}Partager</button></div>${go}`;
  }
  function pagesLook(d) {
    const go = d.brouillon ? `<button class="go pr" data-k="${d.legalManque ? "infos" : "go"}">Mettre mon site en ligne</button>` : "";
    const ca = (k, inner, lbl, cls) => `<div class="ca${cls ? " " + cls : ""}" data-k="${k}" role="button">${inner}<span class="pmod">${lbl}</span></div>`;
    const P = [
      ca("perso", `<div class="cph" ${bg(d.haut)}></div><div class="pnom">${esc(d.nom)}</div>`, "Changer mon look"),
      ca("ms-presta", `<div class="ccorps"><h2>Prestations</h2>${d.presta.map(p => `<div class="presta"><span>${esc(p.nom)}</span><span>${esc(p.prix)} €</span></div>`).join("")}</div>`, "Modifier"),
      ca("ms-photos", `<div class="ccorps"><h2>Mes photos</h2><div class="grille" style="height:calc(100% - 40px)">${d.ongles.map(u => `<span ${bg(u)}></span>`).join("")}</div></div>`, "Modifier"),
      ca("ms-apropos", `<div class="ccorps"><h2>À propos de moi</h2><p>${esc((d.b.presentation || "").slice(0, 170))}…</p></div>`, "Modifier")];
    return `<div class="rail">${P.join("")}</div><div class="points">${P.map((x, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>
      <div class="duo"><button class="pr" data-k="voir">${ic("voir", 18)}Voir</button><button class="pr" data-k="bio">${ic("partage", 18)}Partager</button></div>${go}`;
  }  /* J : une seule page ; le look et les infos ensemble, page par page */
  const POLS = [["elegante", "Élégante", "Italiana"], ["manuscrite", "Manuscrite", "'Great Vibes'"], ["chic", "Chic", "'Playfair Display'"], ["seventies", "Seventies", "Shrikhand"], ["bonbon", "Bonbon", "'Cherry Bomb One'"], ["retro", "Rétro", "'Abril Fatface'"], ["luxe", "Luxe", "Cinzel"], ["y2k", "Y2K", "Monoton"], ["gothique", "Gothique", "UnifrakturMaguntia"], ["moderne", "Moderne", "Jost"]];
  const UNIVS = [["Mignon", "style=1&couleur=rose&mode=jour&fond=Rose coquette&police=bonbon&paillettes=nacre&charm=ceriseruban,fraiseperle,noeudgelee,fleurgelee"], ["Clean", "style=1&couleur=lin&mode=jour&fond=&police=chic&paillettes=nacre&charm="], ["Bohème", "style=2&couleur=peche&mode=jour&fond=Soleils sur terracotta&police=seventies&paillettes=or&charm=soleilvisage,lunesoleil,coeursoleil,soleil,papillondore"], ["Y2K", "style=2&couleur=lilas&mode=jour&fond=Reflets disco&police=y2k&paillettes=holo&charm=coeurlilas,planete,oursonlilas,etoilelilas,martien,coeurchrome"], ["Baddie", "style=1&couleur=noir&mode=nuit&fond=Zèbre&police=retro&paillettes=or&charm=levres,coeurleopard,coeurzebre,cerisesbordeaux"], ["Gothique", "style=1&couleur=noir&mode=nuit&fond=&police=gothique&paillettes=argent&charm=araignee,croixgothique,lunegothique,vitrail,clegothique,chauvesouris"]];
  const COULS = [["rose", "#EBC3CC"], ["rosep", "#F4C6D3"], ["nude", "#D9B8A9"], ["peche", "#E2C3AF"], ["lilas", "#D5C8EC"], ["ciel", "#BCDDEE"], ["menthe", "#BFE3D4"], ["sauge", "#9EA791"], ["lin", "#CFC4B3"], ["choco", "#4A3226"], ["noir", "#1E1C1B"]];
  const famille = code => (POLS.find(p => p[0] === code) || [])[2];
  function toutPages(d) {
    const ca = (k, inner, lbl) => `<div class="ca" data-k="${k}" role="button">${inner}<span class="pmod">${lbl}</span></div>`;
    const h = d.sub("ms-horaires"), bon = (d.sub("ms-bon").match(/\d+\s*€/) || [""])[0];
    const P = [
      ca("look", `<div class="cph" ${bg(d.haut)}></div><div class="pnom jnom">${esc(d.nom)}</div>`, "Changer mon look"),
      ca("ms-presta", `<div class="ccorps"><h2>Prestations</h2>${d.presta.map(p => `<div class="presta"><span>${esc(p.nom)}</span><span>${esc(p.prix)} €</span></div>`).join("")}</div>`, "Modifier"),
      ca("ms-photos", `<div class="ccorps"><h2>Mes photos</h2><div class="grille" style="height:calc(100% - 40px)">${d.ongles.map(u => `<span ${bg(u)}></span>`).join("")}</div></div>`, "Modifier"),
      ca("ms-horaires", `<div class="ccorps"><h2>Horaires</h2><div class="gros">${esc((h.match(/\d+/) || ["?"])[0])}</div><p>jours ouverts</p><h2 style="margin-top:18px">Adresse</h2><p>${esc(d.sub("ms-adresse").split("·")[0].trim())}</p></div>`, "Modifier"),
      ca("ms-apropos", `<div class="ccorps"><h2>À propos de moi</h2><span class="jmoi" ${bg(d.portrait)}></span><p>${esc((d.b.presentation || "").slice(0, 150))}…</p></div>`, "Modifier"),
      ca("ms-bon", `<div class="ccorps"><h2>Acompte et annulation</h2><div class="gros">${esc(bon || "—")}</div><p>d'acompte à la réservation</p></div>`, "Modifier")];
    return `<div class="msx msx-ap msx-j">
      <div class="aphoto" ${bg(d.haut)}>
        <div class="atitre" style="bottom:24px"><h1 class="jnom">${esc(d.nom)}</h1><div>${d.brouillon ? "Brouillon, toi seule le vois" : "En ligne"}</div></div></div>
      ${d.legalManque ? `<button class="jmanque pr" data-k="ms-legal"><i>${ic("att", 19)}</i><span><b>Encore une chose avant la mise en ligne</b>Mon nom et mon SIRET</span><em>›</em></button>` : ""}
      <div class="jcorps">
        <div class="rail">${P.join("")}</div><div class="points">${P.map((x, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>
        <div class="duo"><button class="pr" data-k="voir">${ic("voir", 18)}Voir</button><button class="pr" data-k="bio">${ic("partage", 18)}Partager</button></div>
        ${d.brouillon ? `<button class="go pr" data-k="${d.legalManque ? "ms-legal" : "go"}">Mettre mon site en ligne</button>` : ""}
        <div class="at">Plus</div>
        ${al("ms-salon", "salon", "Photo de mon salon", "")}${al("site", "lien", "Mon adresse web", d.sub("site"))}${al("resa", "cal", "Réservations ce mois", d.resa)}${d.legalManque ? "" : al("ms-legal", "papier", "Mes infos légales", "")}
      </div></div>`;
  }
  function pagesSeules(d) {
    return toutPages(d).match(/<div class="rail">[\s\S]*?<\/div><div class="points">[\s\S]*?<\/div>/)[0];
  }
  function sansHaut(d) {
    return `<div class="msx msx-ap msx-j msx-k">
      <div class="ktete"><h1>${esc(d.nom)}</h1><div>${d.brouillon ? "Brouillon, toi seule le vois" : "En ligne"}</div></div>
      ${d.legalManque ? `<button class="jmanque pr" data-k="ms-legal"><i>${ic("att", 19)}</i><span><b>Encore une chose avant la mise en ligne</b>Mon nom et mon SIRET</span><em>›</em></button>` : ""}
      <div class="jcorps">
        ${pagesSeules(d)}
        ${d.brouillon ? `<button class="go pr" data-k="${d.legalManque ? "ms-legal" : "go"}">Mettre mon site en ligne</button>` : ""}
        <div class="at">Ton site en entier</div>
        <div class="apercu" data-k="voir" role="button" aria-label="Voir mon site" ${bg(d.haut)}><div class="pnom jnom">${esc(d.nom)}</div>
          <div class="kbas"><button data-k="voir">Voir mon site</button><button data-k="bio">Partager</button></div></div>
        <div class="at">Plus</div>
        ${al("ms-salon", "salon", "Photo de mon salon", "")}${al("site", "lien", "Mon adresse web", d.sub("site"))}${al("resa", "cal", "Réservations ce mois", d.resa)}${d.legalManque ? "" : al("ms-legal", "papier", "Mes infos légales", "")}
      </div></div>`;
  }  function unEcran(d) {
    d.stats = [...((E.querySelector('.vue[data-p="si"] .msh-trois') || document).querySelectorAll(".msh-trois b"))].map(x => parseInt(x.textContent, 10) || 0); while (d.stats.length < 3) d.stats.push(0);
    const ca = (k, inner, lbl, cls) => `<div class="ca${cls ? " " + cls : ""}" data-k="${k}" role="button">${inner}<span class="pmod">${lbl}</span></div>`;
    const h = d.sub("ms-horaires"), bon = (d.sub("ms-bon").match(/\d+\s*€/) || [""])[0], adr = d.sub("site") || ("loginail.fr/" + (d.slug || ""));
    const P = [
      ca("look", `<div class="cph" ${bg(d.haut)}></div><div class="pnom jnom">${esc(d.nom)}</div>`, "Changer mon look"),
      ca("ms-presta", `<div class="ccorps"><h2>Prestations</h2>${d.presta.map(p => `<div class="presta"><span>${esc(p.nom)}</span><span>${esc(p.prix)} €</span></div>`).join("")}</div>`, "Modifier"),
      ca("ms-photos", `<div class="ccorps"><h2>Mes photos</h2><div class="grille" style="height:calc(100% - 40px)">${d.ongles.map(u => `<span ${bg(u)}></span>`).join("")}</div></div>`, "Modifier"),
      ca("ms-salon", `<div class="cph" ${bg(d.salon)}></div><div class="pnom">Mon salon</div>`, "Changer la photo"),
      ca("ms-horaires", `<div class="ccorps centre"><h2>Horaires</h2><div class="gros">${esc((h.match(/\d+/) || ["?"])[0])}</div><p>jours ouverts</p><h2 style="margin-top:18px">Adresse</h2><p>${esc(d.sub("ms-adresse").split("·")[0].trim())}</p></div>`, "Modifier"),
      ca("ms-apropos", `<div class="ccorps"><h2>À propos de moi</h2><span class="jmoi" ${bg(d.portrait)}></span><p>${esc((d.b.presentation || "").slice(0, 150))}…</p></div>`, "Modifier"),
      ca("ms-bon", `<div class="ccorps centre"><h2>Acompte et annulation</h2><div class="gros">${esc(bon || "0 €")}</div><p>d'acompte à la réservation</p></div>`, "Modifier"),
    ];
    /* la bande de 3, entre l'écran et son site : on la voit dépasser en bas, donc elle sait qu'il y a une suite */
    const tu = (k, i, titre, sous, cls) => `<button class="ltu pr${cls ? " " + cls : ""}" data-k="${k}"><span class="lti">${i}</span><b>${titre}</b><small>${sous}</small></button>`;
    const bande = `<section class="lbande">
      ${tu("site", ic("lien", 22), "Mon adresse web", esc(adr.replace(/^https?:\/\//, "")))}
      ${tu("mes-resa", `<span class="lnb">${esc(d.resa)}</span>`, "Réservations", "ce mois-ci")}
      ${tu("ms-legal", ic("papier", 22), "Mes infos légales", d.legalManque ? "À remplir" : "Complètes")}</section>`;
    const rail = `<div class="rail">${P.join("")}</div><div class="points">${P.map((x, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>`;
    return `<div class="msx msx-ap msx-j msx-l">
      <section class="lecran">
        <div class="ltete"><div><h1>${esc(d.nom)}</h1><small>${d.brouillon ? "Brouillon, toi seule le vois" : "En ligne"}</small></div><button class="lpart pr" data-k="bio" aria-label="Partager mon site">${ic("partage", 20)}</button></div>
        <div class="lmilieu">${rail}
          ${d.brouillon ? `<button class="go pr" data-k="${d.legalManque ? "ms-legal" : "go"}">Mettre mon site en ligne</button>` : ""}</div>
      </section>
      ${bande}
      <div class="lsite"><div class="lscene"><div class="ltitre">Ton site<small>tel que tes clientes le voient</small></div><div class="ltel"><span class="lile"></span><div class="lecr" ${bg(d.haut)}><iframe title="Mon site" tabindex="-1" src="loginail-creer/pret.html?public&appli=2&t=${Date.now()}"></iframe><span class="lreflet"></span></div></div></div></div></div>`;
  }
  /* en descendant : le téléphone arrive (penché en 3D → bien droit), puis son site défile dedans ; tout suit le doigt */
  function siteDessous(v, m) {
    const box = m.querySelector(".lsite"), sc0 = box.querySelector(".lscene"), tel = box.querySelector(".ltel"), fr = box.querySelector("iframe"), tit = box.querySelector(".ltitre"), bt = null;
    const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let H = 0, k = .6, siteH = 0, entree = 0, course = 0, raf = 0;
    const regle = () => {
      if (v.clientHeight < 200) return; H = v.clientHeight; sc0.style.setProperty("--h", H + "px");
      const place = H - 104 - 96;                        /* sous la barre du bas, avec le titre */
      const tw = Math.min(300, Math.round(place / 2.1), Math.round(v.clientWidth * .74)), th = Math.round(tw * 2.1);
      sc0.style.setProperty("--tw", tw + "px"); sc0.style.setProperty("--th", th + "px");
      k = (tw * .93) / 393; sc0.style.setProperty("--k", k.toFixed(4));
      fr.style.height = Math.round((th - tw * .07) / k) + "px";
      try { const s = fr.contentDocument.querySelector(".defile"); siteH = s ? Math.max(0, s.scrollHeight - s.clientHeight) : 0; } catch (e) {}
      entree = Math.round(H * .35); course = 0;   /* plus de défilement forcé : elle fait défiler son site elle-même, dans le téléphone */
      box.style.height = (H + entree + course) + "px"; maj();
    };
    const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    function maj() { raf = 0; if (!H) return;
      const y = v.scrollTop - box.offsetTop + H;          /* 0 quand le haut de la scène touche le bas de l'écran */
      const p = Math.min(1, Math.max(0, y / (H * .85 + entree))), e = reduit ? 1 : ease(p);
      tel.style.transform = `translateY(${((1 - e) * 6).toFixed(2)}%) rotateX(${((1 - e) * 42).toFixed(2)}deg) rotateY(${((1 - e) * 14).toFixed(2)}deg) rotateZ(${((1 - e) * -9).toFixed(2)}deg) scale(${(.74 + e * .26).toFixed(3)})`;
      tel.style.setProperty("--r", (.25 + (1 - e) * .6).toFixed(2));
      tel.classList.toggle("droit", p >= .97);
      tit.style.transform = `translateY(${((1 - e) * 14).toFixed(1)}px)`;
    }
    fr.addEventListener("load", () => { regle(); setTimeout(regle, 1200); setTimeout(regle, 3000); });
    if (v.__msxScroll) v.removeEventListener("scroll", v.__msxScroll); if (v.__msxResize) removeEventListener("resize", v.__msxResize);
    v.__msxScroll = () => { if (!raf && box.isConnected) raf = requestAnimationFrame(maj); }; v.__msxResize = () => { if (box.isConnected) regle(); };
    v.addEventListener("scroll", v.__msxScroll, { passive: true }); addEventListener("resize", v.__msxResize); regle();
    m.__recharge = () => { try { fr.contentWindow.location.reload(); } catch (e) {} };
  }
  /* « Changer mon look » : le studio d'avant (son site en carte, les ronds, le tiroir) ; on le rend à la maquette quand il se referme */
  function studio(v, m) {
    if (!window.GLISSER) return false;
    v.scrollTop = 0; E.classList.add("msx-studio");
    if (!GLISSER.ouvre()) { E.classList.remove("msx-studio"); return false; }
    const ob = new MutationObserver(() => {
      if (!E.classList.contains("gl-ouvert") && !E.classList.contains("gl-tire") && GLISSER.p === 0) { ob.disconnect(); E.classList.remove("msx-studio"); if (m.__recharge) m.__recharge(); }
    });
    setTimeout(() => ob.observe(E, { attributes: true, attributeFilter: ["class"] }), 800);
    return true;
  }
  function lisB() { try { return JSON.parse(localStorage.getItem("loginail-brouillon")) || {}; } catch (e) { return {}; } }
  function ecrisB(b) { try { localStorage.setItem("loginail-brouillon", JSON.stringify(b)); } catch (e) {} }
  function poseNoms(m) { const fam = famille(lisB().police); m.querySelectorAll(".jnom").forEach(n => { n.style.fontFamily = fam ? fam + ",serif" : ""; n.style.fontWeight = fam ? "400" : ""; }); }
  /* la demi-feuille « Mon look » : looks tout prêts, écriture, couleur ; on voit le nom changer derrière ; « Tout personnaliser » pour le reste */
  function feuilleSimple(titre, html) {
    if (document.querySelector(".jl-f")) return;
    const fond = document.createElement("div"); fond.className = "jl-fond";
    const f = document.createElement("div"); f.className = "jl-f jl-info"; f.setAttribute("role", "dialog"); f.setAttribute("aria-label", titre);
    f.innerHTML = `<div class="jl-tete"><span class="jl-poig"></span><h2>${esc(titre)}</h2></div><div class="jl-corps"><div class="jl-txt">${html}</div></div>`;
    document.body.append(fond, f);
    const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transform = "translateY(0)"; fond.style.opacity = "1"; }));
    const ferme = () => { f.style.transform = "translateY(100%)"; fond.style.opacity = "0"; setTimeout(() => { f.remove(); fond.remove(); }, reduit ? 0 : 500); };
    fond.addEventListener("click", ferme);
    const tete = f.querySelector(".jl-tete"); let y0 = null, dy = 0, t0 = 0;
    tete.addEventListener("pointerdown", e => { y0 = e.clientY; dy = 0; t0 = performance.now(); f.style.transition = "none"; try { tete.setPointerCapture(e.pointerId); } catch (z) {} });
    tete.addEventListener("pointermove", e => { if (y0 == null) return; dy = e.clientY - y0; f.style.transform = `translateY(${dy > 0 ? dy : -(-dy * 40) / (40 + -dy)}px)`; });
    const lache = () => { if (y0 == null) return; const vit = dy / Math.max(1, performance.now() - t0) * 1000; y0 = null; f.style.transition = ""; if (dy > f.offsetHeight * .35 || vit > 600) ferme(); else f.style.transform = "translateY(0)"; };
    tete.addEventListener("pointerup", lache); tete.addEventListener("pointercancel", lache);
  }
  function feuilleLook(v, m) {
    if (document.querySelector(".jl-f")) return;
    const b = lisB();
    const fond = document.createElement("div"); fond.className = "jl-fond";
    const f = document.createElement("div"); f.className = "jl-f"; f.setAttribute("role", "dialog"); f.setAttribute("aria-label", "Mon look");
    f.innerHTML = `<div class="jl-tete"><span class="jl-poig"></span><h2>Mon look</h2></div><div class="jl-corps">
      <div class="jl-k">Looks tout prêts</div><div class="jl-rang jl-univ">${UNIVS.map(u => `<button data-u="${u[0]}" class="${b.univers === u[0] ? "on" : ""}">${u[0]}</button>`).join("")}</div>
      <div class="jl-k">Écriture du nom</div><div class="jl-rang jl-pol">${POLS.map(p => `<button data-p="${p[0]}" class="${b.police === p[0] ? "on" : ""}" style="font-family:${p[2]},serif">${p[1]}</button>`).join("")}</div>
      <div class="jl-k">Couleur</div><div class="jl-rang jl-coul">${COULS.map(c => `<button data-c="${c[0]}" aria-label="${c[0]}" class="${b.couleur === c[0] ? "on" : ""}" style="background:${c[1]}"></button>`).join("")}</div>
      <div class="jl-bas"><button data-x="perso">Tout personnaliser</button><button class="plein" data-x="voir">Voir mon site</button></div></div>`;
    document.body.append(fond, f);
    const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transform = "translateY(0)"; fond.style.opacity = "1"; }));
    const ferme = () => { if (m.__recharge) m.__recharge(); f.style.transition = reduit ? "none" : ""; f.style.transform = "translateY(100%)"; fond.style.opacity = "0"; setTimeout(() => { f.remove(); fond.remove(); }, reduit ? 0 : 500); };
    fond.addEventListener("click", ferme);
    const marque = (sel, el) => { f.querySelectorAll(sel + " button").forEach(x => x.classList.toggle("on", x === el)); };
    f.addEventListener("click", e => { const x = e.target.closest("button"); if (!x) return; const b2 = lisB();
      if (x.dataset.u) { const q = new URLSearchParams((UNIVS.find(u => u[0] === x.dataset.u) || [])[1]); ["couleur", "mode", "fond", "police", "paillettes"].forEach(k => b2[k] = q.get(k)); b2.style = +q.get("style"); b2.charms = (q.get("charm") || "").split(",").filter(Boolean); b2.univers = x.dataset.u; marque(".jl-univ", x);
        f.querySelectorAll(".jl-pol button").forEach(p => p.classList.toggle("on", p.dataset.p === b2.police)); f.querySelectorAll(".jl-coul button").forEach(p => p.classList.toggle("on", p.dataset.c === b2.couleur)); }
      if (x.dataset.p) { b2.police = x.dataset.p; marque(".jl-pol", x); }
      if (x.dataset.c) { b2.couleur = x.dataset.c; marque(".jl-coul", x); }
      if (x.dataset.x) { ferme(); setTimeout(() => agir(v, x.dataset.x), 200); return; }
      ecrisB(b2); poseNoms(m); if (navigator.vibrate) try { navigator.vibrate(6); } catch (z) {} });
    /* glisser la feuille vers le bas pour la fermer (suit le doigt, vitesse ou distance) */
    const tete = f.querySelector(".jl-tete"); let y0 = null, dy = 0, t0 = 0;
    tete.addEventListener("pointerdown", e => { y0 = e.clientY; dy = 0; t0 = performance.now(); f.style.transition = "none"; try { tete.setPointerCapture(e.pointerId); } catch (z) {} });
    tete.addEventListener("pointermove", e => { if (y0 == null) return; dy = e.clientY - y0; const y = dy > 0 ? dy : -(-dy * 40) / (40 + -dy); f.style.transform = `translateY(${y}px)`; fond.style.opacity = String(Math.max(0, 1 - Math.max(0, dy) / f.offsetHeight)); });
    const lache = () => { if (y0 == null) return; const vit = dy / Math.max(1, performance.now() - t0) * 1000; y0 = null; f.style.transition = "";
      if (dy > f.offsetHeight * .35 || vit > 600) ferme(); else { f.style.transform = "translateY(0)"; fond.style.opacity = "1"; } };
    tete.addEventListener("pointerup", lache); tete.addEventListener("pointercancel", lache);
  }
  function apple(d) {
    return `<div class="msx msx-ap">
      <div class="aphoto" ${bg(d.haut)}>
        <span class="tire">Tire vers le bas pour changer ton look</span>
        <div class="atitre"><h1>${esc(d.nom)}</h1><div>${d.brouillon ? "Brouillon, toi seule le vois" : "En ligne"}</div></div>
        <div class="aseg" role="tablist"><span class="curseur"></span><button role="tab" data-p="0">Mon look</button><button role="tab" data-p="1">Mes infos${d.legalManque ? '<span class="rouge"></span>' : ""}</button></div></div>
      <div class="vol"><section class="pan">${V === "H" ? tuilesHtml(d) : V === "I" ? pagesLook(d) : lookHtml(d)}</section><section class="pan">${infosHtml(d)}</section></div></div>`;
  }
  function plans(d) {
    return `<div class="msx msx-f">
      <div class="fphoto" ${bg(d.haut)}></div>
      <div class="ftitre"><h1>${esc(d.nom)}</h1><div>${d.brouillon ? "Brouillon, toi seule le vois" : "En ligne"}</div></div>
      <button class="fvoir pr" data-k="voir">Voir mon site</button>
      <div class="feuille2"><span class="fpoig"></span><div class="fcorps">${lookHtml(d)}<div style="height:30px"></div>${infosHtml(d)}</div></div></div>`;
  }
  /* F : le panneau a 3 places ; il suit le doigt 1:1, élastique aux bouts, la vitesse décide où il se pose (projection Apple) */
  function panneau(v, m) {
    const f = m.querySelector(".feuille2"), corps = m.querySelector(".fcorps"), ph = m.querySelector(".fphoto");
    const H = () => m.clientHeight, places = () => [H() - 300, Math.round(H() * .42), Math.max(60, Math.round(H() * .1))];
    let y = places()[0], y0 = 0, p0 = 0, hist = [], suit = false;
    const COURBE = "transform .5s cubic-bezier(.32,.72,0,1)", reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pose = (ny, anim) => { y = ny; f.style.transition = anim ? COURBE : "none"; ph.style.transition = anim ? COURBE + ",filter .5s" : "none";
      f.style.transform = `translateY(${ny}px)`; const pr = Math.min(1, Math.max(0, (places()[0] - ny) / (places()[0] - places()[2])));
      ph.style.transform = `scale(${1 + pr * .06})`; ph.style.filter = `brightness(${1 - pr * .25})`; m.classList.toggle("haut", ny <= places()[2] + 1); };
    const rub = (x, dim) => (x * dim * .55) / (dim + .55 * Math.abs(x));
    pose(y, false);
    f.addEventListener("pointerdown", e => { if (e.target.closest("button") && !e.target.closest(".fpoig")) { /* un bouton : on attend de voir si c'est un glisser */ }
      if (m.classList.contains("haut") && corps.scrollTop > 0 && e.target.closest(".fcorps")) return;
      suit = true; y0 = e.clientY; p0 = y; hist = [[e.clientY, performance.now()]]; f.style.transition = "none"; });
    f.addEventListener("pointermove", e => { if (!suit) return; const dy = e.clientY - y0; if (Math.abs(dy) < 6 && !f.hasPointerCapture(e.pointerId)) return;
      if (!f.hasPointerCapture(e.pointerId)) try { f.setPointerCapture(e.pointerId); } catch (x) {}
      const P = places(); let ny = p0 + dy; if (ny < P[2]) ny = P[2] - rub(P[2] - ny, H()); if (ny > P[0]) ny = P[0] + rub(ny - P[0], H());
      hist.push([e.clientY, performance.now()]); if (hist.length > 5) hist.shift(); pose(ny, false); });
    const lache = e => { if (!suit) return; suit = false; const capt = f.hasPointerCapture && f.hasPointerCapture(e.pointerId); if (!capt) return;
      const a = hist[0], b = hist[hist.length - 1], vit = (b[0] - a[0]) / Math.max(1, b[1] - a[1]) * 1000;
      const proj = y + (vit / 1000) * .998 / (1 - .998) * .25;   /* où le geste « irait » */
      const P = places(); const cible = P.reduce((m2, p) => Math.abs(p - proj) < Math.abs(m2 - proj) ? p : m2, P[0]);
      pose(cible, !reduit); f.dataset.bloque = "1"; setTimeout(() => delete f.dataset.bloque, 60); };
    f.addEventListener("pointerup", lache); f.addEventListener("pointercancel", lache);
    m.querySelector(".fpoig").addEventListener("click", e => { e.stopPropagation(); const P = places(); pose(y > P[1] + 5 ? P[1] : P[0], !reduit); });
    m.__infos = () => { pose(places()[1], !reduit); };
    m.__bloque = () => !!f.dataset.bloque;
  }
  /* A : tirer la grande photo vers le bas = Personnaliser (elle suit le doigt, élastique, revient en ressort) */
  function tirerHero(v, hero) {
    let y0 = null, dy = 0, t0 = 0, bouge = false;
    const rubber = (x, dim) => (x * dim * .55) / (dim + .55 * x);
    hero.addEventListener("pointerdown", e => { if (e.target.closest(".aseg,button")) { y0 = null; return; } y0 = e.clientY; dy = 0; t0 = performance.now(); bouge = false; hero.style.transition = "none"; });
    hero.addEventListener("pointermove", e => { if (y0 == null) return; dy = e.clientY - y0; if (!bouge && dy > 8) { bouge = true; try { hero.setPointerCapture(e.pointerId); } catch (x) {} }
      if (!bouge) return; const r = rubber(Math.max(0, dy), 300); hero.style.transform = `translateY(${r}px) scale(${1 + r / 1600})`; hero.querySelector(".tire").style.opacity = Math.max(0, 1 - r / 60); });
    const fin = () => { if (y0 == null) return; const vit = dy / Math.max(1, performance.now() - t0) * 1000; y0 = null;
      hero.style.transition = "transform .42s cubic-bezier(.2,.9,.25,1)"; hero.style.transform = ""; hero.querySelector(".tire").style.opacity = "";
      if (bouge && (dy > 110 || (vit > 700 && dy > 40))) { if (navigator.vibrate) try { navigator.vibrate(8); } catch (x) {} setTimeout(() => agir(v, "perso"), 120); }
      if (bouge) { hero.dataset.bloque = "1"; setTimeout(() => delete hero.dataset.bloque, 50); } };
    hero.addEventListener("pointerup", fin); hero.addEventListener("pointercancel", fin);
  }
  /* B : la carte du milieu est en grand, les voisines un peu plus petites ; les points suivent */
  function rail(m) {
    const r = m.querySelector(".rail"), cs = [...r.querySelectorAll(".ca")], pts = [...m.querySelectorAll(".points i")];
    let raf = 0; const maj = () => { raf = 0; const c = r.scrollLeft + r.clientWidth / 2; let best = 0, bd = 1e9;
      cs.forEach((x, i) => { const mid = x.offsetLeft + x.offsetWidth / 2, dist = Math.abs(mid - c); if (dist < bd) { bd = dist; best = i; }
        x.style.setProperty("--s", (1 - Math.min(1, dist / x.offsetWidth) * .08).toFixed(3)); });
      pts.forEach((p, i) => p.classList.toggle("on", i === best)); };
    r.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(maj); }, { passive: true }); maj();
  }

  let encours = 0;
  function passe() {
    encours = 0;
    const v = E.querySelector(":scope>.vue.on"); if (!v || v.dataset.p !== "si") return;
    if (v.querySelector(":scope>.msx")) return;
    if (!v.querySelector('[data-a="ms-presta"]')) return;   /* l'écran n'est pas encore dessiné */
    const d = donnees(v);
    v.classList.add("msx-on"); v.insertAdjacentHTML("afterbegin", V === "B" ? cartes(d) : V === "C" ? hybride(d) : V === "D" ? pages(d) : V === "E" ? onglets(d) : (V === "G" || V === "H" || V === "I") ? apple(d) : V === "J" ? toutPages(d) : V === "K" ? sansHaut(d) : V === "L" ? unEcran(d) : V === "F" ? plans(d) : vitrine(d));
    const m = v.querySelector(":scope>.msx");
    ["pointerdown", "touchstart", "mousedown"].forEach(t => m.addEventListener(t, e => e.stopPropagation(), { passive: true }));   /* l'ancien « tirer le panneau » ne s'en mêle plus */
    m.addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (!b) return; if (m.__bloque && m.__bloque()) return; if (e.target.closest(".aseg")) return; const h = e.target.closest(".hero,.ehero,.aphoto"); if (h && h.dataset.bloque) return; e.stopPropagation(); if (b.dataset.k === "infos") return m.__infos && m.__infos(); if (b.dataset.k === "look") return m.__look && m.__look(); if (b.dataset.k === "stats") { const s = v.querySelector(".msh"); return feuilleSimple("Ton site ce mois-ci", s ? s.innerHTML.replace(/<h3>[\s\S]*?<\/h3>/, "") : "Pas encore de visite ce mois-ci."); } if ((V === "C" || V === "B") && b.classList.contains("ca") && b.dataset.k !== "voir") return zoom(m, b, () => agir(v, b.dataset.k)); agir(v, b.dataset.k); });
    if (V === "B" || V === "C") rail(m); if (V === "D") pager(m); if (V === "G" || V === "H" || V === "I" || V === "J" || V === "K" || V === "L" || V === "F") v.classList.add("msx-plein"); if (V === "I" || V === "J" || V === "K" || V === "L") rail(m); if (V === "L") siteDessous(v, m); if (V === "J" || V === "K" || V === "L") { m.__look = () => studio(v, m) || feuilleLook(v, m); poseNoms(m); if (!document.getElementById("pol-sites")) document.head.insertAdjacentHTML("beforeend", `<link id="pol-sites" rel="stylesheet" href="loginail-site/polices-sites.css">`); } if (V === "F") { v.classList.add("msx-fix"); m.style.height = v.clientHeight + "px"; panneau(v, m); } if (V === "G" || V === "H" || V === "I") { ongletsVivants(v, m); const h2 = m.querySelector(".aphoto"); if (h2) tirerHero(v, h2); } if (V === "E") { ongletsVivants(v, m); const h = m.querySelector(".ehero"); if (h) tirerHero(v, h); } if (V === "A" || V === "C") { const h = m.querySelector(".hero"); if (h) tirerHero(v, h); }
    v.scrollTop = 0;
  }
  new MutationObserver(() => { if (!encours) encours = requestAnimationFrame(passe); }).observe(document.getElementById("E") || document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
})();
