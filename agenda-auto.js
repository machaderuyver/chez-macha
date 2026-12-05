/* ══ AGENDA AUTOMATIQUE ══
   Affiche les plateaux publiés depuis l'app Chez Macha (bouton « Publier » de la fiche
   plateau, ou via Claude). Source : https://chezmacha-assistant.vercel.app/api/agenda
   (lecture seule, mise à jour toutes les 5 min). Réutilise les styles .event-row /
   .event-card existants : aucun CSS ajouté. Les cartes écrites à la main restent en dessous. */
(function () {
  var API = 'https://chezmacha-assistant.vercel.app/api/agenda';
  var MAIL = 'info@chezmacha.be';
  var box = document.getElementById('agenda-auto');
  if (!box) return;

  var MOIS = ['Janv.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'];
  var TICKET_SVG = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9V6a1 1 0 011-1h18a1 1 0 011 1v3M2 9h20M2 9v9a1 1 0 001 1h18a1 1 0 001-1V9"/></svg>';
  var PIN_SVG = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function dateLongue(iso) {
    return new Date(iso + 'T12:00:00').toLocaleDateString('fr-BE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  // Décalage horaire de Bruxelles à cette date (+01:00 l'hiver, +02:00 l'été), pour Google.
  function offsetBruxelles(iso) {
    var d = new Date(iso + 'T12:00:00Z');
    var local = new Date(d.toLocaleString('en-US', { timeZone: 'Europe/Brussels' }));
    var utc = new Date(d.toLocaleString('en-US', { timeZone: 'UTC' }));
    var h = Math.round((local - utc) / 3600000);
    return (h >= 0 ? '+' : '-') + ('0' + Math.abs(h)).slice(-2) + ':00';
  }
  function adresse(s) {
    return [s.rue, [s.code_postal, s.ville].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  }

  function carte(p) {
    var d = new Date(p.date + 'T12:00:00');
    var lieu = [p.salle.nom, adresse(p.salle)].filter(Boolean).join(' · ');
    var quand = dateLongue(p.date);
    var sujet = 'Réservation – ' + p.titre + ' – ' + quand;
    var corps = 'Bonjour Macha, je souhaite réserver ___ place(s) pour ' + p.titre + ' le ' + quand +
      (p.heure ? ' à ' + p.heure.replace(':', 'h') : '') + (p.salle.nom ? ' à ' + p.salle.nom : '') +
      '.\n\nNom : ___ / Téléphone : ___';
    var mailto = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(sujet) + '&body=' + encodeURIComponent(corps);
    var artistes = p.line_up.map(function (a) { return a.nom; }).join(', ');

    var corpsCarte =
      (p.affiche ? '<img class="event-thumb" src="' + esc(p.affiche) + '" alt="' + esc(p.titre) + '" loading="lazy" onerror="this.style.display=\'none\'">' : '') +
      '<div class="event-date"><span class="event-day">' + d.getDate() + '</span><span class="event-month">' + MOIS[d.getMonth()] + '</span></div>' +
      '<div class="event-body">' +
        '<span class="event-title">' + esc(p.titre) +
          (p.complet ? ' <span style="display:inline-block;vertical-align:middle;margin-left:0.4rem;font-family:\'Jost\',sans-serif;font-size:0.6rem;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;background:#D71920;color:#F6F1E8;border-radius:5px;padding:0.35em 0.7em;">Complet</span>' : '') +
        '</span>' +
        '<div class="event-meta">' + (p.heure ? '<span>' + esc(p.heure) + '</span>' : '') + (lieu ? '<span>' + esc(lieu) + '</span>' : '') + '</div>' +
        ((p.prix || artistes) ? '<div class="event-meta" style="margin-top:0.3rem;">' +
          (p.prix ? '<span style="color:var(--yellow);font-weight:700;">🎟 ' + esc(p.prix) + '</span>' : '') +
          (artistes ? '<span>🎤 ' + esc(artistes) + '</span>' : '') + '</div>' : '') +
        (p.description ? '<p style="margin-top:0.45rem;font-size:0.85rem;line-height:1.45;color:var(--text-muted);white-space:pre-line;">' + esc(p.description) + '</p>' : '') +
      '</div>' +
      (p.complet
        ? '<span class="ticket-btn-past" aria-disabled="true">Complet</span>'
        : '<span class="ticket-btn">' + TICKET_SVG + ' Réserver</span>');

    var maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([p.salle.nom, adresse(p.salle)].filter(Boolean).join(', '));
    return '<div class="event-row featured" data-date="' + esc(p.date) + '" data-source="app">' +
      (p.complet
        ? '<div class="event-card" style="cursor:default;">' + corpsCarte + '</div>'
        : '<a class="event-card" href="' + esc(mailto) + '" aria-label="Réserver par mail : ' + esc(p.titre) + '">' + corpsCarte + '</a>') +
      (p.salle.nom ? '<a class="event-map" href="' + esc(maps) + '" target="_blank" rel="noopener">' + PIN_SVG +
        '<span class="event-map-label">' + esc(p.salle.nom) + '</span>' +
        (p.salle.ville ? '<span class="event-map-sub">' + esc(p.salle.ville) + '</span>' : '') +
        '<span class="event-map-cta">Voir sur Maps</span></a>' : '') +
      '</div>';
  }

  // Données structurées schema.org/Event : les dates apparaissent dans Google.
  function jsonLd(list) {
    var events = list.map(function (p) {
      var start = p.date + (p.heure ? 'T' + p.heure + ':00' + offsetBruxelles(p.date) : '');
      var prix = p.prix && /\d/.test(p.prix) ? p.prix.replace(',', '.').match(/\d+(\.\d+)?/)[0] : null;
      var ev = {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: p.titre,
        startDate: start,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: {
          '@type': 'Place',
          name: p.salle.nom || 'Chez Macha',
          address: { '@type': 'PostalAddress', streetAddress: p.salle.rue || undefined, postalCode: p.salle.code_postal || undefined, addressLocality: p.salle.ville || undefined, addressCountry: p.salle.pays || 'BE' }
        },
        organizer: { '@type': 'Organization', name: 'Chez Macha', url: 'https://www.chezmacha.be' },
        url: 'https://www.chezmacha.be/tickets.html'
      };
      if (p.description) ev.description = p.description;
      if (p.affiche) ev.image = [p.affiche];
      if (p.line_up.length) ev.performer = p.line_up.map(function (a) { return { '@type': 'Person', name: a.nom }; });
      ev.offers = {
        '@type': 'Offer',
        url: 'https://www.chezmacha.be/tickets.html',
        priceCurrency: 'EUR',
        availability: p.complet ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock'
      };
      if (prix) ev.offers.price = prix;
      return ev;
    });
    if (!events.length) return;
    var s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(events);
    document.head.appendChild(s);
  }

  function vide() {
    box.innerHTML =
      '<div class="event-row featured" data-source="app"><div class="event-card" style="cursor:default;">' +
        '<div class="event-body">' +
          '<span class="event-title">Prochaines dates bientôt ! 🎤</span>' +
          '<div class="event-meta"><span>On prépare de nouveaux plateaux qui piquent. Sois le premier ou la première au courant : ' +
          '<a href="index.html#newsletter" style="color:var(--yellow);font-weight:700;">inscris-toi à la newsletter</a>.</span></div>' +
        '</div>' +
      '</div></div>';
  }

  fetch(API, { headers: { Accept: 'application/json' } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      var list = (data && data.plateaux) || [];
      if (!list.length) return vide();
      box.innerHTML = list.map(carte).join('');
      jsonLd(list);
    })
    .catch(function () { /* app injoignable : on laisse l'agenda écrit à la main tel quel */ });
})();
