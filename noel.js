/* Badge « Joyeuses fêtes » au-dessus du titre de l'accueil — affiché automatiquement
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
})();
