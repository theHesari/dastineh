/* Option 1 drawings: the same five subjects as src/components/DoorArt and OccasionArt, in four hands —
   "now" (1.5 ink line, one accent), "a" (2px line, flat fills offset like a hand print), "b" (2.25px ink line, the side's
   colour and its tint) and "c" (2px line, one earth colour, ink hatching for shade). Proposed colours live in options.css. */
(function () {
  const c = { tq: "var(--seal)", tqT: "var(--seal-tint)", in: "var(--indigo)", inT: "var(--indigo-tint)", clay: "var(--clay)", saff: "var(--saffron)", cream: "var(--cream)", stone: "var(--stone)", ink: "var(--ink)" };
  const W = { now: 1.5, a: 2, b: 2.25, c: 2 };
  let uid = 0;

  const fill = (shape, col) => (col ? shape.replace("/>", ` style="fill:${col};stroke:none"/>`) : "");
  const line = (shape, col) => (col ? shape.replace("/>", ` style="stroke:${col}"/>`) : shape);
  const path = (d) => `<path d="${d}"/>`;

  // Each subject: fills [shape, {style: colour}], lines [shape, {style: colour}] (default ink), the shade for "c".
  const S = {
    jar: {
      fills: [
        [path("M53 26h14v9c0 5 15 11 15 33 0 19-10 32-22 32s-22-13-22-32c0-22 15-28 15-33z"), { a: c.clay, b: c.tqT, c: c.saff }],
        [path("M41 62c12 5 26 5 38 0l1.2 14c-13 5-27 5-40 0z"), { a: c.tq, b: c.tq }],
        ['<rect x="84" y="46" width="12" height="12" rx="1.5"/>', { a: c.tq, b: c.tq, c: c.clay }],
      ],
      lines: [
        [path("M50 26h20M53 26v9c0 5-15 11-15 33 0 19 10 32 22 32s22-13 22-32c0-22-15-28-15-33v-9")],
        [path("M41 62c12 5 26 5 38 0M40 76c13 5 27 5 40 0")], [path("M42 106h36")],
        [path("M80 40l8 8"), { now: c.tq }], ['<rect x="84" y="46" width="12" height="12" rx="1.5"/>', { now: c.tq }],
      ],
      shade: "M53 35C53 40 38 46 38 68C38 87 48 100 60 100C52 96 48 84 48 68C48 52 53 42 53 35Z",
    },
    pot: {
      fills: [
        [path("M26 92v12c0 4 15 7 34 7s34-3 34-7V92c0 4-15 7-34 7s-34-3-34-7z"), { a: c.in, b: c.in }],
        ['<ellipse cx="60" cy="92" rx="34" ry="7"/>', { b: c.inT }],
        [path("M45 46c-4 24 2 44 15 44s19-20 15-44z"), { a: c.clay, b: c.inT, c: c.clay }],
      ],
      lines: [
        [path("M45 46c-4 24 2 44 15 44s19-20 15-44")], ['<ellipse cx="60" cy="46" rx="15" ry="4"/>'],
        ['<ellipse cx="60" cy="92" rx="34" ry="7"/>'], [path("M26 92v12c0 4 15 7 34 7s34-3 34-7V92")],
        [path("M14 84c-3 5-3 11 0 16M106 84c3 5 3 11 0 16"), { now: c.in, a: c.in, b: c.in }],
      ],
      shade: "M45 46C41 70 47 90 60 90C53 86 51 70 53 46Z",
    },
    yalda: {
      fills: [
        [path("M60 30c-22 0-36 16-36 36s16 38 36 38 36-18 36-38-14-36-36-36z"), { a: c.clay, b: c.tqT, c: c.clay }],
        [path("M52 30l8-12 8 12z"), { a: c.clay, b: c.tqT, c: c.clay }],
      ],
      lines: [[path("M60 30c-22 0-36 16-36 36s16 38 36 38 36-18 36-38-14-36-36-36z")], [path("M52 30l8-12 8 12")]],
      seeds: [[50, 60], [62, 56], [70, 68], [56, 74], [64, 84], [48, 82]],
      shade: "M44 36C30 44 24 56 24 66C24 86 40 104 60 104C46 96 38 82 38 66C38 54 40 44 44 36Z",
    },
    nowruz: {
      fills: [
        [path("M32 92C30 72 34 54 38 42C44 52 48 48 52 38C57 50 61 46 66 40C70 50 75 48 80 42C85 58 88 76 88 92Z"), { a: c.tq, b: c.tqT }],
        [path("M26 92h68l-6 14H32z"), { a: c.clay, b: c.tqT, c: c.clay }],
      ],
      lines: [[path("M26 92h68l-6 14H32z")],
        ...[34, 44, 54, 64, 74, 84].map((x, i) => [path(`M${x} 92c${i % 2 ? 4 : -4}-18 ${i % 2 ? -2 : 2}-34 ${i % 2 ? 6 : -6}-52`)]),
        [path("M30 98h60"), { now: c.tq, a: c.cream, b: c.tq, c: c.saff }]],
      shade: "M72 92h22l-6 14H68z",
    },
    gift: {
      fills: [
        ['<rect x="28" y="50" width="64" height="52"/>', { a: c.clay, b: c.tqT, c: c.saff }],
        [path("M24 38h72v12H24z"), { a: c.tq, b: c.tq, c: c.saff }],
        ['<rect x="55" y="38" width="10" height="64"/>', { a: c.cream, c: c.clay }],
      ],
      lines: [['<rect x="28" y="50" width="64" height="52" rx="2"/>'], [path("M24 50h72v-12H24zM60 38v64")],
        [path("M60 38c-10-16-28-10-18 0M60 38c10-16 28-10 18 0"), { now: c.tq }]],
      shade: "M28 50h14v52H28z",
    },
  };

  // svg(subject, style, cls): one drawing. In "a" the colour layer sits 2.5 units off the line, as a misregistered print.
  const svg = (k, st, cls = "") => {
    const s = S[k];
    const id = `oh${++uid}`;
    const fills = s.fills.map(([sh, m]) => fill(sh, m[st])).join("");
    const hatch = st === "c" ? `<defs><pattern id="${id}" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v4.5" style="stroke:${c.ink};stroke-width:1.1"/></pattern></defs><path d="${s.shade}" style="fill:url(#${id});stroke:none"/>` : "";
    const seeds = (s.seeds || []).map(([x, y]) => {
      const dot = `<circle cx="${x}" cy="${y}" r="3"/>`;
      if (st === "now") return fill(dot, c.tq);
      if (st === "a") return dot.replace("/>", ` style="fill:${c.cream}"/>`);
      return fill(dot, st === "b" ? c.tq : c.saff);
    }).join("");
    const lines = s.lines.map(([sh, m = {}]) => line(sh, m[st])).join("");
    return `<svg class="oart ${cls}" viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round" style="stroke:${c.ink};stroke-width:${W[st]}">
      <g ${st === "a" ? 'transform="translate(-2.5 2.5)"' : ""}>${fills}</g>${hatch}${lines}${seeds}</svg>`;
  };

  window.DS.optionsArt = { svg, subjects: Object.keys(S) };
})();
