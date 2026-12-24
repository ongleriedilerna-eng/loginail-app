/* ===== 05/11 (Marie) « Mon contenu » relié au VRAI site : prestations et prix, horaires, adresse, à propos. Ce qu'elle change dans l'appli change sur son site. ===== */
(function(){
  const lit=()=>{try{return JSON.parse(localStorage.getItem("loginail-brouillon"))||{}}catch(_){return {}}};
  const ecrit=b=>{try{localStorage.setItem("loginail-brouillon",JSON.stringify(b));return true}catch(_){return false}};
  const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
  const JOURS=["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"];
  const duree=m=>m<60?`${m} min`:`${Math.floor(m/60)} h${m%60?" "+String(m%60).padStart(2,"0"):""}`;
  const prix=p=>{if(p==null||p==="")return "Sur devis";const n=+String(p).replace(",",".");return isFinite(n)?euros(n):`${p} €`;};   /* 09/12 : centimes à 2 chiffres (euros, app2.js) */
  const st=document.createElement("style");st.textContent=`
.cs-h{display:grid;grid-template-columns:1fr auto;align-items:center;gap:6px 10px;padding:11px 14px;border-bottom:1px solid rgba(30,28,27,.07)}.cs-h:last-child{border-bottom:0}
.cs-h b{font-weight:400;font-size:14px}.cs-h .cs-hr{grid-column:1/-1;display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--gris)}
.cs-h .cs-hr input{flex:1;min-width:0;border:0;border-radius:10px;background:#F4F0EB;padding:8px 9px;font:inherit;font-size:14px;color:var(--noir)}
.cs-h.ferme .cs-hr{display:none}.cs-p{background:#fff;border-radius:16px;margin-top:12px;padding:12px 14px;text-align:left}.cs-p .r{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:14px}.cs-p .r span{display:block;font-size:12px;color:var(--gris);margin-top:2px}.cs-p .cs-hr{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--gris);margin-top:10px}.cs-p .cs-hr input{flex:1;min-width:0;border:0;border-radius:10px;background:#F4F0EB;padding:8px 9px;font:inherit;font-size:14px;color:var(--noir)}.cs-p:not(.on) .cs-hr{display:none}.cs-h .cs-f{font-size:12px;color:var(--gris)}
/* 25/11 (Marie, D121) : deux onglets « Prestations · Petits plus », le même interrupteur que « Fiche · Notes » */
#E .cs-ong{position:relative;display:flex;background:#fff;border-radius:999px;padding:4px;margin:14px 0 4px}
#E .cs-ong button{position:relative;z-index:1;flex:1;border:0;background:none;border-radius:999px;padding:11px 0;font:inherit;font-size:13.5px;font-weight:500;color:var(--v-doux,#8A847E);cursor:pointer;transition:color .2s}
#E .cs-ong button.on{color:#fff}#E .cs-ong button small{font-size:11.5px;font-weight:400;opacity:.75;margin-left:5px}
#E .cs-ong i{position:absolute;top:4px;bottom:4px;left:4px;width:calc(50% - 4px);border-radius:999px;background:var(--v-acc,#B5475E);transition:transform .26s cubic-bezier(.3,.7,.2,1)}
#E .cs-ong[data-cur="plus"] i{transform:translateX(100%)}
@media (prefers-reduced-motion:reduce){#E .cs-ong i{transition:none}}
#E .fc:has(.cs-ong[data-cur="presta"]) :is([data-cs-sec="plus"],[data-cs-sec="prets"]),#E .fc:has(.cs-ong[data-cur="plus"]) [data-cs-sec="presta"]{display:none!important}
#E .fc:has(.cs-ong) [data-cs-sec="presta"]>.cs-st,#E .fc:has(.cs-ong) [data-cs-sec="plus"]>.cs-st,#E .fc:has(.cs-ong) [data-pr-tri]{display:none}
#E .fc:has(.cs-ong) [data-cs-sec="presta"]>.cs-sp,#E .fc:has(.cs-ong) [data-cs-sec="plus"]>.cs-sp{margin-top:12px}
#E .cs-fam[hidden]{display:none}
#E .cs-sec{text-align:left}#E .cs-sec .liste{margin-top:0!important}
#E .cs-st{margin:18px 2px 2px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--v-doux,#776D64)}
#E .cs-sp{margin:0 2px 8px;font-size:12.5px;line-height:1.4;color:var(--v-doux,#776D64)}
#E .ligne.cs-pl{gap:10px}#E .cs-em{flex:none;width:24px;font-size:18px;text-align:center}
/* 20/12 (Marie : « ne me mets pas les trucs avec le papillon, le chat… des lignes propres avec le rond ») : « Déjà écrits pour toi » en LIGNES
   (nom, durée, rond à droite comme « Une option avec ça ? » du site des clientes) ; toucher la ligne coche le rond et l'option arrive dans ses options */
#E .cs-pret{width:100%;box-sizing:border-box;margin:0;padding:0;border:0;border-bottom:1px solid var(--ligne);background:none;color:inherit;font:inherit;font-size:14.5px;text-align:left;-webkit-tap-highlight-color:transparent;overflow:hidden}
#E .cs-pret:last-child,#E .cs-pret.cs-fin{border-bottom-color:transparent}#E .cs-pret[hidden]{display:none!important}
#E .cs-pret .t{flex:1;min-width:0}
/* 20/12 (Marie, 2e retour : « un rond avec une coche, un truc sympa comme Apple ») : comme Rappels de l'iPhone : le rond se remplit depuis le centre
   avec un petit rebond, puis la coche blanche se dessine ; elle reste 0,55 s avant que la ligne monte dans ses options */
#E .cs-rond{position:relative;flex:none;display:grid;place-items:center;width:26px;height:26px;box-sizing:border-box;border-radius:50%;border:1.5px solid rgba(30,28,27,.22);color:#fff;transition:transform .1s ease-out,border-color .12s}
#E .cs-rond:before{content:'';position:absolute;inset:-1.5px;border-radius:50%;background:var(--v-acc,#B5475E);transform:scale(0);transition:transform .2s ease-out}
#E .cs-rond svg{position:relative;width:14px;height:14px}
#E .cs-rond path{stroke-dasharray:21;stroke-dashoffset:21;transition:stroke-dashoffset .12s ease-in}
#E .cs-pret:active .cs-rond{transform:scale(.88)}
#E .cs-pret.on .cs-rond{border-color:var(--v-acc,#B5475E)}
#E .cs-pret.on .cs-rond:before{transform:scale(1);transition:transform .42s cubic-bezier(.3,1.4,.5,1);transition:transform .42s linear(0,.058,.193,.358,.523,.67,.791,.884,.951,.995,1.021,1.034,1.038,1.037,1.032,1.025,1.019,1.013,1.008,1.005,1.002,1)}
#E .cs-pret.on .cs-rond path{stroke-dashoffset:0;transition:stroke-dashoffset .24s cubic-bezier(.4,0,.2,1) .1s}
#E .cs-pret.fixe .cs-rond,#E .cs-pret.fixe .cs-rond:before,#E .cs-pret.fixe .cs-rond path{transition:none!important}
@media (prefers-reduced-motion:reduce){#E .cs-rond:before,#E .cs-pret.on .cs-rond:before{transition:opacity .15s!important;transform:none;opacity:0}#E .cs-pret.on .cs-rond:before{opacity:1}#E .cs-rond path,#E .cs-pret.on .cs-rond path{transition:none!important}}
#E .cs-auto{margin:5px 2px 0;font-size:12px;line-height:1.3;text-align:left;color:var(--v-acc,#9A5B62)}#E .cs-auto:empty{display:none}
/* un petit plus : nom, prix, durée, « par ongle » (maquette) ; « C'est quoi ? » est pour les prestations ; 23/12 : les photos aussi pour une option (presta-fiche.js) */
#E .fc:has(.cs-fam [data-cs-fam="plus"].on) :is([data-pf-texte],.pf-magie),#E .fc:has(.cs-fam [data-cs-fam="plus"].on) .pf-lab:has(+[data-pf-texte]){display:none!important}
#E .fc:has(.cs-fam) .form{margin-top:10px!important}
#E .cs-fam{display:flex;gap:0;margin-top:8px;padding:3px;border:1px solid rgba(30,28,27,.12);border-radius:14px;background:#fff;height:42px;box-sizing:border-box}
#E .cs-fam button{flex:1;min-width:0;height:34px;border:0;border-radius:11px;background:none;color:inherit;font:inherit;font-size:13px;cursor:pointer;transition:background .2s,color .2s}
#E .cs-fam button.on{background:var(--v-acc,#B5475E);color:#fff}
#E .cs-ongle{display:flex;align-items:center;gap:9px;width:100%;min-height:40px;margin:6px 0 0;padding:0 2px;border:0;background:none;color:inherit;font:inherit;font-size:13.5px;text-align:left;cursor:pointer}
#E .cs-ongle[hidden]{display:none}#E .cs-ongle small{font-size:12px;color:var(--v-doux,#776D64)}
#E .cs-ongle i{flex:none;width:20px;height:20px;border-radius:6px;border:1.5px solid rgba(30,28,27,.35);box-sizing:border-box;display:grid;place-items:center}
#E .cs-ongle.on i{background:var(--v-acc,#B5475E);border-color:transparent}#E .cs-ongle.on i::after{content:"✓";color:#fff;font-size:13px;font-style:normal}
.cs-sup{display:block;width:100%;margin-top:9px;border:0;background:none;color:#A04A4A;font:inherit;font-size:13px;text-decoration:underline;cursor:pointer}
html body #E#E .feuille:has(.cs-bas2){padding-bottom:0!important}
#E .cs-bas2{position:sticky;bottom:0;z-index:4;display:flex;gap:10px;margin:14px -16px 0;padding:18px 16px calc(env(safe-area-inset-bottom,0px) + 16px);background:linear-gradient(color-mix(in srgb,var(--n9-fond,#EEF3F8) 0%,transparent),var(--n9-fond,#EEF3F8) 26%)}
html body #E#E .cs-bas2 .btn{flex:1.35;min-width:0;width:auto;height:54px!important;margin:0!important;padding:0 8px!important;border-radius:27px!important;font-size:17px!important;white-space:nowrap}
html body #E#E .cs-bas2 .btn.clair{flex:1;background:#fff!important;color:var(--n9-nuit,#1C2B4B)!important;border:0!important}
#E .cs-faites{margin:2px 4px 0;font-size:14px;line-height:1.35;text-align:left;color:var(--v-doux,#776D64);overflow-wrap:anywhere}#E .cs-faites b{font-weight:500;color:var(--n9-nuit,#1C2B4B)}
#E .cs-nl{display:flex;align-items:center;gap:10px}#E .cs-nl>label{flex:1;min-width:0;padding-left:0!important}
#E .cs-cachee{display:block;margin-top:2px;font-size:12px;color:var(--v-doux,#776D64)}#E .cs-cachee:before{content:'';display:inline-block;width:6px;height:6px;margin:0 6px 1px 0;border-radius:50%;background:currentColor;opacity:.55}`;
  document.head.appendChild(st);
  /* --- Prestations et prix --- */
  /* 23/11 (Marie, D109-D110) : deux familles, « Prestations » et « Petits plus », et les petits plus « Déjà écrits pour toi » (il ne reste que le prix) */
  const LP=window.LOGI_PRESTA;
  const ligneP=(p,i)=>{const plus=LP.estPlus(p);return `<div class="ligne${plus?" cs-pl":""}" data-cs-p="${i}">${plus?`<span class="cs-em" aria-hidden="true">${LP.esc(LP.emo(p))}</span>`:""}<div class="t">${LP.esc(p.nom)}<span>${plus?LP.esc(LP.duree(+p.duree||10)+(LP.parOngle(p)?" · par ongle":"")):LP.esc(LP.meta({...p,duree:+p.duree||60}))}</span>${p.cachee===true?'<span class="cs-cachee">Pas sur ton site</span>':""}</div>${plus?`<em>${LP.type(p)==="devis"?"sur devis":(LP.type(p)==="des"?"dès ":"+")+LP.esc(prix(p.prix))}</em>`:""}<span class="fl">›</span></div>`};
  let ONG="presta";   /* l'onglet ouvert ; il reste après un enregistrement */
  const ongHtml=(nB,nA)=>`<div class="cs-ong" data-cur="${ONG}" role="tablist" aria-label="Prestations ou options"><i aria-hidden="true"></i><button type="button" role="tab" data-cs-ong="presta" class="${ONG==="presta"?"on":""}" aria-selected="${ONG==="presta"}">Prestations<small>${nB}</small></button><button type="button" role="tab" data-cs-ong="plus" class="${ONG==="plus"?"on":""}" aria-selected="${ONG==="plus"}">Options<small>${nA}</small></button></div>`;
  MSF["ms-presta"]=()=>{const l=lit().prestations||[],I=l.map((p,i)=>i).filter(i=>!(l[i]&&l[i].tailleDe)),B=I.filter(i=>!LP.estPlus(l[i])),A=I.filter(i=>LP.estPlus(l[i])),deja=new Set(l.map(p=>LP.plat(p.nom)).concat(A.map(i=>(LP.pretDe(l[i].nom)||{}).nom).filter(Boolean).map(LP.plat))),prets=LP.PRETS.map((x,k)=>k).filter(k=>!deja.has(LP.plat(LP.PRETS[k].nom)));
    return croix+`<h3>Prestations et prix</h3><div class="sous">La même liste pour ton Planning et ton site</div>${ongHtml(B.length,A.length)}
    <div class="cs-sec" data-cs-sec="presta"><div class="cs-st">Prestations</div><p class="cs-sp">Ce que la cliente réserve : les poses, les déposes, les soins.</p>
    <div class="liste">${B.map(i=>ligneP(l[i],i)).join("")||'<div class="ligne"><div class="t">Aucune prestation pour l’instant</div></div>'}</div></div>
    <div class="cs-sec" data-cs-sec="plus"><div class="cs-st">Options</div><p class="cs-sp">Ce qui s’ajoute à une prestation : nail art, chrome, strass… Proposés juste après, dans « Et avec ça ? ».</p>
    ${A.length?`<div class="liste">${A.map(i=>ligneP(l[i],i)).join("")}</div>`:""}</div>
    ${prets.length?`<div class="cs-sec cs-prets" data-cs-sec="prets"><div class="cs-st">Déjà écrits pour toi</div><p class="cs-sp">Coche celles que tu fais : elles arrivent dans tes options.</p><div class="liste">${prets.map(k=>{const x=LP.PRETS[k];return `<button type="button" class="ligne cs-pret" data-cs-pret="${k}" data-nom="${LP.esc(x.nom)}" role="checkbox" aria-checked="false"><div class="t">${LP.esc(x.nom)}<span>${LP.esc(LP.duree(x.duree)+(x.parOngle?" · par ongle":""))}</span></div><i class="cs-rond" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></button>`}).join("")}</div></div>`:""}
    <button class="btn" data-cs-p="-1" style="width:100%;margin-top:14px">${ONG==="plus"?"Ajouter une option":"Ajouter une prestation"}</button>`};
  /* la fiche : « Une prestation / Un petit plus » (rangé tout seul d'après le nom, elle peut changer) et « Prix par ongle » pour un petit plus */
  let FAM=null;   /* { choisi: elle a touché, ou la fiche existe déjà } */
  /* 17/12 (Marie, D322) : plus jamais le choix « Une prestation / Une option » dans la fiche (ni nouvelle, ni existante) : il se fait au « + » (v9-ecrans.js).
     Le groupe reste caché : il garde la famille pour l'enregistrement et pour le CSS (options sans texte, emoji). */
  const famHtml=(p,i,pre)=>{const plus=LP.estPlus(p);FAM={choisi:true};   /* D121 : à la création, c'est l'onglet qui décide */
    return `<div class="cs-fam" role="group" aria-label="Famille" hidden><button type="button" data-cs-fam="presta" class="${plus?"":"on"}" aria-pressed="${!plus}">Une prestation</button><button type="button" data-cs-fam="plus" class="${plus?"on":""}" aria-pressed="${plus}">Une option</button></div><div class="cs-auto" data-cs-auto>${pre?"✓ Déjà rempli : mets juste ton prix":""}</div>
    <button type="button" class="cs-ongle${LP.parOngle(p)?" on":""}" data-cs-ongle aria-pressed="${LP.parOngle(p)}"${plus?"":" hidden"}><i aria-hidden="true"></i>Prix par ongle <small>(ex. 1 € × 3 ongles)</small></button>`};
  const metFam=(fc,f)=>{fc.querySelectorAll("[data-cs-fam]").forEach(b=>{const on=b.dataset.csFam===f;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});const o=fc.querySelector("[data-cs-ongle]");if(o)o.hidden=f!=="plus"};
  document.addEventListener("input",e=>{if(!e.target.matches||!e.target.matches("[data-cs-nom]")||!FAM||FAM.choisi)return;const fc=e.target.closest(".fc");if(!fc||!fc.querySelector("[data-cs-fam]"))return;
    const plus=LP.estPlusNom(e.target.value);metFam(fc,plus?"plus":"presta");const o=fc.querySelector("[data-cs-ongle]");if(o&&plus){const on=LP.parOngle({nom:e.target.value});o.classList.toggle("on",on);o.setAttribute("aria-pressed",on)}
    fc.querySelector("[data-cs-auto]").textContent=plus?"✓ Rangée toute seule dans les options":""});
  /* 23/12 (Marie : « enlève le petit carré avec les emojis, il sert plus à rien ») : plus de choix d'emoji dans la fiche. L'emoji déjà choisi reste gardé avec l'option, sinon il suit le nom. */
  let EMO={val:"💅",perso:false};
  const devine=nom=>{const e=LP.emo({nom});return e==="✦"?"💅":e};   /* 25/11 (Marie) : 💅 si rien ne correspond au nom */
  const pedit=(i,pre)=>{const p=i>=0?(lit().prestations||[])[i]||{}:(pre||{famille:ONG});
    EMO={val:p.emo||devine(p.nom),perso:i>=0&&!!p.emo&&p.emo!==devine(p.nom)};return croix+`<h3>${i>=0?LP.esc(p.nom):pre?LP.esc(pre.nom):ONG==="plus"?"Nouvelle option":"Nouvelle prestation"}</h3><div class="form" style="margin-top:12px">
    <div class="cs-nl"><label><input data-cs-nom value="${esc(p.nom)}" aria-label="Nom" placeholder="Son nom, par exemple : Pose américaine"></label></div>
    </div>${famHtml(p,i,pre)}${__prestaFiche.haut(p,i)}
    <div class="lab" style="margin-top:12px">Durée</div><div class="chips ch-dur" data-cs-dur>${dureesPour(p.duree).map(d=>`<button class="chip${d===(+p.duree||60)?" on":""}" data-cs-d="${d}">${duree(d)}</button>`).join("")}</div>
    ${__prestaFiche.bas(p)}
    ${i>=0?`<button class="btn" data-cs-ok="presta" data-i="${i}" style="width:100%;margin-top:10px">Enregistrer</button>`
      :`<div class="cs-bas2"><button type="button" class="btn clair" data-cs-suite aria-label="Enregistrer, puis en ajouter une autre">+ Une autre</button><button class="btn vb-btn" data-cs-ok="presta" data-i="-1">Enregistrer</button></div>`}
    ${i>=0?`<button class="cs-sup" data-cs-sup="${i}">Supprimer ${LP.estPlus(p)?"cette option":"cette prestation"}</button>`:""}`};
  /* 24/12 (Marie : « il y a marqué enregistrer, mais imagine je vais ajouter plein d'options d'un coup, et pareil pour mes prestations ») :
     « + Une autre » enregistre ET rouvre une fiche vide à la même place, curseur dans le nom. Les deux boutons restent collés en bas de la fenêtre.
     Sous le titre : celles qu'elle vient d'ajouter. Fiche vide après une première = le bouton foncé dit « J'ai fini » (retour à la liste). */
  let SUITE=[],ENCHAINE=false,DERRIERE=0;
  /* l'écran derrière (tous les petits aperçus du site) est lourd : refait UNE fois, quand elle quitte la fiche (« J'ai fini », ‹, ×), pas à chaque ajout */
  const plusTard=()=>{clearTimeout(DERRIERE);DERRIERE=setTimeout(()=>{if(document.querySelector("#E.fe .cs-faites"))return plusTard();apres(null,"");majListe()},400)};
  const vierge=fc=>!["[data-cs-nom]","[data-cs-prix]"].some(q=>{const z=fc.querySelector(q);return z&&z.value.trim()});
  const motOk=fc=>{const ok=fc.querySelector('[data-cs-ok="presta"][data-i="-1"]');if(ok&&!ok.disabled){const m=SUITE.length&&vierge(fc)?"J’ai fini":"Enregistrer";if(ok.textContent.trim()!==m)ok.textContent=m}};
  document.addEventListener("input",e=>{if(SUITE.length&&e.target.matches&&e.target.matches("[data-cs-nom],[data-cs-prix]")){const fc=e.target.closest(".fc");if(fc)motOk(fc)}});
  /* une fiche vide à la même place : la croix et la flèche restent (pour les autres modules c'est la même fenêtre, rien ne clignote) */
  function ficheSuivante(fc){
    const ecrivait=fc.contains(document.activeElement)&&document.activeElement.matches("input,textarea"),plus=ONG==="plus";
    const t=document.createElement("template");t.innerHTML=pedit(-1);t.content.querySelectorAll(":scope>.fe-x").forEach(n=>n.remove());
    const h=t.content.querySelector("h3");if(h)h.insertAdjacentHTML("afterend",`<p class="cs-faites" role="status"><b>${SUITE.length} ajoutée${SUITE.length>1?"s":""}</b> : ${LP.esc(SUITE.slice().reverse().join(", "))}</p>`);
    [...fc.childNodes].forEach(n=>{if(!(n.nodeType===1&&n.matches(".fe-x,.rf-place,.cb-bande")))n.remove()});fc.append(t.content);
    const z=fc.closest(".feuille");if(z)z.scrollTop=0;motOk(fc);
    const n=fc.querySelector("[data-cs-nom]");if(n&&ecrivait)n.focus({preventScroll:true});   /* clavier déjà ouvert : il reste ouvert ; sinon elle voit les propositions */
  }
  /* --- Horaires --- */
  MSF["ms-horaires"]=()=>{const h=lit().horaires||Array(7).fill(null),hp=h.find(x=>x&&x.pd&&x.pf);/* 21/11 (Marie) : « Je ferme le midi », une pause pour tous les jours ouverts */return croix+`<h3>Mes horaires</h3><div class="sous">Tes clientes réservent seulement dans ces heures</div>
    <div class="cs-p${hp?" on":""}" data-cs-midi><div class="r"><div>Je ferme le midi<span>Ta pause peut bouger d’1 h si ça laisse une place à une cliente ; tu la glisses aussi au doigt dans le Planning</span></div><button class="sw${hp?" on":""}" data-cs-psw aria-label="Je ferme le midi"></button></div><div class="cs-hr">D’habitude de<input type="time" data-cs-pd value="${hp?hp.pd:"12:00"}">à<input type="time" data-cs-pf value="${hp?hp.pf:"14:00"}"></div></div>
    <div class="liste" style="margin-top:12px;padding:0">${JOURS.map((j,i)=>{const x=h[i];return `<div class="cs-h${x?"":" ferme"}" data-cs-j="${i}"><b>${j}</b><span style="display:flex;align-items:center;gap:8px">${x?"":'<span class="cs-f">Fermé</span>'}<button class="sw${x?" on":""}" data-cs-sw></button></span>
      <div class="cs-hr">De<input type="time" data-cs-de value="${x?x.d:"09:00"}">à<input type="time" data-cs-a value="${x?x.f:"18:00"}"></div></div>`}).join("")}</div>
    <button class="btn" data-cs-ok="horaires" style="width:100%;margin-top:14px">Enregistrer</button>`};
  /* --- Adresse --- */
  MSF["ms-adresse"]=()=>{const b=lit(),A=b.acces||{};return croix+`<h3>Adresse</h3><div class="sous">Elle s’affiche avec le plan sur ton site</div><div class="form" style="margin-top:12px">
    <label>Rue<input data-cs-k="rue" value="${esc(b.rue)}" placeholder="Par exemple : 12 rue des Lilas"></label>
    <label>Code postal<input data-cs-k="cp" value="${esc(b.cp)}" inputmode="numeric" placeholder="Par exemple : 20137"></label>
    <label>Ville<input data-cs-k="ville" value="${esc(b.ville)}" placeholder="Par exemple : Porto-Vecchio"></label>
    <label>Téléphone<input data-cs-k="telephone" value="${esc(b.telephone)}" inputmode="tel" placeholder="Pour que les clientes t’appellent"></label>
    <label>Comment me trouver <small>facultatif</small><input data-cs-a="etage" value="${esc(A.etage)}" placeholder="Par exemple : 1er étage, porte de droite"></label>
    <label>Se garer <small>facultatif</small><input data-cs-a="garer" value="${esc(A.garer)}" placeholder="Par exemple : parking gratuit devant"></label></div>
    <div class="liste" style="margin-top:12px"><div class="ligne"><div class="t">Cacher mon adresse exacte<span>Je travaille chez moi : la cliente la reçoit par SMS après sa réservation</span></div><button class="sw${b.adresseCachee?" on":""}" data-cs-cache></button></div></div>
    ${window.__domicile?__domicile.bloc(b):""}
    <button class="btn" data-cs-ok="adresse" style="width:100%;margin-top:14px">Enregistrer</button>`};
  /* --- À propos de moi --- */
  MSF["ms-apropos"]=()=>{const b=lit();return croix+`<h3>À propos de moi</h3><div class="sous">Ta photo et quelques mots</div>${window.PH2_BLOC?PH2_BLOC("moi"):""}
    <textarea class="msg" data-cs-txt style="height:170px" placeholder="Par exemple : Passionnée par les ongles, je vous accueille dans mon salon…">${esc(b.presentation)}</textarea>
    <button class="btn" data-cs-ok="apropos" style="width:100%;margin-top:12px">Enregistrer</button>`};
  /* --- après chaque enregistrement : la page Mon site et l'aperçu se mettent à jour --- */
  const toast=(e,t)=>{const z=e&&e.querySelector(".toast");if(!z)return;z.textContent=t;z.classList.add("on");clearTimeout(z._t);z._t=setTimeout(()=>z.classList.remove("on"),1900)};
  /* 04/12 (R-08) : on redessine l'écran Mon site d'AUJOURD'HUI (VUES.si, v9), plus l'ancien (MS.rgk : « Modifier mon site », « Mon style »…) */
  const apres=(e,t)=>{document.querySelectorAll('.vue.on[data-p="si"]').forEach(vu=>{const y=vu.scrollTop;vu.innerHTML=VUES.si();vu.scrollTop=y});
    document.querySelectorAll(".ms2-apercu iframe").forEach(f=>{f.src="loginail-creer/pret.html?public&appli="+Date.now()});
    if(e)e.classList.remove("fe");toast(e,t)};
  /* 22/11 : la liste est unique : Réglages et l'Accueil se mettent à jour derrière la feuille */
  const majListe=()=>{if(S.onglet==="re"||S.onglet==="acc")rendu()};
  /* 22/11 (D80) : la fiche complète ; les photos partent d'abord, puis la liste est relue (elle a pu changer pendant l'envoi) */
  async function enregistrePresta(ok,fc,e){
    const enchaine=ENCHAINE;ENCHAINE=false;
    if(ok.disabled)return false;const i=+ok.dataset.i,nom=fc.querySelector("[data-cs-nom]").value.trim();
    if(i<0&&!nom&&SUITE.length&&vierge(fc)){if(enchaine)fc.querySelector("[data-cs-nom]").focus();else{SUITE=[];fc.innerHTML=MSF["ms-presta"]()}return false}   /* « J'ai fini » */
    if(!nom){dit(ONG==="plus"&&i<0?"Écris le nom de l’option":"Écris le nom de la prestation");return false}   /* dit(), pas toast() : boutons-verre.js rend le bouton tout de suite (avant : « ••• » bloqué 12 s) */
    const ancien=i>=0?((lit().prestations||[])[i]||{}).nom:null,dd=fc.querySelector("[data-cs-d].on"),d=dd?+dd.dataset.csD:60;
    ok.disabled=true;ok.textContent="Un instant…";
    const r=await __prestaFiche.prepare(),rend=m=>{ok.disabled=false;ok.textContent="Enregistrer";dit(m)};
    if(r.erreur){rend(r.erreur);return false}
    const b=lit();b.prestations=b.prestations||[];
    if(i>=0&&(!b.prestations[i]||b.prestations[i].nom!==ancien)){r.annule();rend("Ta liste a changé : rouvre la prestation");return false}
    window.__listeUnique?.avant(b);
    const fam=(fc.querySelector("[data-cs-fam].on")||{}).dataset?.csFam,og=fc.querySelector("[data-cs-ongle]");
    const vieux=JSON.parse(JSON.stringify(b.prestations));
    const p=i>=0?b.prestations[i]:{};Object.assign(p,{nom,duree:d},r.champs);if(p.cachee!==true)delete p.cachee;if(!Array.isArray(p.tailles)||!p.tailles.length)delete p.tailles;if(i<0)b.prestations.push(p);
    /* 20/12 (Marie, D356) : « Par taille » : une VRAIE prestation par taille, juste après elle (« Pose américaine M », son prix, sa durée, tailleDe) :
       le serveur la vérifie et la réserve comme les autres ; les listes (appli, site) ne la montrent pas. Renommée ou repassée en prix fixe : on refait / on enlève. */
    window.__tailles?.ecrit(b,p,ancien);
    const perdu=i>=0&&window.__tarifsPrevus?.garde(vieux[i],vieux,b,p);   /* 23/12 : son prix de janvier reste, sauf si elle vient de changer le prix */
    /* 23/11 (D109) : la famille, l'émoticône et « par ongle » sont enregistrés avec la prestation (le site des clientes les lit aussi) */
    if(fam==="plus"){p.famille="plus";p.emo=EMO.perso?EMO.val:devine(nom);p.parOngle=!!(og&&og.classList.contains("on"));if(LP.proposeTous(nom).includes(String(p.detail||"").trim()))p.detail=""}else if(fam){p.famille="presta";delete p.emo;delete p.parOngle}
    if(!ecrit(b)){r.annule();rend("Pas de place sur ton téléphone : rien n’est enregistré");return false}
    r.menage();
    if(enchaine&&i<0&&fc.contains(ok)){SUITE.push(nom);ficheSuivante(fc);dit(`${nom} : enregistrée ✓`);plusTard();return true}
    clearTimeout(DERRIERE);apres(null,"");majListe();
    if(fc.contains(ok)){SUITE=[];fc.innerHTML=MSF["ms-presta"]()}
    toast(e,perdu?"Prestation enregistrée. Son prix de janvier est à refaire":"Prestation enregistrée ✓ · ton site est à jour");return true;
  }
  /* 20/12 : une option « Déjà écrite pour toi » ajoutée d'un toucher (nom, emoji, durée, par ongle ; pas de prix = « sur devis » pour ses clientes, jamais « +0 € »).
     2e retour de Marie (« plus fluide quand ça monte en haut ») : la ligne cochée se soulève (ombre, un peu plus grande) et glisse jusqu'à sa place dans
     ses options, pendant que sa place se referme et que la nouvelle ligne s'ouvre ; à l'arrivée elle devient la vraie ligne (emoji, « sur devis »).
     Une montée à la fois (VOL) ; celles cochées pendant ce temps restent cochées (ATT) et montent juste après. */
  let VOL=Promise.resolve();const ATT=new Set(),COURBE="cubic-bezier(.32,.72,0,1)";
  const ligneDe=(fc,nom)=>[...fc.querySelectorAll("[data-cs-pret]")].find(r=>r.dataset.nom===nom);
  function ajoutePret(k,fc,e){const x=LP.PRETS[k];if(!x)return Promise.resolve();const b=lit();b.prestations=b.prestations||[];
    /* redessiner en GARDANT la croix : pour fenetre-douce.js c'est la même fenêtre (une croix neuve = une nouvelle fenêtre = tout en fondu, ça clignotait) */
    const fin=()=>{ATT.delete(x.nom);window.__prestaGarde?.();if(!fc.isConnected)return;const cx=fc.querySelector(":scope>.fe-x"),tit=[":scope>h3",":scope>.sous"].map(q=>(fc.querySelector(q)||{}).textContent);
      if(!cx)fc.innerHTML=MSF["ms-presta"]();else{const t=document.createElement("template");t.innerHTML=MSF["ms-presta"]();[...t.content.children].forEach(n=>{if(n.classList.contains("fe-x"))n.remove()});
        [...fc.childNodes].forEach(n=>{if(n!==cx)n.remove()});fc.append(t.content)}
      [":scope>h3",":scope>.sous"].forEach((q,i)=>{const z=fc.querySelector(q);if(z&&tit[i])z.textContent=tit[i]});   /* « Mes prestations » (v9-ecrans.js ne le remet qu'à l'ouverture) */
      ATT.forEach(n=>{const r=ligneDe(fc,n);if(r){r.classList.add("on","fixe");r.setAttribute("aria-checked","true")}})};
    if(b.prestations.some(p=>LP.plat(p.nom)===LP.plat(x.nom))){fin();return Promise.resolve()}
    window.__listeUnique?.avant(b);const p={nom:x.nom,duree:x.duree,famille:"plus",emo:x.emo,parOngle:x.parOngle};b.prestations.push(p);
    if(!ecrit(b)){fin();toast(e,"Pas de place sur ton téléphone : rien n’est enregistré");return Promise.resolve()}
    /* enregistré tout de suite ; l'écran Mon site et l'aperçu (lourds : l'aperçu recharge tout le site) se refont APRÈS la montée, sinon elle saccade */
    let fait=false;const maj=()=>{if(fait)return;fait=true;apres(null,"");majListe()};const dit=()=>toast(e,`${x.nom} ajouté à tes options ✓`);
    const pr=fc.isConnected&&ligneDe(fc,x.nom),sec=fc.querySelector('[data-cs-sec="plus"]');
    if(!pr||!sec||!pr.offsetParent||!sec.offsetParent||matchMedia("(prefers-reduced-motion:reduce)").matches){fin();dit();maj();return Promise.resolve()}
    if(getComputedStyle(fc).position==="static")fc.style.position="relative";
    let L=sec.querySelector(".liste");if(!L){sec.insertAdjacentHTML("beforeend",'<div class="liste"></div>');L=sec.querySelector(".liste")}
    const nb=fc.querySelector('[data-cs-ong="plus"] small');if(nb)nb.textContent=(+nb.textContent||0)+1;
    const fr=fc.getBoundingClientRect(),r0=pr.getBoundingClientRect(),lr=L.getBoundingClientRect(),pad=parseFloat(getComputedStyle(L).paddingLeft)||0;
    L.insertAdjacentHTML("beforeend",ligneP(p,b.prestations.length-1));const nv=L.lastElementChild,h=nv.offsetHeight;
    nv.style.cssText="min-height:0;height:0;overflow:hidden;opacity:0";
    const y0=r0.top-fr.top-fc.clientTop,d=nv.getBoundingClientRect().top-r0.top;
    const c=pr.cloneNode(true);c.removeAttribute("data-cs-pret");c.removeAttribute("role");c.classList.add("on","fixe");c.setAttribute("aria-hidden","true");
    c.style.cssText=`position:absolute;z-index:6;left:${lr.left-fr.left-fc.clientLeft}px;top:${y0}px;width:${lr.width}px;height:${r0.height}px;min-height:0;margin:0;padding:0 ${pad}px;border:0;border-radius:18px;background:#fff;pointer-events:none`;
    fc.appendChild(c);pr.style.minHeight="0";pr.style.visibility="hidden";
    const D=Math.round(Math.min(640,Math.max(440,380+Math.abs(d)*.25))),o={duration:D,easing:COURBE,fill:"forwards"};
    const om0="0 0 0 rgba(28,43,75,0)",om1="0 16px 36px rgba(28,43,75,.2)";
    c.animate([{transform:"translateY(0) scale(1)",boxShadow:om0,height:r0.height+"px"},{offset:.3,transform:`translateY(${d*.3}px) scale(1.035)`,boxShadow:om1,height:(r0.height*.7+h*.3)+"px"},{transform:`translateY(${d}px) scale(1)`,boxShadow:om0,height:h+"px"}],o);
    pr.animate([{height:r0.height+"px"},{height:"0px"}],o);nv.animate([{height:"0px"},{height:h+"px"}],o);
    return new Promise(ok=>setTimeout(()=>{nv.style.opacity="";nv.animate([{opacity:0},{opacity:1}],{duration:170,easing:"ease-out"});
      c.animate([{opacity:1},{opacity:0}],{duration:170,easing:"ease-out",fill:"forwards"});
      setTimeout(()=>{fin();dit();setTimeout(()=>{maj();ok()},650)},180)},D))}   /* la mise à jour lourde quand plus rien ne bouge (la bulle est arrivée) */
  /* D121 : changer d'onglet ; une nouvelle ouverture de la liste repart sur « Prestations » */
  const metOng=(fc,o)=>{ONG=o;const s=fc.querySelector(".cs-ong");if(!s)return;s.dataset.cur=o;s.querySelectorAll("[data-cs-ong]").forEach(b=>{const on=b.dataset.csOng===o;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});
    const q=fc.querySelector("[data-pr-q]");if(q){const m=o==="plus"?"Rechercher":"Rechercher une prestation";q.placeholder=m;q.setAttribute("aria-label",m);q.dispatchEvent(new Event("input",{bubbles:true}))}
    const f=fc.closest(".feuille");if(f)f.scrollTop=0};
  window.__prestaOnglet=()=>ONG;
  document.addEventListener("click",ev=>{const t=ev.target;if(t.closest&&!t.closest(".feuille")&&t.closest("[data-a]"))ONG="presta"},true);
  document.addEventListener("click",ev=>{const t=ev.target;const fc=t.closest(".fc"),e=t.closest(".ecran");
    const on=t.closest("[data-cs-ong]");if(on&&fc){ev.stopPropagation();metOng(fc,on.dataset.csOng);return}
    const op=t.closest("[data-cs-p]");if(op&&fc){ev.stopPropagation();SUITE=[];fc.innerHTML=pedit(+op.dataset.csP);return}
    const su=t.closest("[data-cs-suite]");if(su&&fc){ev.stopPropagation();const o=fc.querySelector('[data-cs-ok="presta"]');if(o&&!o.disabled){ENCHAINE=true;try{o.click()}finally{ENCHAINE=false}}return}   /* par le vrai bouton : la couleur et le reste suivent (couleurs-presta.js…) */
    const fm=t.closest("[data-cs-fam]");if(fm&&fc){ev.stopPropagation();if(FAM)FAM.choisi=true;metFam(fc,fm.dataset.csFam);const z=fc.querySelector("[data-cs-auto]");if(z)z.textContent="";return}
    const og=t.closest("[data-cs-ongle]");if(og){ev.stopPropagation();const on=!og.classList.contains("on");og.classList.toggle("on",on);og.setAttribute("aria-pressed",on);return}
    /* 20/12 : toucher la ligne coche le rond ; retoucher dans la demi-seconde décoche (rien n'est ajouté) ; sinon la ligne monte dans ses options (ajoutePret) */
    const pr=t.closest("[data-cs-pret]");if(pr&&fc){ev.stopPropagation();const nom=pr.dataset.nom;
      if(pr._t){clearTimeout(pr._t);pr._t=0;ATT.delete(nom);pr.classList.remove("on","fixe");pr.setAttribute("aria-checked","false");return}
      if(pr.classList.contains("on"))return;   /* déjà en route vers ses options */
      ATT.add(nom);pr.classList.add("on");pr.setAttribute("aria-checked","true");
      pr._t=setTimeout(()=>{pr._t=0;const k=+pr.dataset.csPret;VOL=VOL.then(()=>ajoutePret(k,fc,e)).catch(()=>{})},550);return}
    const d=t.closest("[data-cs-d]");if(d){ev.stopPropagation();d.parentElement.querySelectorAll("[data-cs-d]").forEach(x=>x.classList.toggle("on",x===d));return}
    const psw=t.closest("[data-cs-psw]");if(psw){ev.stopPropagation();const on=!psw.classList.contains("on");psw.classList.toggle("on",on);psw.closest(".cs-p").classList.toggle("on",on);return}
    const sw=t.closest("[data-cs-sw]");if(sw){ev.stopPropagation();const r=sw.closest(".cs-h");const on=!sw.classList.contains("on");sw.classList.toggle("on",on);r.classList.toggle("ferme",!on);
      const f=r.querySelector(".cs-f");if(on&&f)f.remove();if(!on&&!f)sw.insertAdjacentHTML("beforebegin",'<span class="cs-f">Fermé</span>');return}
    const ca=t.closest("[data-cs-cache]");if(ca){ev.stopPropagation();ca.classList.toggle("on");return}
    const dms=t.closest("[data-dm-sw]");if(dms){ev.stopPropagation();const on=!dms.classList.contains("on");dms.classList.toggle("on",on);dms.setAttribute("aria-checked",on);dms.closest(".dm-bloc").querySelector(".dm-plus").classList.toggle("ouvert",on);return}   /* 20/12 (D360) */
    const sup=t.closest("[data-cs-sup]");if(sup){ev.stopPropagation();const b=lit();window.__listeUnique?.avant(b);const parti=(b.prestations||[]).splice(+sup.dataset.csSup,1)[0];if(parti&&!parti.tailleDe)window.__tailles?.enleve(b,parti.nom);if(!ecrit(b))return;if(parti)__prestaFiche.efface(parti.photosPresta);apres(null,"");majListe();if(fc)fc.innerHTML=MSF["ms-presta"]();toast(e,"Prestation supprimée");return}
    const ok=t.closest("[data-cs-ok]");if(!ok||!fc)return;ev.stopPropagation();const k=ok.dataset.csOk,b=lit();
    if(k==="presta"){ok.__envoi=enregistrePresta(ok,fc,e);return}   /* durees-rdv.js attend cette promesse */
    if(k==="horaires"){const P=fc.querySelector("[data-cs-midi]"),pOn=P&&P.classList.contains("on"),pd=pOn&&fc.querySelector("[data-cs-pd]").value,pf=pOn&&fc.querySelector("[data-cs-pf]").value,pause=pd&&pf&&pd<pf;
      b.horaires=[...fc.querySelectorAll("[data-cs-j]")].map(r=>{if(!r.querySelector("[data-cs-sw]").classList.contains("on"))return null;const x={d:r.querySelector("[data-cs-de]").value||"09:00",f:r.querySelector("[data-cs-a]").value||"18:00"};if(pause&&pd>x.d&&pf<x.f){x.pd=pd;x.pf=pf}return x})}
    if(k==="adresse"){fc.querySelectorAll("[data-cs-k]").forEach(i=>b[i.dataset.csK]=i.value.trim());b.acces=b.acces||{};fc.querySelectorAll("[data-cs-a]").forEach(i=>{const v=i.value.trim();if(v)b.acces[i.dataset.csA]=v;else delete b.acces[i.dataset.csA]});
      b.adresseCachee=fc.querySelector("[data-cs-cache]").classList.contains("on");
      /* 20/12 (D360) : « Je me déplace à domicile » ; le site le lit dans sites.donnees.domicile, le serveur le revérifie (sql/80) */
      const dms=fc.querySelector("[data-dm-sw]");if(dms){const n=v=>parseFloat(String(v||"").replace(",","."));b.domicile={on:dms.classList.contains("on"),km:Math.min(50,Math.max(2,Math.round(n(fc.querySelector("[data-dm-km]").value))||15)),frais:Math.min(200,Math.max(0,Math.round((n(fc.querySelector("[data-dm-frais]").value)||0)*100)/100))}}}
    if(k==="apropos")b.presentation=fc.querySelector("[data-cs-txt]").value.trim();
    if(!ecrit(b))return;if(k==="adresse"&&window.__domicile)__domicile.centre(b);apres(e,k==="horaires"?"Horaires enregistrés":"Enregistré ✓ · ton site est à jour")},true);
  /* les petits résumés sous chaque ligne de « Mon contenu » */
  const resume=()=>{const b=lit();const h=b.horaires||[];const ouv=h.filter(Boolean).length;
    const R={"ms-presta":(b.prestations||[]).length+" prestations","ms-horaires":ouv?ouv+" jours ouverts"+(h[0]?" · "+h[0].d+" – "+h[0].f:""):"À remplir","ms-adresse":b.adresseCachee?(b.ville||"")+" · adresse cachée":[b.rue,b.ville].filter(Boolean).join(", ")||"À remplir","ms-apropos":b.presentation?"Ton texte est en ligne":"À remplir"};
    document.querySelectorAll('.vue[data-p="si"] .ligne[data-a]').forEach(l=>{const r=R[l.dataset.a];if(r==null)return;const t=l.querySelector(".t");if(!t)return;let s=t.querySelector("span");if(!s){s=document.createElement("span");t.appendChild(s)}if(s.textContent!==r)s.textContent=r})};
  new MutationObserver(resume).observe(document.body,{childList:true,subtree:true});setTimeout(resume,700);
})();
