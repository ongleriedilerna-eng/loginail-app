/* ===== 01/12 (Marie) : l'Accueil rangé =====
   · « Ma caisse » n'est plus sur l'Accueil (« on enlève de l'accueil le ma caisse ») : elle reste dans Réglages › Ma caisse.
   · « Pense à lui demander son numéro » monte tout en haut de la journée, juste sous les chiffres du jour (avant, tout en bas, sous la caisse).
   · Demain (quand la journée est finie) : « Tu commences à 9 h 00 · 4 clientes · tu finis à 18 h 30 », en grand, comme les chiffres du jour.
   Chargé en dernier (après pro.js) : il a le dernier mot sur l'Accueil. Pour tous les salons, les 3 styles. Rien à changer sur le serveur. */
(function () {
  const st = document.createElement("style");
  st.textContent = `#E .dm-r{display:grid;grid-template-columns:repeat(3,1fr);margin:2px 0 10px;padding:14px 4px 12px;border-radius:20px;background:#fff;animation:dm-in .25s ease-out}
#E .dm-r>div{text-align:center;min-width:0}
#E .dm-r>div+div{border-left:1px solid rgba(30,28,27,.08)}
#E .dm-r b{display:block;font:650 24px/1.1 LoginailTitre,Jost,sans-serif;color:var(--v-encre,#1E1C1B);white-space:nowrap}
#E .dm-r span{display:block;margin-top:4px;font-size:12.5px;color:var(--v-doux,#8A847E)}
@keyframes dm-in{from{opacity:0;transform:translateY(4px)}}
@media (prefers-reduced-motion:reduce){#E .dm-r{animation:none}}`;
  document.head.appendChild(st);

  const p2 = n => String(n).padStart(2, "0");
  const hT = d => `${d.getHours()} h ${p2(d.getMinutes())}`;

  const acc0 = VUES.acc;
  VUES.acc = () => {
    const h = acc0();
    try {
      const f = document.createElement("div"); f.innerHTML = h;
      /* 1 · plus de « Ma caisse » sur l'Accueil */
      [...f.querySelectorAll(".k")].filter(k => k.textContent.trim() === "Ma caisse").forEach(k => { const n = k.nextElementSibling; if (n && !n.classList.contains("k")) n.remove(); k.remove(); });
      f.querySelectorAll(".pro-caisse").forEach(x => x.remove());
      f.querySelectorAll('[data-su="acc-caisse"]').forEach(s => { const a = s.closest(".acc-caisse"); if (a) a.remove(); });

      /* 2 · « Pense à lui demander son numéro » : sous les chiffres du jour (sinon sous le haut de l'Accueil) */
      const num = f.querySelector(".num-c");
      if (num) { const apres = f.querySelector(".v-chiffres") || f.querySelector(".v-haut-acc"); if (apres && apres.parentNode === f) apres.after(num); }

      /* 3 · demain : à quelle heure je commence, combien de clientes */
      const kd = [...f.querySelectorAll(".k")].find(k => /^Demain ·/.test(k.textContent.trim()));
      if (kd) {
        const now = new Date(), dm = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1), vus = new Map();
        (S.tous || []).concat(S.rdv || []).forEach(r => vus.set(r.id, r));
        const l = [...vus.values()].filter(r => r.cliente_id && r.statut !== "annule" && memeJour(new Date(r.debut), dm)).sort((a, b) => a.debut.localeCompare(b.debut));
        if (l.length) {
          const deb = new Date(l[0].debut), fin = new Date(Math.max(...l.map(r => +new Date(r.fin)))), n = new Set(l.map(r => r.cliente_id)).size;
          kd.insertAdjacentHTML("afterend", `<div class="dm-r" aria-label="Demain : tu commences à ${hT(deb)}, ${n} cliente${n > 1 ? "s" : ""}, tu finis à ${hT(fin)}">
            <div><b>${hT(deb)}</b><span>tu commences</span></div><div><b>${n}</b><span>cliente${n > 1 ? "s" : ""}</span></div><div><b>${hT(fin)}</b><span>tu finis</span></div></div>`);
        }
      }
      return f.innerHTML;
    } catch (e) { console.error(e); return h; }
  };
})();
