/* Questionnaire de calibrage : une affirmation à la fois, puis une confiance de 3, 4, 5 ou 6 sur 6 (50, 67, 83, 100 %). Les réponses restent sur l'appareil. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s), tous = s => [...document.querySelectorAll(s)], calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const Q = window.CALIBRAGE.flatMap(t => t.questions.map(q => ({ t, texte: q[0], juste: q[1], note: q[2] }))), N = Q.length, CLE = 'calibrage-' + N;
  const DEG = [{ k: 3, p: '50 %', nom: 'au hasard' }, { k: 4, p: '67 %', nom: 'plutôt sûr' }, { k: 5, p: '83 %', nom: 'très sûr' }, { k: 6, p: '100 %', nom: 'certain' }];
  const points = k => '<span class="pts" aria-hidden="true">' + Array.from({ length: 6 }, (_, i) => `<i${i < k ? ' class="p"' : ''}></i>`).join('') + '</span>';
  let R = Array.from({ length: N }, () => [null, null]), i = 0, attente = 0; /* R[q] = [réponse 0/1, degré 0 à 3] */
  try { const s = JSON.parse(localStorage.getItem(CLE)); if (Array.isArray(s) && s.length === N) R = s; } catch (e) { /* mémoire indisponible */ }
  const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(R)); } catch (e) { /* idem */ } }, faite = r => r[0] !== null && r[1] !== null, faites = () => R.filter(faite).length;

  $('#echelle').innerHTML = DEG.map(d => `<li>${points(d.k)}<b>${d.p}</b><span>${d.nom}</span></li>`).join('');
  $('#degres').innerHTML = DEG.map((d, k) => `<button type="button" data-deg="${k}">${points(d.k)}<b>${d.p}</b><span>${d.nom}</span></button>`).join('');
  $('#barre').innerHTML = window.CALIBRAGE.map(t => `<span class="${t.cle}">${t.questions.map(() => '<i></i>').join('')}</span>`).join('');

  function montre(id) { ['accueil', 'question', 'bilan'].forEach(e => { $('#' + e).hidden = e !== id; }); if (id !== 'question') document.body.dataset.theme = id; scrollTo(0, 0); }
  function accueil() { const n = faites(); $('#go').textContent = n === N ? 'Voir le bilan' : n ? `Reprendre (${n} sur ${N})` : 'Commencer'; $('#zero').hidden = !n; montre('accueil'); }
  function efface() { R = R.map(() => [null, null]); garde(); }
  function etat() {
    const r = R[i]; tous('[data-rep]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.rep === r[0])); tous('[data-deg]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.deg === r[1])); $('#sur').inert = r[0] === null;
    tous('#barre i').forEach((e, k) => { e.className = (faite(R[k]) ? 'f' : '') + (k === i ? ' ici' : ''); }); $('#fin').hidden = faites() < Math.min(10, N);
  }
  function pose(k) {
    clearTimeout(attente); attente = 0; i = Math.max(0, Math.min(N - 1, k)); const q = Q[i]; document.body.dataset.theme = q.t.cle; $('#theme').textContent = q.t.theme; $('#num').textContent = `${i + 1} sur ${N}`; $('#enonce').textContent = q.texte; $('#retour').disabled = i === 0; $('#saut').hidden = i === N - 1;
    etat(); montre('question'); if (!calme) $('#enonce').animate([{ opacity: 0, transform: 'translateX(24px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'ease-out' });
  }
  function suite() { for (let k = 1; k <= N; k++) { const j = (i + k) % N; if (!faite(R[j])) return pose(j); } bilan(); }
  function repond(v) { if (attente) return; R[i][0] = v; garde(); etat(); }
  function degre(k) { if (attente || R[i][0] === null) return; R[i][1] = k; garde(); etat(); attente = setTimeout(suite, calme ? 0 : 280); }

  function bilan() {
    clearTimeout(attente); attente = 0; const n = faites(); if (!n) return accueil();
    const G = DEG.map((d, k) => { const l = R.map((r, q) => q).filter(q => faite(R[q]) && R[q][1] === k), b = l.filter(q => R[q][0] === Q[q].juste).length; return { p: d.k / 6, n: l.length, b, t: l.length ? b / l.length : null }; });
    const conf = G.reduce((s, g) => s + g.p * g.n, 0) / n, reu = G.reduce((s, g) => s + g.b, 0) / n, ec = Math.round(100 * conf) - Math.round(100 * reu), marge = 100 * Math.sqrt(G.reduce((s, g) => s + g.p * (1 - g.p) * g.n, 0)) / n, large = Math.max(5, marge);
    $('#verdict').textContent = Math.abs(ec) <= large ? 'Une confiance bien réglée' : ec > 0 ? 'Trop de confiance' : 'Trop de prudence';
    $('#detail').innerHTML = `Confiance moyenne : <b>${Math.round(100 * conf)} %</b>. Réponses justes : <b>${Math.round(100 * reu)} %</b>, soit ${G.reduce((s, g) => s + g.b, 0)} sur ${n}.` + (G[3].n > G[3].b ? `<br>Certitudes fausses : <b>${G[3].n - G[3].b}</b> sur ${G[3].n}.` : '') + (n < 20 ? ' Avec si peu de réponses, la chance pèse encore beaucoup.' : '');
    /* courbe */
    const X = v => 74 + (v - .44) / .62 * 466, bas = G.every(g => g.t === null || g.t >= .3) ? .3 : 0, y = v => 420 - (v - bas) / (1 - bas) * 385; let h = '';
    for (let v = bas ? .4 : 0; v <= 1.001; v += .2) h += `<line x1="74" x2="540" y1="${y(v)}" y2="${y(v)}" class="g"/><text x="64" y="${y(v) + 5}" class="e">${Math.round(100 * v)} %</text>`;
    h += `<path class="haut" d="M${X(.5)} ${y(.5)}L${X(1)} ${y(1)}L${X(.5)} ${y(1)}Z"/><path class="basz" d="M${X(.5)} ${y(.5)}L${X(1)} ${y(1)}L${X(1)} ${y(.5)}Z"/><line x1="${X(.5)}" y1="${y(.5)}" x2="${X(1)}" y2="${y(1)}" class="ideal"/><text x="${X(.53)}" y="${y(.955)}" class="z">trop prudent</text><text x="${X(.985)}" y="${y(.54)}" class="z d">trop confiant</text>`;
    G.forEach((g, k) => { h += `<text x="${X(g.p)}" y="444" class="a">${DEG[k].p}</text>`; if (g.n && g.p < 1) { const s = Math.sqrt(g.p * (1 - g.p) / g.n); h += `<line x1="${X(g.p)}" x2="${X(g.p)}" y1="${y(Math.min(1, g.p + s))}" y2="${y(Math.max(bas, g.p - s))}" class="h"/>`; } });
    const v = G.filter(g => g.n); h += `<polyline class="moi" points="${v.map(g => X(g.p) + ',' + y(g.t)).join(' ')}"/>` + v.map(g => `<circle cx="${X(g.p)}" cy="${y(g.t)}" r="${6 + 2.6 * Math.sqrt(g.n)}" class="pt"/><text x="${X(g.p)}" y="${y(g.t) + 6}" class="n">${g.n}</text>`).join('') + '<text x="307" y="472" class="t">confiance annoncée</text>';
    $('#courbe').innerHTML = h;
    $('#lignes').innerHTML = G.map((g, k) => `<div class="lg">${points(DEG[k].k)}<b>${DEG[k].p}</b><span>${g.n ? `${g.b} juste${g.b > 1 ? 's' : ''} sur ${g.n}` : 'pas de réponse'}</span></div>`).join('') + '<p>Dans chaque cercle, le nombre de réponses. La droite pointillée est le réglage parfait, et les traits gris montrent les écarts dus à la seule chance.</p>';
    /* corrections : les erreurs, de la plus assurée à la moins assurée, puis les réponses justes */
    const f = R.map((r, q) => q).filter(q => faite(R[q])), faux = f.filter(q => R[q][0] !== Q[q].juste).sort((a, b) => R[b][1] - R[a][1]), bon = f.filter(q => R[q][0] === Q[q].juste);
    const fiche = q => `<li class="${Q[q].t.cle}"><p class="aff">${Q[q].texte}</p><p><b>${Q[q].juste ? 'Vrai' : 'Faux'}.</b> ${Q[q].note}</p><span>${points(DEG[R[q][1]].k)}${DEG[R[q][1]].p}</span></li>`;
    $('#correction').innerHTML = (faux.length ? `<h2>${faux.length > 1 ? 'Les ' + faux.length + ' erreurs, des plus assurées aux plus hésitantes' : 'Une seule erreur'}</h2><ul>${faux.map(fiche).join('')}</ul>` : '<h2>Aucune erreur</h2>') + (bon.length ? `<details><summary>${bon.length > 1 ? 'Les ' + bon.length + ' réponses justes' : 'La réponse juste'}</summary><ul>${bon.map(fiche).join('')}</ul></details>` : '');
    $('#reprendre').textContent = n < N ? `Continuer (${n} sur ${N})` : 'Revoir les questions'; montre('bilan'); $('#verdict').focus({ preventScroll: true });
  }

  const debut = () => { const k = R.findIndex(r => !faite(r)); if (k < 0) bilan(); else pose(k); }, vide = () => { if (confirm('Effacer toutes les réponses ?')) { efface(); accueil(); } };
  $('#go').addEventListener('click', debut); $('#zero').addEventListener('click', vide); $('#refaire').addEventListener('click', vide); $('#reprendre').addEventListener('click', () => { const k = R.findIndex(r => !faite(r)); pose(k < 0 ? 0 : k); });
  tous('[data-rep]').forEach(b => b.addEventListener('click', () => repond(+b.dataset.rep))); tous('[data-deg]').forEach(b => b.addEventListener('click', () => degre(+b.dataset.deg))); $('#retour').addEventListener('click', () => pose(i - 1)); $('#saut').addEventListener('click', () => pose(i + 1)); $('#fin').addEventListener('click', bilan);
  document.addEventListener('keydown', e => { if ($('#question').hidden || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.toLowerCase(); if (k === 'v') repond(1); else if (k === 'f') repond(0); else if (k >= '1' && k <= '4') degre(+k - 1); else if (k === 'arrowleft' && i) pose(i - 1); else if (k === 'arrowright' && i < N - 1) pose(i + 1); });
  if (/^#\/2/.test(location.hash)) debut(); else accueil(); /* adresse du QR code */
})();
