/* Badge « Joyeuses fêtes » + étoiles et flocons scintillants sur la page d'accueil — affiché automatiquement
   du 1er décembre au 6 janvier. Aperçu hors saison : ?noel=1 ; masquer : ?noel=0 */
(function () {
  var q = new URLSearchParams(location.search).get('noel');
  var d = new Date(), m = d.getMonth(), j = d.getDate();
  var saison = m === 11 || (m === 0 && j <= 6);
  if (q === '0' || (!saison && q !== '1')) return;
  var h1 = document.querySelector('.hero-h1');
  if (!h1) return;
  var css = document.createElement('style');
  css.textContent =
    '.fetes-badge{position:relative;display:inline-flex;align-items:center;gap:.6em;margin:0 0 1.2rem;padding:.55em 1.3em;' +
    'border:2px solid #F4C21A;border-radius:999px;background:linear-gradient(135deg,#C8102E 0%,#E63946 50%,#A50D25 100%);' +
    'box-shadow:0 0 0 4px rgba(244,194,26,.15),0 6px 22px rgba(230,57,70,.45);' +
    'font-family:"Jost",sans-serif;font-weight:800;font-size:.9rem;letter-spacing:.14em;text-transform:uppercase;color:#fff}' +
    '.fetes-badge .fetes-txt{background:linear-gradient(90deg,#fff 0%,#FFE58A 35%,#fff 50%,#FFE58A 65%,#fff 100%);background-size:200% 100%;' +
    '-webkit-background-clip:text;background-clip:text;color:transparent;animation:fetesBrille 3.5s linear infinite}' +
    '.fetes-badge .fetes-ico{font-size:1.15em;line-height:1}' +
    '.fetes-badge .fetes-etoile{position:absolute;color:#F4C21A;font-size:.85rem;line-height:1;animation:fetesScintille 2s ease-in-out infinite}' +
    '.fetes-badge .e1{top:-.7em;right:-.35em}.fetes-badge .e2{bottom:-.6em;left:-.2em;animation-delay:.7s;font-size:.65rem}' +
    '.fetes-badge .e3{top:-.55em;left:38%;animation-delay:1.3s;font-size:.6rem}' +
    '@keyframes fetesBrille{to{background-position:-200% 0}}' +
    '@keyframes fetesScintille{0%,100%{opacity:1;transform:scale(1) rotate(0)}50%{opacity:.25;transform:scale(.6) rotate(45deg)}}' +
    '@media (max-width:768px){.fetes-badge{font-size:.75rem;margin-bottom:.9rem}}' +
    '@media (prefers-reduced-motion:reduce){.fetes-badge .fetes-txt,.fetes-badge .fetes-etoile{animation:none}}';
  document.head.appendChild(css);
  var b = document.createElement('div');
  b.className = 'fetes-badge';
  b.innerHTML = '<span class="fetes-ico" aria-hidden="true">🎄</span><span class="fetes-txt">Joyeuses fêtes&nbsp;!</span>' +
    '<span class="fetes-ico" aria-hidden="true">🎁</span>' +
    '<span class="fetes-etoile e1" aria-hidden="true">✦</span><span class="fetes-etoile e2" aria-hidden="true">✦</span>' +
    '<span class="fetes-etoile e3" aria-hidden="true">✦</span>';
  h1.parentNode.insertBefore(b, h1);

  // Étoiles et flocons qui scintillent sur place, sur toute la page d'accueil
  var css2 = document.createElement('style');
  css2.textContent =
    '.fetes-ciel{position:absolute;top:0;left:0;width:100%;pointer-events:none;overflow:hidden;z-index:40}' +
    '.fetes-ciel span{position:absolute;line-height:1;opacity:.6;will-change:transform,opacity;animation:fetesEclat var(--d) ease-in-out var(--dl) infinite}' +
    '.fetes-ciel .et{color:#FFD23F;text-shadow:0 0 6px #F4C21A,0 0 14px rgba(244,194,26,.9)}' +
    '.fetes-ciel .fl{color:#fff;text-shadow:0 0 6px #fff,0 0 12px rgba(180,220,255,.9)}' +
    '.fetes-ciel .pt{color:#fff;text-shadow:0 0 4px #fff,0 0 10px #FFE58A}' +
    '@keyframes fetesEclat{0%,100%{opacity:.05;transform:scale(.4) rotate(0)}45%{opacity:1;transform:scale(1.25) rotate(25deg)}55%{opacity:1;transform:scale(1.1) rotate(35deg)}}' +
    '@keyframes fetesEclatDoux{0%,100%{opacity:.08}50%{opacity:1}}' +
    '@media (prefers-reduced-motion:reduce){.fetes-ciel span{animation:fetesEclatDoux var(--d) ease-in-out var(--dl) infinite!important}}';
  document.head.appendChild(css2);
  var ciel = document.createElement('div');
  ciel.className = 'fetes-ciel';
  ciel.setAttribute('aria-hidden', 'true');
  document.body.appendChild(ciel);

  var graine = 7;
  function hasard() { graine = (graine * 16807) % 2147483647; return (graine - 1) / 2147483646; }
  var dernierW = 0, dernierH = 0;
  function remplir() {
    var W = document.documentElement.clientWidth;
    var H = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    if (W === dernierW && Math.abs(H - dernierH) < 50) return;
    dernierW = W; dernierH = H; graine = 7;
    ciel.style.height = H + 'px';
    ciel.innerHTML = '';
    var mobile = W < 768;
    var n = Math.min(Math.round(H / (mobile ? 70 : 38)), mobile ? 160 : 220);
    var frag = document.createDocumentFragment();
    for (var k = 0; k < n; k++) {
      var r = hasard(), s = document.createElement('span');
      if (r < 0.5) { s.className = 'et'; s.textContent = '✦'; s.style.fontSize = (0.55 + hasard() * 0.9) + 'rem'; }
      else if (r < 0.8) { s.className = 'fl'; s.textContent = '❄︎'; s.style.fontSize = (0.6 + hasard() * 0.8) + 'rem'; }
      else { s.className = 'pt'; s.textContent = '✧'; s.style.fontSize = (0.45 + hasard() * 0.5) + 'rem'; }
      s.style.left = (hasard() * 97) + '%';
      s.style.top = (hasard() * (H - 20)) + 'px';
      s.style.setProperty('--d', (1.4 + hasard() * 2.2) + 's');
      s.style.setProperty('--dl', (-hasard() * 4) + 's');
      frag.appendChild(s);
    }
    ciel.appendChild(frag);
  }
  remplir();
  window.addEventListener('load', remplir);
  var minuterie;
  window.addEventListener('resize', function () { clearTimeout(minuterie); minuterie = setTimeout(remplir, 250); });
  setTimeout(remplir, 2500);
})();
