/* Inline SVG assets: brand marks (concept) and 1.5px line icons. */
(function () {
  const line = (d) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

  // Seal concept: a square stamp with «د» in square kufic (banna'i) on a 6-unit grid.
  const seal = (label) =>
    `<svg class="seal-mark" viewBox="0 0 48 48" role="img" aria-label="${label}">
      <rect x="3" y="3" width="42" height="42" rx="4" fill="none" stroke="currentColor" stroke-width="3"/>
      <rect x="28" y="12" width="7" height="24" fill="currentColor"/>
      <rect x="22" y="12" width="13" height="6" fill="currentColor"/>
      <rect x="13" y="30" width="22" height="6" fill="currentColor"/>
    </svg>`;

  // The signature's tail stroke, reused as a divider.
  const stroke = `<svg class="stroke" viewBox="0 0 120 14" fill="none" aria-hidden="true">
      <path d="M118 9C92 2 64 13 36 7 22 4 10 5 2 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`;

  window.DS = window.DS || {};
  window.DS.icons = {
    seal,
    stroke,
    search: line('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>'),
    cart: line('<path d="M3 4h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6"/><circle cx="9.5" cy="19.5" r="1"/><circle cx="17" cy="19.5" r="1"/>'),
    user: line('<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.2-3.5 4-5 7-5s5.8 1.5 7 5"/>'),
    image: line('<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 16l-5-5-8 8.5"/>'),
    // Verified handmade (F-13.R14): a rosette with a tick — deliberately not the logo.
    verified: line('<path d="M12 3l2.79 2.26 3.57.38.38 3.57L21 12l-2.26 2.79-.38 3.57-3.57.38L12 21l-2.79-2.26-3.57-.38-.38-3.57L3 12l2.26-2.79.38-3.57 3.57-.38z"/><path d="M8.8 12.2l2.2 2.2 4.4-4.6"/>'),
    check: line('<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.2l2.4 2.4 4.7-5"/>'),
    warn: line('<path d="M12 4l9 15.5H3z"/><path d="M12 10v4"/><path d="M12 17h.01"/>'),
    error: line('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5.5"/><path d="M12 16.2h.01"/>'),
    no: line('<circle cx="12" cy="12" r="8.5"/><path d="M8.8 8.8l6.4 6.4M15.2 8.8l-6.4 6.4"/>'),
    back: line('<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>'),
    down: line('<path d="M12 5v14"/><path d="M6 13l6 6 6-6"/>'),
    spark: line('<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="M12 8.5a3.5 3.5 0 0 0 3.5 3.5A3.5 3.5 0 0 0 12 15.5 3.5 3.5 0 0 0 8.5 12 3.5 3.5 0 0 0 12 8.5z"/>'),
    arrow: line('<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>'),
    // Placeholder drawings standing in for product photography.
    bowl: line('<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z"/><path d="M9 19.5h6"/><path d="M7 8c1.5-1 3-1 4.5 0s3 1 4.5 0"/>'),
    earring: line('<circle cx="12" cy="4.5" r="1.5"/><path d="M12 6v3"/><path d="M12 9l-4.5 6.5a4.5 4.5 0 0 0 9 0z"/>'),
    cloth: line('<rect x="4" y="5" width="16" height="14" rx="1"/><path d="M4 9h16M4 15h16M8 5v14M16 5v14"/>'),
    candle: line('<path d="M12 3c1.3 1.6 1.3 3 0 4-1.3-1-1.3-2.4 0-4z"/><rect x="9" y="8.5" width="6" height="9" rx="1"/><path d="M5.5 20.5h13"/>'),
  };
})();
