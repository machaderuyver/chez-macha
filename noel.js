/* « Joyeuses fêtes » au-dessus du titre de l'accueil — affiché automatiquement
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
    '.fetes-badge{display:inline-block;margin:0 0 1.1rem;padding:.45em 1.1em;border:1.5px solid var(--yellow,#F4C21A);border-radius:999px;' +
    'font-family:"Jost",sans-serif;font-weight:700;font-size:.8rem;letter-spacing:.14em;text-transform:uppercase;color:var(--yellow,#F4C21A);' +
    'background:rgba(244,194,26,.08)}' +
    '@media (max-width:768px){.fetes-badge{font-size:.7rem;margin-bottom:.8rem}}';
  document.head.appendChild(css);
  var b = document.createElement('div');
  b.className = 'fetes-badge';
  b.textContent = '✨ Joyeuses fêtes ! ✨';
  h1.parentNode.insertBefore(b, h1);
})();
