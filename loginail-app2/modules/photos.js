/* ===== 06/11 (Marie) : « Photo de mon salon » et « Ma photo » (facultatif) — vraie photo, réduite, enregistrée dans son site ===== */
(function(){
  const lit=()=>{try{return JSON.parse(localStorage.getItem("loginail-brouillon"))||{}}catch(_){return {}}};
  const ecrit=b=>{try{localStorage.setItem("loginail-brouillon",JSON.stringify(b));return true}catch(_){return false}};
  const salonUrl=b=>b.salon!=null&&b.photos&&b.photos[b.salon]?b.photos[b.salon].url:"";
  const st=document.createElement("style");st.textContent=`.ph2{position:relative;margin:14px 0 4px;border-radius:18px;overflow:hidden;background:#EFEAE4;aspect-ratio:4/3;display:grid;place-items:center;color:#8a8076;font-size:13px}
.ph2.rond{width:150px;height:150px;aspect-ratio:auto;border-radius:50%;margin:16px auto 6px}.ph2 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.ph2 svg{width:46px;height:46px;fill:none;stroke:currentColor;stroke-width:1.2}`;document.head.appendChild(st);
  const icS='<svg viewBox="0 0 24 24"><path d="M3 20h18M5 20V9l7-5 7 5v11M9.5 20v-6h5v6"/></svg>',icP='<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="3.5"/><path d="M5 20c1.2-3.6 4-5 7-5s5.8 1.4 7 5"/></svg>';
  /* 10/12 (Marie : « qu'elle puisse modifier, agrandir sa photo ; pareil pour le salon ») :
     toucher la photo (ou « Modifier la photo ») ouvre l'écran « Ta photo » (photo-cadre.js) : placer, agrandir, changer, enlever.
     Le site reçoit la photo recadrée ; l'original et le cadrage restent ici pour pouvoir y revenir. */
  const PINCEAU='<svg viewBox="0 0 24 24" fill="none" stroke="#1C2B4B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.5 5.5l3 3M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/></svg>';
  { const s2=document.createElement("style");s2.textContent=`.ph2w{position:relative;margin:14px 0 4px}.ph2w.phc-moi{width:150px;margin:16px auto 6px}.ph2w .ph2{margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ph2.salon{aspect-ratio:4/5;width:min(100%,240px);margin:0 auto}
.ph2-et{position:absolute;right:8px;bottom:8px;width:38px;height:38px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;cursor:pointer;
  background:rgba(255,255,255,.62);-webkit-backdrop-filter:blur(14px) saturate(1.6);backdrop-filter:blur(14px) saturate(1.6);
  box-shadow:inset 0 0 0 .5px rgba(255,255,255,.9),0 6px 16px -6px rgba(0,0,0,.4);transition:transform .1s ease-out;-webkit-tap-highlight-color:transparent}
.ph2w.phc-salon .ph2-et{right:calc(50% - min(50%,120px) + 8px)}
.ph2w.phc-moi .ph2-et{right:2px;bottom:2px}
.ph2-et:active{transform:scale(.88)}.ph2-et svg{width:17px;height:17px}
@media (prefers-reduced-transparency:reduce){.ph2-et{background:#fff;-webkit-backdrop-filter:none;backdrop-filter:none}}`;document.head.appendChild(s2); }
  const cadrageDe=(b,type)=>{if(type==="salon"){const p=b.salon!=null&&b.photos&&b.photos[b.salon];return p?{orig:p.orig||p.url,cadrage:p.orig?p.cadrage:null}:{}}
    return b.quiPhoto?{orig:b.quiPhotoOrig||b.quiPhoto,cadrage:b.quiPhotoOrig?b.quiCadrage:null}:{}};
  const feuille=(type)=>{const b=lit(),u=type==="salon"?salonUrl(b):(b.quiPhoto||"");
    return croix+`<h3>${type==="salon"?"Photo de mon salon":"Ma photo"}</h3><div class="sous">Facultatif · ${type==="salon"?"elle s’affiche dans « Le salon » sur ton site":"elle s’affiche dans « À propos de moi »"}</div>
    <div class="ph2w ${type==="moi"?"phc-moi":"phc-salon"}"><div class="ph2 ${type==="moi"?"rond":"salon"}" data-ph2-ed="${type}" role="button" aria-label="${u?"Modifier la photo":"Choisir une photo"}">${u?`<img src="${u}" alt="">`:(type==="salon"?icS:icP)}</div>${u?`<button type="button" class="ph2-et" data-ph2-ed="${type}" aria-label="Modifier la photo">${PINCEAU}</button>`:""}</div>
    <input type="file" accept="image/*" hidden data-ph2-in="${type}">
    <button class="btn" data-ph2-ed="${type}" style="width:100%;margin-top:12px">${u?"Modifier la photo":"Choisir une photo"}</button>
    ${u?"":`<button class="btn clair" data-a="fermer" style="width:100%;margin-top:9px">Plus tard</button>`}`};
  MSF["ms-salon"]=()=>feuille("salon");MSF["ms-photo"]=()=>(MSF["ms-apropos"]||(()=>feuille("moi")))();   /* 23/12 : une seule fenêtre pour sa photo et son texte */
  /* 17/12 (Marie : « Mon salon » rangé dans « Le salon ») : la photo du salon, en petit, en haut de la fenêtre « Le salon » (app2.js feuilleSalon).
     Même toucher que la grande : la photo ou « Modifier la photo » ouvre l'écran « Ton salon » (photo-cadre.js) ; sans photo, les photos de l'iPhone. */
  { const s3=document.createElement("style");s3.textContent=`.ph2w.phc-mini{margin:14px 0 12px;text-align:center}
.ph2w.phc-mini .ph2.salon{width:128px}
.ph2w.phc-mini .ph2-et{display:none}
.ph2w.phc-mini .ph2-mod{display:inline-block;margin-top:8px;border:0;background:none;padding:6px 10px;min-height:32px;font:500 15px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);cursor:pointer;-webkit-tap-highlight-color:transparent}
.ph2w.phc-mini .ph2-mod:active{opacity:.55}
.ph2w.phc-mini .ph2 svg{width:38px;height:38px}
@media (max-height:700px){.ph2w.phc-mini{display:flex;align-items:center;gap:14px;margin:10px 0 10px;text-align:left}.ph2w.phc-mini .ph2.salon{width:72px;margin:0;border-radius:14px;flex:none}.ph2w.phc-mini .ph2-mod{margin:0}.ph2w.phc-mini .ph2 svg{width:28px;height:28px}}`;document.head.appendChild(s3); }
  /* 23/12 (Marie : « il y a ma photo en bas, les deux peuvent être réunis ») : « Ma photo » est en haut de « À propos de moi » (contenu.js), au-dessus du texte */
  { const s4=document.createElement("style");s4.textContent=`html body #E#E#E .feuille .ph2w.phc-apropos{width:auto;margin:16px 0 12px;text-align:center}
.ph2w.phc-apropos .ph2.rond{width:128px;height:128px;margin:0 auto}
.ph2w.phc-apropos .ph2-et{right:calc(50% - 66px);bottom:38px}
.ph2w.phc-apropos .ph2-mod{display:inline-block;margin-top:4px;border:0;background:none;padding:6px 14px;min-height:40px;font:500 15px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);cursor:pointer;-webkit-tap-highlight-color:transparent}
.ph2w.phc-apropos .ph2-mod:active{opacity:.55}`;document.head.appendChild(s4); }
  const blocMoi=()=>{const u=lit().quiPhoto||"",m=u?"Modifier ma photo":"Ajouter ma photo";
    return `<div class="ph2w phc-apropos" data-ph2-bloc="moi"><div class="ph2 rond" data-ph2-ed="moi" role="button" aria-label="${m}">${u?`<img src="${u}" alt="">`:icP}</div>${u?`<button type="button" class="ph2-et" data-ph2-ed="moi" aria-label="${m}">${PINCEAU}</button>`:""}<button type="button" class="ph2-mod" data-ph2-ed="moi">${m}</button><input type="file" accept="image/*" hidden data-ph2-in="moi"></div>`};
  const bloc=type=>{if(type==="moi")return blocMoi();const u=salonUrl(lit());
    return `<div class="ph2w phc-mini" data-ph2-bloc="${type}"><div class="ph2 salon" data-ph2-ed="${type}" role="button" aria-label="${u?"Modifier la photo du salon":"Ajouter une photo du salon"}">${u?`<img src="${u}" alt="">`:icS}</div>
    <button type="button" class="ph2-mod" data-ph2-ed="${type}">${u?"Modifier la photo":"Ajouter une photo"}</button><input type="file" accept="image/*" hidden data-ph2-in="${type}"></div>`};
  window.PH2_BLOC=bloc;
  /* réduire la photo (secours si l'écran « Ta photo » manque) */
  const reduit=(file,max,cb)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);cb(c.toDataURL("image/jpeg",.82))};im.src=r.result};r.readAsDataURL(file)};
  /* r = { url (recadrée), orig, cadrage } ou "" pour enlever */
  const enregistre=(type,r)=>{const b=lit();b.photos=b.photos||[];const url=r&&r.url||"";
    if(type==="salon"){const ph={url,auteurs:[],orig:r&&r.orig,cadrage:r&&r.cadrage};
      if(url){if(b.salon!=null&&b.photos[b.salon])b.photos[b.salon]=Object.assign({},b.photos[b.salon],ph);else{b.photos.push(ph);b.salon=b.photos.length-1}}
      else if(b.salon!=null){b.photos.splice(b.salon,1);if(b.principale!=null&&b.principale>b.salon)b.principale--;b.salon=null}}
    else{b.quiPhoto=url||null;b.quiPhotoOrig=url?r.orig:null;b.quiCadrage=url?r.cadrage:null}
    if(!ecrit(b)){try{dit("Photo trop lourde, essaies-en une autre")}catch(_){}return}
    try{dit(url?"Photo enregistrée ✓":"Photo retirée")}catch(_){}
    document.querySelectorAll('.vue[data-p="si"]').forEach(vu=>{const y=vu.scrollTop;try{vu.innerHTML=VUES.si()   /* 23/12 : l'écran d'aujourd'hui, plus l'ancien « Mon site » derrière la fenêtre */}catch(_){}vu.scrollTop=y});
    /* dans « Le salon » (photo en petit) : on ne redessine QUE la photo, ce qu'elle a tapé dans les cases reste */
    const mini=document.querySelector(".ph2w[data-ph2-bloc]");if(mini){mini.outerHTML=bloc(mini.dataset.ph2Bloc);return}
    const op=document.querySelector(".ph2w");if(op){const box=op.parentElement;box.innerHTML=feuille(type)}};
  const edite=async(type,neuve)=>{const P=window.PHOTO_CADRE;if(!P)return;const b=lit(),c=neuve?{orig:neuve}:cadrageDe(b,type);if(!c.orig)return;
    const r=await P.ouvre({src:c.orig,cadrage:c.cadrage,neuve:!!neuve,forme:type==="moi"?"rond":"salon",titre:type==="moi"?"Ta photo":"Ton salon"});
    if(!r)return;enregistre(type,r.enleve?"":r)};
  document.addEventListener("click",ev=>{const c=ev.target.closest("[data-ph2-ed]");if(c){ev.stopPropagation();const t=c.dataset.ph2Ed,b=lit(),u=t==="salon"?salonUrl(b):b.quiPhoto;
      if(u)edite(t);else{const i=document.querySelector(`[data-ph2-in="${t}"]`);i&&i.click()}return}},true);
  document.addEventListener("change",async ev=>{const i=ev.target.closest("[data-ph2-in]");if(!i||!i.files[0])return;const t=i.dataset.ph2In,f=i.files[0];i.value="";
    const P=window.PHOTO_CADRE;if(!P)return reduit(f,t==="salon"?1200:600,u=>enregistre(t,{url:u}));
    const u=await P.enImage(f,t==="salon"?1400:1000);if(!u){try{dit("Oups, cette photo n'a pas marché : essaie une autre")}catch(_){}return}edite(t,u)},true);
})();
