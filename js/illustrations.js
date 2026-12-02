/* =====================================================================
   Hand-drawn line illustrations (inline SVG, generated in JS).
   - Paths with class "ink" draw themselves when scrolled into view.
   - "wash" is the watercolour-ish colour splash behind each drawing
     (it uses the --accent colour of its card).
   To add your own: write a new function in ART returning an <svg> string,
   then use its key as `art:` in config.js.
   ===================================================================== */
(function () {
  const f = (n) => Math.round(n * 10) / 10;

  // Organic blob for the colour wash
  function blob(cx, cy, r, seed = 0) {
    const j = [1, 0.9, 1.08, 0.94, 1.05, 0.87, 1.1, 0.95, 1.02, 0.9];
    const n = 9, pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + seed;
      const k = j[(i + seed * 3) % j.length | 0];
      pts.push([cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k * 0.92]);
    }
    let d = "";
    for (let i = 0; i < n; i++) {
      const p = pts[i], q = pts[(i + 1) % n];
      const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      d += (i === 0 ? `M${f(m[0])} ${f(m[1])}` : "") + ` Q${f(q[0])} ${f(q[1])} ${f((q[0] + pts[(i + 2) % n][0]) / 2)} ${f((q[1] + pts[(i + 2) % n][1]) / 2)}`;
    }
    return `<path class="wash" d="${d}Z"/>`;
  }

  function leaf(x, y, len, w, ang) {
    return `<g transform="translate(${x} ${y}) rotate(${ang})">
      <path class="ink" d="M0 0 Q${len / 2} ${-w} ${len} 0 Q${len / 2} ${w} 0 0Z"/>
      <path class="ink thin" d="M3 0 L${len - 4} 0"/></g>`;
  }

  // Scalloped marigold
  function marigold(cx, cy, r, n = 12) {
    const ring = (rr, nn) => {
      let d = "";
      for (let i = 0; i <= nn; i++) {
        const a = (i / nn) * Math.PI * 2;
        const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
        d += i === 0 ? `M${f(x)} ${f(y)}` : ` A${f(rr * Math.sin(Math.PI / nn) * 1.25)} ${f(rr * Math.sin(Math.PI / nn) * 1.25)} 0 0 1 ${f(x)} ${f(y)}`;
      }
      return `<path class="ink" d="${d}"/>`;
    };
    return ring(r, n) + ring(r * 0.6, Math.max(7, n - 4)) + `<circle class="dot" cx="${cx}" cy="${cy}" r="${f(r * 0.18)}"/>`;
  }

  function rose(cx, cy, r) {
    const s = r / 14;
    return `<circle class="ink" cx="${cx}" cy="${cy}" r="${r}"/>
      <path class="ink thin" d="M${cx} ${cy} m-${f(3 * s)} 0 a${f(3 * s)} ${f(3 * s)} 0 1 1 ${f(6 * s)} 0 a${f(6 * s)} ${f(6 * s)} 0 1 1 -${f(12 * s)} 0 a${f(9 * s)} ${f(9 * s)} 0 1 1 ${f(18 * s)} 0"/>`;
  }

  function heart(cx, cy, s, cls = "ink") {
    return `<path class="${cls}" d="M${cx} ${cy + 6 * s} C${cx - 10 * s} ${cy - 1 * s} ${cx - 6 * s} ${cy - 8 * s} ${cx} ${cy - 3 * s} C${cx + 6 * s} ${cy - 8 * s} ${cx + 10 * s} ${cy - 1 * s} ${cx} ${cy + 6 * s}Z"/>`;
  }

  const svg = (vb, inner, cls = "") =>
    `<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false"><g class="sketch">${inner}</g></svg>`;

  const dove = `
    <path class="ink" d="M4 40 Q20 36 30 40 Q44 46 60 38 Q66 30 74 30 Q82 30 84 36 L92 38 L84 41 Q80 50 66 54 Q44 62 22 52 Q12 48 4 40Z"/>
    <path class="ink thin" d="M8 42 L-4 35 L2 44 L-4 52 L12 47"/>
    <g class="wing"><path class="ink" d="M34 44 Q28 14 50 3 Q52 22 64 30 Q58 41 46 45Z"/>
    <path class="ink thin" d="M42 40 Q38 24 48 12 M50 40 Q50 28 56 22"/></g>
    <circle class="dot" cx="77" cy="35" r="1.6"/>`;

  const ART = {
    doves: () => svg("0 0 320 130", `
      <g transform="translate(46 22)">${dove}</g>
      <g transform="translate(274 22) scale(-1 1)">${dove}</g>
      <path class="ink" d="M138 60 Q160 96 182 60"/>
      <path class="ink thin" d="M138 60 q-8 10 -4 26 M182 60 q8 10 4 26"/>
      <g class="beat">${heart(160, 84, 1.3, "ink fill-accent")}</g>
      <path class="ink thin" d="M110 108 l4 -6 M210 108 l-4 -6 M160 116 v-6"/>`, "doves"),

    haldi: () => svg("0 0 200 200", `
      ${blob(100, 112, 70, 1)}
      ${leaf(46, 82, 38, 10, -165)}${leaf(100, 52, 32, 8, -25)}${leaf(36, 64, 30, 8, -120)}
      <ellipse class="ink" cx="100" cy="110" rx="58" ry="12"/>
      <path class="ink" d="M42 110 Q46 162 100 164 Q154 162 158 110"/>
      <path class="ink" d="M78 162 Q77 172 70 176 L130 176 Q123 172 122 162"/>
      <path class="ink" d="M52 108 Q64 88 82 94 Q96 80 112 92 Q132 86 148 108"/>
      <path class="ink thin" d="M58 132 l8 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7"/>
      <path class="ink" d="M122 98 L168 54"/><ellipse class="ink" cx="172" cy="49" rx="6" ry="10" transform="rotate(45 172 49)"/>
      ${marigold(54, 70, 17)}${marigold(88, 52, 13, 10)}
      <circle class="dot" cx="150" cy="150" r="2"/><circle class="dot" cx="162" cy="138" r="1.4"/><circle class="dot" cx="40" cy="146" r="1.6"/>`),

    mehendi: () => svg("0 0 200 200", `
      ${blob(98, 106, 70, 2)}
      <path class="ink" d="M46 166 L118 62 Q130 64 136 80 Z"/>
      <path class="ink" d="M118 62 Q124 50 136 52 Q139 66 136 80"/>
      <path class="ink thin" d="M136 52 Q142 42 152 44"/>
      <path class="ink thin" d="M82 115 L91 122 M100 89 L114 100"/>
      <circle class="dot" cx="38" cy="176" r="2.2"/><circle class="dot" cx="32" cy="184" r="1.7"/><circle class="dot" cx="28" cy="191" r="1.2"/>
      <path class="ink" d="M150 174 C122 172 118 136 140 124 C158 114 178 128 173 147 C170 157 160 161 153 155 C147 150 149 142 155 142"/>
      <path class="ink thin" d="M149 164 C131 161 129 140 143 132 C155 126 166 134 164 145"/>
      <circle class="dot" cx="182" cy="140" r="1.5"/><circle class="dot" cx="180" cy="156" r="1.5"/><circle class="dot" cx="172" cy="170" r="1.5"/><circle class="dot" cx="130" cy="122" r="1.5"/>
      <circle class="ink" cx="54" cy="58" r="7"/>
      ${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse class="ink thin" cx="${f(54 + 16 * Math.cos(a * Math.PI / 180))}" cy="${f(58 + 16 * Math.sin(a * Math.PI / 180))}" rx="7" ry="3.2" transform="rotate(${a} ${f(54 + 16 * Math.cos(a * Math.PI / 180))} ${f(58 + 16 * Math.sin(a * Math.PI / 180))})"/>`).join("")}
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<circle class="dot" cx="${f(54 + 28 * Math.cos(i * Math.PI / 6))}" cy="${f(58 + 28 * Math.sin(i * Math.PI / 6))}" r="1.3"/>`).join("")}
      ${leaf(150, 96, 26, 7, -70)}`),

    sangeet: () => {
      let zig = "M54 " + f(82 - 24 * (6 / 104) * (98 / 104));
      for (let i = 0, x = 56; x <= 146; x += 10, i++) {
        const t = (x - 48) / 104;
        const y = i % 2 === 0 ? 82 - 24 * t * (1 - t) + 2 : 142 + 24 * t * (1 - t) - 2;
        zig += ` L${f(x)} ${f(y)}`;
      }
      return svg("0 0 200 200", `
        ${blob(100, 112, 68, 3)}
        <path class="ink thin" d="M48 84 Q100 22 152 84"/>
        <ellipse class="ink" cx="48" cy="112" rx="12" ry="30"/>
        <path class="ink" d="M48 82 Q100 70 152 82 M48 142 Q100 154 152 142 M152 82 Q164 112 152 142"/>
        <path class="ink thin" d="${zig}"/>
        <ellipse class="ink thin" cx="48" cy="112" rx="5" ry="13"/>
        <g class="bob"><ellipse class="dot" cx="152" cy="40" rx="7" ry="5" transform="rotate(-20 152 40)"/>
        <path class="ink" d="M158 38 L158 12 Q168 18 166 30"/></g>
        <g class="bob delay"><ellipse class="dot" cx="30" cy="52" rx="6" ry="4.4" transform="rotate(-20 30 52)"/><ellipse class="dot" cx="54" cy="46" rx="6" ry="4.4" transform="rotate(-20 54 46)"/>
        <path class="ink" d="M35 50 L35 24 L59 18 L59 44"/><path class="ink" d="M35 30 L59 24"/></g>
        <path class="ink thin" d="M100 176 q4 -6 8 0 q4 6 8 0 M74 182 q4 -6 8 0"/>`);
    },

    marathi: () => svg("0 0 200 200", `
      ${blob(100, 120, 68, 4)}
      ${leaf(76, 76, 42, 10, -168)}${leaf(82, 70, 42, 10, -132)}${leaf(118, 70, 42, 10, -48)}${leaf(124, 76, 42, 10, -12)}
      <ellipse class="ink" cx="100" cy="52" rx="18" ry="22"/>
      <path class="ink thin" d="M100 30 Q95 20 88 16 M100 30 Q105 18 113 15 M100 30 L100 12 M92 44 Q96 56 92 68 M108 44 Q104 56 108 68"/>
      <ellipse class="ink" cx="100" cy="78" rx="30" ry="6"/>
      <path class="ink" d="M74 80 L76 92 Q36 116 52 150 Q64 172 100 172 Q136 172 148 150 Q164 116 124 92 L126 80"/>
      <path class="ink thin" d="M52 128 Q100 144 148 128 M56 140 Q100 156 144 140"/>
      <circle class="ink" cx="100" cy="114" r="9"/><circle class="dot accent" cx="100" cy="114" r="4.5"/>
      ${[64, 76, 88, 112, 124, 136].map(x => `<circle class="dot" cx="${x}" cy="${f(x < 100 ? 110 + (100 - x) * 0.05 : 110 + (x - 100) * 0.05)}" r="1.5"/>`).join("")}
      <path class="ink thin" d="M30 176 q6 -8 12 0 M158 176 q6 -8 12 0"/>`),

    bengali: () => svg("0 0 200 200", `
      ${blob(96, 112, 70, 5)}
      <path class="ink" d="M76 24 Q68 70 44 156 Q76 172 108 156 Q84 70 76 24Z"/>
      <circle class="ink" cx="76" cy="17" r="5"/>
      <path class="ink thin" d="M76 12 L76 4 M70 14 L66 8 M82 14 L86 8"/>
      <path class="ink" d="M64 78 Q76 85 88 78 M54 116 Q76 127 98 116"/>
      <path class="ink thin" d="M58 98 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6"/>
      <path class="ink thin" d="M56 122 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0"/>
      <path class="ink thin" d="M70 54 Q76 50 82 54 M68 62 Q76 58 84 62"/>
      <circle class="dot" cx="76" cy="140" r="2"/><circle class="dot" cx="64" cy="142" r="1.5"/><circle class="dot" cx="88" cy="142" r="1.5"/>
      <g transform="rotate(16 150 140) translate(14 -10)">
        <path class="ink" d="M150 170 C126 150 116 120 128 104 C136 94 148 98 150 108 C152 98 164 94 172 104 C184 120 174 150 150 170Z"/>
      </g>
      <path class="ink fill-paper" d="M150 172 C126 152 116 122 128 106 C136 96 148 100 150 110 C152 100 164 96 172 106 C184 122 174 152 150 172Z"/>
      <path class="ink thin" d="M150 110 L150 166 M150 126 Q140 120 132 118 M150 126 Q160 120 168 118 M150 144 Q141 140 135 136 M150 144 Q159 140 165 136"/>
      <path class="ink thin" d="M150 172 L152 182"/>`),

    reception: () => svg("0 0 200 200", `
      ${blob(100, 112, 66, 6)}
      <g transform="rotate(-14 80 160)">
        <path class="ink" d="M67 42 L93 42 Q95 94 80 106 Q65 94 67 42Z"/>
        <path class="ink thin" d="M68 62 Q80 66 92 62"/>
        <circle class="bubble" cx="76" cy="90" r="1.8"/><circle class="bubble d2" cx="84" cy="96" r="1.4"/><circle class="bubble d3" cx="80" cy="84" r="1.2"/>
        <path class="ink" d="M80 106 L80 152 M66 155 Q80 148 94 155"/>
      </g>
      <g transform="rotate(14 120 160)">
        <path class="ink" d="M107 42 L133 42 Q135 94 120 106 Q105 94 107 42Z"/>
        <path class="ink thin" d="M108 62 Q120 66 132 62"/>
        <circle class="bubble d2" cx="116" cy="92" r="1.6"/><circle class="bubble" cx="124" cy="86" r="1.3"/><circle class="bubble d3" cx="120" cy="98" r="1.6"/>
        <path class="ink" d="M120 106 L120 152 M106 155 Q120 148 134 155"/>
      </g>
      <g class="twinkle"><path class="ink fill-accent" d="M100 10 Q102 24 114 26 Q102 28 100 42 Q98 28 86 26 Q98 24 100 10Z"/></g>
      <path class="ink thin" d="M72 20 l-8 -6 M128 20 l8 -6 M66 34 l-10 0 M134 34 l10 0"/>
      <path class="ink thin" d="M86 176 Q100 168 114 176 M100 172 q-10 -10 -16 -2 q4 8 16 2 q10 -10 16 -2 q-4 8 -16 2"/>`),

    /* Mandap with mango-leaf toran, marigold strings and a kalash */
    mandap: () => svg("0 0 200 200", `
      ${blob(100, 118, 70, 8)}
      <path class="ink thin" d="M58 66 L58 162 M142 66 L142 162"/>
      <path class="ink" d="M40 72 L40 178 M160 72 L160 178"/>
      <path class="ink fill-paper" d="M28 74 Q100 18 172 74 Z"/>
      <path class="ink thin" d="M52 74 Q100 36 148 74 M100 26 L100 74"/>
      <path class="ink" d="M100 28 L100 14"/><circle class="dot accent" cx="100" cy="11" r="3.4"/>
      ${[48, 64, 80, 96, 112, 128, 144].map((x) => leaf(x, 77, 14, 4, 90)).join("")}
      ${[96, 116, 136, 156].map((y) => `<circle class="dot accent" cx="40" cy="${y}" r="3"/><circle class="dot accent" cx="160" cy="${y}" r="3"/>`).join("")}
      <path class="ink" d="M86 152 Q76 168 90 176 L110 176 Q124 168 114 152 Z"/>
      <ellipse class="ink" cx="100" cy="152" rx="16" ry="3.5"/>
      <ellipse class="ink" cx="100" cy="140" rx="8" ry="9"/>
      ${leaf(93, 148, 15, 4, -155)}${leaf(107, 148, 15, 4, -25)}
      <path class="ink thin" d="M90 164 Q100 168 110 164"/>
      <path class="ink thin" d="M22 180 Q100 188 178 180"/>`),

    /* Agni kund with flames, gathbandhan knot above */
    phere: () => svg("0 0 200 200", `
      ${blob(100, 116, 70, 9)}
      <path class="ink" d="M24 58 Q60 38 92 50 M176 58 Q140 38 108 50"/>
      <path class="ink fill-accent" d="M92 50 Q100 38 108 50 Q100 62 92 50Z"/>
      <path class="ink thin" d="M96 55 L88 72 M104 55 L112 72"/>
      <path class="ink fill-accent" d="M100 148 C80 142 80 118 92 104 C92 116 98 118 100 110 C102 96 96 86 104 76 C108 94 122 102 118 124 C122 120 124 114 124 110 C134 124 124 146 100 148Z"/>
      <path class="ink thin fill-paper" d="M100 146 C91 142 91 130 97 123 C99 131 105 129 104 121 C112 129 110 143 100 146Z"/>
      <path class="ink fill-paper" d="M54 150 L146 150 L136 178 L64 178 Z"/>
      <path class="ink thin" d="M58 160 L142 160 M62 170 L138 170"/>
      <circle class="dot" cx="80" cy="96" r="1.6"/><circle class="dot" cx="126" cy="90" r="1.4"/><circle class="dot" cx="132" cy="104" r="1.2"/>
      <circle class="dot" cx="36" cy="150" r="1.6"/><circle class="dot" cx="44" cy="164" r="1.3"/><circle class="dot" cx="160" cy="146" r="1.5"/><circle class="dot" cx="168" cy="162" r="1.3"/>`),

    /* Fauji touch: army beret with badge, dog tags and a heart */
    fauji: () => {
      const star = (cx, cy, r) => {
        let d = "";
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r;
          d += (i ? " L" : "M") + f(cx + Math.cos(a) * rr) + " " + f(cy + Math.sin(a) * rr);
        }
        return `<path class="ink thin fill-accent" d="${d}Z"/>`;
      };
      return svg("0 0 200 180", `
        <g style="--accent:#B8892E">${blob(100, 96, 70, 10)}</g>
        <g style="--accent:#6B7A3A">
          <path class="ink fill-accent" d="M40 98 Q34 60 84 50 Q140 40 166 70 Q178 88 156 94 Q110 106 60 108 Q44 108 40 98Z"/>
          <path class="ink thin" d="M70 58 Q110 52 150 70"/>
          <path class="ink fill-accent" style="--accent:#3E4A1E" d="M42 100 Q100 116 158 96 L160 106 Q100 126 44 112 Z"/>
        </g>
        <g style="--accent:#B8892E">
          <circle class="ink fill-paper" cx="74" cy="82" r="12"/>${star(74, 82, 8)}
        </g>
        <path class="ink thin" d="M96 118 Q92 140 84 148 M104 118 Q110 140 120 146"/>
        <rect class="ink fill-paper" x="74" y="146" width="18" height="26" rx="6" transform="rotate(-8 83 159)"/>
        <rect class="ink fill-paper" x="112" y="144" width="18" height="26" rx="6" transform="rotate(10 121 157)"/>
        <path class="ink thin" d="M79 156 l9 -1 M80 162 l7 -1 M116 154 l8 2 M115 160 l7 1"/>
        <g class="beat" style="--accent:#C62F2F">${heart(160, 36, 1.5, "ink fill-accent")}</g>
        <path class="ink thin" d="M140 28 l-8 -6 M146 18 l-4 -8 M178 24 l8 -6"/>`);
    },

    /* Chibi couple: Shival (beard, safa, sherwani + army brooch) & Mansi (red lehenga) */
    couple: () => {
      const INK = "#1d1a16", SK1 = "#D99C72", SK2 = "#EDB48E", HAIR = "#1d1a16",
        GOLD = "#E2AE3C", RED = "#C62F2F", IVORY = "#F5E9CF";
      const P = (d, fill, w = 2.2) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
      const L = (d, col = INK, w = 2) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
      const E = (cx, cy, rx, ry, fill, stroke = true) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"${stroke ? ` stroke="${INK}" stroke-width="2.2"` : ""}/>`;
      const eye = (x, y, rx, ry) => E(x, y, rx, ry, "#2a1a12", false) +
        `<circle cx="${x + 2}" cy="${y - 3.5}" r="2.6" fill="#fff"/><circle cx="${x - 2}" cy="${y + 3}" r="1.2" fill="#fff"/>`;
      return svg("0 0 300 300", `
        ${blob(150, 160, 118, 3)}
        <ellipse cx="150" cy="287" rx="122" ry="8" fill="${INK}" opacity=".08"/>

        <!-- Mansi: hair behind, lehenga, dupatta, right arm -->
        ${P("M154 118 Q152 62 200 58 Q248 62 246 118 Q258 168 250 208 L150 208 Q142 168 154 118Z", HAIR)}
        <rect x="192" y="156" width="16" height="18" fill="${SK2}"/>
        ${P("M168 194 Q200 188 232 194 L264 276 Q200 292 136 276 Z", RED)}
        ${L("M140 268 Q200 284 260 268", GOLD, 5)}
        ${[[170, 230], [200, 246], [230, 230], [186, 262], [216, 262], [158, 254], [244, 254]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${GOLD}"/>`).join("")}
        ${P("M170 172 Q200 164 230 172 L234 198 Q200 192 166 198 Z", RED)}
        ${L("M184 170 Q200 186 216 170", GOLD, 3)}
        ${P("M222 172 Q246 196 240 224 L230 224 Q232 204 216 188Z", RED)}
        ${E(235, 229, 7, 7, SK2)}
        ${L("M229 218 L241 218", GOLD, 3)}
        ${P("M176 170 Q196 206 246 232 L252 222 Q212 198 192 166Z", "#F0B93B")}

        <!-- Mansi: face -->
        ${E(200, 120, 44, 46, SK2)}
        ${P("M156 114 Q160 70 200 68 Q240 70 244 114 Q232 86 200 84 Q168 86 156 114Z", HAIR, 2)}
        ${L("M200 68 L200 90", GOLD, 2.5)}
        <circle cx="200" cy="95" r="4.5" fill="${RED}" stroke="${GOLD}" stroke-width="2"/>
        <circle cx="200" cy="108" r="2.4" fill="${RED}"/>
        ${L("M174 109 Q184 103 194 107", HAIR, 2.6)}${L("M206 107 Q216 103 226 109", HAIR, 2.6)}
        ${eye(184, 124, 7.5, 9.5)}${eye(216, 124, 7.5, 9.5)}
        ${L("M176 118 l-4 -3 M224 118 l4 -3", HAIR, 2)}
        <ellipse cx="171" cy="139" rx="7" ry="4" fill="#F08A8A" opacity=".55"/><ellipse cx="229" cy="139" rx="7" ry="4" fill="#F08A8A" opacity=".55"/>
        ${P("M187 142 Q200 160 213 142 Z", "#9A2E2E", 2)}
        ${L("M190 143.5 L210 143.5", "#fff", 3)}
        ${P("M151 150 Q157 140 163 150Z", GOLD, 1.6)}${P("M237 150 Q243 140 249 150Z", GOLD, 1.6)}
        <circle cx="157" cy="153" r="2" fill="${GOLD}"/><circle cx="243" cy="153" r="2" fill="${GOLD}"/>

        <!-- Shival: safa tail, sherwani, legs -->
        ${L("M150 100 Q172 114 160 146", "#B8361F", 9)}
        ${P("M84 248 L84 276 L100 276 L102 248 Z", "#F9F2E2")}${P("M108 248 L110 276 L126 276 L126 248Z", "#F9F2E2")}
        ${E(90, 280, 13, 5, "#B8892E")}${E(121, 280, 13, 5, "#B8892E")}
        ${P("M62 252 L70 186 Q76 170 105 168 Q134 170 140 186 L148 252 Z", IVORY)}
        ${L("M105 184 L105 250", "#C9B48A", 1.6)}
        ${[194, 208, 222, 236].map((y) => `<circle cx="105" cy="${y}" r="2.4" fill="${GOLD}"/>`).join("")}
        ${L("M95 170 L105 184 L115 170", INK, 2)}
        <rect x="118" y="190" width="16" height="10" rx="2" fill="#5B6B2F" stroke="${INK}" stroke-width="1.6"/>
        <circle cx="126" cy="195" r="2.6" fill="${GOLD}"/>
        ${P("M70 186 Q50 210 56 238 L68 240 Q66 214 80 198 Z", IVORY)}
        ${E(62, 243, 7, 7, SK1)}

        <!-- Shival: face, beard, safa -->
        ${E(58, 120, 8, 10, SK1)}${E(152, 120, 8, 10, SK1)}
        ${E(105, 118, 46, 48, SK1)}
        ${P("M60 112 Q62 100 70 98 L72 118 Q66 116 60 112Z", HAIR, 1.6)}${P("M150 112 Q148 100 140 98 L138 118 Q144 116 150 112Z", HAIR, 1.6)}
        ${P("M62 124 Q64 170 105 174 Q146 170 148 124 Q142 142 126 144 Q105 134 84 144 Q68 142 62 124Z", HAIR, 1.8)}
        ${P("M93 147 Q105 158 117 147 Q105 151 93 147Z", "#fff", 1.6)}
        ${L("M76 101 Q87 94 97 100", HAIR, 4.5)}${L("M113 100 Q123 94 134 101", HAIR, 4.5)}
        ${eye(87, 116, 7, 9)}${eye(123, 116, 7, 9)}
        <ellipse cx="76" cy="127" rx="6" ry="3.5" fill="#F08A8A" opacity=".5"/><ellipse cx="134" cy="127" rx="6" ry="3.5" fill="#F08A8A" opacity=".5"/>
        ${L("M103 124 Q105 130 108 127", INK, 1.8)}
        ${P("M54 106 Q48 54 105 48 Q162 54 156 106 Q132 90 105 92 Q78 90 54 106Z", "#D9482B")}
        ${L("M60 94 Q105 68 150 94", "#9E2F18", 2)}${L("M68 76 Q105 58 142 76", "#9E2F18", 2)}
        ${P("M104 66 Q94 38 112 26 Q107 46 110 64Z", IVORY, 1.6)}
        <circle cx="105" cy="72" r="6.5" fill="${GOLD}" stroke="${INK}" stroke-width="1.8"/><circle cx="105" cy="72" r="2.2" fill="${RED}"/>

        <!-- holding hands -->
        ${P("M140 186 Q160 204 170 222 L160 230 Q150 214 134 202Z", IVORY)}
        ${P("M178 174 Q160 198 168 222 L178 222 Q176 202 186 188Z", RED)}
        ${L("M166 216 L178 216", GOLD, 3)}
        ${E(172, 228, 8, 7, SK2)}${E(164, 229, 7, 7, SK1)}

        <g style="--accent:${RED}">
          <g class="beat">${heart(150, 34, 1.5, "ink fill-accent")}</g>
          ${heart(266, 62, 0.9, "ink fill-accent")}${heart(36, 70, 0.9, "ink fill-accent")}
        </g>
        ${L("M132 24 l-6 -6 M168 24 l6 -6", INK, 1.6)}`, "couple-art");
    },

    bouquet: () => svg("0 0 200 220", `
      ${blob(100, 122, 74, 7)}
      <path class="ink" d="M100 140 Q96 110 80 80 M100 140 Q100 100 104 64 M100 140 Q108 112 130 88 M100 140 Q88 118 60 108 M100 140 Q116 122 146 116"/>
      ${leaf(92, 112, 22, 6, -150)}${leaf(106, 104, 22, 6, -30)}${leaf(97, 92, 20, 5, -110)}${leaf(118, 116, 22, 6, -10)}
      ${rose(80, 78, 14)}${rose(104, 60, 15)}${rose(131, 86, 13)}
      ${marigold(58, 106, 11, 10)}${marigold(148, 114, 10, 9)}
      <path class="ink fill-paper" d="M74 202 Q60 172 78 142 L122 142 Q140 172 126 202 Z"/>
      <ellipse class="ink" cx="100" cy="142" rx="22" ry="5"/>
      <path class="ink thin" d="M70 172 Q100 182 130 172"/>
      <path class="ink" d="M100 156 q-16 -12 -20 0 q4 10 20 0 q16 -12 20 0 q-4 10 -20 0 M100 156 l-8 16 M100 156 l8 16"/>
      <circle class="dot" cx="40" cy="70" r="1.5"/><circle class="dot" cx="162" cy="70" r="1.5"/><circle class="dot" cx="150" cy="44" r="1.2"/>`),

    divider: () => svg("0 0 260 40", `
      <path class="ink thin" d="M8 22 Q40 8 72 22 T118 20"/>
      ${heart(130, 20, 1, "ink fill-accent")}
      <path class="ink thin" d="M142 20 Q170 8 200 22 T252 22"/>`, "divider-art"),

    arrow: () => svg("0 0 40 70", `<path class="ink" d="M20 4 Q12 30 20 60 M10 50 L20 62 L30 50"/>`, "arrow-art"),
  };

  window.ART = ART;
})();
