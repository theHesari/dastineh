/* The drawings, in the owner's pick «دو رنگِ هر سمت» (spec/DESIGN-SYSTEM.md §10, chosen 2026-12-28 over «چاپ دستی»):
   2.25px ink lines over flat fills in the side's two colours — turquoise (--seal) and its tint for buyers, indigo and
   its tint for artists. The fills sit exactly under the lines. This is the one source for src/components/DoorArt and
   OccasionArt: copy the bodies as they are. Subjects: jar (buyer door), pot (artist door), yalda, nowruz, gift
   (occasions, buyer side). A drawing counts as one of the screen's accent moments (§1). Sizes: 112px on the doors,
   56% of the cream frame on an occasion tile, 160px (96px phone) on an occasion page. */
(function () {
  const fill = (c) => `style="fill:var(--${c});stroke:none"`;

  // Each subject: the colour layer, then the ink lines on top (and any detail drawn over the lines).
  const ART = {
    jar: {
      fills: `<path d="M53 26h14v9c0 5 15 11 15 33 0 19-10 32-22 32s-22-13-22-32c0-22 15-28 15-33z" ${fill("seal-tint")}/>
        <path d="M41 62c12 5 26 5 38 0l1.2 14c-13 5-27 5-40 0z" ${fill("seal")}/>
        <rect x="84" y="46" width="12" height="12" rx="1.5" ${fill("seal")}/>`,
      lines: `<path d="M50 26h20M53 26v9c0 5-15 11-15 33 0 19 10 32 22 32s22-13 22-32c0-22-15-28-15-33v-9"/>
        <path d="M41 62c12 5 26 5 38 0M40 76c13 5 27 5 40 0"/><path d="M42 106h36"/>
        <path d="M80 40l8 8"/><rect x="84" y="46" width="12" height="12" rx="1.5"/>`,
    },
    pot: {
      fills: `<path d="M26 92v12c0 4 15 7 34 7s34-3 34-7V92c0 4-15 7-34 7s-34-3-34-7z" ${fill("indigo")}/>
        <ellipse cx="60" cy="92" rx="34" ry="7" ${fill("indigo-tint")}/>
        <path d="M45 46c-4 24 2 44 15 44s19-20 15-44z" ${fill("indigo-tint")}/>`,
      lines: `<path d="M45 46c-4 24 2 44 15 44s19-20 15-44"/><ellipse cx="60" cy="46" rx="15" ry="4"/>
        <ellipse cx="60" cy="92" rx="34" ry="7"/><path d="M26 92v12c0 4 15 7 34 7s34-3 34-7V92"/>
        <path d="M14 84c-3 5-3 11 0 16M106 84c3 5 3 11 0 16" style="stroke:var(--indigo)"/>`,
    },
    yalda: {
      fills: `<path d="M60 30c-22 0-36 16-36 36s16 38 36 38 36-18 36-38-14-36-36-36z" ${fill("seal-tint")}/>
        <path d="M52 30l8-12 8 12z" ${fill("seal-tint")}/>`,
      lines: `<path d="M60 30c-22 0-36 16-36 36s16 38 36 38 36-18 36-38-14-36-36-36z"/><path d="M52 30l8-12 8 12"/>
        ${[[50, 60], [62, 56], [70, 68], [56, 74], [64, 84], [48, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" ${fill("seal")}/>`).join("")}`,
    },
    nowruz: {
      fills: `<path d="M32 92C30 72 34 54 38 42C44 52 48 48 52 38C57 50 61 46 66 40C70 50 75 48 80 42C85 58 88 76 88 92Z" ${fill("seal-tint")}/>
        <path d="M26 92h68l-6 14H32z" ${fill("seal-tint")}/>`,
      lines: `<path d="M26 92h68l-6 14H32z"/>
        <path d="M34 92c-4-18 2-34-6-52"/><path d="M44 92c4-18-2-34 6-52"/><path d="M54 92c-4-18 2-34-6-52"/>
        <path d="M64 92c4-18-2-34 6-52"/><path d="M74 92c-4-18 2-34-6-52"/><path d="M84 92c4-18-2-34 6-52"/>
        <path d="M30 98h60" style="stroke:var(--seal)"/>`,
    },
    gift: {
      fills: `<rect x="28" y="50" width="64" height="52" ${fill("seal-tint")}/><path d="M24 38h72v12H24z" ${fill("seal")}/>`,
      lines: `<rect x="28" y="50" width="64" height="52" rx="2"/><path d="M24 50h72v-12H24zM60 38v64"/>
        <path d="M60 38c-10-16-28-10-18 0M60 38c10-16 28-10 18 0"/>`,
    },
  };

  // svg(subject, cls): the whole drawing, decorative (aria-hidden), sized by its class.
  const svg = (k, cls = "") => `<svg class="art ${cls}" viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--ink);stroke-width:2.25">
    ${ART[k].fills}${ART[k].lines}</svg>`;

  window.DS.art = { svg, subjects: Object.keys(ART) };
})();
