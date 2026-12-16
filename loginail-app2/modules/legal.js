/* ===== 05/11 (Marie) OBLIGATOIRE : « Mes infos légales » et « Bon à savoir » enregistrés pour de vrai → ils remplissent tout seuls
   les mentions légales, la confidentialité et les conditions de réservation de son site. ===== */
(function(){
  /* 22/11 : téléphone sans brouillon complet → on part du site rangé dans le compte, sinon « Enregistrer » le remplacerait par les seules infos légales */
  const lit=()=>{let b={};try{b=JSON.parse(localStorage.getItem("loginail-brouillon"))||{}}catch(_){}
    const d=typeof S==="object"&&S.site&&S.site.donnees;return d&&!b.nom?Object.assign(JSON.parse(JSON.stringify(d)),b):b};
  const ecrit=b=>{try{localStorage.setItem("loginail-brouillon",JSON.stringify(b));return true}catch(_){return false}};
  const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
  const REG0={acompte:true,montant:"15 €",retard:"10 min",annulation:"48 h avant",frais:"Rien",autre:""};
  const regles=b=>Object.assign({},REG0,b.regles||{});
  const manque=b=>{const L=b.legal||{};const m=[];if(!L.nomComplet)m.push("ton nom");if(!/^\d{14}$/.test((L.siret||"").replace(/\s/g,"")))m.push("ton SIRET");return m};
  window.__legalManque=()=>manque(lit());   /* pour le rappel de l'Accueil (rappel-legal.js) */
  const puces=(k,l,v)=>`<div class="chips" data-lg-ch="${k}">${l.map(x=>`<button class="chip${x===v?" on":""}" data-lg-c>${x}</button>`).join("")}</div>`;
  /* 22/11 (Marie) : « y a des filles qui ont plus de 15 euros » → montant libre, en euros ou en %. Nombres entiers : c'est ce que le site et reserver() lisent tous les deux */
  const MONTANTS=["10 €","15 €","20 €","30 %"];
  const choixMontant=v=>{const autre=!MONTANTS.includes(v),n=autre?parseInt(v,10)||"":"",pc=autre&&/%/.test(v);
    return `<div class="chips" data-lg-ch="montant">${MONTANTS.map(x=>`<button class="chip${x===v?" on":""}" data-lg-c>${x}</button>`).join("")}<button class="chip${autre?" on":""}" data-lg-c data-lg-autre>Autre montant</button></div>
    <div data-lg-libre${autre?"":" hidden"}><div style="display:flex;gap:8px;align-items:center;margin-top:8px"><input class="champ" data-lg-mt value="${n}" inputmode="numeric" maxlength="3" placeholder="50" aria-label="Ton montant d’acompte" style="width:96px;margin:0;font-size:16px"><div class="chips" data-lg-unite>${["€","%"].map(u=>`<button class="chip${(u==="%")===pc?" on":""}" data-lg-c style="min-width:46px;min-height:44px;justify-content:center;align-items:center">${u}</button>`).join("")}</div></div>
    <div class="sous" style="text-align:left;margin-top:6px;font-size:11.5px">Si une prestation coûte moins cher, l’acompte s’arrête à son prix.</div></div>`};
  const litMontant=fc=>{const a=fc.querySelector("[data-lg-autre].on");if(!a)return{ok:true};
    const v=fc.querySelector("[data-lg-mt]").value.trim().replace(/[ €%]+$/,""),u=fc.querySelector("[data-lg-unite] .on").textContent;
    if(!/^[0-9]+$/.test(v))return{ok:false,dit:"Écris ton montant en chiffres ronds"};
    if(u==="%"&&(+v<1||+v>90))return{ok:false,dit:"Choisis entre 1 et 90 %"};
    if(+v<1||+v>999)return{ok:false,dit:"Choisis entre 1 et 999 €"};
    return{ok:true,val:+v+" "+u}};
  MSF["ms-legal"]=()=>{const b=lit(),L=b.legal||{};const adr=L.adresse||[b.rue,[b.cp,b.ville].filter(Boolean).join(" ")].filter(Boolean).join(", ");
    return croix+`<h3>Mes infos légales</h3><div class="sous">Elles remplissent toutes seules les pages légales de ton site</div>
    ${L.mediateur?"":'<div class="lg-med">Pense aussi à ton <b>médiateur de la consommation</b>, la loi en demande un. Pas encore choisi ? Pas de souci, enregistre déjà le reste.</div>'}<div class="form" style="margin-top:12px">
    <label>Prénom et nom<input data-lg="nomComplet" value="${esc(L.nomComplet)}" placeholder="Prénom Nom"></label>
    <label>Nom commercial <small>facultatif</small><input data-lg="entreprise" value="${esc(L.entreprise||b.nom)}" placeholder="Ton onglerie"></label>
    <label>SIRET<input data-lg="siret" value="${esc(L.siret)}" placeholder="14 chiffres" inputmode="numeric"></label>
    <label>Adresse de l’entreprise<input data-lg="adresse" value="${esc(adr)}" placeholder="Rue, code postal, ville"></label>
    <label>E-mail de contact<input data-lg="email" value="${esc(L.email||b.email)}" placeholder="toi@exemple.fr" inputmode="email"></label></div>
    <div class="liste" style="margin-top:10px"><div class="ligne"><div class="t">TVA non applicable<span>Article 293 B du CGI, pour la micro-entreprise</span></div><button class="sw${L.tvaNon===false?"":" on"}" data-lg-sw="tvaNon"></button></div></div>
    <div class="lab" style="margin-top:14px">Mon médiateur de la consommation</div>
    <div class="sous" style="text-align:left;margin:2px 0 8px;font-size:12px;line-height:1.5">C’est lui qui aide si un souci avec une cliente ne se règle pas entre vous. Note son nom et son site ici, quand tu l’as choisi.</div>
    <div class="form"><label>Nom du médiateur<input data-lg="mediateur" value="${esc(L.mediateur)}" placeholder="Nom du médiateur"></label><label>Son site<input data-lg="mediateurSite" value="${esc(L.mediateurSite)}" placeholder="www.exemple.fr"></label></div>
    <button class="btn" data-lg-ok="legal" style="width:100%;margin-top:14px">Enregistrer</button>`};
  MSF["ms-bon"]=()=>{const r=regles(lit());return croix+`<h3>Acompte, retard, annulation</h3><div class="sous">Tes règles, montrées avant chaque réservation</div>
    <!-- 08/12 (Marie : « l'acompte doit être à part de retard et annulation ») : 2 blocs séparés ; le montant n'apparaît que si l'acompte est mis -->
    <div class="lg-titre" style="margin:18px 0 10px;font-weight:600;font-size:17px;letter-spacing:0;text-transform:none;color:inherit">Acompte</div>
    <div class="liste"><div class="ligne"><div class="t">Acompte à la réservation<span>Déduit du prix le jour du rendez-vous</span></div><button class="sw${r.acompte?" on":""}" data-lg-sw="acompte"></button></div></div>
    <div data-lg-acz${r.acompte?"":" hidden"}><div class="lab" style="margin-top:12px">Montant de l’acompte</div>${choixMontant(r.montant)}</div>
    <div class="lg-titre" style="margin:26px 0 2px;padding-top:20px;border-top:1px solid rgba(0,0,0,.1);font-weight:600;font-size:17px;letter-spacing:0;text-transform:none;color:inherit">Retard et annulation</div>
    <div class="sous" style="text-align:left;margin:0 0 4px;font-size:11.5px">Avec ou sans acompte</div>
    <div class="lab" style="margin-top:8px">Retard accepté</div>${puces("retard",["5 min","10 min","15 min"],r.retard)}
    <div class="lab" style="margin-top:12px">Annulation gratuite jusqu’à</div>${puces("annulation",["24 h avant","48 h avant","72 h avant"],r.annulation)}
    <div class="lab" style="margin-top:12px">Annulation plus tardive, ou absence</div>${puces("frais",["Rien","10 €","15 €","20 €","25 €","30 €"],r.frais)}
    <div class="sous" style="text-align:left;margin-top:6px;font-size:11.5px">Ces frais s’affichent sur ton site avant chaque réservation (obligatoire). En cas d’annulation trop tardive, l’appli te propose de les noter dans « À récupérer ».</div>
    <div class="lab" style="margin-top:12px">Autre chose à dire <small>facultatif</small></div><textarea class="msg" data-lg-txt style="height:80px" placeholder="Par exemple : venez sans vernis">${esc(r.autre)}</textarea>
    <div class="sous" style="margin-top:10px;font-size:11.5px">Obligatoire : ces règles sont dans tes conditions de réservation, acceptées avant chaque réservation.</div>
    <button class="btn" data-lg-ok="regles" style="width:100%;margin-top:6px">Enregistrer</button>`};
  /* 09/12 (Marie : « tu mets pas acompte, retard et annulation, tu mets acompte […] retard, elle choisit, annulation, elle choisit […] 3 traits ») :
     3 lignes, 3 petites fenêtres. La fenêtre groupée « ms-bon » reste pour les vieux chemins, mais partout où sa ligne s'affiche, elle devient ces 3 lignes (plus bas). */
  const ENR=`<button class="btn" data-lg-ok="regles" style="width:100%;margin-top:16px">Enregistrer</button>`;
  MSF["ms-acompte"]=()=>{const r=regles(lit());return croix+`<h3>Acompte</h3><div class="sous">Payé au moment de la réservation</div>
    <div class="liste" style="margin-top:12px"><div class="ligne"><div class="t">Acompte à la réservation<span>Déduit du prix le jour du rendez-vous</span></div><button class="sw${r.acompte?" on":""}" data-lg-sw="acompte"></button></div></div>
    <div data-lg-acz${r.acompte?"":" hidden"}><div class="lab" style="margin-top:12px">Montant de l’acompte</div>${choixMontant(r.montant)}</div>${ENR}`};
  MSF["ms-retard"]=()=>{const r=regles(lit());return croix+`<h3>Retard</h3><div class="sous">Le retard que tu acceptes, montré avant chaque réservation</div>
    <div class="lab" style="margin-top:12px">Retard accepté</div>${puces("retard",["5 min","10 min","15 min"],r.retard)}${ENR}`};
  /* 16/12 (D313, Marie : « je veux pouvoir modifier le message […] imagine la personne, je la tutoie ») : le message tout prêt envoyé après des frais
     d'annulation (message-frais.js). « Vous » ou « Tu » ; texte libre ; les mots entre crochets se remplissent seuls. Vide = le message de Loginail. */
  const BASE=()=>window.__msgFraisBase||{Vous:"",Tu:""};
  const msgAnnul=r=>{const tu=r.tutoie==="Tu"?"Tu":"Vous",t=String(r.msgAnnul||"").trim()||BASE()[tu];
    return `<div class="lab" style="margin-top:16px">Ton message quand tu comptes des frais</div>
    <div class="sous" style="text-align:left;margin:0 0 8px;font-size:11.5px">Il t’est proposé tout prêt : tu peux encore le changer avant de l’envoyer.</div>
    ${puces("tutoie",["Vous","Tu"],tu)}
    <textarea class="msg" data-lg-msg style="height:150px;margin-top:8px;font-size:16px;line-height:1.4">${esc(t)}</textarea>
    <div class="sous" style="text-align:left;margin-top:6px;font-size:11.5px">[prénom], [jour et heure], [frais], [délai] et [salon] se remplissent tout seuls. Pour être payée tout de suite, ajoute ton lien de paiement (PayPal, Wero, Lydia…).</div>
    <button type="button" class="chip" data-lg-rem style="margin-top:8px">Remettre le message de base</button>`};
  MSF["ms-annul"]=()=>{const r=regles(lit());return croix+`<h3>Annulation</h3><div class="sous">Montrée avant chaque réservation</div>
    <div class="lab" style="margin-top:12px">Annulation gratuite jusqu’à</div>${puces("annulation",["24 h avant","48 h avant","72 h avant"],r.annulation)}
    <div class="lab" style="margin-top:12px">En cas d’annulation plus tardive ou d’absence</div>${puces("frais",["Rien","10 €","15 €","20 €","25 €","30 €"],r.frais)}
    <div class="sous" style="text-align:left;margin-top:6px;font-size:11.5px">Ces frais s’affichent sur ton site avant chaque réservation (obligatoire). En cas d’annulation trop tardive, l’appli te propose de les noter dans « À récupérer ».</div>
    ${msgAnnul(r)}
    <div class="lab" style="margin-top:12px">Autre chose à dire <small>facultatif</small></div><textarea class="msg" data-lg-txt style="height:80px" placeholder="Par exemple : venez sans vernis">${esc(r.autre)}</textarea>
    <div class="sous" style="margin-top:10px;font-size:11.5px">Obligatoire : ces règles sont dans tes conditions de réservation, acceptées avant chaque réservation.</div>${ENR}`};
  const toast=(e,t)=>{const z=e&&e.querySelector(".toast");if(!z)return;z.textContent=t;z.classList.add("on");clearTimeout(z._t);z._t=setTimeout(()=>z.classList.remove("on"),2200)};
  document.addEventListener("click",ev=>{const t=ev.target;
    const rem=t.closest("[data-lg-rem]");if(rem){ev.stopPropagation();const fc=rem.closest(".fc"),ta=fc&&fc.querySelector("[data-lg-msg]"),o=fc&&fc.querySelector('[data-lg-ch="tutoie"] .on');if(ta){ta.value=BASE()[o&&o.textContent==="Tu"?"Tu":"Vous"];}return}
    const c=t.closest("[data-lg-c]");if(c){ev.stopPropagation();
      /* Vous ↔ Tu : le texte change seulement si elle ne l'a pas écrit elle-même */
      if(c.parentElement.dataset.lgCh==="tutoie"){const ta=c.closest(".fc")&&c.closest(".fc").querySelector("[data-lg-msg]"),B=BASE();if(ta&&(!ta.value.trim()||ta.value.trim()===B.Vous||ta.value.trim()===B.Tu))ta.value=B[c.textContent==="Tu"?"Tu":"Vous"]}
      c.parentElement.querySelectorAll("[data-lg-c]").forEach(x=>x.classList.toggle("on",x===c));
      if(c.parentElement.dataset.lgCh==="montant"){const z=c.parentElement.nextElementSibling,a=c.hasAttribute("data-lg-autre");z.hidden=!a;if(a)z.querySelector("input").focus()}return}
    const sw=t.closest("[data-lg-sw]");if(sw){ev.stopPropagation();sw.classList.toggle("on");if(sw.dataset.lgSw==="acompte"){const z=sw.closest(".fc")&&sw.closest(".fc").querySelector("[data-lg-acz]");if(z)z.hidden=!sw.classList.contains("on")}return}
    const ok=t.closest("[data-lg-ok]");if(!ok)return;ev.stopPropagation();const fc=ok.closest(".fc"),e=ok.closest(".ecran"),b=lit();
    if(ok.dataset.lgOk==="legal"){const L=b.legal||{};fc.querySelectorAll("[data-lg]").forEach(i=>L[i.dataset.lg]=i.value.trim());L.siret=L.siret.replace(/\s/g,"");L.tvaNon=fc.querySelector('[data-lg-sw="tvaNon"]').classList.contains("on");
      if(L.siret&&!/^\d{14}$/.test(L.siret)){toast(e,"Le SIRET a 14 chiffres");return}b.legal=L}
    else{const r=regles(b),avant=r.montant,M=fc.querySelector('[data-lg-ch="montant"]')?litMontant(fc):{ok:true},sw0=fc.querySelector('[data-lg-sw="acompte"]');if(sw0)r.acompte=sw0.classList.contains("on");
      if(r.acompte&&!M.ok){toast(e,M.dit);return}fc.querySelectorAll("[data-lg-ch]").forEach(g=>{const o=g.querySelector(".on");if(o)r[g.dataset.lgCh]=o.textContent});if(!M.ok)r.montant=avant;else if(M.val)r.montant=M.val;const tx=fc.querySelector("[data-lg-txt]");if(tx)r.autre=tx.value.trim();
      const mg=fc.querySelector("[data-lg-msg]");if(mg){const v=mg.value.trim(),B=BASE();r.msgAnnul=v===B.Vous||v===B.Tu?"":v}b.regles=r}
    if(!ecrit(b))return;e.classList.remove("fe");if(typeof S==="object"&&(S.onglet==="acc"||ok.dataset.lgOk==="regles"))try{rendu()}catch(_){}const m=manque(b);toast(e,ok.dataset.lgOk==="legal"&&m.length?"Enregistré · il manque encore "+m.join(", "):"Enregistré ✓ · ton site est à jour");
    document.querySelectorAll(".ms2-apercu iframe").forEach(f=>{f.src="loginail-creer/pret.html?public&appli="+Date.now()})},true);
  /* dans « Mon site » : la partie « Obligatoire » (avec ce qui manque) */
  const bloc=()=>{const b=lit(),m=manque(b),r=regles(b);
    return `<div class="lg-bloc"><div class="k">Obligatoire</div><div class="liste"><div class="ligne" data-a="ms-legal"><div class="t">Mes infos légales<span${m.length?' style="color:#A04A4A"':""}>${m.length?"Il manque "+m.join(", "):!(b.legal||{}).mediateur?"Nom et SIRET ✓ · pense à ton médiateur":"Complet ✓"}</span></div><span class="fl">›</span></div>
    <div class="ligne" data-a="ms-bon"><div class="t">Bon à savoir<span>${r.acompte?"Acompte "+r.montant:"Sans acompte"} · annulation ${r.annulation}${r.frais&&r.frais!=="Rien"?" · frais "+r.frais:""}</span></div><span class="fl">›</span></div></div></div>`};
  const pose=()=>document.querySelectorAll('.vue[data-p="si"]').forEach(vu=>{const ks=[...vu.querySelectorAll(".k")];const k=ks.find(x=>/Mon contenu/.test(x.textContent));if(!k)return;
    /* « Bon à savoir » passe dans « Obligatoire » */
    const vieux=k.nextElementSibling&&k.nextElementSibling.querySelector('.ligne[data-a="ms-bon"]');if(vieux)vieux.remove();
    const html=bloc(),ex=vu.querySelector(".lg-bloc");if(ex){if(ex._h!==html){ex.outerHTML=html;vu.querySelector(".lg-bloc")._h=html}return}
    const l=k.nextElementSibling;if(l){l.insertAdjacentHTML("afterend",html);vu.querySelector(".lg-bloc")._h=html}});
  const IC={acompte:'<path d="M17 6.5A7 7 0 1 0 17 17.5M4 10h9M4 14h9"/>',retard:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',annul:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9.5 13.5l5 5M14.5 13.5l-5 5"/>'};
  const trois=()=>{const r=regles(lit()),fr=r.frais&&r.frais!=="Rien"?" · frais "+r.frais:"";
    return [["ms-acompte","Acompte",r.acompte?r.montant:"Sans",r.acompte?"Acompte de "+r.montant:"Sans acompte",IC.acompte],
      ["ms-retard","Retard",r.retard,r.retard+" accepté",IC.retard],
      ["ms-annul","Annulation",r.annulation.replace(" avant",""),"Gratuite jusqu’à "+r.annulation+fr,IC.annul]]};
  const coupe=()=>document.querySelectorAll('.v9l[data-a="ms-bon"],.ligne[data-a="ms-bon"]').forEach(x=>{const T=trois();
    if(x.classList.contains("v9l"))x.replaceWith(...T.map(([a,t,v,,ic])=>{const n=x.cloneNode(true);n.dataset.a=a;const bb=n.querySelector(".v9l-txt b");if(bb)bb.textContent=t;const sm=n.querySelector(".v9l-txt small,.v9l-txt span");if(sm)sm.remove();
      let va=n.querySelector(".v9l-val");if(!va){va=document.createElement("span");va.className="v9l-val";const ch=n.querySelector(".v9l-chev");ch?ch.before(va):n.appendChild(va)}va.textContent=v;
      const sv=n.querySelector(".v9l-ico svg");if(sv)sv.innerHTML=ic;return n}));
    else x.outerHTML=T.map(([a,t,,s])=>`<div class="ligne" data-a="${a}"><div class="t">${t}<span>${esc(s)}</span></div><span class="fl">›</span></div>`).join("")});
  new MutationObserver(()=>{pose();coupe()}).observe(document.body,{childList:true,subtree:true});setTimeout(pose,700);
})();
