/* 24/12 (Marie : « le même pinceau, mais que l'image bouge, comme s'il scintillait » ; choix : « La 2, il vernit ») : la photo « pinceau pailleté » de la 1re page (D339) prend vie.
   Pendant l'ouverture, le pinceau descend et étale le vernis (une seule fois, 1,7 s) ; ensuite ses VRAIES paillettes s'allument une par une et une lumière passe sur le vernis.
   À l'arrivée, le pinceau est exactement à sa place d'avant. La photo reste dessous : sans WebGL, sur un réseau lent ou avec « Réduire les animations », c'est elle qu'on voit, immobile.
   Tout s'arrête quand la fenêtre du compte s'ouvre devant, ou quand l'appli n'est plus à l'écran. Appelé par premiere-ouverture.js (page « choix »).
   Maquette et fabrication des images : site/idees/pinceau-vivant-2412/. */
(() => {
  if (window.pinceauVernit) return;   /* 25/12 : déjà lancé tout de suite par index.html */
  const GRAINS = [[323,794],[310,764],[292,845],[364,535],[507,589],[354,624],[530,567],[377,1007],[381,584],[372,822],[390,619],[328,827],[464,548],[271,1072],[361,731],[375,682],[316,868],[393,517],[456,580],[337,557],[351,767],[412,677],[420,631],[433,805],[429,519],[567,630],[518,618],[544,598],[405,548],[283,1042],[358,855],[315,713],[275,957],[351,982],[739,35],[733,263],[341,687],[466,709],[353,929],[424,586],[739,180],[391,852],[577,579],[448,777],[429,835],[728,231],[316,940],[402,815],[390,899],[390,744],[469,671],[496,533],[320,980],[485,640],[389,953],[320,621],[382,780],[761,6],[476,497],[456,743],[373,283],[324,660],[252,1037],[484,609],[408,709],[305,1114],[513,699],[311,905],[462,93],[383,649],[465,410],[484,443],[204,1097],[694,100],[724,66],[489,738],[457,464],[444,879],[601,636],[275,919],[284,801],[343,263],[455,625],[309,1072],[322,236],[492,9],[470,152],[439,373],[334,114],[251,184],[690,41],[430,44],[286,192],[304,267],[429,444],[348,479],[342,190],[518,653],[563,660],[320,334],[466,29],[611,282],[537,460],[700,218],[427,84]];
  const W = 900, H = 1350, N = 1680, COURSE = 320, POIL = 500, DUREE = /[?&]ouv=/.test(location.search) ? 1050 : 1250, ATTENTE = 0, PW = 1024, PH = 1911, PS = 1490;   /* N : la photo + la suite du manche ; COURSE : le trajet du pinceau, en points de la photo ; PW, PH, PS : la vraie taille des images (24/12 soir : la photo d'origine, 1024 × 1536, au lieu de 900 × 1350) et la ligne où le manche se raccorde */
  const image = n => { const i = new Image(); i.src = "loginail-app2/bienvenue/accueil-pinceau" + n + ".webp?v=net2412"; return i.decode().then(() => i); };   /* decode() : l'image est vraiment lue avant d'aller dans le dessin (sinon Safari la refuse parfois) */

  /* le vernis s'étire entre le haut (fixe) et les poils ; à partir des poils, le pinceau descend d'un bloc */
  const TIRE = `uniform vec2 uT;uniform float uE,uX,uY,uD;float tire(float y){float m=1.-clamp(y/${POIL}.,0.,1.);return 1.-pow(m,1.3);}
    vec4 pose(vec2 p){float y=p.y-uD*tire(p.y);return vec4((p.x*uE+uX)/uT.x*2.-1.,1.-(y*uE+uY)/uT.y*2.,0.,1.);}`;
  const VS = `attribute vec2 a;varying vec2 p;${TIRE}void main(){p=a;gl_Position=pose(a);}`;
  const FS = `precision highp float;varying vec2 p;uniform sampler2D uP,uL;uniform float t,uB;
    vec2 h(vec2 c){vec3 q=fract(vec3(c.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
    void main(){vec2 u=vec2(p.x/${W}.,p.y/${N}.);vec3 ph=texture2D(uP,vec2(u.x,p.y*${(PW / W / PH).toFixed(9)})).rgb,li=texture2D(uL,u).rgb,g=max(ph-li-.025,0.);
      vec2 c=floor(p/7.),r=vec2(0.);float m=9.;                                    /* le grain le plus proche : chaque paillette a son propre rythme */
      for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 k=c+vec2(float(i),float(j)),o=h(k),d=(k+o)*7.-p;float q=dot(d,d)/49.;if(q<m){m=q;r=h(k+57.);}}
      float s=pow(.5+.5*cos(6.2832*(r.x+t*(.14+.26*r.y))),12.);
      float v=smoothstep(.10,.24,li.b-li.r),L=exp(-pow((dot(p,vec2(.88,.48))-uB)/150.,2.));
      vec3 vif=ph+g*(s*(1.9+2.5*L)+.6*L-.32*(1.-s))+v*L*vec3(.10,.085,.06)*(.4+li.r);
      gl_FragColor=vec4(min(vif,1.),1.);}`;
  const VG = `attribute vec4 a;varying float f;uniform float t,uB,uR;${TIRE}void main(){gl_Position=pose(a.xy);
      float L=exp(-pow((dot(a.xy,vec2(.88,.48))-uB)/170.,2.));f=pow(.5+.5*cos(6.2832*(a.z+t*(.16+.16*a.w))),22.);f=min(1.,f+.55*L*step(.45,a.w));
      gl_PointSize=(12.+20.*a.w)*uE*uR*(.55+.45*f);}`;
  const FG = `precision mediump float;varying float f;void main(){float d=length(gl_PointCoord-.5)*2.;float e=exp(-d*d*42.)+.2*exp(-d*d*9.)*(1.-smoothstep(.7,1.,d));gl_FragColor=vec4(vec3(1.),1.)*min(1.,e)*f;}`;

  const VIF = /[?&]ouv=/.test(location.search), TRAJET = VIF ? 220 : COURSE;   /* 220 : les poils noirs ne passent jamais sous LOGINAIL */
  const courbe = x => { /* un geste de la main : part doucement, finit très doucement (cubic-bezier .4,0,.1,1) */
    let a = 0, b = 1, u = x; for (let i = 0; i < 18; i++) { u = (a + b) / 2; const X = 3 * (1 - u) * (1 - u) * u * (VIF ? .2 : .4) + 3 * (1 - u) * u * u * .1 + u * u * u; X < x ? a = u : b = u; } return (VIF ? 3 * (1 - u) * (1 - u) * u * .55 : 0) + 3 * (1 - u) * u * u + u * u * u; };

  const ouverte = () => { const o = document.getElementById("ouv"); return window.__ouvOA === 2 || !o || o.classList.contains("fin"); };

  /* tout le lourd (images, dessin) est préparé d'avance, pendant que l'appli charge : la 1re page n'attend pas, et le pinceau est prêt quand le logo s'en va */
  const prepare = async () => {
    const T = await Promise.all([image(""), image("-lisse"), image("-manche")]);
    const cv = document.createElement("canvas");
    const gl = cv.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }); if (!gl) return null;
    const prog = (v, f) => { const P = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([k, s]) => { const S = gl.createShader(k); gl.shaderSource(S, s); gl.compileShader(S); if (!gl.getShaderParameter(S, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(S)); gl.attachShader(P, S); }); gl.linkProgram(P);
      if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return null; const u = {}; ["uT", "uE", "uX", "uY", "uD", "uP", "uL", "t", "uB", "uR"].forEach(n => u[n] = gl.getUniformLocation(P, n)); return { P, u, a: gl.getAttribLocation(P, "a") }; };
    const A = prog(VS, FS), B = prog(VG, FG); if (!A || !B) return null;
    const tampon = d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return b; };
    const L = []; for (let y = 0; y <= N; y += 20) L.push(0, y, W, y);
    const bA = tampon(L), hs = k => { const x = Math.sin(k * 127.1) * 43758.5453; return x - Math.floor(x); }, bB = tampon(GRAINS.flatMap(([x, y], k) => [x, y, hs(k + 1), hs(k + 77)]));
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    const texture = k => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); };
    const C = [gl.RGB, gl.UNSIGNED_BYTE];
    texture(0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, PW, PH, 0, ...C, null); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, ...C, T[0]); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, PS, ...C, T[2]);
    texture(1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, ...C, T[1]);
    if (gl.getError()) return null;   /* le moindre refus : on garde la photo */
    return { cv, gl, A, B, bA, bB, n: L.length / 2 };
  };
  const calme = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const lance = () => { const o = { p: null }; o.fini = prepare().then(p => { o.p = p; }, () => {}); return o; };
  let avance = null;
  try { if (!calme() && document.documentElement.classList.contains("plein") && !localStorage.getItem("sb-scfhaombuptmrlkdhcsl-auth-token") && localStorage.getItem("loginail-demo") !== "1") { avance = lance(); window.__pinceauAttend = avance.fini; avance.fini.then(() => { window.__pinceauAttend = null; }); } } catch (e) {}   /* seulement sans compte : une pro connectée ne charge rien */

  window.pinceauVernit = async ph => {
    if (!ph || ph.dataset.vivant || calme()) return; ph.dataset.vivant = "1";
    const o = avance || lance(); avance = null; if (!o.p) await o.fini;
    if (!o.p || !ph.isConnected) return;
    const { cv, gl, A, B, bA, bB, n: rangs } = o.p, img = ph.querySelector("img");
    let depart = 0, D = ouverte() && !ph.classList.contains("att") ? 0 : TRAJET, der = 0, larg = 0, haut = 0, lents = 0; const NET = Math.min(devicePixelRatio || 1, 3), t0 = performance.now();
    /* 24/12 : la toile WebGL reste HORS de la page, chaque image est recopiée sur une toile ordinaire (vue). Posée directement dans la page, le moteur de Safari oubliait parfois de l'afficher : tout était calculé, et on ne voyait que la photo dessous */
    const vue = document.createElement("canvas"), d2 = vue.getContext("2d"); if (!d2) return; vue.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
    let R = NET;   /* 24/12 soir (Marie : « ça fait flou ») : aussi fin que l'écran (3 points sur un iPhone ; c'était 2). Si le téléphone traîne PENDANT le trait, on passe à 2 le temps du geste, puis net dès que c'est posé */
    const dessine = t => { const w = ph.clientWidth, h = ph.clientHeight, plus = window.__ouvPlus || 0, H2 = h + plus; if (!w || !h) return;
      if (w !== larg || H2 !== haut) { larg = w; haut = H2; vue.style.height = H2 + 'px'; if (!plus) vue.style.height = '100%'; cv.width = Math.round(w * R); cv.height = Math.round(H2 * R); gl.viewport(0, 0, cv.width, cv.height); }
      const E = Math.max(w / W, h / H), X = (w - W * E) / 2, Y = (h - H * E) / 2, lum = -350 + ((t * 420) % 2500); gl.clearColor(.933, .965, .992, 1); gl.clear(gl.COLOR_BUFFER_BIT);   /* la lumière traverse la photo en 3 s, puis attend 3 s */
      for (const [q, b, n] of [[A, bA, 2], [B, bB, 4]]) { gl.useProgram(q.P); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(q.a); gl.vertexAttribPointer(q.a, n, gl.FLOAT, false, 0, 0);
        gl.uniform2f(q.u.uT, w, H2); gl.uniform1f(q.u.uE, E); gl.uniform1f(q.u.uX, X); gl.uniform1f(q.u.uY, Y); gl.uniform1f(q.u.uD, D); gl.uniform1f(q.u.t, t); gl.uniform1f(q.u.uB, lum); gl.uniform1f(q.u.uR, R);
        if (q === A) { gl.disable(gl.BLEND); gl.uniform1i(q.u.uP, 0); gl.uniform1i(q.u.uL, 1); gl.drawArrays(gl.TRIANGLE_STRIP, 0, rangs); }
        else { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.POINTS, 0, GRAINS.length); } }
      if (vue.width !== cv.width || vue.height !== cv.height) { vue.width = cv.width; vue.height = cv.height; } d2.drawImage(cv, 0, 0); };
    cv.addEventListener("webglcontextlost", e => { e.preventDefault(); vue.remove(); });
    dessine(0); img.after(vue); if (ph.classList.contains("att")) { const fini = () => ph.classList.remove("att"); if (ouverte()) { const a = vue.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: "ease-out" }); a.onfinish = a.oncancel = fini; } else fini(); }   /* prêt après le début de l'ouverture : pas de trait, juste les paillettes */
    const tour = n => { if (!vue.isConnected) { const x = gl.getExtension("WEBGL_lose_context"); x && x.loseContext(); return; } requestAnimationFrame(tour);
      if (document.hidden || vue.closest("[inert]")) return;                                   /* la fenêtre du compte est ouverte devant : tout s'arrête */
      if (D && !depart) { if (!ouverte()) return; depart = n + ATTENTE; }   /* 25/12 : rien à dessiner avant que la photo se voie */
      if (depart && D && der && n - der > 26 && ++lents > 5 && R > 2) { R = 2; larg = 0; }
      if (depart && D) { const x = (n - depart) / DUREE; D = x >= 1 ? 0 : TRAJET * (1 - courbe(Math.max(0, x))); if (!D && R !== NET) { R = NET; larg = 0; } }
      if (!D && n - der < 30) return;   /* une fois posé : 30 images par seconde suffisent */
      der = n; vue.trajet = D; vue.images = (vue.images || 0) + 1; dessine((n - t0) / 1000); };
    requestAnimationFrame(tour);
  };
})();
