/* Scrolling product row (src/components/ProductRail) and the scroll box (long lists in «حساب من»).
   Used on /shop sections, «از همین هنرمند», the artist page and the artist's works in «حساب من». */
(function () {
  const { icons: I, copy: C, v2: P } = window.DS;
  const R = C.v2.rail;
  let n = 0;

  // A section whose content is one row that scrolls sideways. The arrows sit at the head's end (mouse only); the row is a
  // labelled region, and every card is a link, so Tab walks the row and the browser brings each card into view.
  const rowSection = ([title, lead], items, { more = "" } = {}) => {
    const id = `rail-${++n}`;
    return `
    <section class="wrap rs">
      <div class="rs__head">
        <div class="rs__title"><h2 class="t-title" id="${id}-h">${title}</h2>${lead ? `<p class="t-body quiet">${lead}</p>` : ""}</div>
        <div class="rs__ctrl">${more ? `<a class="b b--txt" href="#">${more}${I.arrow}</a>` : ""}
          <span class="rs__arrows">
            <button type="button" class="rs__btn" data-rail="prev" aria-controls="${id}" aria-label="${R.prev}" disabled>${I.back}</button>
            <button type="button" class="rs__btn" data-rail="next" aria-controls="${id}" aria-label="${R.next}">${I.arrow}</button>
          </span></div>
      </div>
      <div class="rail" id="${id}" role="region" aria-labelledby="${id}-h">${items}</div>
    </section>`;
  };

  // A box at most 480px tall that scrolls inside itself; head = the column head that stays on top while it scrolls.
  // It takes Tab focus (its rows are not links) so the arrow keys can scroll it.
  const scrollBox = (label, head, body) => `<div class="sbox" role="region" aria-label="${label}" tabindex="0">${head}${body}</div>`;

  // Behaviour: an arrow moves the row by the cards that are fully in view, so the cut-off card becomes the first one.
  // At either end its arrow is disabled; a row that fits drops both. Smooth scrolling shows where the cards went;
  // with reduced motion it jumps.
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const state = (rail) => {
    const sec = rail.closest(".rs");
    if (!sec) return;
    const max = rail.scrollWidth - rail.clientWidth, x = Math.abs(rail.scrollLeft);
    sec.querySelector('[data-rail="prev"]').disabled = x < 2;
    sec.querySelector('[data-rail="next"]').disabled = x > max - 2;
    sec.toggleAttribute("data-fits", max < 2);
  };
  const refresh = () => document.querySelectorAll(".rail").forEach(state);

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-rail]");
    if (!b) return;
    const rail = document.getElementById(b.getAttribute("aria-controls"));
    const card = rail?.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    const w = card.getBoundingClientRect().width + gap;
    const step = w * Math.max(1, Math.floor((rail.clientWidth + gap) / w));
    const rtl = getComputedStyle(rail).direction === "rtl" ? -1 : 1;
    rail.scrollBy({ left: (b.dataset.rail === "next" ? 1 : -1) * rtl * step, behavior: reduce.matches ? "auto" : "smooth" });
  });
  document.addEventListener("scroll", (e) => { if (e.target.classList?.contains("rail")) state(e.target); }, true);
  window.addEventListener("load", refresh);
  window.addEventListener("resize", refresh);

  Object.assign(P, { rowSection, scrollBox, railRefresh: refresh });
})();
