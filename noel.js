/* Décoration de Noël — active automatiquement du 1er décembre au 6 janvier.
   Neige légère + guirlande lumineuse en haut de page. Aucun clic bloqué.
   Aperçu hors saison : ajouter ?noel=1 à l'URL ; désactiver : ?noel=0 */
(function () {
  var q = new URLSearchParams(location.search).get('noel');
  var d = new Date(), m = d.getMonth(), j = d.getDate();
  var saison = m === 11 || (m === 0 && j <= 6);
  if (q === '0' || (!saison && q !== '1')) return;
  var calme = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Guirlande
  var css = document.createElement('style');
  css.textContent =
    '.noel-guirlande{position:absolute;top:0;left:0;right:0;height:22px;z-index:9998;pointer-events:none;overflow:hidden;' +
    'background:radial-gradient(ellipse 30px 10px at 15px -4px,transparent 9px,rgba(40,90,50,.9) 10px,transparent 11.5px) 0 0/30px 22px repeat-x}' +
    '.noel-guirlande i{position:absolute;top:7px;width:7px;height:11px;border-radius:50% 50% 45% 45%;opacity:.95;animation:noelBrille 2.4s ease-in-out infinite}' +
    '.noel-guirlande i:before{content:"";position:absolute;top:-3px;left:1.5px;width:4px;height:3px;background:#2d3a2e;border-radius:1px}' +
    '@keyframes noelBrille{0%,100%{opacity:.95;filter:drop-shadow(0 0 4px currentColor)}50%{opacity:.4;filter:none}}' +
    '.noel-neige{position:fixed;inset:0;z-index:9997;pointer-events:none}' +
    '@media (prefers-reduced-motion: reduce){.noel-guirlande i{animation:none}}';
  document.head.appendChild(css);

  var g = document.createElement('div');
  g.className = 'noel-guirlande';
  g.setAttribute('aria-hidden', 'true');
  var couleurs = ['#E63946', '#F4C21A', '#2ECC71', '#3FA9F5', '#F77FBE'];
  var n = Math.ceil(window.innerWidth / 30) + 2;
  for (var k = 0; k < n; k++) {
    var b = document.createElement('i');
    var c = couleurs[k % couleurs.length];
    b.style.left = (k * 30 + 11) + 'px';
    b.style.background = c; b.style.color = c;
    b.style.animationDelay = ((k % 3) * 0.8) + 's';
    g.appendChild(b);
  }
  document.body.appendChild(g);

  // Neige
  var cv = document.createElement('canvas');
  cv.className = 'noel-neige';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  var ctx = cv.getContext('2d'), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), flocons = [];
  function taille() {
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  taille(); window.addEventListener('resize', function () { taille(); if (calme) anime(); });
  var total = W < 768 ? 22 : 45;
  function nouveau(haut) {
    return { x: Math.random() * W, y: haut ? -10 : Math.random() * H, r: 1 + Math.random() * 2.4,
             v: 0.35 + Math.random() * 0.8, o: Math.random() * 6.28, a: 0.45 + Math.random() * 0.45 };
  }
  for (var i = 0; i < total; i++) flocons.push(nouveau(false));
  function anime() {
    if (calme || !document.hidden) {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flocons.length; i++) {
        var f = flocons[i];
        if (!calme) f.y += f.v; if (!calme) f.o += 0.01, f.x += Math.sin(f.o) * 0.35;
        if (f.y > H + 5) flocons[i] = f = nouveau(true);
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.28);
        ctx.fillStyle = 'rgba(255,255,255,' + f.a + ')'; ctx.fill();
      }
    }
    if (!calme) requestAnimationFrame(anime);
  }
  anime();
})();
