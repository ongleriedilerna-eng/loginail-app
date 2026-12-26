/* ===== 05/11 (Marie) OBLIGATOIRE : « Mes infos légales » et « Bon à savoir » enregistrés pour de vrai → ils remplissent tout seuls
   les mentions légales, la confidentialité et les conditions de réservation de son site. ===== */
(function(){
  /* 22/11 : téléphone sans brouillon complet → on part du site rangé dans le compte, sinon « Enregistrer » le remplacerait par les seules infos légales */
  const lit=()=>{let b={};try{b=JSON.parse(localStorage.getItem("loginail-brouillon"))||{}}catch(_){}
    const d=typeof S==="object"&&S.site&&S.site.donnees;return d&&!b.nom?Object.assign(JSON.parse(JSON.stringify(d)),b):b};
  const ecrit=b=>{try{localStorage.setItem("loginail-brouillon",JSON.stringify(b));return true}catch(_){return false}};
  const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
  const REG0={acompte:true,montant:"15 €",retard:"10 min",annulation:"48 h avant",frais:"Rien",autre:"",paiement:"salon",paypal:""};
  const regles=b=>Object.assign({},REG0,b.regles||{});
  const manque=b=>{const L=b.legal||{};const m=[];if(!L.nomComplet)m.push("ton nom");if(!/^\d{14}$/.test((L.siret||"").replace(/\s/g,"")))m.push("ton SIRET");return m};
  window.__legalManque=()=>manque(lit());
  window.__reglesAcompte=()=>regles(lit());   /* 15/12 (D297) : pour la fiche d'un rendez-vous (acompte PayPal à vérifier) */
  /* 15/12 (D297, maquette site/idees/acompte-paypal-1512) : « Ta cliente paie avec » : carte (Stripe, D97), son lien PayPal, ou pas en ligne.
     PayPal.me : seulement des lettres et des chiffres (20 au plus) ; on accepte le lien collé en entier. */
  const nomPaypal=v=>String(v||"").trim().replace(/^(https?:\/\/)?(www\.)?paypal\.me\//i,"").replace(/[/?#].*$/,"").trim();
  const PAY=[["carte","Carte ou Apple Pay","Confirmé tout seul. Tu crées ton compte Stripe gratuit, puis l’argent arrive sur ta banque."],
    ["paypal","Mon lien PayPal","L’argent arrive sur ton PayPal. Tu confirmes toi-même. Pas noté reçu après 24 h : elle reçoit un rappel par e-mail."],
    ["salon","Pas d’acompte en ligne","Tu t’arranges avec ta cliente (virement, espèces…)."]];
  const choixPaiement=r=>{const m=PAY.some(x=>x[0]===r.paiement)?r.paiement:"salon";
    return `<div class="lab" style="margin-top:16px">Ta cliente paie avec</div><div class="lg-pay" data-lg-pay>${PAY.map(([k,t,s])=>`<div class="lg-po${k===m?" on":""}" data-lg-po="${k}" role="radio" aria-checked="${k===m}" tabindex="0"><i></i><div><b>${t}</b><small>${s}</small>
      <div class="lg-pplus"${k===m?"":" hidden"}>${k==="carte"?'<div data-ac-bloc></div>':k==="paypal"?`<label class="lg-pp"><span>paypal.me/</span><input data-lg-pp value="${esc(nomPaypal(r.paypal))}" placeholder="tonnom" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="url" aria-label="Ton nom PayPal.me"></label>
        <div class="lg-ppaide"><b>Compte PayPal professionnel obligatoire.</b> Sinon PayPal peut bloquer ton compte.</div><div class="lg-ppaide" data-lg-ppvu></div>`:""}</div></div></div>`).join("")}</div>`};
  const voitPaypal=fc=>{const z=fc&&fc.querySelector("[data-lg-ppvu]"),i=fc&&fc.querySelector("[data-lg-pp]");if(!z||!i)return;const n=nomPaypal(i.value),mt=(fc.querySelector('[data-lg-ch="montant"] .on:not([data-lg-autre])')||{}).textContent||"";
    const e=/€/.test(mt)?parseInt(mt,10)+"EUR":"";z.innerHTML=n?`Ta cliente verra : <b>paypal.me/${esc(n)}${e?"/"+e:""}</b>`:""};
  if(!document.getElementById("lg-pay-css")){const st=document.createElement("style");st.id="lg-pay-css";st.textContent=`
    .lg-pay{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;margin-top:8px}
    .lg-po{min-width:0;box-sizing:border-box;display:flex;gap:12px;align-items:flex-start;padding:12px;border-radius:14px;border:2px solid rgba(28,43,75,.1);background:#fff;cursor:pointer;text-align:left;-webkit-tap-highlight-color:transparent;transition:border-color .15s,background .15s,transform .1s ease-out}
    .lg-po:active{transform:scale(.985)}
    .lg-po.on{border-color:var(--n9-bleu,#2F4C7A);background:color-mix(in srgb,var(--n9-bleu,#2F4C7A) 4%,#fff)}
    .lg-po>i{flex:none;width:22px;height:22px;margin-top:1px;border-radius:50%;border:2px solid #A9B6C8;display:grid;place-items:center}
    .lg-po.on>i{border-color:var(--n9-bleu,#2F4C7A)}
    .lg-po.on>i::after{content:"";width:12px;height:12px;border-radius:50%;background:var(--n9-bleu,#2F4C7A)}
    .lg-po>div{flex:1;min-width:0}
    .lg-po b{display:block;font-weight:500;font-size:15.5px}
    .lg-po small{display:block;font-size:13px;line-height:1.35;opacity:.7;margin-top:2px}
    .lg-pp{display:flex;align-items:center;margin-top:10px;height:46px;padding:0 12px;border:1.5px solid rgba(28,43,75,.18);border-radius:12px;background:#fff;font-size:16px;cursor:text}
    .lg-pp span{opacity:.6}
    .lg-pp input{flex:1;min-width:0;border:0;outline:0;background:transparent;font:inherit;font-size:16px;color:inherit;padding:0;margin:0;height:auto}
    .lg-ppaide{font-size:12.5px;line-height:1.4;opacity:.75;margin-top:8px;overflow-wrap:anywhere}
    .lg-po .lg-ppaide b{display:inline;font-size:inherit;font-weight:500}
    @media (prefers-reduced-motion:reduce){.lg-po{transition:none}}`;document.head.appendChild(st)}   /* pour le rappel de l'Accueil (rappel-legal.js) */
  const puces=(k,l,v)=>`<div class="chips" data-lg-ch="${k}">${l.map(x=>`<button class="chip${x===v?" on":""}" data-lg-c>${x}</button>`).join("")}</div>`;
  /* 22/11 (Marie) : « y a des filles qui ont plus de 15 euros » → montant libre, en euros ou en %. Nombres entiers : c'est ce que le site et reserver() lisent tous les deux */
  const MONTANTS=["10 €","15 €","20 €","30 %"];
  const choixMontant=v=>{const autre=!MONTANTS.includes(v),n=autre?parseInt(v,10)||"":"",pc=autre&&/%/.test(v);
    return `<div class="chips" data-lg-ch="montant">${MONTANTS.map(x=>`<button class="chip${x===v?" on":""}" data-lg-c>${x}</button>`).join("")}<button class="chip${autre?" on":""}" data-lg-c data-lg-autre>Autre montant</button></div>
    <div data-lg-libre${autre?"":" hidden"}><div style="display:flex;gap:8px;align-items:center;margin-top:8px"><input class="champ" data-lg-mt value="${n}" inputmode="numeric" maxlength="3" placeholder="50" aria-label="Ton montant d’acompte" style="width:96px;margin:0;font-size:16px"><div class="chips" data-lg-unite>${["€","%"].map(u=>`<button class="chip${(u==="%")===pc?" on":""}" data-lg-c style="min-width:46px;min-height:44px;justify-content:center;align-items:center">${u}</button>`).join("")}</div></div>
    <div class="sous" style="text-align:left;margin-top:6px;font-size:11.5px">Si une prestation coûte moins cher, l’acompte s’arrête à son prix.</div></div>`};
  const litMontant=fc=>{const a=fc.querySelector('[data-lg-ch="montant"] [data-lg-autre].on');if(!a)return{ok:true};
    const v=fc.querySelector("[data-lg-mt]").value.trim().replace(/[ €%]+$/,""),u=fc.querySelector("[data-lg-unite] .on").textContent;
    if(!/^[0-9]+$/.test(v))return{ok:false,dit:"Écris ton montant en chiffres ronds"};
    if(u==="%"&&(+v<1||+v>90))return{ok:false,dit:"Choisis entre 1 et 90 %"};
    if(+v<1||+v>150)return{ok:false,dit:"Choisis entre 1 et 150 €"};   /* 23/12 (Marie) : 150 € au plus, comme à la création du site */
    return{ok:true,val:+v+" "+u}};
  /* 16/12 (Marie : « 5, 10, 15 et l'autre carré, tu mets Autre, et quand elle clique dessus, elle met ce qu'elle veut ») : retard libre, en minutes.
     Rangé « 20 min » comme les autres : le site, les mails et les conditions lisent le chiffre.
     Sa case a son propre repère (data-lg-rt-autre) : « Autre montant » de l'acompte ne la confond jamais avec la sienne. */
  const RETARDS=["5 min","10 min","15 min"];
  const choixRetard=v=>{const autre=!!v&&!RETARDS.includes(v),n=autre?parseInt(v,10)||"":"";
    return `<div class="chips" data-lg-ch="retard">${RETARDS.map(x=>`<button class="chip${x===v?" on":""}" data-lg-c>${x}</button>`).join("")}<button class="chip${autre?" on":""}" data-lg-c data-lg-rt-autre>Autre</button></div>
    <div data-lg-libre${autre?"":" hidden"}><div style="display:flex;gap:10px;align-items:center;margin-top:8px"><input class="champ" data-lg-rt value="${n}" inputmode="numeric" maxlength="2" placeholder="20" aria-label="Ton retard accepté, en minutes" style="width:96px;margin:0;font-size:16px"><span style="font-size:15px">minutes</span></div></div>`};
  const litRetard=fc=>{const g=fc.querySelector('[data-lg-ch="retard"]');if(!g||!g.querySelector("[data-lg-rt-autre].on"))return{ok:true};
    const v=fc.querySelector("[data-lg-rt]").value.trim().replace(/\s*min.*$/i,"");
    if(!/^[0-9]+$/.test(v))return{ok:false,dit:"Écris tes minutes en chiffres"};
    if(+v<1||+v>60)return{ok:false,dit:"Choisis entre 1 et 60 minutes"};
    return{ok:true,val:+v+" min"}};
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
  /* 09/12 (Marie : « 3 traits ») puis 16/12 (D316, Marie : « il faudrait que acompte et annulation soient dans le même délire », « A, une seule page ») :
     UNE page « Acompte et annulation » (maquette docs/preuves/qui-annule-1612/maquette-acompte-annulation.html) + la ligne « Retard » à part.
     Allumé : montant, « Ta cliente paie avec » (D297), délai ; PAS de frais à choisir : l'acompte gardé sert de frais.
     Éteint : délai + frais Rien / 15 € / 25 € (D313). Les anciennes fenêtres (ms-bon, ms-acompte, ms-annul) ouvrent cette page. */
  const ENR=`<button class="btn" data-lg-ok="regles" style="width:100%;margin-top:16px">Enregistrer</button>`;
  MSF["ms-retard"]=()=>{const r=regles(lit());return croix+`<h3>Retard</h3><div class="sous">Le retard que tu acceptes, montré avant chaque réservation</div>
    <div class="lab" style="margin-top:12px">Retard accepté</div>${choixRetard(r.retard)}${ENR}`};
  /* 16/12 (D313, Marie : « je veux pouvoir modifier le message […] imagine la personne, je la tutoie ») : le message tout prêt (message-frais.js).
     « Vous » ou « Tu » ; texte libre ; les mots entre accolades se remplissent seuls. Vide = le message de Loginail.
     16/12 (D316) : deux messages, selon la page : « quand tu gardes son acompte » (allumé) ou « quand tu comptes des frais » (éteint). */
  const BASE=sorte=>(sorte==="acompte"?window.__msgAcompteBase:window.__msgFraisBase)||{Vous:"",Tu:""};
  const CLE={frais:"msgAnnul",acompte:"msgAcompte"};
  const FRAIS=v=>{const l=["Rien","15 €","25 €"];return l.includes(v)?l:l.concat(v)};
  const fraisSans=r=>modeDe(r)!=="rien"?(r.fraisSans||r.frais||"Rien"):(r.frais||"Rien");   /* vieux réglages : acompte ET frais, les frais sont gardés pour le jour où elle l’éteint */
  const msgBloc=(r,sorte)=>{const tu=r.tutoie==="Tu"?"Tu":"Vous",t=String(r[CLE[sorte]]||"").trim()||BASE(sorte)[tu];
    return `<div data-lg-msgz${modeDe(r)==="garantie"||(!r.acompte&&fraisSans(r)==="Rien")?" hidden":""}><div class="lab" style="margin-top:16px" data-lg-msgt>${sorte==="acompte"?"Ton message quand tu gardes son acompte":"Ton message quand tu comptes des frais"}</div>
    <div class="sous" style="text-align:left;margin:0 0 8px;font-size:11.5px">Il t’est proposé tout prêt : tu peux encore le changer avant de l’envoyer.</div>
    ${puces("tutoie",["Vous","Tu"],tu)}
    <textarea class="msg" data-lg-msg data-sorte="${sorte}" style="height:150px;margin-top:8px;font-size:16px;line-height:1.4">${esc(t)}</textarea>
    <div class="sous" style="text-align:left;margin-top:6px;font-size:11.5px" data-lg-msga>${sorte==="acompte"?"{prénom}, {jour et heure}, {acompte}, {délai} et {salon} se remplissent tout seuls.":"{prénom}, {jour et heure}, {frais}, {délai} et {salon} se remplissent tout seuls. Pour être payée tout de suite, ajoute ton lien de paiement (PayPal, Wero, Lydia…)."}</div>
    <button type="button" class="chip" data-lg-rem style="margin-top:8px">Remettre le message de base</button></div>`};
  /* 22/12 (D402, Marie : « Oui, on la garde » ; maquette site/idees/garantie-2212) : « En réservant, ta cliente donne » : un acompte, sa carte en garantie, ou rien.
     Rangé dans regles : acompte (comme avant), protege = "acompte" | "garantie" | "rien", garantie = "50 %" ou "25 €". Vieux réglages : acompte éteint = « Rien ». */
  const modeDe=r=>r.acompte?"acompte":r.protege==="garantie"?"garantie":"rien";
  const MODES=[["acompte","Un acompte","Elle paie une partie en réservant. C’est déduit de son prix."],["garantie","Sa carte en garantie","Elle ne paie rien en réservant. Si elle ne vient pas, tu peux prélever."],["rien","Rien","Elle réserve avec son nom et son numéro."]];
  const GARS=["30 %","50 %","25 €"],garDit=v=>{const x=String(v).replace(/ (?=[%€])/,"\u00a0");return /%/.test(x)?x+" du prix":x};   /* espace insécable : « 50 » et « % » restent sur la même ligne */
  const choixGarantie=v=>{const autre=!GARS.includes(v),n=autre?parseInt(v,10)||"":"",pc=autre&&/%/.test(v);
    return `<div class="chips" data-lg-ch="garantie">${GARS.map(x=>`<button class="chip${x===v?" on":""}" data-lg-c data-lg-v="${x}">${garDit(x)}</button>`).join("")}<button class="chip${autre?" on":""}" data-lg-c data-lg-autre>Autre montant</button></div>
    <div data-lg-libre${autre?"":" hidden"}><div style="display:flex;gap:8px;align-items:center;margin-top:8px"><input class="champ" data-lg-gt value="${n}" inputmode="numeric" maxlength="3" placeholder="40" aria-label="Ton montant" style="width:96px;margin:0;font-size:16px"><div class="chips" data-lg-gunite>${["€","%"].map(u=>`<button class="chip${(u==="%")===pc?" on":""}" data-lg-c style="min-width:46px;min-height:44px;justify-content:center;align-items:center">${u}</button>`).join("")}</div></div>
    <div class="sous" style="text-align:left;margin-top:6px;font-size:11.5px">Jamais plus que le prix de la prestation.</div></div>`};
  /* sec = seulement regarder (la phrase bleue se met à jour pendant qu'elle tape) */
  const litGarantie=(fc,sec)=>{const o=fc.querySelector('[data-lg-ch="garantie"] .on');if(!o)return{ok:true,val:"50 %"};if(o.dataset.lgV)return{ok:true,val:o.dataset.lgV};
    const v=fc.querySelector("[data-lg-gt]").value.trim().replace(/[ €%]+$/,""),u=fc.querySelector("[data-lg-gunite] .on").textContent;
    if(sec)return{ok:true,val:/^[0-9]+$/.test(v)&&+v>0?+v+" "+u:""};
    if(!/^[0-9]+$/.test(v))return{ok:false,dit:"Écris ton montant en chiffres ronds"};
    if(u==="%"&&(+v<1||+v>100))return{ok:false,dit:"Choisis entre 1 et 100 %"};
    if(+v<1||+v>999)return{ok:false,dit:"Choisis entre 1 et 999 €"};
    return{ok:true,val:+v+" "+u}};
  /* la phrase bleue qui dit ce qui va se passer, comme dans la maquette */
  const ditTexte=(mode,montant,delai,frais,pay,gar)=>{const on=mode==="acompte",d=String(delai||"48 h avant").replace(" avant","");
    if(mode==="garantie")return `Elle annule plus de ${esc(d)} avant : rien n’est prélevé.<br><b>Plus tard, ou elle ne vient pas : tu peux prélever ${gar?esc(garDit(gar)):"ton montant"}. C’est toi qui décides.</b>`;
    if(on){const g=/%/.test(montant)?"son acompte":"ses "+esc(montant);
      return `Elle annule plus de ${esc(d)} avant : son acompte lui est rendu${pay==="carte"?", tout seul, sur sa carte":pay==="paypal"?" (sur PayPal, c’est toi qui le rends)":""}.<br><b>Plus tard, ou elle ne vient pas : tu gardes ${g}.</b>`}
    return frais==="Rien"?"Pas d’acompte, pas de frais : elle peut annuler quand elle veut."
      :`Pas d’acompte : si elle annule moins de ${esc(d)} avant, l’appli te propose de noter <b>${esc(frais)}</b> dans « À récupérer » et t’écrit le message.`};
  const majDit=fc=>{if(!fc)return;const z=fc.querySelector("[data-lg-dit]");if(!z)return;const mo=fc.querySelector("[data-lg-mode].on"),mode=mo?mo.dataset.lgMode:"rien",on=mode==="acompte";
    const v=k=>((fc.querySelector(`[data-lg-ch="${k}"] .on`)||{}).textContent||""),mt=fc.querySelector('[data-lg-ch="montant"] [data-lg-autre].on')?((fc.querySelector("[data-lg-mt]")||{}).value||"").trim()+" "+((fc.querySelector("[data-lg-unite] .on")||{}).textContent||"€"):v("montant");
    const po=fc.querySelector("[data-lg-po].on"),fr=v("frais")||"Rien";
    z.innerHTML=ditTexte(mode,mt.trim(),v("annulation"),fr,po?po.dataset.lgPo:"",mode==="garantie"?litGarantie(fc,true).val:"");
    const fz=fc.querySelector("[data-lg-fraisz]");if(fz)fz.hidden=mode!=="rien";
    /* le message suit la page : acompte gardé (allumé) ou frais (éteint) ; rien à envoyer sans acompte ni frais */
    const ta=fc.querySelector("[data-lg-msg]"),mz=fc.querySelector("[data-lg-msgz]");if(mz)mz.hidden=mode==="garantie"||(!on&&fr==="Rien");
    if(ta){const s=on?"acompte":"frais";if(ta.dataset.sorte!==s){const r=regles(lit()),o=fc.querySelector('[data-lg-ch="tutoie"] .on'),tu=o&&o.textContent==="Tu"?"Tu":"Vous";
      fc._msg=fc._msg||{};fc._msg[ta.dataset.sorte]=ta.value;ta.dataset.sorte=s;
      ta.value=fc._msg[s]!=null?fc._msg[s]:(String(r[CLE[s]]||"").trim()||BASE(s)[tu]);
      const t=fc.querySelector("[data-lg-msgt]");if(t)t.textContent=s==="acompte"?"Ton message quand tu gardes son acompte":"Ton message quand tu comptes des frais";
      const a=fc.querySelector("[data-lg-msga]");if(a)a.textContent=s==="acompte"?"{prénom}, {jour et heure}, {acompte}, {délai} et {salon} se remplissent tout seuls.":"{prénom}, {jour et heure}, {frais}, {délai} et {salon} se remplissent tout seuls. Pour être payée tout de suite, ajoute ton lien de paiement (PayPal, Wero, Lydia…)."}}};
  if(!document.getElementById("lg-dit-css")){const st=document.createElement("style");st.id="lg-dit-css";st.textContent=`.lg-dit{margin-top:12px;padding:12px 14px;border-radius:16px;background:color-mix(in srgb,var(--n9-bleu,#2F4C7A) 9%,#fff);font-size:13.5px;line-height:1.4;color:var(--n9-bleu,#2F4C7A);text-align:left}.lg-dit b{font-weight:600}`;document.head.appendChild(st)}
  /* 26/12 (D538, sql/89, maquette acompte-nouvelles-2612) : « À qui tu le demandes ». r.aQui = "nouvelles", sinon tout le monde (comme avant).
     Vaut pour l'acompte ET pour la carte en garantie ; caché avec « Rien ». C'est le serveur qui reconnaît la cliente à son numéro. */
  const AQUI=[["toutes","À toutes","Toutes tes clientes, même celles que tu connais."],["nouvelles","Aux nouvelles seulement","Tes habituées réservent sans rien payer. Celle qui n’est pas venue la dernière fois repaie comme une nouvelle."]];
  const aQui=r=>r.aQui==="nouvelles"?"nouvelles":"toutes",aQuiDit=k=>(AQUI.find(x=>x[0]===k)||AQUI[0])[2];
  const choixAQui=(r,mode)=>`<div data-lg-aquiz${mode==="rien"?" hidden":""}><div class="lab" style="margin-top:16px" id="lg-aqui-t">À qui tu le demandes</div>
    <div class="chips" role="radiogroup" aria-labelledby="lg-aqui-t">${AQUI.map(([k,t])=>`<button type="button" class="chip${k===aQui(r)?" on":""}" role="radio" aria-checked="${k===aQui(r)}" data-lg-aqui="${k}">${t}</button>`).join("")}</div>
    <div class="sous" data-lg-aquid aria-live="polite" style="text-align:left;margin:8px 0 0;font-size:13px;line-height:1.45">${aQuiDit(aQui(r))}</div></div>`;
  MSF["ms-acannul"]=()=>{const r=regles(lit()),mode=modeDe(r),on=mode==="acompte",fr=fraisSans(r),gar=String(r.garantie||"50 %");
    return croix+`<h3>Acompte et annulation</h3><div class="sous">Montré avant chaque réservation</div>
    <div class="lab" style="margin-top:12px">En réservant, ta cliente donne</div>
    <div class="lg-pay" role="radiogroup" aria-label="En réservant, ta cliente donne">${MODES.map(([k,t,s])=>`<div class="lg-po${k===mode?" on":""}" data-lg-mode="${k}" role="radio" aria-checked="${k===mode}" tabindex="0"><i></i><div><b>${t}</b><small>${s}</small></div></div>`).join("")}</div>
    ${choixAQui(r,mode)}
    <div data-lg-garz${mode==="garantie"?"":" hidden"}><div class="lab" style="margin-top:16px">Si elle ne vient pas, tu prélèves</div>${choixGarantie(gar)}<div data-ac-gar></div></div>
    <div data-lg-acz${on?"":" hidden"}><div class="lab" style="margin-top:12px">Montant de l’acompte</div>${choixMontant(r.montant)}${choixPaiement(r)}</div>
    <div class="lab" style="margin-top:12px">Annulation gratuite jusqu’à</div>${puces("annulation",["24 h avant","48 h avant","72 h avant"],r.annulation)}
    <div data-lg-fraisz${mode==="rien"?"":" hidden"}><div class="lab" style="margin-top:12px">Plus tard, ou si elle ne vient pas</div>${puces("frais",FRAIS(fr),fr)}</div>
    <div class="lg-dit" data-lg-dit>${ditTexte(mode,r.montant,r.annulation,fr,on?r.paiement:"",gar)}</div>
    ${msgBloc(r,on?"acompte":"frais")}
    <div class="lab" style="margin-top:12px">Autre chose à dire <small>facultatif</small></div><textarea class="msg" data-lg-txt style="height:80px" placeholder="Par exemple : venez sans vernis">${esc(r.autre)}</textarea>
    <div class="sous" style="margin-top:10px;font-size:11.5px">Obligatoire : ces règles sont dans tes conditions de réservation, acceptées avant chaque réservation.</div>${ENR}`};
  /* les anciens chemins ouvrent la page unique (acompte-carte.js habille « ms-acannul » : on le relit à chaque fois) */
  ["ms-bon","ms-acompte","ms-annul"].forEach(k=>{MSF[k]=function(){return MSF["ms-acannul"].apply(this,arguments)}});
  const toast=(e,t)=>{const z=e&&e.querySelector(".toast");if(!z)return;z.textContent=t;z.classList.add("on");clearTimeout(z._t);z._t=setTimeout(()=>z.classList.remove("on"),2200)};
  document.addEventListener("input",ev=>{if(ev.target.matches&&ev.target.matches("[data-lg-pp],[data-lg-mt],[data-lg-gt]")){voitPaypal(ev.target.closest(".fc"));majDit(ev.target.closest(".fc"))}},true);
  document.addEventListener("click",ev=>{const t=ev.target;
    const md=t.closest("[data-lg-mode]");if(md){ev.stopPropagation();const fc=md.closest(".fc"),k=md.dataset.lgMode;
      fc.querySelectorAll("[data-lg-mode]").forEach(x=>{const on=x===md;x.classList.toggle("on",on);x.setAttribute("aria-checked",on)});
      fc.querySelector("[data-lg-acz]").hidden=k!=="acompte";fc.querySelector("[data-lg-garz]").hidden=k!=="garantie";const az=fc.querySelector("[data-lg-aquiz]");if(az)az.hidden=k==="rien";majDit(fc);return}
    const aq=t.closest("[data-lg-aqui]");if(aq){ev.stopPropagation();const fc=aq.closest(".fc");fc.querySelectorAll("[data-lg-aqui]").forEach(x=>{const on=x===aq;x.classList.toggle("on",on);x.setAttribute("aria-checked",on)});fc.querySelector("[data-lg-aquid]").textContent=aQuiDit(aq.dataset.lgAqui);return}
    const po=t.closest("[data-lg-po]");if(po&&!t.closest("input,button,a,label")){ev.stopPropagation();po.parentElement.querySelectorAll("[data-lg-po]").forEach(x=>{const on=x===po;x.classList.toggle("on",on);x.setAttribute("aria-checked",on);x.querySelector(".lg-pplus").hidden=!on});
      majDit(po.closest(".fc"));if(po.dataset.lgPo==="paypal"){voitPaypal(po.closest(".fc"));const i=po.querySelector("[data-lg-pp]");if(i&&!i.value)i.focus()}return}
    const rem=t.closest("[data-lg-rem]");if(rem){ev.stopPropagation();const fc=rem.closest(".fc"),ta=fc&&fc.querySelector("[data-lg-msg]"),o=fc&&fc.querySelector('[data-lg-ch="tutoie"] .on');if(ta){ta.value=BASE(ta.dataset.sorte)[o&&o.textContent==="Tu"?"Tu":"Vous"];}return}
    const c=t.closest("[data-lg-c]");if(c){ev.stopPropagation();
      /* Vous ↔ Tu : le texte change seulement si elle ne l'a pas écrit elle-même */
      if(c.parentElement.dataset.lgCh==="tutoie"){const fc0=c.closest(".fc");[fc0&&fc0.querySelector("[data-lg-msg]")].forEach(ta=>{if(!ta)return;const B=BASE(ta.dataset.sorte);if(!ta.value.trim()||ta.value.trim()===B.Vous||ta.value.trim()===B.Tu)ta.value=B[c.textContent==="Tu"?"Tu":"Vous"]});
        /* le message de l'autre sorte, gardé en mémoire, suit aussi s'il n'a pas été écrit à la main */
        if(fc0&&fc0._msg)Object.keys(fc0._msg).forEach(k=>{const B=BASE(k),v=String(fc0._msg[k]||"").trim();if(!v||v===B.Vous||v===B.Tu)fc0._msg[k]=B[c.textContent==="Tu"?"Tu":"Vous"]})}
      c.parentElement.querySelectorAll("[data-lg-c]").forEach(x=>x.classList.toggle("on",x===c));
      if(c.parentElement.dataset.lgCh==="montant"){const z=c.parentElement.nextElementSibling,a=c.hasAttribute("data-lg-autre");z.hidden=!a;if(a)z.querySelector("input").focus();voitPaypal(c.closest(".fc"))}
      if(c.parentElement.dataset.lgCh==="garantie"){const z=c.parentElement.nextElementSibling,a=c.hasAttribute("data-lg-autre");z.hidden=!a;if(a)z.querySelector("input").focus()}
      if(c.parentElement.dataset.lgCh==="retard"){const z=c.parentElement.nextElementSibling,a=c.hasAttribute("data-lg-rt-autre");z.hidden=!a;if(a)z.querySelector("input").focus()}majDit(c.closest(".fc"));return}
    const sw=t.closest("[data-lg-sw]");if(sw){ev.stopPropagation();sw.classList.toggle("on");return}
    const ok=t.closest("[data-lg-ok]");if(!ok)return;ev.stopPropagation();const fc=ok.closest(".fc"),e=ok.closest(".ecran"),b=lit();
    if(ok.dataset.lgOk==="legal"){const L=b.legal||{};fc.querySelectorAll("[data-lg]").forEach(i=>L[i.dataset.lg]=i.value.trim());L.siret=L.siret.replace(/\s/g,"");L.tvaNon=fc.querySelector('[data-lg-sw="tvaNon"]').classList.contains("on");
      if(L.siret&&!/^\d{14}$/.test(L.siret)){toast(e,"Le SIRET a 14 chiffres");return}b.legal=L}
    else{const r=regles(b),avant=r.montant,M=fc.querySelector('[data-lg-ch="montant"]')?litMontant(fc):{ok:true},m0=fc.querySelector("[data-lg-mode].on");if(m0){r.protege=m0.dataset.lgMode;r.acompte=r.protege==="acompte"}const aq0=fc.querySelector("[data-lg-aqui].on");if(aq0)r.aQui=aq0.dataset.lgAqui;
      /* D402 : la garantie n'est écrite que si le serveur l'a allumée (Stripe relié, nom et SIRET) : jamais une règle affichée qui ne marche pas */
      if(m0&&r.protege==="garantie"){const G=litGarantie(fc);if(!G.ok){toast(e,G.dit);return}r.garantie=G.val;
        if(!fc._gar&&window.LOGI_ACOMPTE&&LOGI_ACOMPTE.garantie){const mot=ok.textContent;ok.disabled=true;ok.textContent="Un instant…";
          LOGI_ACOMPTE.garantie(fc).then(x=>{ok.disabled=false;ok.textContent=mot;if(x===true){fc._gar=true;ok.click();fc._gar=false}else if(x)toast(e,x)});return}}
      if(r.acompte&&!M.ok){toast(e,M.dit);return}const RT=litRetard(fc);if(!RT.ok){toast(e,RT.dit);return}fc.querySelectorAll('[data-lg-ch]:not([data-lg-ch="garantie"])').forEach(g=>{const o=g.querySelector(".on");if(o)r[g.dataset.lgCh]=o.textContent});if(!M.ok)r.montant=avant;else if(M.val)r.montant=M.val;if(RT.val)r.retard=RT.val;const tx=fc.querySelector("[data-lg-txt]");if(tx)r.autre=tx.value.trim();
      const po=fc.querySelector("[data-lg-po].on");if(po&&r.acompte){const k=po.dataset.lgPo;
        if(k==="paypal"){const n=nomPaypal(fc.querySelector("[data-lg-pp]").value);
          if(!n){toast(e,"Colle ton lien PayPal.me");fc.querySelector("[data-lg-pp]").focus();return}
          if(!/^[A-Za-z0-9]{1,20}$/.test(n)){toast(e,"Ton nom PayPal.me : lettres et chiffres seulement");fc.querySelector("[data-lg-pp]").focus();return}
          r.paypal=n}
        r.paiement=k;
        /* plus la carte : le serveur arrête aussi d'encaisser (D97) */
        if(k!=="carte"&&window.LOGI_ACOMPTE&&LOGI_ACOMPTE.eteindre)LOGI_ACOMPTE.eteindre()}
      if(m0&&r.protege!=="garantie"&&window.LOGI_ACOMPTE&&LOGI_ACOMPTE.eteindreGarantie)LOGI_ACOMPTE.eteindreGarantie();
      /* 16/12 (D316) : acompte allumé = l'acompte gardé sert de frais, aucun frais en plus sur le site ni dans « À récupérer » */
      if(fc.querySelector("[data-lg-fraisz]")){r.fraisSans=r.frais||"Rien";if(r.acompte||r.protege==="garantie")r.frais="Rien"}
      const mg=fc.querySelector("[data-lg-msg]");if(mg){const M=Object.assign({},fc._msg||{});M[mg.dataset.sorte||"frais"]=mg.value;
        Object.keys(M).forEach(k=>{if(!CLE[k])return;const v=String(M[k]||"").trim(),B=BASE(k);r[CLE[k]]=v===B.Vous||v===B.Tu?"":v})}b.regles=r}
    if(!ecrit(b))return;e.classList.remove("fe");if(typeof S==="object"&&(S.onglet==="acc"||ok.dataset.lgOk==="regles"))try{rendu()}catch(_){}const m=manque(b);toast(e,ok.dataset.lgOk==="legal"&&m.length?"Enregistré · il manque encore "+m.join(", "):"Enregistré ✓ · ton site est à jour");
    document.querySelectorAll(".ms2-apercu iframe").forEach(f=>{f.src="loginail-creer/pret.html?public&appli="+Date.now()})},true);
  /* dans « Mon site » : la partie « Obligatoire » (avec ce qui manque) */
  const bloc=()=>{const b=lit(),m=manque(b),r=regles(b);
    return `<div class="lg-bloc"><div class="k">Obligatoire</div><div class="liste"><div class="ligne" data-a="ms-legal"><div class="t">Mes infos légales<span${m.length?' style="color:#A04A4A"':""}>${m.length?"Il manque "+m.join(", "):!(b.legal||{}).mediateur?"Nom et SIRET ✓ · pense à ton médiateur":"Complet ✓"}</span></div><span class="fl">›</span></div>
    <div class="ligne" data-a="ms-bon"><div class="t">Bon à savoir<span>${r.acompte?"Acompte "+r.montant:modeDe(r)==="garantie"?"Carte en garantie":"Sans acompte"} · annulation ${r.annulation}${r.frais&&r.frais!=="Rien"?" · frais "+r.frais:""}</span></div><span class="fl">›</span></div></div></div>`};
  const pose=()=>document.querySelectorAll('.vue[data-p="si"]').forEach(vu=>{const ks=[...vu.querySelectorAll(".k")];const k=ks.find(x=>/Mon contenu/.test(x.textContent));if(!k)return;
    /* « Bon à savoir » passe dans « Obligatoire » */
    const vieux=k.nextElementSibling&&k.nextElementSibling.querySelector('.ligne[data-a="ms-bon"]');if(vieux)vieux.remove();
    const html=bloc(),ex=vu.querySelector(".lg-bloc");if(ex){if(ex._h!==html){ex.outerHTML=html;vu.querySelector(".lg-bloc")._h=html}return}
    const l=k.nextElementSibling;if(l){l.insertAdjacentHTML("afterend",html);vu.querySelector(".lg-bloc")._h=html}});
  const IC={acompte:'<path d="M17 6.5A7 7 0 1 0 17 17.5M4 10h9M4 14h9"/>',retard:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',annul:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9.5 13.5l5 5M14.5 13.5l-5 5"/>'};
  /* 16/12 (D316) : deux lignes, « Acompte et annulation » + « Retard » (avant : Acompte / Retard / Annulation) */
  const valAc=r=>r.acompte?r.montant+" · "+String(r.annulation||"48 h avant").replace(" avant",""):(modeDe(r)==="garantie"?"Garantie · ":"Sans · ")+String(r.annulation||"48 h avant").replace(" avant","");
  const trois=()=>{const r=regles(lit()),fr=!r.acompte&&r.frais&&r.frais!=="Rien"?" · frais "+r.frais:"";
    return [["ms-acannul","Acompte et annulation",valAc(r),(r.acompte?"Acompte de "+r.montant+(r.paiement==="paypal"?" par PayPal":r.paiement==="carte"?" par carte":""):modeDe(r)==="garantie"?"Carte en garantie, "+garDit(String(r.garantie||"50 %")):"Sans acompte")+(modeDe(r)!=="rien"&&aQui(r)==="nouvelles"?" · nouvelles clientes seulement":"")+" · annulation gratuite jusqu’à "+r.annulation+fr,IC.acompte],
      ["ms-retard","Retard",r.retard,r.retard+" accepté",IC.retard]]};
  const coupe=()=>{document.querySelectorAll('.v9l[data-a="ms-bon"],.ligne[data-a="ms-bon"]').forEach(x=>{const T=trois();
    if(x.classList.contains("v9l"))x.replaceWith(...T.map(([a,t,v,,ic])=>{const n=x.cloneNode(true);n.dataset.a=a;const bb=n.querySelector(".v9l-txt b");if(bb)bb.textContent=t;const sm=n.querySelector(".v9l-txt small,.v9l-txt span");if(sm)sm.remove();
      let va=n.querySelector(".v9l-val");if(!va){va=document.createElement("span");va.className="v9l-val";const ch=n.querySelector(".v9l-chev");ch?ch.before(va):n.appendChild(va)}va.textContent=v;
      const sv=n.querySelector(".v9l-ico svg");if(sv)sv.innerHTML=ic;return n}));
    else x.outerHTML=T.map(([a,t,,s])=>`<div class="ligne" data-a="${a}"><div class="t">${t}<span>${esc(s)}</span></div><span class="fl">›</span></div>`).join("")});
    /* Réglages : « Acompte à la réservation » ouvre la page unique, la ligne « Annulation gratuite » part (elle est dedans) */
    document.querySelectorAll('.v9l[data-v9f="fl-acompte"],.v9l[data-a="ms-acompte"]').forEach(x=>{x.removeAttribute("data-v9f");x.dataset.a="ms-acannul";
      const bb=x.querySelector(".v9l-txt b");if(bb)bb.textContent="Acompte et annulation";const va=x.querySelector(".v9l-val");if(va)va.textContent=valAc(regles(lit()))});
    document.querySelectorAll('.v9l[data-a="ms-annul"]').forEach(x=>{if(document.querySelector('.v9l[data-a="ms-acannul"]'))x.remove();else{x.dataset.a="ms-acannul";const bb=x.querySelector(".v9l-txt b");if(bb)bb.textContent="Acompte et annulation";const va=x.querySelector(".v9l-val");if(va)va.textContent=valAc(regles(lit()))}})};
  new MutationObserver(()=>{pose();coupe()}).observe(document.body,{childList:true,subtree:true});setTimeout(pose,700);
})();
