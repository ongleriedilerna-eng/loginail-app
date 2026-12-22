import sys,re
N=sys.argv[1]
JS='''  /* COPIE D'ESSAI SEULEMENT : une journée finie (6 clientes), demain 3 clientes, le même jour de la semaine d'avant */
  { const garde = r => { const x = new Date(r.debut); return ![0, 1, -7].some(n => jour(n, 12).toDateString() === x.toDateString()); };
    DB.rendez_vous = DB.rendez_vous.filter(garde);
    const met = (n, L, fini) => L.forEach(([h, m, dur, c, t, prix], i) => { const deb = jour(n, h, m), id = "jf" + n + "_" + i;
      DB.rendez_vous.push({ id, cliente_id: clientes[c].id, prestation_id: prestations[0].id, titre: t, debut: iso(deb), fin: iso(new Date(+deb + dur * 60000)), prix, statut: fini ? "fini" : "prevu", source: null, acompte: null, acompte_paye: false, cree_le: iso(jour(n - 6, 11)) });
      if (fini) DB.tickets.push({ id: "tk" + id, pro_id: U.id, rendez_vous_id: id, numero: DB.tickets.length + 1, total: prix, acompte_deduit: 0, moyen: "especes", cree_le: iso(deb) }); });
    met(-7, [[9, 0, 75, 0, "Pose gel", 60], [11, 0, 60, 1, "Semi-permanent", 60], [14, 0, 75, 3, "Remplissage", 60], [16, 0, 75, 4, "Pose gel", 60]], true);
    met(0, [[9, 0, 75, 5, "Pose gel", 50], [10, 30, 45, 6, "Semi-permanent", 35], [11, 30, 45, 7, "Remplissage", 45], [14, 0, 75, 8, "Pose américaine", 60], [15, 30, 60, 1, "Remplissage", 45], [16, 45, 75, 0, "Pose gel", 45]], true);
    met(1, [[9, 0, 90, 3, "Pose gel", 50], [11, 0, 60, 4, "Semi-permanent", 35], [14, 0, 75, 6, "Remplissage", 45]], false); }
'''
for d in ("fenetre","carre"):
    p=f"{N}/{d}/loginail-app2/demo-salon.js"; s=open(p,encoding="utf8",newline="").read(); a="  if (!DB.liste_attente) DB.liste_attente = NEUF"; assert s.count(a)==1
    open(p,"w",encoding="utf8",newline="").write(s.replace(a,JS+a))
    p=f"{N}/{d}/index.html"; s=open(p,encoding="utf8",newline="").read(); s,n=re.subn(r"(<head[^>]*>|<meta charset[^>]*>)",lambda m:m[0]+'<script src="../essai.js"></script>',s,count=1); assert n==1
    s=re.sub(r"(demo-salon\.js)(\?v=\w+)?",r"\1?v=jf",s); open(p,"w",encoding="utf8",newline="").write(s)
T=N+"/.."
e=open(T+"/attente-journee-2212/essai.js",encoding="utf8").read()
i=e.index("  let n = 0; const t = setInterval"); e=e[:i]+'''  /* la carte « Ton site… » de l'exemple : fermée, pour voir l'Accueil d'une pro déjà en ligne */
  const pb = setInterval(() => { const h = [...document.querySelectorAll('#E .vue[data-p="acc"] *')].find(x => !x.children.length && /voient pas encore|voient pas/.test(x.textContent)); if (!h) return;
    let c = h; while (c && !c.querySelector('button[aria-label*="ermer"],button[aria-label*="lus tard"],button[aria-label*="asquer"]')) c = c.parentElement; const b = c && c.id !== "E" && c.querySelector('button[aria-label*="ermer"],button[aria-label*="lus tard"],button[aria-label*="asquer"]'); if (b) b.click(); }, 250); setTimeout(() => clearInterval(pb), 15000);
})();
'''
heure='''  /* il est toujours 19 h 30 aujourd'hui (le vendredi si c'est dimanche ou lundi) */
  { const V = Date, r = new V(), c = new V(r); if (r.getDay() < 2) c.setDate(c.getDate() - r.getDay() - 2); c.setHours(19, 30, 0, 0); const dec = c - r;
    window.Date = class extends V { constructor(...a) { if (a.length) super(...a); else super(V.now() + dec); } static now() { return V.now() + dec; } }; }
'''
j=e.index("  const boite"); e=(e[:j]+heure+e[j:]).replace("« En attente »","« Journée finie »").replace(", et l'Accueil descend sur « Journée finie »","")
open(N+"/essai.js","w",encoding="utf8").write(e)
h=open(T+"/attente-journee-2212.html",encoding="utf8").read()
for a,b in [("En attente : aujourd'hui / nouveau","Journée finie : la fenêtre / le grand carré"),("<h1>En attente</h1>","<h1>Journée finie</h1>"),("attente-journee-2212/apres","journee-finie-2212/carre"),("attente-journee-2212/avant","journee-finie-2212/fenetre"),
 ("Essayer le nouveau","Le grand carré"),("Revoir celui d’aujourd’hui","La fenêtre d’aujourd’hui, réparée"),("Touche Manon, pas « Proposer ». C’est un salon d’exemple.","Touche la carte « Journée finie ». C’est un salon d’exemple."),
 ("<figcaption>Aujourd’hui<small>toucher Manon ouvre la liste</small>","<figcaption>La fenêtre, réparée<small>plus de petit trait</small>"),("<figcaption>Nouveau<small>touche Manon : sa place dans ta journée</small>","<figcaption>Le grand carré<small>touche « Journée finie »</small>"),
 ('data-f="avant/','data-f="fenetre/'),('data-f="apres/','data-f="carre/'),('"attente-journee-2212/"','"journee-finie-2212/"')]:
    assert a in h,a; h=h.replace(a,b)
open(T+"/journee-finie-2212.html","w",encoding="utf8").write(h)
