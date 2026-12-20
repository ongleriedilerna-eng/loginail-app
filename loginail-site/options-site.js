/* 06/11 (Marie) : options du site de la prothésiste — l'écriture du NOM (seulement le nom) et les paillettes au toucher.
   Utilisé par la page d'essai (idees-options.html) et par ses vrais sites (pret.html : &police=…&paillettes=…).
   05/11 : toutes les polices sont hébergées chez nous (polices-sites.css) : plus aucun appel à Google. */
(function(){
/* 20/12 (Marie : « Oui, corrige-le ») : COPIE dans l'appli du fichier du site (loginail-site/options-site.js), pour l'aperçu de « Mon site ».
   Avant : une vieille copie avec 16 écritures sur 121 (Graffiti, et toutes les écritures récentes, s'affichaient dans une autre écriture).
   Les écritures viennent de loginail.fr (autorisé : Access-Control-Allow-Origin *), comme « Mes dispos » : plus besoin d'en garder une copie ici.
   Quand le fichier du site change : recopier, en gardant cette ligne. */
var base="https://loginail.fr/loginail-site/";
/* [code, nom affiché, famille, taille (× la taille normale), source] */
var POLICES=[
 ["elegante","Élégante","Italiana",1,""],
 ["manuscrite","Manuscrite","'Great Vibes'",1.15,"Great+Vibes"],
 ["ronde","Ronde","'Bagel Fat One'",.8,"loc:BagelFatOne-400-latin"],
 ["retro","Rétro","'Abril Fatface'",.82,"Abril+Fatface"],
 ["calligraphie","Calligraphie","'Pinyon Script'",1.05,"Pinyon+Script"],
 ["parisienne","Parisienne","Parisienne",1.05,"Parisienne"],
 ["chic","Chic","'Playfair Display'",.88,"Playfair+Display:wght@500"],
 ["luxe","Luxe","Cinzel",.78,"Cinzel:wght@500"],
 ["surf","Années 60","Pacifico",.85,"Pacifico"],
 ["seventies","Seventies","Shrikhand",.82,"Shrikhand"],
 ["bulle","Bulle","'Rubik Bubbles'",.85,"Rubik+Bubbles"],
 ["bonbon","Bonbon","'Cherry Bomb One'",.85,"Cherry+Bomb+One"],
 ["y2k","Y2K","Monoton",.72,"Monoton"],
 ["gothique","Gothique","UnifrakturMaguntia",.95,"UnifrakturMaguntia"],
 ["feutre","Feutre","'Permanent Marker'",.85,"loc:PermanentMarker-400-latin"],
 ["moderne","Moderne","Jost",.9,""],
 ["mystique","Mystique","'Cormorant Garamond'",1.05,""],
 ["romantique","Romantique","Allura",1.2,""],
 ["astres","Astres","'Cinzel Decorative'",.8,""],
 ["danse","Danse","'Dancing Script'",1.1,""],
 ["vintage","Vintage","'Lobster'",0.9,""],
 ["satin","Satin","'Satisfy'",1.1,""],
 ["doudou","Doudou","'Fredoka'",0.9,""],
 ["mode","Mode","'Bodoni Moda'",0.9,""],
 ["magazine","Magazine","'DM Serif Display'",0.9,""],
 ["affiche","Affiche","'Oswald'",1,""],   /* 19/12 (Marie) : Bebas Neue n'a pas de minuscules → Oswald, presque pareille, avec minuscules */
 ["guimauve","Guimauve","'Sniglet'",0.9,""],
 /* 07/11 (Marie) : 12 écritures en plus */
 ["relief","Relief","'Bungee Shade'",0.7,""],
 ["pixel","Pixel","'Pixelify Sans'",0.9,""],   /* 19/12 (Marie) : Silkscreen = que des majuscules → Pixelify Sans */
 ["artdeco","Art déco","Fascinate",0.82,""],
 ["graffiti","Graffiti","'Knewave'",1,""],   /* 20/12 (Marie : « A · Knewave ») : Sedgwick Ave Display dessinait ses minuscules comme des majuscules (« DilERNA ») */
 ["fondue","Fondue","'Climate Crisis'",0.68,""],
 ["cinema","Cinéma","Limelight",0.82,""],
 ["feminine","Féminine","'Yeseva One'",0.86,""],
 ["pinup","Pin-up","'Lily Script One'",0.92,""],
 ["couture","Couture","Gloock",0.88,""],
 ["arrondie","Arrondie","Righteous",0.86,""],
 ["douce","Douce","Corben",0.82,""],
 ["gala","Gala","Playball",1.05,""],
 /* 19/11 (Marie, D35) : 18 écritures en plus, hébergées chez nous (polices-sites.css) */
 ["plume","Plume","Tangerine",1.35,""],
 ["dentelle","Dentelle","Corinthia",1.3,""],
 ["gourmande","Gourmande","'Fraunces Italique'",0.9,""],
 ["futur","Futur","Unbounded",0.68,""],
 ["sucree","Sucrée","Agbalumo",0.95,""],
 ["dolce","Dolce","'Oleo Script'",1,""],
 ["hautecouture","Haute couture","'Gravitas One'",0.78,""],
 ["contour3d","Contour 3D","'Rampart One'",0.86,""],
 ["gonflee","Gonflée","'Tilt Warp'",0.9,""],
 ["artnouveau","Art nouveau","'Grandiflora One'",0.92,""],
 ["cartoon","Cartoon","'Titan One'",0.88,""],
 ["bombee","Bombée","Chango",0.72,""],
 ["pinceau","Pinceau","'Kaushan Script'",1,""],
 ["bijou","Bijou","'Rubik Gemstones'",0.88,""],
 ["monstre","Monstre mignon","'Rubik Beastly'",0.88,""],
 ["contedefees","Conte de fées","'Henny Penny'",0.88,""],
 ["piment","Piment","'Spicy Rice'",0.88,""],
 /* 20/11 (Marie, D60) : 64 écritures en plus (planches 1 à 5), hébergées chez nous (polices-sites.css) */
 ["caslon","Caslon","'Libre Caslon Display'",.95,""],
 ["respira","Respira","'Della Respira'",.95,""],
 ["belleaffaire","Belle affaire","Bellefair",.95,""],
 ["litteraire","Littéraire","'Literata Italique'",.85,""],
 ["elsie","Elsie","'Elsie Swash Caps'",.85,""],
 ["vidaloka","Vidaloka","Vidaloka",.9,""],
 ["goudy","Goudy","'Sorts Mill Goudy'",.95,""],
 ["castor","Castor","'Castoro Titling'",.78,""],
 ["palais","Palais","Srisakdi",.85,""],
 ["luxueuse","Luxueuse","'Luxurious Script'",1.15,""],
 ["princesse","Princesse","'Princess Sofia'",.95,""],
 ["imperiale","Impériale","'Imperial Script'",1.15,""],
 ["montecarlo","Monte-Carlo","MonteCarlo",1.1,""],
 ["fleur","Fleur","'Fleur De Leah'",1.15,""],
 ["ballet","Ballet","Ballet",.9,""],
 ["lettredamour","Lettre d'amour","'Herr Von Muellerhoff'",1.3,""],
 ["passionfolle","Passion folle","'Passions Conflict'",1.4,""],
 ["chantduvent","Chant du vent","WindSong",.85,""],
 ["festive","Festive","Festive",1.15,""],
 ["rochester","Rochester","Rochester",1.05,""],
 ["quintessence","Quintessence","Quintessential",1,""],
 ["plumeancienne","Plume ancienne","Meddon",.8,""],
 ["bedford","Bedford","'Mr Bedfort'",1.3,""],
 ["meie","Meie","'Meie Script'",1.05,""],
 ["louange","Louange","Praise",1.1,""],
 ["ruthie","Ruthie","Ruthie",1.3,""],
 ["momo","Momo","'Momo Signature'",.9,""],
 ["bd","BD","'Luckiest Guy'",.88,""],
 ["swing","Swing","'Sonsie One'",.78,""],
 ["vibur","Vibur","Vibur",1,""],
 ["molle","Molle","Molle",.95,""],
 ["tropical","Tropical","'Trade Winds'",.85,""],
 ["saloon","Saloon","Sancreek",.9,""],
 ["wanted","Wanted","Ewert",.8,""],
 ["pirate","Pirate","'Pirata One'",1,""],
 ["feteforaine","Fête foraine","'Bigelow Rules'",1.05,""],
 ["annees50","Années 50","'Atomic Age'",.8,""],
 ["tonneau","Tonneau","Peralta",.85,""],
 ["gothiquenoir","Gothique noir","UnifrakturCook",.95,""],
 ["broderie","Broderie","'Jacquard 24'",.85,""],
 ["pointdecroix","Point de croix","'Jacquard 12'",.85,""],
 ["journal1900","Journal 1900","'Old Standard TT'",.88,""],
 ["seville","Séville","Sevillana",.95,""],
 ["flamenco","Flamenco","Flamenco",.95,""],
 ["romanesco","Romanesco","Romanesco",1.3,""],
 ["arbouse","Arbouse","Arbutus",.72,""],
 ["medula","Médula","'Medula One'",1.1,""],
 ["tournoi","Tournoi","Tourney",.85,""],
 ["doubletrait","Double trait","'Big Shoulders Inline Display'",1,""],
 ["noel","Noël","'Mountains of Christmas'",.95,""],
 ["cesar","César","'Caesar Dressing'",.9,""],
 ["griffe","Griffe","Griffy",.95,""],
 ["akronim","Akronim","Akronim",.9,""],
 ["microbes","Microbes","'Rubik Microbe'",.85,""],
 ["akaya","Akaya","'Akaya Kanadaka'",.9,""],
 ["pochoirnet","Pochoir net","'Saira Stencil One'",.85,""],
 ["pinceaudoux","Pinceau doux","'Comforter Brush'",1.15,""],
 ["alleluia","Alléluia","'Gloria Hallelujah'",.85,""],
 ["gribouille","Gribouille","'Reenie Beanie'",1.15,""],
 ["zeyada","Zeyada","Zeyada",1.15,""],
 ["bricolage","Bricolage","'Crafty Girls'",.85,""],
 ["kalam","Kalam","Kalam",.95,""],
 ["grace","Grâce","'Covered By Your Grace'",1.05,""],
 ["meuh","Meuh","'Swanky and Moo Moo'",.95,""],
 ["peinture","Bombe de peinture","'Rubik Spray Paint'",0.88,""]];   /* 06/11 : 2 écritures en plus (déjà chez nous) */
var charge=false;
function polices(doc){doc=doc||document;if(doc.__polOpt)return;doc.__polOpt=1;
  var g=POLICES.filter(function(p){return p[4]&&p[4].indexOf("loc:")<0}).map(function(p){return "family="+p[4]}).join("&");
  var l=doc.createElement("link");l.rel="stylesheet";l.href=base+"polices-sites.css?v=kn2012";doc.head.appendChild(l);
  var st=doc.createElement("style");st.textContent=POLICES.filter(function(p){return p[4].indexOf("loc:")==0}).map(function(p){return "@font-face{font-family:"+p[2]+";font-display:swap;src:url("+base+"polices/"+p[4].slice(4)+".woff2) format('woff2')}"}).join("")
    +".pail-o{position:fixed;pointer-events:none;z-index:9999;animation:pailO 1.1s cubic-bezier(.2,.7,.3,1) forwards;filter:drop-shadow(0 0 2px rgba(255,255,255,.6))}.pail-o svg{width:100%;height:100%;display:block}"
    +"@keyframes pailO{0%{transform:translate(0,0) scale(.2) rotate(0);opacity:0}15%{opacity:1}60%{opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1) rotate(var(--r));opacity:0}}"
    +"@media (prefers-reduced-motion:reduce){.pail-o{display:none}}";doc.head.appendChild(st)}
function trouve(code){for(var i=0;i<POLICES.length;i++)if(POLICES[i][0]==code)return POLICES[i];return null}
/* change l'écriture du nom (et seulement du nom) */
function poseNom(el,code){if(!el)return;polices(el.ownerDocument);var p=trouve(code);
  if(el.__taille==null)el.__taille=parseFloat(el.ownerDocument.defaultView.getComputedStyle(el).fontSize)||48;
  /* 16/12 (Marie) : les grands titres du site suivent l'écriture du nom, aussi quand on la change (ecrin-vivant.js) */
  var titres=function(){try{var w=el.ownerDocument.defaultView;if(w.ecrinTitres)w.ecrinTitres()}catch(_){}};
  if(!p){["font-family","font-size","letter-spacing","text-transform","font-weight"].forEach(function(k){el.style.removeProperty(k)});[].forEach.call(el.querySelectorAll("*"),function(c){c.style.removeProperty("font-family");c.style.removeProperty("font-weight")});titres();return}
  var st=el.style;st.setProperty("font-family",p[2]+",serif","important");st.setProperty("font-size",Math.round(el.__taille*p[3])+"px","important");
  st.setProperty("letter-spacing","normal","important");st.setProperty("text-transform","none","important");st.setProperty("font-weight","400","important");
  /* les lettres du nom sont dans des <span> (animation) : certains templates leur imposent une police, on la remplace aussi */
  [].forEach.call(el.querySelectorAll("*"),function(c){c.style.setProperty("font-family","inherit","important");c.style.setProperty("font-weight","inherit","important")});titres()}

/* les paillettes : chaque sorte a ses couleurs (dégradé) ; formes : fine étoile et petit point brillant */
var PAIL={
 or:{nom:"Dorées",d:["#FFFBEA","#F8E3A6","#EBC66E","#FFF1C8"]},   /* 06/11 : doré plus lumineux, champagne (Marie) */
 argent:{nom:"Argentées",d:["#FFFFFF","#DDE1E8","#A9B0BC"]},
 nacre:{nom:"Nacrées",d:["#FFFFFF","#F6D9EC","#CDE9F2","#E8F7E6"]},
 chrome:{nom:"Chrome",d:["#FFFFFF","#EEF2F7","#C3CCD8","#FFFFFF","#AEB9C8"]},   /* 06/11 : chrome miroir clair (le foncé n'était pas beau) */
 holo:{nom:"Holographiques",d:["#FFB3E6","#B3D4FF","#B9FFE0","#FFF3B0"]},
 rose:{nom:"Roses",d:["#FFE1EA","#F7A8C0","#E26E92"]},
 cuivre:{nom:"Cuivrées",d:["#FBE0C8","#E2A06A","#A8582E"]},
 rosegold:{nom:"Or rose",d:["#FFF0EA", "#F2C1AE", "#C98A74"]},
 noir:{nom:"Noires",d:["#8A8A8A", "#3A3A3A", "#0E0E0E", "#5A5A5A"]},
 rouge:{nom:"Rouges",d:["#FFE6E6", "#F28B8B", "#C8243A"]},
 violet:{nom:"Violettes",d:["#F4EAFF", "#C9A7F2", "#7E4FC9"]},
 vert:{nom:"Vertes",d:["#ECFBE8", "#9FDB9A", "#3E9E5A"]},
 turquoise:{nom:"Turquoise",d:["#E6FFFB", "#8FE0D6", "#2BB3A8"]},
 bleu:{nom:"Bleues",d:["#E8F1FF", "#9CC2F5", "#3E6FD8"]}};
var FORMES=["M10 0Q10.6 9.4 20 10Q10.6 10.6 10 20Q9.4 10.6 0 10Q9.4 9.4 10 0Z","M10 0Q10.6 9.4 20 10Q10.6 10.6 10 20Q9.4 10.6 0 10Q9.4 9.4 10 0Z","CERCLE"];   /* 06/11 : épuré, élégant (Marie) */
var n=0;
function svgPail(sorte){var P=PAIL[sorte]||PAIL.or,id="pg"+(n++),f=FORMES[Math.floor(Math.random()*FORMES.length)];
  var g='<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1">'+P.d.map(function(c,i){return '<stop offset="'+(i/(P.d.length-1))+'" stop-color="'+c+'"/>'}).join("")+'</linearGradient></defs>';
  var forme=f=="CERCLE"?'<circle cx="10" cy="10" r="3.2" fill="url(#'+id+')"/>':'<path d="'+f+'" fill="url(#'+id+')"/>';
  return '<svg viewBox="0 0 20 20">'+g+forme+'</svg>'}
function jet(doc,x,y,k,sorte){if(!sorte||sorte=="non")return;polices(doc);for(var i=0;i<k;i++){var p=doc.createElement("i");p.className="pail-o";
  var a=Math.random()*6.28,d=10+Math.random()*22,s=5+Math.random()*8;
  p.style.cssText="left:"+(x-s/2)+"px;top:"+(y-s/2)+"px;width:"+s+"px;height:"+s+"px;--dx:"+(Math.cos(a)*d)+"px;--dy:"+(Math.sin(a)*d+10)+"px;--r:"+(Math.random()*240-120)+"deg";
  p.innerHTML=svgPail(sorte);doc.body.appendChild(p);setTimeout(p.remove.bind(p),1000)}}
/* branche les paillettes sur une zone : touche = petite gerbe, glisser = traînée */
function paillettes(zone,sorte){var doc=zone.ownerDocument,der=0;zone.__pail=sorte;if(zone.__pailOk)return;zone.__pailOk=1;
  zone.addEventListener("pointerdown",function(e){jet(doc,e.clientX,e.clientY,5,zone.__pail)},true);
  zone.addEventListener("pointermove",function(e){var t=performance.now();if(t-der<70||!(e.buttons||e.pointerType=="touch"))return;der=t;jet(doc,e.clientX,e.clientY,1,zone.__pail)},true)}
window.LOGI_OPT={POLICES:POLICES,PAIL:PAIL,poseNom:poseNom,paillettes:paillettes,polices:polices};
})();
