/* ============================================================
   KLARWEG — Story stage for chapter pages
   ------------------------------------------------------------
   A minimalist animated scene beside a chapter's Story dialogue.
   The two speakers are drawn from a small character system (skin,
   hair, clothes, glasses), placed in the chapter's setting
   (classroom, flat, office, seminar room, editing studio, café),
   and act out each line while it plays:
     · lip sync from tracks measured on the real Story MP3s (50 fps),
       played against audio.currentTime, so it never drifts;
     · eyes lead the head, blinks, breathing, follow-through;
     · gestures from what is said (ich → hand to chest, du/Sie → open
       hand to the other person, ja/genau → nod, nein/nicht → shake,
       hmm/vielleicht → hand to chin, warum/wie… → palm up, hier/dort
       → point) and scene cues from the scene file (write on the board,
       pick up a phone, switch a screen, show a word on the thing it
       names in its grammar colour).
   Brand motion rules: every ease is overshoot-free; no bounce, no
   spring, no celebration. Reduced motion: poses jump, nothing idles.
   Scene files: chapter/stage/<chapter id>.json. No file → no stage.
   The page's audio is never touched: the stage only watches the
   Story cards (.is-active, .rw.speaking) and the engine's
   KW_currentAudio() accessor.
============================================================ */
(function () {
  'use strict';
  if (window.KW_StoryStage) return;
  const SCRIPT_SRC = (document.currentScript && document.currentScript.src) || location.href;
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const r2 = (n) => Math.round(n * 100) / 100;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const clamp1 = (v) => clamp(v, -1, 1);

  /* ---------- colour ---------- */
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const hex = (a) => '#' + a.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return hex(A.map((v, i) => v + (B[i] - v) * t)); };
  const dk = (h, t) => mix(h, '#000000', t);
  const lt = (h, t) => mix(h, '#FFFFFF', t);
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  /* ---------- character system ---------- */
  const SKINS = ['#F4DCCB', '#F1D3BC', '#EECBB0', '#EBC7A8', '#E9C2A0', '#E6BE9C', '#E2B994', '#DDB18C'];   // fair to light wheatish only
  const HAIRC = ['#1E1B1A', '#3B2A22', '#5B3E31', '#7A5A3E', '#A57E55', '#CDAE84', '#8E4A2F'];
  const CLOTH = ['#B7A88E', '#7E95AE', '#8C9A7E', '#A8786A', '#6E7F8F', '#C2A878', '#8D7F9A', '#5F6B66', '#D3C8B4', '#4F5D73', '#9C8A74', '#7B8F8A'];
  const F_HAIR = ['bun', 'bob', 'long', 'ponytail', 'long', 'bob'];
  const M_HAIR = ['short', 'wavy', 'curly', 'buzz', 'short', 'wavy'];
  const F_TOP = ['sweater', 'cardigan', 'blazer', 'tshirt', 'shirt'];
  const M_TOP = ['sweater', 'shirt', 'hoodie', 'blazer', 'tshirt'];
  // Recurring characters keep one look across every chapter.
  const CAST = {
    'Rohan': { g: 'm', skin: '#E2B994', hair: 'short', hc: '#1E1B1A', top: 'sweater', c1: '#B7A88E', stubble: true },
    'Timo': { g: 'm', skin: '#EBC7A8', hair: 'wavy', hc: '#7A5A3E', top: 'shirt', c1: '#7E95AE' },
    'Anna': { g: 'f', skin: '#E9C2A0', hair: 'bun', hc: '#5B3E31', top: 'apron', c1: '#F4F1EA', c2: '#1F4E4A' },
    'Frau Weber': { g: 'f', skin: '#EBC7A8', hair: 'bob', hc: '#8A7868', top: 'cardigan', c1: '#7B8F8A', c2: '#F4F1EA', glasses: true },
  };
  function castFor(name, female, over) {
    const h = hash(name || 'x');
    const pick = (arr, k) => arr[(h >>> k) % arr.length];
    const g = female ? 'f' : 'm';
    const base = CAST[name] || {
      g, skin: pick(SKINS, 3), hair: pick(g === 'f' ? F_HAIR : M_HAIR, 7), hc: pick(HAIRC, 11),
      top: pick(g === 'f' ? F_TOP : M_TOP, 13), c1: pick(CLOTH, 17), c2: '#F4F1EA',
      glasses: ((h >>> 21) % 5) === 0, stubble: g === 'm' && ((h >>> 23) % 3) === 0,
    };
    return Object.assign({ c2: '#F4F1EA' }, base, over || {});
  }

  // Everything below is drawn in a person's LOCAL frame: facing right, face
  // centred at (302, 192), table top at y = 318. The right-hand person is the
  // same drawing mirrored about x = 460 (world = 920 − local).
  function personSVG(sp, id) {
    const male = sp.g === 'm';
    const skin = sp.skin, skinSh = dk(skin, 0.07), skinDeep = dk(skin, 0.15), neck = dk(skin, 0.09);
    const line = dk(skin, 0.3), lip = mix(dk(skin, 0.32), '#A8504A', 0.35);
    const hc = sp.hc, hcSh = dk(hc, 0.14), hcHi = lt(hc, male ? 0.16 : 0.2), brow = dk(hc, 0.1);
    const c1 = sp.c1, c1Sh = dk(c1, 0.09), c1Line = dk(c1, 0.18), c2 = sp.c2 || '#F4F1EA';
    const P = [];   // behind the torso (long hair, ponytail)
    const T = [];   // neck + torso
    const H = [];   // head
    const st = (d, c, w, o) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o ? ` opacity="${o}"` : ''}/>`;

    /* ---- hair behind the body ---- */
    if (sp.hair === 'long') P.push(`<path d="M266 170C246 206 244 262 256 300L310 300C298 270 292 232 296 186Z" fill="${hcSh}"/>` + st('M262 214Q258 250 266 286M276 220Q272 254 280 292', lt(hc, 0.08), 2, 0.5));
    if (sp.hair === 'ponytail') P.push(`<path d="M278 168C256 170 246 198 248 232C250 254 258 270 266 282C270 262 268 240 274 220C278 202 284 188 292 180Z" fill="${hcSh}"/>` + st('M262 196Q256 226 262 258', lt(hc, 0.1), 2, 0.55));

    /* ---- neck ---- */
    const nL = male ? 289 : 291, nR = male ? 315 : 313;
    T.push(`<path d="M${nL} 218L${nL} 256Q302 264 ${nR} 256L${nR} 222Z" fill="${neck}"/><path d="M${nL} 222C${nL + 6} 236 ${nR - 6} 241 ${nR} 234L${nR} 222Z" fill="${skinDeep}" opacity="0.8"/>`);

    /* ---- torso + clothes ---- */
    const torso = male
      ? 'M232 342L233 302C234 280 240 268 256 262C268 257 280 252 290 248Q302 255 316 248C326 252 338 257 350 262C366 268 370 280 371 302L372 342Z'
      : 'M238 342C238 300 240 278 256 268C266 262 282 257 292 253Q302 258 312 253C322 257 338 262 348 268C364 278 366 300 366 342Z';
    const torsoSh = male
      ? 'M256 262C240 268 234 280 233 302L232 342L258 342L258 300C259 280 264 266 274 256Z'
      : 'M256 268C240 278 238 300 238 342L262 342C262 304 262 284 270 263Z';
    const ny = male ? 249 : 254;          // neckline
    const fold = (x) => st(`M${x} 300q-3 14 2 32`, c1Line, 1.4, 0.35);
    T.push(`<path d="${torso}" fill="${c1}"/><path d="${torsoSh}" fill="${c1Sh}"/>`);
    if (sp.top === 'cardigan') {
      T.push(`<path d="M287 ${ny}C292 ${ny + 4} 312 ${ny + 4} 317 ${ny}L313 342H291Z" fill="${c2}"/>` + st(`M289 ${ny + 1}q13 10 26 0`, dk(c2, 0.12), 1.6) +
        `<path d="M285 ${ny - 1}L292 342L285 342L280 ${ny + 4}Z" fill="${dk(c1, 0.05)}"/><path d="M319 ${ny - 1}L312 342L319 342L324 ${ny + 4}Z" fill="${dk(c1, 0.05)}"/>` +
        st(`M292 ${ny + 2}L296 342M312 ${ny + 2}L308 342`, c1Line, 1.6) + `<circle cx="309" cy="${ny + 34}" r="1.8" fill="${dk(c1, 0.25)}"/><circle cx="308" cy="${ny + 56}" r="1.8" fill="${dk(c1, 0.25)}"/>` + fold(352));
    } else if (sp.top === 'blazer') {
      T.push(`<path d="M288 ${ny - 1}L302 ${ny + 40}L316 ${ny - 1}Z" fill="${c2}"/>` + st(`M292 ${ny}l10 12 10-12`, dk(c2, 0.14), 1.4) +
        `<path d="M284 ${ny - 2}L301 ${ny + 42}L296 ${ny + 48}L288 ${ny + 30}L279 ${ny + 12}L286 ${ny + 6}Z" fill="${dk(c1, 0.13)}"/><path d="M320 ${ny - 2}L303 ${ny + 42}L308 ${ny + 48}L316 ${ny + 30}L325 ${ny + 12}L318 ${ny + 6}Z" fill="${dk(c1, 0.1)}"/>` +
        st(`M302 ${ny + 46}V342`, c1Line, 1.4) + `<circle cx="306" cy="${ny + 62}" r="2" fill="${dk(c1, 0.3)}"/>` + fold(350));
    } else if (sp.top === 'shirt') {
      T.push(`<path d="M285 ${ny - 3}L302 ${ny + 12}L297 ${ny + 20}L282 ${ny + 4}Z" fill="${lt(c1, 0.18)}"/><path d="M319 ${ny - 3}L302 ${ny + 12}L307 ${ny + 20}L322 ${ny + 4}Z" fill="${lt(c1, 0.12)}"/>` +
        st(`M302 ${ny + 14}V342`, c1Line, 1.4) + `<circle cx="305" cy="${ny + 30}" r="1.5" fill="${lt(c1, 0.5)}"/><circle cx="305" cy="${ny + 50}" r="1.5" fill="${lt(c1, 0.5)}"/>` +
        st(`M340 ${ny + 22}q6 4 10 12`, c1Line, 1.3, 0.4) + fold(262));
    } else if (sp.top === 'hoodie') {
      T.push(`<path d="M268 ${ny + 6}C276 ${ny - 10} 328 ${ny - 10} 336 ${ny + 6}C326 ${ny + 18} 278 ${ny + 18} 268 ${ny + 6}Z" fill="${c1Sh}"/><path d="M286 ${ny + 2}q16 12 32 0" fill="none" stroke="${dk(c1, 0.16)}" stroke-width="3"/>` +
        st(`M296 ${ny + 10}v28M308 ${ny + 10}v26`, lt(c1, 0.55), 2) + `<circle cx="296" cy="${ny + 39}" r="1.8" fill="${lt(c1, 0.55)}"/><circle cx="308" cy="${ny + 37}" r="1.8" fill="${lt(c1, 0.55)}"/>` +
        st(`M270 316q32-8 66 0`, c1Line, 1.5, 0.5));
    } else if (sp.top === 'apron') {
      T.push(st(`M287 ${ny}l15 16 15-16`, dk(c1, 0.1), 2.4) + `<path d="M272 276q30-7 60 0l6 66h-72z" fill="${c2}"/>` + st('M278 276l10-24M326 276l-10-24', c2, 5) +
        `<path d="M288 300h28v12a4 4 0 0 1-4 4h-20a4 4 0 0 1-4-4z" fill="${lt(c2, 0.1)}"/>` + st('M290 304h24', dk(c2, 0.15), 1.2, 0.6));
    } else if (sp.top === 'tshirt') {
      T.push(`<path d="M286 ${ny - 1}q16 15 32 0" fill="none" stroke="${dk(c1, 0.14)}" stroke-width="3.2"/>` + fold(270) + fold(346));
    } else {   // sweater
      const v = male ? 22 : 19;
      T.push(`<path d="M287 ${ny}L302 ${ny + v}L317 ${ny}Z" fill="${lt(c2, 0.15)}"/>` + st(`M291 ${ny + 1}l11 9 11-9`, dk(c2, 0.12), 1.3) +
        `<path d="M283 ${ny - 2}L302 ${ny + v + 4}L321 ${ny - 2}" fill="none" stroke="${c1Sh}" stroke-width="4.2" stroke-linejoin="round"/>` +
        st('M244 320h116', c1Line, 1.2, 0.25) + st('M244 326h116', c1Line, 1.2, 0.25) + fold(264) + fold(344));
    }
    // soft shadow the head throws onto the collar
    T.push(`<ellipse cx="303" cy="${ny + 3}" rx="18" ry="4" fill="#000" opacity="0.06"/>`);

    /* ---- head (3/4 view, facing right) ---- */
    const FACE = male
      ? 'M272 190C270 165 287 150 307 150C328 150 340 164 340 184C340 195 340.5 201 339.5 207C339.5 219 336 229 329 235C322 240 312 241 303 238C292 234 282 225 278 214C275 206 272 198 272 190Z'
      : 'M273 190C271 166 287 151 307 151C327 151 339 165 339 184C339 195 339.5 201 338.5 207C338 217 334 227 327 232C320 237 311 238 303 235C292 231 283 223 279 213C276 206 273 198 273 190Z';
    const defs = `<clipPath id="${id}-face"><path d="${FACE}"/></clipPath><clipPath id="${id}-bk"><rect x="200" y="100" width="200" height="112"/></clipPath>`;
    const ear = `<path d="M285 190C276 186 271 194 272 202C273 211 279 215 286 212Z" fill="${skinSh}"/>` + st('M281 195q-4 5 0 11', line, 1.3, 0.6);
    const earFirst = sp.hair === 'bob' || sp.hair === 'long' || sp.hair === 'bun' || sp.hair === 'ponytail';
    const strands = (list, c, w, o) => list.map((d) => st(d, c, w, o)).join('');

    // hair behind the head: uneven ends, not a round cap
    const BACK = {
      bob: `<path d="M268 222C258 204 255 180 260 164C266 148 282 139 302 138C320 137 336 144 342 156C346 166 344 190 338 204C333 214 324 221 313 224L312 240L303 236L294 240L286 235L276 238Z" fill="${hcSh}"/>`,
      long: `<path d="M267 236C256 212 255 182 260 164C266 148 282 139 302 138C320 137 336 144 342 156C346 166 344 192 338 208C333 218 324 225 313 228L312 260L303 255L294 259L285 254L275 257Z" fill="${hcSh}"/>`,
    };
    if (sp.hair === 'bun') H.push(`<g class="kws-bun"><path d="M267 156C263 146 270 136 281 135C292 134 299 142 297 151C295 160 285 164 277 162C272 161 268 159 267 156Z" fill="${hc}"/>${st('M271 151C276 142 288 140 294 146', hcSh, 1.6, 0.8)}${st('M271 157C280 152 289 152 296 153', hcSh, 1.4, 0.6)}${st('M276 140q6-3 12 0', hcHi, 1.8, 0.6)}</g>`);
    // hair behind the head: the whole shape sits behind neck and body; inside the head only
    // its top (above the jaw) is repeated, so it turns with the head
    if (BACK[sp.hair]) { P.unshift(BACK[sp.hair]); H.push(`<g clip-path="url(#${id}-bk)">${BACK[sp.hair]}</g>`); }
    if (earFirst) H.push(ear);

    // face
    H.push(`<path d="${FACE}" fill="${skin}"/>`);
    H.push(`<g clip-path="url(#${id}-face)"><ellipse cx="272" cy="200" rx="15" ry="46" fill="${skinSh}" opacity="0.8"/><path d="M286 228C296 238 314 242 330 233L340 240L280 246Z" fill="${skinSh}" opacity="0.8"/></g>`);
    if (sp.stubble || sp.beard) H.push(`<path d="M280 206C285 226 300 240 316 239C330 238 339 226 341 212C335 222 326 228 316 229C305 230 295 226 290 214Z" fill="${hc}" opacity="${sp.beard ? 0.85 : 0.15}" clip-path="url(#${id}-face)"/>`);
    // cheek (no nose: the face reads cleaner without one)
    const lum = (() => { const c = rgb(skin); return (0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]) / 255; })();
    H.push(`<ellipse cx="326" cy="210" rx="6" ry="3.2" fill="#E58E7A" opacity="${r2((male ? 0.09 : 0.2) * (lum > 0.62 ? 1 : 0.45))}"/>`);

    // curly: an outline of uneven arcs (no circles) + short coil strokes
    const arcs = (pts) => { let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const r = r2(Math.hypot(x1 - x0, y1 - y0) * (0.58 + (i % 4) * 0.06)); d += `A${r} ${r} 0 0 1 ${x1} ${y1}`; } return d + 'Z'; };
    const curlPts = (pts) => { const o = [pts[0]]; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const j = ((i * 37) % 7 - 3) * 0.5; o.push([r2((x0 + x1) / 2 + j), r2((y0 + y1) / 2 - j)], pts[i]); } return o; };
    const CURL = arcs(curlPts([[287, 204], [277, 201], [268, 191], [265, 178], [267, 165], [274, 154], [284, 146], [296, 140], [309, 138], [322, 140], [333, 146], [341, 155], [345, 166], [341, 177], [334, 173], [325, 172], [315, 170], [304, 172], [295, 176], [290, 186], [288, 196]]));

    // front hair
    const HAIR = {
      short: `<path d="M284 202C276 199 269 191 267 179C265 165 271 152 283 146C292 139 309 137 322 140C334 143 342 152 341 164C341 169 339 173 337 176C335 171 332 169 329 168C330 171 327 173 323 173C322 169 318 167 312 167C304 168 295 168 290 172C287 177 286 186 286 194L286 202Z" fill="${hc}"/>` +
        `<path d="M284 202C276 199 269 191 267 179C265 165 271 152 283 146C278 160 279 176 286 192Z" fill="${hcSh}"/>` +
        strands(['M298 146C312 143 330 149 340 166', 'M292 153C306 151 321 156 329 167'], hcHi, 1.6, 0.55) + strands(['M276 162C273 174 276 186 282 196'], dk(hc, 0.25), 1.2, 0.5),
      wavy: `<path d="M285 204C274 201 266 191 265 177C264 162 272 148 286 142C292 136 304 135 312 138C320 134 332 137 338 144C344 150 346 160 343 170C342 175 340 179 337 181C337 176 334 172 331 171C332 176 329 180 324 181C323 175 319 171 313 171C307 173 300 172 294 174C289 179 287 187 287 195L287 204Z" fill="${hc}"/>` +
        `<path d="M285 204C274 201 266 191 265 177C264 162 272 148 286 142C279 158 279 178 287 196Z" fill="${hcSh}"/>` +
        strands(['M290 146C298 142 304 150 314 146C322 143 330 148 337 157', 'M297 158C306 154 314 162 323 160C330 159 334 164 336 171'], hcHi, 1.6, 0.55) + strands(['M275 160C271 172 274 186 281 196'], dk(hc, 0.25), 1.2, 0.5),
      curly: `<path d="${CURL}" fill="${hc}"/>` +
        strands(['M272 182q-3 5 1 9', 'M279 166q-4 4-1 9', 'M290 154q-4 3-2 8', 'M281 184q-3 5 1 8', 'M272 168q-3 4 0 8'], hcSh, 1.5, 0.75) +
        strands(['M300 146q5-3 10 0', 'M316 147q5-2 9 2', 'M288 152q3-4 8-4', 'M330 155q4 1 6 5', 'M308 156q4-2 8 1'], hcHi, 1.5, 0.6),
      buzz: `<path d="M282 200C276 196 271 186 271 176C271 160 286 149 307 149C326 149 339 160 340 176C335 171 326 168 316 168C304 168 293 172 287 180C285 186 285 194 286 200Z" fill="${hc}" opacity="0.82"/>` + st('M292 155Q308 150 326 156', hcHi, 1.4, 0.35),
      bob: `<path d="M270 206C264 184 266 162 280 151C292 141 312 138 326 141C338 144 344 154 342 168C341 174 339 178 336 181C335 175 332 171 327 169C328 174 325 177 320 178C318 172 309 168 298 170C292 174 289 182 289 192C289 204 291 216 294 226C295 232 293 238 289 242L284 236L278 240L275 230C271 222 270 214 270 206Z" fill="${hc}"/>` +
        strands(['M300 144C314 142 328 149 338 166', 'M294 152C308 152 320 158 328 168'], hcHi, 1.7, 0.55) + strands(['M280 160C274 182 276 210 282 232', 'M288 176C286 196 288 216 290 234'], hcSh, 1.4, 0.7),
      long: `<path d="M270 206C264 184 266 162 280 151C292 141 312 138 326 141C338 144 344 154 342 168C341 174 339 178 336 181C335 175 332 171 327 169C328 174 325 177 320 178C318 172 309 168 298 170C292 174 289 182 289 192C289 208 291 224 294 238C296 248 294 256 290 262L285 255L279 260L276 248C271 236 270 220 270 206Z" fill="${hc}"/>` +
        strands(['M300 144C314 142 328 149 338 166', 'M294 152C308 152 320 158 328 168'], hcHi, 1.7, 0.55) + strands(['M280 160C274 186 276 222 282 250', 'M288 176C286 200 288 228 291 252'], hcSh, 1.4, 0.7),
      bun: `<path d="M272 200C266 178 268 160 280 151C292 141 312 139 326 143C338 147 344 157 343 170C343 174 341 177 339 178C335 171 326 167 314 167C302 168 292 174 288 184C286 190 286 196 286 202C281 204 275 204 272 200Z" fill="${hc}"/>` +
        strands(['M338 168C326 156 304 150 286 152', 'M330 160C318 151 300 147 288 149'], hcHi, 1.6, 0.55) + strands(['M286 196C282 180 282 164 287 154'], hcSh, 1.4, 0.7),
      ponytail: `<path d="M272 200C266 178 268 160 280 151C292 141 312 139 326 143C338 147 344 157 343 170C343 174 341 177 339 178C335 171 326 167 314 167C302 168 292 174 288 184C286 190 286 196 286 202C281 204 275 204 272 200Z" fill="${hc}"/>` +
        strands(['M338 168C326 158 302 156 280 166', 'M330 160C316 152 296 152 280 162'], hcHi, 1.6, 0.55) + strands(['M286 196C282 182 280 172 280 166'], hcSh, 1.4, 0.7) + `<rect x="270" y="164" width="9" height="8" rx="3" fill="${dk(hc, 0.3)}" transform="rotate(-32 274 168)"/>`,
    };
    H.push(HAIR[sp.hair] || HAIR.short);
    if (!earFirst) H.push(ear);

    // eyes: the engine sets ry on every .kws-eye (blink); the upper lid is a
    // stroked ellipse clipped to its upper half, so a closed eye is a line.
    const E = [[306, 196, 4.5], [323.5, 196, 3.8]];
    const eyeE = (cls, extra) => E.map((e) => `<ellipse class="kws-eye" cx="${e[0]}" cy="${e[1]}" rx="${e[2]}" ry="3.8"${extra}/>`).join('');
    H.push(`<clipPath id="${id}-eyes">${eyeE()}</clipPath><clipPath id="${id}-lid"><rect x="296" y="186" width="36" height="10.4"/></clipPath>`);
    H.push(eyeE('', ` fill="#FBF8F3"`));
    H.push(`<g clip-path="url(#${id}-eyes)"><g class="kws-gaze"><circle cx="307.2" cy="196.3" r="2.9" fill="#2A211D"/><circle cx="324.4" cy="196.3" r="2.6" fill="#2A211D"/><g class="kws-glint" fill="#FFFFFF"><circle cx="308.3" cy="195" r="0.9"/><circle cx="325.4" cy="195" r="0.8"/></g></g></g>`);
    H.push(`<g clip-path="url(#${id}-lid)">${eyeE('', ` fill="none" stroke="#2E2420" stroke-width="${male ? 1.5 : 1.8}"`)}</g>`);
    if (!male) H.push(st('M310.3 194.2l2.2-1.4M327 194.4l1.8-1.2', '#2E2420', 1.2, 0.8));
    H.push(`<g class="kws-brows" fill="${brow}">${male
      ? '<path d="M299 187Q305 181.8 313 184Q306 184.4 299.6 188.6Z"/><path d="M318.5 184.6Q324 182 329.5 185.6Q324 184.8 318.8 186.6Z"/>'
      : '<path d="M300 187.4Q306 182.6 313 184.6Q306 184.8 300.4 188.6Z"/><path d="M319 184.8Q324 182.6 329 186Q324 185.2 319.2 186.4Z"/>'}</g>`);
    if (sp.glasses) H.push(`<g fill="none" stroke="#3A3330" stroke-width="1.5"><circle cx="305.5" cy="196" r="7.6"/><circle cx="323.5" cy="196" r="6.6"/>${'<path d="M313 195.4q2-1.6 4-0.4M298 194.6L282 191"/>'}</g>`);
    H.push(`<g class="kws-mouth" transform="translate(318 218)"><clipPath id="${id}-mc"><path class="mc" d="M-6 0Q0 2 6 0Q0 1 -6 0Z"/></clipPath><path class="m" d="M-6 0Q0 2 6 0Q0 1 -6 0Z" fill="${lip}"/><g clip-path="url(#${id}-mc)"><ellipse class="tongue" cx="0" cy="6" rx="4" ry="2.4" fill="#C46F76"/><rect class="teeth" x="-8" y="-3" width="16" height="2.4" rx="1" fill="#FBF7F0"/></g></g>`);
    const body = `<g class="kws-body">${P.join('')}${T.join('')}<g class="kws-head">${H.join('')}</g></g>`;

    /* ---- arms: tapered sleeves, round joints, hands in four shapes ---- */
    const L1 = male ? 56 : 52, L2 = male ? 54 : 50, wU = male ? 23 : 21, wF = male ? 20 : 19, hr = male ? 9 : 8.5;
    const shortSleeve = sp.top === 'tshirt' || sp.top === 'apron';
    const W = L2 - 6;
    // a limb: width a at y0, b at y1, round both ends
    const limb = (c, a, b, y0, y1, ol) => `<path d="M${r2(-a / 2)} ${y0}L${r2(-b / 2)} ${y1}A${r2(b / 2)} ${r2(b / 2)} 0 0 0 ${r2(b / 2)} ${y1}L${r2(a / 2)} ${y0}A${r2(a / 2)} ${r2(a / 2)} 0 0 0 ${r2(-a / 2)} ${y0}Z" fill="${c}"${ol ? ` stroke="${dk(c, 0.17)}" stroke-width="1.5" paint-order="stroke"` : ''}/>`;
    const hw = hr * 1.45, hl = hr * 2.3, kn = dk(skin, 0.16);
    const HANDS = {
      // relaxed, palm down, seen from the side; fingers droop toward the table (−x)
      rest: `<path d="M${r2(-hw / 2)} ${W - 1}C${r2(-hw / 2)} ${r2(W + hl * 0.4)} ${r2(-hw * 0.62)} ${r2(W + hl * 0.82)} ${r2(-hw * 0.5)} ${r2(W + hl * 0.95)}Q${r2(-hw * 0.36)} ${r2(W + hl * 1.04)} ${r2(-hw * 0.1)} ${r2(W + hl * 0.98)}C${r2(hw * 0.22)} ${r2(W + hl * 0.9)} ${r2(hw * 0.44)} ${r2(W + hl * 0.5)} ${r2(hw / 2)} ${W - 1}Z" fill="${skin}"/>` +
        st(`M${r2(hw * 0.36)} ${r2(W + hl * 0.2)}Q${r2(hw * 0.3)} ${r2(W + hl * 0.52)} ${r2(hw * 0.06)} ${r2(W + hl * 0.66)}`, kn, 0.9, 0.7) +
        st(`M${r2(-hw * 0.38)} ${r2(W + hl * 0.8)}L${r2(-hw * 0.3)} ${r2(W + hl * 0.96)}M${r2(-hw * 0.16)} ${r2(W + hl * 0.78)}L${r2(-hw * 0.12)} ${r2(W + hl * 0.96)}`, kn, 0.8, 0.5),
      // index finger out along the arm, others curled, thumb over them
      point: `<path d="M${r2(-hw / 2)} ${W - 1}L${r2(-hw / 2)} ${r2(W + hl * 0.5)}Q${r2(-hw / 2)} ${r2(W + hl * 0.74)} ${r2(-hw * 0.1)} ${r2(W + hl * 0.74)}L${r2(hw * 0.3)} ${r2(W + hl * 0.7)}Q${r2(hw / 2)} ${r2(W + hl * 0.62)} ${r2(hw / 2)} ${r2(W + hl * 0.4)}L${r2(hw / 2)} ${W - 1}Z" fill="${skin}"/>` +
        limb(skin, hw * 0.34, hw * 0.3, r2(W + hl * 0.45), r2(W + hl * 1.42)).replace('<path', `<path transform="translate(${r2(hw * 0.28)} 0)"`) +
        st(`M${r2(-hw * 0.42)} ${r2(W + hl * 0.5)}h${r2(hw * 0.5)}M${r2(-hw * 0.42)} ${r2(W + hl * 0.62)}h${r2(hw * 0.48)}`, kn, 0.8, 0.55) +
        `<path d="M${r2(hw * 0.5)} ${r2(W + hl * 0.12)}Q${r2(hw * 0.78)} ${r2(W + hl * 0.34)} ${r2(hw * 0.2)} ${r2(W + hl * 0.5)}Q${r2(hw * 0.3)} ${r2(W + hl * 0.3)} ${r2(hw * 0.5)} ${r2(W + hl * 0.12)}Z" fill="${skinSh}"/>`,
      // open hand: a flat palm toward the other person, thumb a little out, faint finger lines
      open: `<path d="M${r2(-hw / 2)} ${W - 1}L${r2(-hw * 0.56)} ${r2(W + hl * 0.72)}Q${r2(-hw * 0.52)} ${r2(W + hl * 1.04)} 0 ${r2(W + hl * 1.04)}Q${r2(hw * 0.5)} ${r2(W + hl * 1.04)} ${r2(hw * 0.52)} ${r2(W + hl * 0.7)}L${r2(hw / 2)} ${W - 1}Z" fill="${skin}"/>` +
        `<g transform="rotate(-30 ${r2(hw * 0.46)} ${r2(W + hl * 0.1)})">${limb(skin, hw * 0.34, hw * 0.28, r2(W + hl * 0.1), r2(W + hl * 0.58))}</g>` +
        st(`M${r2(-hw * 0.2)} ${r2(W + hl * 0.66)}V${r2(W + hl * 0.98)}M${r2(hw * 0.08)} ${r2(W + hl * 0.66)}V${r2(W + hl * 1.0)}M${r2(hw * 0.34)} ${r2(W + hl * 0.64)}V${r2(W + hl * 0.92)}`, kn, 0.8, 0.45),
      // fist holding something: fingers wrap across, thumb over the top
      grip: `<path d="M${r2(-hw / 2)} ${W - 1}L${r2(-hw * 0.55)} ${r2(W + hl * 0.6)}Q${r2(-hw * 0.55)} ${r2(W + hl * 0.82)} ${r2(-hw * 0.2)} ${r2(W + hl * 0.82)}L${r2(hw * 0.3)} ${r2(W + hl * 0.82)}Q${r2(hw * 0.56)} ${r2(W + hl * 0.8)} ${r2(hw * 0.56)} ${r2(W + hl * 0.56)}L${r2(hw / 2)} ${W - 1}Z" fill="${skin}"/>` +
        st(`M${r2(-hw * 0.5)} ${r2(W + hl * 0.42)}h${r2(hw * 0.8)}M${r2(-hw * 0.52)} ${r2(W + hl * 0.58)}h${r2(hw * 0.82)}M${r2(-hw * 0.48)} ${r2(W + hl * 0.72)}h${r2(hw * 0.74)}`, kn, 0.8, 0.5) +
        `<path d="M${r2(hw * 0.52)} ${r2(W + hl * 0.1)}Q${r2(hw * 0.8)} ${r2(W + hl * 0.36)} ${r2(hw * 0.1)} ${r2(W + hl * 0.44)}Q${r2(hw * 0.24)} ${r2(W + hl * 0.24)} ${r2(hw * 0.52)} ${r2(W + hl * 0.1)}Z" fill="${skinSh}"/>`,
    };
    const hands = Object.keys(HANDS).map((k) => `<g class="hs hs-${k}">${HANDS[k]}</g>`).join('');
    const upperArm = (sleeve) => shortSleeve
      ? `<g class="up">${limb(skinSh, wF - 5, wF - 6, 0, L1)}${limb(sleeve, wU + 1, wU - 1, 0, L1 * 0.42, true)}`
      : `<g class="up">${limb(sleeve, wU, wU * 0.86, 0, L1, true)}${st(`M${r2(-wU * 0.2)} ${L1 - 9}q4 3 9 1`, dk(sleeve, 0.2), 1.2, 0.45)}`;
    const foreArm = (sleeve) => shortSleeve
      ? `<g class="fo">${limb(skinSh, wF - 6, wF - 8, 0, W)}${hands}</g>`
      : `<g class="fo">${limb(sleeve, wF, wF * 0.82, 0, W, true)}${hands}<path d="M${r2(-wF * 0.43)} ${W - 5}h${r2(wF * 0.86)}v5h${r2(-wF * 0.86)}z" fill="${dk(sleeve, 0.12)}"/></g>`;
    const armSVG = (sleeve) => upperArm(sleeve) + foreArm(sleeve) + `</g>`;
    return {
      defs, body,
      armF: `<g class="kws-armF" data-hs="rest">${armSVG(sp.top === 'apron' ? dk(c1, 0.06) : c1Sh)}</g>`,
      armN: `<g class="kws-armN" data-hs="rest">${armSVG(c1)}</g>`,
      rig: { L1, L2, shN: [male ? 357 : 351, male ? 273 : 272], shF: [male ? 247 : 253, male ? 273 : 272] },
    };
  }

  /* ---------- settings (world frame 800 × 500, table top y 318) ---------- */
  const FONT_DE = `font-family="Fraunces, Georgia, serif" font-style="italic"`;
  function tableSVG(top, front) {
    return {
      top: `<rect x="0" y="318" width="800" height="20" fill="${top}"/><rect x="0" y="318" width="800" height="3" fill="${lt(top, 0.25)}"/>`,
      front: `<rect x="0" y="336" width="800" height="164" fill="${front}"/><rect x="0" y="336" width="800" height="4" fill="${dk(front, 0.06)}"/>`,
    };
  }
  const plant = (x, y, s) => `<g class="kws-sway" style="transform-origin:${x}px ${y}px"><path d="M${x} ${y}c-10-18-26-22-32-20 8 6 20 13 32 20z" fill="#8FA585"/><path d="M${x} ${y}c4-24 16-32 25-32-4 10-12 22-25 32z" fill="#7E9775"/><path d="M${x} ${y}c-2-18 0-32 5-40 2 12 0 27-5 40z" fill="#9CB091"/></g><path d="M${x - 14 * s} ${y}h${28 * s}l-${4 * s} ${22 * s}h-${20 * s}z" fill="#D9C2A5"/>`;
  const SETTINGS = {
    classroom() {
      const t = tableSVG('#D8C4A6', '#EADFCC');
      const letters = 'ABCDEFG'.split('').map((l, i) => `<rect x="${44 + i * 30}" y="58" width="24" height="30" rx="3" fill="#FFFFFF"/><text x="${56 + i * 30}" y="80" text-anchor="middle" ${FONT_DE} font-size="16" fill="#9A9AA0">${l}</text>`).join('');
      return {
        wall: '#F3EEE4',
        back: `<rect width="800" height="500" fill="#F3EEE4"/>
          <ellipse cx="460" cy="150" rx="330" ry="200" fill="#FFF8EC" opacity="0.6"/>
          ${letters}
          <circle cx="132" cy="168" r="22" fill="#FFFFFF" stroke="#DED6C8" stroke-width="3"/><path d="M132 168v-12M132 168l8 5" stroke="#5A5A60" stroke-width="2" stroke-linecap="round"/>
          <rect x="612" y="40" width="160" height="210" rx="6" fill="#E7DDCB"/><rect x="622" y="50" width="140" height="190" rx="3" fill="#EAF0E8"/><circle cx="700" cy="140" r="34" fill="#D2DCC4"/><circle cx="676" cy="160" r="24" fill="#C7D3B8"/><rect x="622" y="206" width="140" height="34" fill="#E5E0D2"/><path d="M692 50v190M622 146h140" stroke="#E7DDCB" stroke-width="7"/>
          <rect x="364" y="96" width="192" height="222" rx="7" fill="#DCD5C9"/><rect x="370" y="102" width="180" height="216" rx="4" fill="#FDFDFB"/><path d="M370 102h180" stroke="#F0EDE6" stroke-width="2"/>`,
        top: t.top, front: t.front,
        board: { x: 370, y: 102, w: 180, h: 224 },
      };
    },
    home() {
      const t = tableSVG('#D9C4A5', '#E8DCC8');
      return {
        wall: '#F4EDE2',
        back: `<rect width="800" height="500" fill="#F4EDE2"/>
          <rect x="372" y="44" width="176" height="214" rx="8" fill="#E4D8C4"/><rect x="382" y="54" width="156" height="194" rx="3" fill="#E6F0F2"/>
          <path d="M382 190l34-30 26 18 36-38 60 46v62H382z" fill="#C9D6C0"/><path d="M382 214q78-14 156 0v34H382z" fill="#BFD3D6"/><circle cx="508" cy="88" r="14" fill="#FBEFCF"/>
          <path d="M460 54v194M382 150h156" stroke="#E4D8C4" stroke-width="7"/><rect x="364" y="256" width="192" height="9" rx="3" fill="#DCCBB0"/>
          <rect x="40" y="132" width="200" height="6" rx="2" fill="#DCCBB0"/>
          <rect x="56" y="98" width="10" height="34" fill="#A8786A"/><rect x="68" y="104" width="9" height="28" fill="#8C9A7E"/><rect x="79" y="94" width="11" height="38" fill="#7E95AE"/><rect x="92" y="108" width="8" height="24" fill="#C2A878"/>
          ${plant(200, 132, 1)}
          <rect x="640" y="70" width="120" height="86" rx="4" fill="#FFFFFF" stroke="#E2D7C5" stroke-width="3"/><path d="M650 146l30-36 22 22 18-14 30 28z" fill="#B9C7B0"/><circle cx="732" cy="92" r="8" fill="#F1E3C4"/>
          <g class="kws-lamp" style="transform-origin:460px 0px"><path d="M460 0v20" stroke="#3A3F3F" stroke-width="1.5"/><path d="M440 36q0-16 20-16t20 16z" fill="#C9B79B"/></g>`,
        top: t.top, front: t.front,
        window: { x: 382, y: 54, w: 156, h: 194 },
      };
    },
    office() {
      const t = tableSVG('#E9E4DA', '#F1EDE5');
      return {
        wall: '#F1EEE7',
        back: `<rect width="800" height="500" fill="#F1EEE7"/>
          <rect x="0" y="0" width="800" height="36" fill="#ECE7DD"/>
          <rect x="356" y="58" width="208" height="156" rx="4" fill="#FFFFFF" stroke="#D9D3C7" stroke-width="5"/><rect x="380" y="214" width="160" height="6" rx="3" fill="#D9D3C7"/><rect x="396" y="208" width="22" height="5" rx="2" fill="#1F4E4A" opacity="0.7"/>
          <path d="M500 196q12-24 24-12t22-20" fill="none" stroke="#DCD3C3" stroke-width="3" stroke-linecap="round"/>
          <rect x="40" y="120" width="190" height="8" rx="2" fill="#DED6C8"/><rect x="40" y="200" width="190" height="8" rx="2" fill="#DED6C8"/>
          <rect x="54" y="84" width="16" height="36" rx="2" fill="#7E95AE"/><rect x="72" y="84" width="16" height="36" rx="2" fill="#B7A88E"/><rect x="90" y="84" width="16" height="36" rx="2" fill="#8C9A7E"/>
          <rect x="140" y="168" width="40" height="32" rx="3" fill="#FFFFFF"/><rect x="60" y="164" width="16" height="36" rx="2" fill="#A8786A"/>
          <rect x="640" y="36" width="6" height="282" fill="#E2DCCF"/><rect x="760" y="36" width="6" height="282" fill="#E2DCCF"/><rect x="646" y="36" width="114" height="282" fill="#F7F5F0" opacity="0.7"/>
          ${plant(712, 296, 1.3)}`,
        top: t.top, front: t.front,
      };
    },
    seminar() {
      const t = tableSVG('#D9CDB9', '#E9DFCE');
      const spines = (y) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect x="${44 + i * 20}" y="${y + (i % 3) * 4}" width="${14 + (i % 2) * 3}" height="${40 - (i % 3) * 4}" fill="${['#A8786A', '#8C9A7E', '#7E95AE', '#C2A878', '#8D7F9A', '#B7A88E'][i % 6]}"/>`).join('');
      return {
        wall: '#F2EEE6',
        back: `<rect width="800" height="500" fill="#F2EEE6"/>
          <rect x="30" y="40" width="210" height="270" rx="4" fill="#E3D7C3"/>${spines(54)}${spines(122)}${spines(190)}
          <rect x="30" y="96" width="210" height="6" fill="#D6C8B0"/><rect x="30" y="164" width="210" height="6" fill="#D6C8B0"/><rect x="30" y="232" width="210" height="6" fill="#D6C8B0"/>
          <rect x="350" y="26" width="220" height="8" rx="4" fill="#CFC7BA"/><rect x="356" y="34" width="208" height="220" fill="#FDFDFB"/><rect x="356" y="34" width="208" height="220" fill="none" stroke="#E2DCCF" stroke-width="2"/>
          <rect x="660" y="60" width="110" height="140" rx="4" fill="#FFFFFF" stroke="#E2DCCF" stroke-width="3"/><path d="M676 92h78M676 108h60M676 124h70M676 140h50" stroke="#DED6C8" stroke-width="5" stroke-linecap="round"/>`,
        top: t.top, front: t.front,
        screen: { x: 356, y: 34, w: 208, h: 220 },
      };
    },
    studio() {
      const t = tableSVG('#CDBFA8', '#E2D6C2');
      const panels = [0, 1, 2, 3].map((i) => [0, 1].map((j) => `<rect x="${40 + i * 52}" y="${60 + j * 56}" width="46" height="50" rx="4" fill="#E2DACB"/>`).join('')).join('');
      return {
        wall: '#ECE6DB',
        back: `<rect width="800" height="500" fill="#ECE6DB"/>${panels}
          <rect x="620" y="56" width="140" height="96" rx="4" fill="#FFFFFF" stroke="#E0D6C6" stroke-width="3"/><text x="690" y="98" text-anchor="middle" ${FONT_DE} font-size="15" fill="#9A9AA0">Berlin</text><text x="690" y="122" text-anchor="middle" ${FONT_DE} font-size="22" fill="#5A5A60">1989</text>
          <path d="M366 300h188v18H366z" fill="#BEB09A"/><rect x="448" y="270" width="24" height="34" fill="#A99C86"/>`,
        top: t.top, front: t.front,
        monitor: { x: 372, y: 140, w: 176, h: 128 },
      };
    },
    cafe() {
      const t = tableSVG('#D8C4A6', '#EADFCC');
      return {
        wall: '#F6EFE3',
        back: `<rect width="800" height="500" fill="#F6EFE3"/>
          <rect x="520" y="36" width="250" height="220" rx="8" fill="#E7DDCB"/><rect x="532" y="48" width="226" height="196" rx="4" fill="#EAF0E8"/><circle cx="590" cy="146" r="32" fill="#D2DCC4"/><rect x="532" y="206" width="226" height="38" fill="#E7E1D3"/><path d="M645 48v196M532 146h226" stroke="#E7DDCB" stroke-width="8"/>
          <rect x="40" y="128" width="252" height="6" rx="2" fill="#DFD1BA"/><rect x="58" y="96" width="22" height="32" rx="5" fill="#FFFFFF"/><rect x="88" y="86" width="24" height="42" rx="6" fill="#FFFFFF"/>
          <rect x="356" y="58" width="132" height="98" rx="6" fill="#FFFFFF"/><g ${FONT_DE} font-size="13" fill="#5A5A60"><text x="372" y="86">Kaffee</text><text x="472" y="86" text-anchor="end">2,80</text><text x="372" y="110">Tee</text><text x="472" y="110" text-anchor="end">2,50</text><text x="372" y="134">Kakao</text><text x="472" y="134" text-anchor="end">3,20</text></g>`,
        top: t.top, front: t.front,
      };
    },
    mensa() {
      const t = tableSVG('#E2D9C8', '#EFE8DA');
      const lamp = (x) => `<path d="M${x} 0v34" stroke="#9A9AA0" stroke-width="1.4"/><path d="M${x - 22} 52q0-18 22-18t22 18z" fill="#D8CDB9"/><ellipse cx="${x}" cy="52" rx="22" ry="3" fill="#F1E8D6"/>`;
      return {
        wall: '#F2EEE6',
        back: `<rect width="800" height="500" fill="#F2EEE6"/>
          <rect x="0" y="236" width="800" height="82" fill="#ECE6DA"/>
          <rect x="120" y="150" width="220" height="104" rx="6" fill="#E3DACB"/><rect x="132" y="162" width="196" height="40" rx="4" fill="#F7F4EE"/>
          ${[0, 1, 2, 3].map((i) => `<ellipse cx="${158 + i * 48}" cy="190" rx="18" ry="6" fill="${['#D7C29C', '#C9D3B8', '#E3C7A3', '#D2C8B8'][i]}"/>`).join('')}
          <rect x="120" y="226" width="220" height="10" rx="3" fill="#D6CCBB"/>
          <rect x="370" y="64" width="180" height="128" rx="6" fill="#4A5352"/><g ${FONT_DE} font-size="13" fill="#F4EFE4"><text x="460" y="92" text-anchor="middle" font-size="15">Heute</text><text x="386" y="122">Linsensuppe</text><text x="534" y="122" text-anchor="end">3,20</text><text x="386" y="146">Pasta</text><text x="534" y="146" text-anchor="end">4,10</text><text x="386" y="170">Salat</text><text x="534" y="170" text-anchor="end">2,90</text></g>
          <rect x="600" y="52" width="170" height="180" rx="6" fill="#E5DCCB"/><rect x="610" y="62" width="150" height="160" rx="3" fill="#EAF0E8"/><circle cx="676" cy="150" r="30" fill="#D2DCC4"/><path d="M685 62v160M610 142h150" stroke="#E5DCCB" stroke-width="6"/>
          ${lamp(250)}${lamp(680)}`,
        top: t.top, front: t.front,
      };
    },
    shop() {
      const t = tableSVG('#CDB89A', '#E0D0B8');
      const stack = (x, y, c) => [0, 1, 2].map((i) => `<rect x="${x}" y="${y - i * 9}" width="44" height="8" rx="2" fill="${i % 2 ? lt(c, 0.12) : c}"/>`).join('');
      const shirt = (x, c) => `<path d="M${x} 74v8" stroke="#9A9AA0" stroke-width="1.4"/><path d="M${x - 14} 86l14-6 14 6 8 14-8 3v50h-28v-50l-8-3z" fill="${c}"/>`;
      return {
        wall: '#F4EEE5',
        back: `<rect width="800" height="500" fill="#F4EEE5"/>
          <rect x="110" y="70" width="230" height="230" rx="4" fill="#E6DCCB"/>
          <rect x="110" y="140" width="230" height="6" fill="#D8CBB5"/><rect x="110" y="220" width="230" height="6" fill="#D8CBB5"/>
          ${stack(126, 128, '#B7A88E')}${stack(184, 128, '#7E95AE')}${stack(242, 128, '#C9A99A')}${stack(126, 208, '#8C9A7E')}${stack(184, 208, '#D9CDB9')}${stack(242, 208, '#7B8F8A')}
          <rect x="372" y="60" width="176" height="200" rx="88" fill="#E8E1D5"/><rect x="382" y="70" width="156" height="180" rx="78" fill="#F7F5F1"/><path d="M412 110l40-30M440 130l40-30" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="0.8"/>
          <rect x="580" y="72" width="200" height="5" rx="2" fill="#B9AE9C"/>${shirt(610, '#A8786A')}${shirt(660, '#7E95AE')}${shirt(710, '#C2A878')}${shirt(756, '#8C9A7E')}`,
        top: t.top, front: t.front,
      };
    },
    clinic() {
      const t = tableSVG('#E6E6E0', '#F0F0EB');
      return {
        wall: '#EEF2EF',
        back: `<rect width="800" height="500" fill="#EEF2EF"/>
          <rect x="0" y="250" width="800" height="68" fill="#E5ECE8"/>
          <rect x="120" y="90" width="150" height="200" rx="6" fill="#FFFFFF" stroke="#D9E1DC" stroke-width="3"/><path d="M195 90v200" stroke="#D9E1DC" stroke-width="3"/><circle cx="184" cy="190" r="3" fill="#B9C4BE"/><circle cx="206" cy="190" r="3" fill="#B9C4BE"/>
          <rect x="370" y="60" width="180" height="200" rx="6" fill="#DDE4E0"/><rect x="380" y="70" width="160" height="180" rx="3" fill="#F2F6F4"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="380" y="${74 + i * 22}" width="160" height="12" fill="#E3EAE6"/>`).join('')}
          <rect x="604" y="80" width="130" height="62" rx="4" fill="#FFFFFF" stroke="#D9E1DC" stroke-width="2"/><text x="669" y="108" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#5A5A60">Praxis</text><text x="669" y="128" text-anchor="middle" ${FONT_DE} font-size="14" fill="#2A2A2E">Dr. Klein</text>
          ${plant(700, 296, 1.2)}`,
        top: t.top, front: t.front,
        window: { x: 380, y: 70, w: 160, h: 180 },
      };
    },
    station() {
      const t = tableSVG('#B8BDBA', '#D9DCD8');
      const tiles = Array.from({ length: 16 }, (_, i) => `<path d="M${i * 50} 200v118" stroke="#E2E1DA" stroke-width="2"/>`).join('');
      return {
        wall: '#EDECE6',
        back: `<rect width="800" height="500" fill="#EDECE6"/><rect y="200" width="800" height="118" fill="#F4F3EE"/>${tiles}
          <rect x="0" y="40" width="800" height="12" fill="#D4D2CA"/>
          <rect x="350" y="66" width="220" height="110" rx="6" fill="#2F3837"/><g font-family="JetBrains Mono, monospace" font-size="12" fill="#F1E3C4"><text x="366" y="94">14:32 ICE Hamburg</text><text x="366" y="118">14:40 RE  Potsdam</text><text x="366" y="142">14:51 S7  Ahrensfelde</text><text x="366" y="164" fill="#B9C2BF" font-size="10">Gleis 3</text></g>
          <rect x="454" y="52" width="12" height="14" fill="#9AA09D"/>
          <circle cx="190" cy="120" r="34" fill="#FFFFFF" stroke="#B9BDB9" stroke-width="4"/><path d="M190 120v-20M190 120l14 8" stroke="#2A2A2E" stroke-width="3" stroke-linecap="round"/><rect x="186" y="52" width="8" height="34" fill="#B9BDB9"/>
          <rect x="640" y="52" width="40" height="266" fill="#E2E0D8"/><rect x="616" y="150" width="88" height="34" rx="4" fill="#2E5C9A"/><text x="660" y="173" text-anchor="middle" font-family="Inter, sans-serif" font-weight="600" font-size="16" fill="#FFFFFF">3</text>`,
        top: t.top, front: t.front,
        board: { x: 350, y: 66, w: 220, h: 110 },
      };
    },
    street() {
      const t = tableSVG('#C9B79B', '#E6E0D6');
      const win = (x, y) => `<rect x="${x}" y="${y}" width="22" height="30" rx="2" fill="#F7F1E4"/><path d="M${x + 11} ${y}v30" stroke="#E4D8C4" stroke-width="2"/>`;
      return {
        wall: '#EEF2F2',
        back: `<rect width="800" height="500" fill="#EEF2F2"/>
          <rect x="60" y="80" width="200" height="238" fill="#E9D9C2"/>${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => win(76 + c * 46, 100 + r * 64)).join('')).join('')}
          <rect x="260" y="120" width="140" height="198" fill="#D9C8B4"/>${[0, 1].map((r) => [0, 1].map((c) => win(290 + c * 56, 146 + r * 70)).join('')).join('')}
          <rect x="560" y="60" width="230" height="258" fill="#E2D3BF"/>${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => win(580 + c * 52, 84 + r * 70)).join('')).join('')}
          <rect x="400" y="180" width="160" height="138" fill="#EAE2D4"/><rect x="420" y="214" width="56" height="70" rx="2" fill="#F7F1E4"/><rect x="486" y="214" width="56" height="70" rx="2" fill="#F7F1E4"/><path d="M400 196h160" stroke="#C9B79B" stroke-width="10"/>
          <g class="kws-sway" style="transform-origin:470px 318px"><circle cx="470" cy="140" r="56" fill="#B9C9AE"/><circle cx="440" cy="166" r="36" fill="#AEC0A2"/><circle cx="504" cy="164" r="38" fill="#C2D0B6"/></g><rect x="464" y="186" width="12" height="132" fill="#A8917A"/>
          <path d="M716 318V120" stroke="#5A5F5E" stroke-width="5"/><path d="M716 122q-24 0-30 14h28z" fill="#5A5F5E"/><ellipse cx="701" cy="137" rx="12" ry="3" fill="#FBEFCF"/>`,
        top: t.top, front: t.front + `<path d="M0 380h800M0 430h800" stroke="#DDD5C8" stroke-width="2"/>`,
      };
    },
    library() {
      const t = tableSVG('#C7AE8C', '#E0CFB6');
      const spines = (x, y, n) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * 19}" y="${y + (i % 3) * 4}" width="${14 + (i % 2) * 3}" height="${40 - (i % 3) * 4}" fill="${['#A8786A', '#8C9A7E', '#7E95AE', '#C2A878', '#8D7F9A', '#B7A88E'][(i + x) % 6]}"/>`).join('');
      const shelf = (x, w) => `<rect x="${x}" y="40" width="${w}" height="278" fill="#DCCDB4"/>` + [0, 1, 2, 3].map((r) => spines(x + 10, 52 + r * 66, Math.floor((w - 16) / 19)) + `<rect x="${x}" y="${94 + r * 66}" width="${w}" height="6" fill="#CDBB9E"/>`).join('');
      return {
        wall: '#F1ECE2',
        back: `<rect width="800" height="500" fill="#F1ECE2"/>${shelf(100, 230)}${shelf(590, 200)}
          <path d="M370 280V110a90 90 0 0 1 180 0v170z" fill="#E4DCCD"/><path d="M380 280V112a80 80 0 0 1 160 0v168z" fill="#EAF0F0"/><path d="M460 34v246M380 170h160" stroke="#E4DCCD" stroke-width="6"/>
          <path d="M440 318v-28" stroke="#5E6B5F" stroke-width="3"/><path d="M420 290h40l-8-16h-24z" fill="#7B8F8A"/>`,
        top: t.top, front: t.front,
      };
    },
    gallery() {
      const t = tableSVG('#DAD5CB', '#ECE8E0');
      return {
        wall: '#F6F4EF',
        back: `<rect width="800" height="500" fill="#F6F4EF"/><rect y="290" width="800" height="28" fill="#EEEBE4"/>
          <rect x="110" y="86" width="170" height="130" fill="#FFFFFF" stroke="#D8D2C6" stroke-width="5"/><circle cx="170" cy="140" r="30" fill="#D9B38C"/><rect x="200" y="150" width="60" height="50" fill="#8FA3A0"/>
          <rect x="352" y="62" width="216" height="168" fill="#FFFFFF" stroke="#CFC7B8" stroke-width="6"/><path d="M370 210q40-90 90-40t92-60v100z" fill="#C9D3C3"/><circle cx="508" cy="102" r="18" fill="#E7C9A6"/>
          <rect x="452" y="244" width="16" height="6" fill="#D8D2C6"/>
          <rect x="620" y="96" width="140" height="170" fill="#FFFFFF" stroke="#D8D2C6" stroke-width="5"/><rect x="644" y="120" width="92" height="122" fill="#B7A8C0" opacity="0.55"/><rect x="664" y="140" width="52" height="82" fill="#A8786A" opacity="0.5"/>
          <path d="M100 30q360 30 700 0" stroke="#E4DFD5" stroke-width="2" fill="none"/>`,
        top: t.top, front: t.front,
        screen: { x: 358, y: 68, w: 204, h: 156 },
      };
    },
  };

  /* ---------- screen contents (laptop, monitor, projector) ---------- */
  function screenArt(kind, x, y, w, h, o) {
    o = o || {};
    const cx = x + w / 2;
    switch (kind) {
      case 'tent': return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#E6F0F2"/><path d="M${x} ${y + h * 0.62}l${w * 0.25}-${h * 0.22} ${w * 0.2} ${h * 0.12} ${w * 0.3}-${h * 0.28} ${w * 0.25} ${h * 0.2}V${y + h}H${x}z" fill="#C9D6C0"/><path d="M${x} ${y + h * 0.8}q${w / 2}-${h * 0.1} ${w} 0V${y + h}H${x}z" fill="#B3C7A6"/><path d="M${cx - w * 0.12} ${y + h * 0.86}l${w * 0.12}-${h * 0.3} ${w * 0.12} ${h * 0.3}z" fill="#C2A878"/><path d="M${cx} ${y + h * 0.56}l-${w * 0.03} ${h * 0.3}h${w * 0.06}z" fill="#8F7A55"/>`;
      case 'lake': return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#E8F1F3"/><circle cx="${x + w * 0.78}" cy="${y + h * 0.24}" r="${h * 0.1}" fill="#FBEFCF"/><path d="M${x} ${y + h * 0.58}l${w * 0.2}-${h * 0.3} ${w * 0.16} ${h * 0.16} ${w * 0.22}-${h * 0.26} ${w * 0.42} ${h * 0.4}z" fill="#C3CFC0"/><path d="M${x + w * 0.38} ${y + h * 0.28}l${w * 0.05} ${h * 0.06}-${w * 0.09} 0z" fill="#FFFFFF"/><rect x="${x}" y="${y + h * 0.58}" width="${w}" height="${h * 0.42}" fill="#BFD6DA"/><path d="M${x + w * 0.1} ${y + h * 0.7}h${w * 0.3}M${x + w * 0.5} ${y + h * 0.8}h${w * 0.35}" stroke="#E4EEF0" stroke-width="2" stroke-linecap="round"/>`;
      case 'doc': return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FFFFFF"/><text x="${x + 10}" y="${y + 20}" ${FONT_DE} font-size="${o.size || 11}" fill="#5A5A60">${o.title || ''}</text>` + [0, 1, 2, 3, 4].map((i) => `<rect x="${x + 10}" y="${y + 30 + i * 11}" width="${w - 20 - (i % 2) * 24}" height="4" rx="2" fill="#E4DED3"/>`).join('');
      case 'slide': return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FDFDFB"/><text x="${x + 18}" y="${y + 40}" ${FONT_DE} font-size="${o.size || 20}" fill="#0E0E10">${o.title || ''}</text><rect x="${x + 18}" y="${y + 52}" width="40" height="3" rx="1.5" fill="#1F4E4A"/>` + (o.lines || []).map((l, i) => `<text x="${x + 18}" y="${y + 84 + i * 26}" font-family="Inter, sans-serif" font-size="12" fill="#5A5A60">${l}</text>`).join('');
      case 'layers': return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FDFDFB"/><text x="${x + 18}" y="${y + 40}" ${FONT_DE} font-size="${o.size || 20}" fill="#0E0E10">${o.title || ''}</text><rect x="${x + 18}" y="${y + 52}" width="40" height="3" rx="1.5" fill="#1F4E4A"/>` +
        [['Präteritum', 0.06, 0.52], ['Perfekt', 0.3, 0.42], ['Präsens', 0.5, 0.44]].map((l, i) => `<rect x="${x + 18 + (w - 36) * l[1]}" y="${y + 74 + i * 34}" width="${(w - 36) * l[2]}" height="20" rx="10" fill="${['#E4DED3', '#D9D2C4', '#CFE0DD'][i]}"/><text x="${x + 26 + (w - 36) * l[1]}" y="${y + 88 + i * 34}" font-family="Inter, sans-serif" font-size="10.5" fill="#5A5A60">${l[0]}</text>`).join('');
      case 'film': {
        const g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#EFE6D6"/><rect x="${x}" y="${y + h * 0.72}" width="${w}" height="${h * 0.28}" fill="#DCCFB8"/>` +
          [0, 1, 2, 3].map((i) => `<rect x="${x + i * w * 0.26}" y="${y + h * (0.18 + (i % 2) * 0.1)}" width="${w * 0.22}" height="${h * (0.54 - (i % 2) * 0.1)}" fill="${['#D8CAB2', '#CFC0A6', '#D4C6AE', '#CABB9F'][i]}"/>` +
            [0, 1].map((j) => `<rect x="${x + i * w * 0.26 + w * 0.04}" y="${y + h * (0.26 + (i % 2) * 0.1) + j * h * 0.16}" width="${w * 0.05}" height="${h * 0.08}" fill="#B9A98D"/><rect x="${x + i * w * 0.26 + w * 0.13}" y="${y + h * (0.26 + (i % 2) * 0.1) + j * h * 0.16}" width="${w * 0.05}" height="${h * 0.08}" fill="#B9A98D"/>`).join('')).join('') +
          `<rect x="${x + w * 0.9}" y="${y + h * 0.3}" width="3" height="${h * 0.42}" fill="#A3937A"/><circle cx="${x + w * 0.9 + 1.5}" cy="${y + h * 0.3}" r="5" fill="#E9DDBF"/>` +
          `<g class="kws-walker" style="--wx:${w * 0.7}px"><g transform="translate(${x + w * 0.12} ${y + h * 0.74})"><circle cy="-${h * 0.27}" r="${h * 0.045}" fill="#6E6152"/><path d="M-${h * 0.04} -${h * 0.22}h${h * 0.08}l${h * 0.01} ${h * 0.13}h-${h * 0.1}z" fill="#6E6152"/><path class="kws-leg1" d="M-${h * 0.02} -${h * 0.1}l-${h * 0.03} ${h * 0.1}" stroke="#6E6152" stroke-width="${h * 0.03}" stroke-linecap="round"/><path class="kws-leg2" d="M${h * 0.02} -${h * 0.1}l${h * 0.03} ${h * 0.1}" stroke="#6E6152" stroke-width="${h * 0.03}" stroke-linecap="round"/></g></g>` +
          `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#C8B48C" opacity="0.18"/>`;
        return g;
      }
      case 'timeline': return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#F4F1EA"/><rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h * 0.5}" rx="2" fill="#E6DCCB"/><path d="M${cx - 8} ${y + 8 + h * 0.18}l14 8-14 8z" fill="#FFFFFF"/>` +
        `<rect x="${x + 8}" y="${y + h * 0.66}" width="${w * 0.4}" height="9" rx="2" fill="#C2A878"/><rect x="${x + 10 + w * 0.4}" y="${y + h * 0.66}" width="${w * 0.36}" height="9" rx="2" fill="#B7A88E"/>` +
        Array.from({ length: 28 }, (_, i) => `<rect x="${x + 10 + i * (w - 20) / 28}" y="${y + h * 0.86 - (2 + ((i * 7) % 9))}" width="2" height="${2 * (2 + ((i * 7) % 9))}" fill="#9AA6A3"/>`).join('') +
        `<rect x="${x + w * 0.3}" y="${y + h * 0.6}" width="1.5" height="${h * 0.36}" fill="#1F4E4A"/>`;
      case 'call': return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#E8EFEC"/><circle cx="${cx}" cy="${y + h * 0.38}" r="${w * 0.24}" fill="#C9D6D2"/>`;
      default: return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#3B4545"/>`;
    }
  }

  /* ---------- props (world frame; base on the table at y = 330) ---------- */
  function propSVG(p, idp) {
    const c = p.color || '#8E9493';
    switch (p.type) {
      case 'phone':   // flat on the table; stands up when picked up
        return `<g class="kws-flat"><rect x="-13" y="-4" width="26" height="5" rx="2" fill="${dk(c, 0.15)}"/><rect x="-12" y="-5" width="24" height="3" rx="1.5" fill="${c}"/></g>` +
          `<g class="kws-up" opacity="0"><rect x="-8" y="-28" width="16" height="28" rx="3" fill="${dk(c, 0.2)}"/><rect x="-6.5" y="-26" width="13" height="23" rx="1.5" fill="${o2(p)}"/></g>`;
      case 'laptop': {
        const sx = -46, sy = -66, w = 92, h = 58;
        return `<rect x="-52" y="-10" width="104" height="10" rx="3" fill="#C9CDCB"/><rect x="-46" y="-6" width="92" height="3" rx="1.5" fill="#B6BBB9"/><rect x="-50" y="-70" width="100" height="62" rx="5" fill="#3E4646"/>` +
          `<g class="kws-screen">${(p.states || ['doc']).map((s, i) => `<g class="kws-state" data-state="${i}" opacity="${i === 0 ? 1 : 0}">${screenArt(s.kind || s, sx, sy, w, h, s)}</g>`).join('')}</g>`;
      }
      case 'mug': return `<ellipse cx="0" cy="1" rx="16" ry="3.5" fill="#000" opacity="0.07"/><path d="M10 -20h4a5 5 0 0 1 0 10h-4" fill="none" stroke="${dk(c, 0.1)}" stroke-width="3.5"/><path d="M-11 -26h22v20a6 6 0 0 1-6 6h-10a6 6 0 0 1-6-6z" fill="${c}"/><ellipse cx="0" cy="-26" rx="11" ry="2.4" fill="${dk(c, 0.12)}"/>`;
      case 'book': return `<rect x="-26" y="-9" width="52" height="9" rx="2" fill="${c}"/><rect x="-24" y="-7" width="48" height="2.4" fill="#FBF8F1"/><rect x="-22" y="-14" width="44" height="6" rx="2" fill="${lt(c, 0.2)}"/>`;
      case 'papers': return `<g class="kws-flat"><rect x="-24" y="-3" width="48" height="4" rx="1" fill="#FBF8F1"/><rect x="-22" y="-5" width="44" height="3" rx="1" fill="#FFFFFF"/></g><g class="kws-up" opacity="0"><rect x="-17" y="-46" width="34" height="46" rx="2" fill="#FFFFFF" stroke="#E2DCCF"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="-12" y="${-38 + i * 8}" width="${24 - (i % 2) * 6}" height="2.6" rx="1.3" fill="#DED6C8"/>`).join('')}</g>`;
      case 'bag': return `<path d="M-30 0v-34a6 6 0 0 1 6-6h48a6 6 0 0 1 6 6V0z" fill="${c}"/><path d="M-14 -40q14-18 28 0" fill="none" stroke="${dk(c, 0.2)}" stroke-width="4"/><rect x="-30" y="-24" width="60" height="4" fill="${dk(c, 0.1)}"/>`;
      case 'photo': return `<g class="kws-flat"><rect x="-14" y="-4" width="28" height="4" rx="1" fill="#FFFFFF" stroke="#E2DCCF" stroke-width="0.8"/></g><g class="kws-up" opacity="0"><rect x="-17" y="-30" width="34" height="28" rx="1.5" fill="#FFFFFF" stroke="#E2DCCF"/><rect x="-14" y="-27" width="28" height="20" fill="#E6EEF0"/><path d="M-14 -7l9-9 6 5 7-8 6 12z" fill="#C3CFC0"/><circle cx="8" cy="-21" r="3" fill="#F1E3C4"/></g>`;
      case 'card': return `<g class="kws-flat"><rect x="-14" y="-3" width="28" height="3" rx="1" fill="${c}"/></g><g class="kws-up" opacity="0"><rect x="-15" y="-22" width="30" height="20" rx="2" fill="${c}"/><rect x="-11" y="-17" width="16" height="2.4" rx="1.2" fill="${dk(c, 0.25)}"/><rect x="-11" y="-11" width="22" height="2.4" rx="1.2" fill="${dk(c, 0.18)}"/></g>`;
      case 'plate': return `<ellipse cx="0" cy="-2" rx="24" ry="5" fill="#FFFFFF" stroke="#E2DCCF"/><ellipse cx="0" cy="-4" rx="14" ry="3.4" fill="${c}"/>`;
      case 'clothes': return `<g class="kws-flat"><rect x="-22" y="-8" width="44" height="8" rx="2" fill="${c}"/><rect x="-22" y="-8" width="44" height="2" fill="${lt(c, 0.15)}"/></g><g class="kws-up" opacity="0"><path d="M-16 -52l16-6 16 6 9 15-9 4v33h-32v-33l-9-4z" fill="${c}"/><path d="M-6 -57q6 6 12 0" fill="none" stroke="${dk(c, 0.2)}" stroke-width="1.5"/></g>`;
      case 'glass': return `<path d="M-8 -24h16l-2 24h-12z" fill="#E8F1F3" stroke="#CBD8DA"/><path d="M-7 -14h14l-1.4 14h-11.2z" fill="#CFE2E6"/>`;
      case 'marker': return `<rect x="-10" y="-3" width="20" height="4" rx="2" fill="${c}"/>`;
      default: return '';
    }
    function o2(pp) { return pp.screen || '#DDE6E3'; }
  }

  /* ---------- styles ---------- */
  const CSS = `
.kw-stage{position:relative;overflow:hidden;border-radius:20px;border:1px solid var(--hairline-light,#ECE8DF);background:#F3EEE4;aspect-ratio:var(--kws-ar,16/9);margin:0 0 24px;box-shadow:var(--shadow-soft,0 1px 2px rgba(0,0,0,.04))}
.kw-stage>svg{display:block;width:100%;height:100%;visibility:hidden}
.kw-stage.ready>svg{visibility:visible}
.kw-stage .hs{display:none}.kw-stage [data-hs=rest] .hs-rest,.kw-stage [data-hs=point] .hs-point,.kw-stage [data-hs=open] .hs-open,.kw-stage [data-hs=grip] .hs-grip{display:inline}
.kw-stage .kws-sway{animation:kws-sway 5s ease-in-out infinite alternate}
.kw-stage .kws-lamp{animation:kws-sway 7s ease-in-out infinite alternate}
.kw-stage .kws-label{opacity:0;transition:opacity 240ms cubic-bezier(.16,1,.3,1)}
.kw-stage .kws-label.on{opacity:1}
.kw-stage .kws-walker{transform:translateX(0)}
.kw-stage .kws-state.walking .kws-walker{animation:kws-walk 7s linear forwards}
.kw-stage .kws-state.walking .kws-leg1{animation:kws-step .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0}
.kw-stage .kws-state.walking .kws-leg2{animation:kws-step .5s ease-in-out infinite alternate-reverse;transform-box:fill-box;transform-origin:50% 0}
@keyframes kws-sway{from{transform:rotate(-1.2deg)}to{transform:rotate(1.2deg)}}
@keyframes kws-walk{from{transform:translateX(0)}to{transform:translateX(var(--wx))}}
@keyframes kws-step{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
.story-split.has-stage{display:block}
.story-split.has-stage .story-left{position:static;max-width:680px;margin:0 0 36px}
.story-split.has-stage .story-outcomes{display:none}
.story-split.has-stage .story-right{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);column-gap:36px;align-items:start;background:linear-gradient(160deg,#FFFFFF 0%,#FAF6F0 100%);border:1px solid var(--hairline-light,#ECE8DF);border-radius:28px;padding:40px;box-shadow:var(--shadow-soft,0 1px 2px rgba(0,0,0,.04))}
.story-split.has-stage .kws-side{grid-column:1;grid-row:1 / span 2;position:sticky;top:calc(var(--kws-top,120px) + 16px);z-index:4}
.story-split.has-stage .story-right>.story-scene{grid-column:2;grid-row:1;margin:-24px 0 8px;font-size:14px}
.story-split.has-stage .story-thread{grid-column:2;grid-row:2;gap:0}
.story-split.has-stage .kw-stage{margin:0;border-radius:16px;box-shadow:none}
.story-split.has-stage .kws-side .story-controls{position:static;justify-content:center;margin:16px 0 0;padding:0;border:0;background:none;flex-wrap:nowrap}
.story-split.has-stage .kws-side .story-trans-toggle{margin-left:0}
.story-split.has-stage .kws-side .story-controls{gap:8px}
.story-split.has-stage .kws-side .story-play-all{height:40px;padding:0 18px;font-size:14px;gap:8px}
.story-split.has-stage .kws-side .story-play-all svg{width:13px;height:13px}
.story-split.has-stage .kws-side .story-speed button{height:36px;min-width:44px;padding:0 8px}
.story-split.has-stage .kws-side .story-trans-toggle{height:40px;padding:0 16px;font-size:14px}
.story-split.has-stage .kws-side .story-trans-toggle .stt-long{display:none}
.story-split.has-stage .kws-side .story-trans-toggle .stt-short{display:inline}
@media (max-width:340px){.story-split.has-stage .kws-side .story-controls{flex-wrap:wrap;justify-content:center}}
@media (min-width:861px) and (max-width:1180px){.story-split.has-stage .kws-side .story-play-all .spa-long{display:none}.story-split.has-stage .kws-side .story-play-all .spa-short{display:inline-flex}.story-split.has-stage .story-right{padding:28px;column-gap:24px}}
/* bubbles, as on the homepage */
.story-split.has-stage .story-right>.story-scene,.story-split.has-stage .story-right>.story-scene *{color:var(--ink-tertiary,#9A9AA0)!important;background:none!important}
.story-split.has-stage .story-card-top>button{position:absolute;top:50%;right:12px;margin-top:-18px;width:36px;height:36px;--kw-sb:36px}
.story-split.has-stage .story-card{max-width:92%;margin:0 0 12px;padding:12px 60px 12px 18px;border-radius:16px;border-bottom-left-radius:4px;border:1px solid var(--hairline-light,#ECE8DF);box-shadow:none;background:var(--bg-surface,#fff)}
.story-split.has-stage .story-card.right{border-radius:16px;border-bottom-right-radius:4px;background:#EEF4FB;border-color:rgba(24,95,165,.15)}
.story-split.has-stage .story-card.is-active{box-shadow:0 0 0 2px var(--kws-green,#1FA84B)}
.story-split.has-stage .story-card-top{display:block;margin-bottom:2px}
.story-split.has-stage .story-speaker{font-family:var(--font-ui,Inter,sans-serif);font-size:11px;letter-spacing:.08em;color:var(--ink-tertiary,#9A9AA0)}
.story-split.has-stage .story-card.right .story-speaker{color:#0C447C}
.story-split.has-stage .story-line{font-size:18px;line-height:1.5}
.story-split.has-stage .story-trans{font-family:var(--font-ui,Inter,sans-serif)}
.story-split.has-stage{--kws-green:var(--accent,#1F4E4A);--kws-green-hover:var(--accent-bright,#2A6661)}
.story-split.has-stage .story-play-all,.story-split.has-stage .story-play-all.kw-play-all{background:var(--kws-green);color:#fff}
@media (hover:hover){.story-split.has-stage .story-play-all:hover,.story-split.has-stage .story-play-all.kw-play-all:hover{background:var(--kws-green-hover)}}
.story-split.has-stage .story-speed button.is-active{background:var(--kws-green);border-color:var(--kws-green);color:#fff}
.story-split.has-stage .story-trans-toggle[aria-pressed="true"]{border-color:var(--kws-green);color:var(--kws-green)}
/* button labels: centred on both axes, one line */
.story-split.has-stage .story-play-all,.story-split.has-stage .story-speed button,.story-split.has-stage .story-trans-toggle{display:inline-flex;align-items:center;justify-content:center;line-height:1;white-space:nowrap}
.story-split.has-stage .story-play-all>span{display:inline-flex;align-items:center;line-height:1}
.story-split.has-stage .story-play-all .spa-short,.story-split.has-stage .story-trans-toggle .stt-short{display:none}
.story-split.has-stage .story-speed button{font-family:var(--font-ui,Inter,sans-serif);font-weight:500;font-variant-numeric:tabular-nums}
@media (max-width:860px){
  .story-split.has-stage .story-left{margin-bottom:20px}
  .story-split.has-stage .story-right{display:block;padding:12px;border-radius:20px}
  .story-split.has-stage .story-right>.story-scene{display:none}
  .story-split.has-stage .kws-side{position:relative;top:auto;margin:-12px -12px 8px;padding:12px 12px 8px;border-radius:20px 20px 0 0;background:#FFFFFF}
  .story-split.has-stage .kws-side.is-pinned{position:sticky;top:var(--kws-top,110px);box-shadow:0 10px 18px -16px rgba(14,14,16,.45);border-radius:0 0 16px 16px}
  .story-split.has-stage .kw-stage.is-pinned{position:relative;top:auto;box-shadow:none}
  .story-split.has-stage .kws-side .story-controls{margin-top:8px;justify-content:space-between}
  /* compact lines: speaker inline, play button at the right */
  .story-split.has-stage .story-card{max-width:94%;margin:0 0 6px;padding:8px 44px 8px 10px;border-radius:12px;border-bottom-left-radius:4px}
  .story-split.has-stage .story-card.right{margin-left:auto;border-radius:12px;border-bottom-right-radius:4px}
  .story-split.has-stage .story-card-top{display:inline;margin:0}
  .story-split.has-stage .story-speaker{display:inline;margin-right:4px;font-size:10px}
  .story-split.has-stage .story-line{display:inline;font-size:16px;line-height:1.45}
  .story-split.has-stage .story-card-top>button{position:absolute;top:50%;right:6px;margin-top:-17px;width:34px;height:34px;min-width:0;min-height:0;--kw-sb:34px}
  .story-split.has-stage .story-card-top>button::after{content:'';position:absolute;inset:-5px}
  .story-split.has-stage .story-thread.show-trans .story-trans{margin-top:2px;font-size:12.5px;line-height:1.35}
  .story-split.has-stage .story-thread.show-trans .story-trans .st-hi{display:inline;margin-top:0}
  .story-split.has-stage .story-thread.show-trans .story-trans .st-en::after{content:' · ';color:var(--ink-tertiary,#9A9AA0)}
  .story-split.has-stage .story-thread.show-trans .story-card{max-width:100%;padding-right:8px}
  .story-split.has-stage .story-thread.show-trans .story-line::before{content:'';float:right;width:36px;height:30px}
  .story-split.has-stage .story-thread.show-trans .story-card-top>button{top:4px;margin-top:0;width:30px;height:30px}
  .story-split.has-stage .story-controls{gap:6px;padding:8px 0;margin-bottom:12px}
  /* phones: the whole row fits the card (no sideways page) */
  .story-split.has-stage .kws-side .story-controls{gap:5px;min-width:0;max-width:100%}
  .story-split.has-stage .kws-side .story-play-all{height:36px;padding:0 12px;flex:0 0 auto}
  .story-split.has-stage .kws-side .story-speed{flex:0 1 auto;min-width:0}
  .story-split.has-stage .kws-side .story-speed button{height:34px;min-width:36px;width:36px;padding:0}
  .story-split.has-stage .kws-side .story-trans-toggle{height:36px;padding:0 10px;font-size:13px;flex:0 1 auto;min-width:0}
  .story-split.has-stage .kws-side .story-speed button::after{left:-2px;right:-2px}
  .story-split.has-stage .story-play-all,.story-split.has-stage .story-speed button,.story-split.has-stage .story-trans-toggle{position:relative;min-height:34px;height:34px;padding-top:0;padding-bottom:0;font-size:13px}
  .story-split.has-stage .story-play-all{padding:0 14px;gap:6px}
  .story-split.has-stage .story-play-all .spa-long,.story-split.has-stage .story-trans-toggle .stt-long{display:none}
  .story-split.has-stage .story-play-all .spa-short,.story-split.has-stage .story-trans-toggle .stt-short{display:inline-flex}
  .story-split.has-stage .story-play-all svg{width:12px;height:12px}
  .story-split.has-stage .story-speed{gap:3px}
  .story-split.has-stage .story-speed button{min-width:40px;padding:0 4px;font-size:11px}
  .story-split.has-stage .story-trans-toggle{padding:0 12px}
  .story-split.has-stage .story-play-all::after,.story-split.has-stage .story-speed button::after,.story-split.has-stage .story-trans-toggle::after{content:'';position:absolute;left:0;right:0;top:-5px;bottom:-5px}
  .kw-stage{aspect-ratio:auto;height:var(--kws-h,220px);margin:0 0 16px;border-radius:16px}
  .kw-stage.is-pinned{position:sticky;z-index:4;top:var(--kws-top,120px);box-shadow:0 8px 24px -16px rgba(14,14,16,.35)}
}
@media (prefers-reduced-motion:reduce){.kw-stage .kws-sway,.kw-stage .kws-lamp,.kw-stage .kws-walker,.kw-stage .kws-leg1,.kw-stage .kws-leg2{animation:none!important}.kw-stage .kws-label{transition:none}}
`;

  /* ---------- tweens (overshoot-free) ---------- */
  const EASE = {
    inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    out: (t) => 1 - Math.pow(1 - t, 3),
    in: (t) => t * t * t,
    lin: (t) => t,
  };

  /* ---------- lip-sync helpers ---------- */
  const VISEME = { X: [0, 0, 0.3, 0], M: [0, 0, 0.3, 0], F: [0.08, 0, 0.4, 1], E: [0.42, 0, 1, 0], A: [0.85, 0, 0.3, 0], O: [0.6, 1, 0, 0] };
  const VIS = { a: 'A', 'ä': 'E', e: 'E', i: 'E', y: 'E', o: 'O', u: 'O', 'ö': 'O', 'ü': 'O', m: 'M', b: 'M', p: 'M', f: 'F', v: 'F', w: 'F' };
  const dec = (ch) => (ch.charCodeAt(0) - 97) / 25;
  function mouthPath(o, r, sp, sm, f) {
    const w = 6 + 1.6 * sp - 2.6 * r + 1.3 * sm;
    const cy = -1.7 * sm;
    const top = -0.6 - 2.1 * o * (1 - 0.3 * r);
    let bot = 0.8 + 8.6 * o * (1 - 0.25 * sp) + 1.3 * sm * (1 - o);
    if (f > 0.5) bot = Math.min(bot, 1.4);
    const k = 0.55 + 0.35 * r;
    return { d: `M${r2(-w)} ${r2(cy)}C${r2(-w * k)} ${r2(top)} ${r2(w * k)} ${r2(top)} ${r2(w)} ${r2(cy)}C${r2(w * k)} ${r2(bot * 1.33)} ${r2(-w * k)} ${r2(bot * 1.33)} ${r2(-w)} ${r2(cy)}Z`, w, top, bot };
  }

  /* ---------- word classes for acting ---------- */
  const W = (s) => new Set(s.split(' '));
  const SELF = W('ich mich mir mein meine meinen meinem meiner wir uns unser unsere unseren');
  const YOU = W('du dich dir dein deine deinen deinem deiner ihr euch euer eure');
  const YES = W('ja genau stimmt richtig klar natürlich gern gerne okay ok einverstanden sicher jawohl');
  const NO = W('nein nicht nie kein keine keinen keinem niemals nichts');
  const THINK = W('hmm hm vielleicht eigentlich wahrscheinlich vermutlich vermutung überlegen bestimmt wohl');
  const GOOD = W('danke schön super toll herrlich prima wunderbar freut freue lebendig gelungen klug spannend willkommen gute guten gut entspannend idee');
  const POINT = W('hier dort dorthin da schau guck sieh hör');
  const ASK = W('wie was wo wer warum wieso weshalb wann welche welcher welches woher wohin wofür');

  /* ============================================================
     Stage instance
     ============================================================ */
  function mountStage(split, scene, story) {
    const left = split.querySelector('.story-left');
    const right = split.querySelector('.story-right');
    const thread = split.querySelector('.story-thread');
    const controls = split.querySelector('.story-controls');
    if (!left || !right || !thread) return;
    const cards = Array.from(thread.querySelectorAll('.story-card'));
    const dlg = story.dialogue || [];
    if (!cards.length) return;
    const uid = 'kws' + Math.random().toString(36).slice(2, 7);

    // who is who: the first speaker stands left (A), the other right (B)
    const order = [];
    dlg.forEach((l) => { if (order.indexOf(l.speaker) < 0) order.push(l.speaker); });
    const female = story.femaleSpeakers || [];
    const nameA = (scene.cast && scene.cast.A && scene.cast.A.name) || order[0];
    const nameB = (scene.cast && scene.cast.B && scene.cast.B.name) || order[1] || order[0];
    const lineP = dlg.map((l) => (l.speaker === nameB && nameB !== nameA ? 'B' : 'A'));
    const specA = castFor(nameA, female.indexOf(nameA) >= 0, scene.cast && scene.cast.A);
    const specB = castFor(nameB, female.indexOf(nameB) >= 0, scene.cast && scene.cast.B);
    const pA = personSVG(specA, uid + 'a'), pB = personSVG(specB, uid + 'b');
    const set = (SETTINGS[scene.setting] || SETTINGS.home)();

    // texts (board / slide writing): hidden until a cue writes or shows them
    const texts = (scene.texts || []).map((t) => `<g class="kws-text" data-id="${t.id}" opacity="${t.shown ? 1 : 0}"><clipPath id="${uid}-t-${t.id}"><rect class="kws-wr" x="${t.x - (t.anchor === 'middle' ? 200 : 0)}" y="${t.y - (t.size || 22) * 1.1}" width="${t.shown ? 600 : 0}" height="${(t.size || 22) * 1.5}"/></clipPath><text clip-path="url(#${uid}-t-${t.id})" x="${t.x}" y="${t.y}" ${t.anchor ? `text-anchor="${t.anchor}"` : ''} ${t.mono ? 'font-family="JetBrains Mono, monospace" font-weight="600"' : FONT_DE} font-size="${t.size || 22}" fill="${t.color || '#2A2A2E'}">${t.t}</text></g>`).join('');
    // screens built into the setting (projector / monitor / window)
    const scr = (scene.screen && (set.screen || set.monitor || set.window || set.board)) || null;
    const screenStates = scr ? (scene.screen.states || []).map((s, i) => `<g class="kws-state" data-state="${i}" opacity="${i === 0 ? 1 : 0}">${screenArt(s.kind || s, scr.x, scr.y, scr.w, scr.h, s)}</g>`).join('') : '';
    const monitorFrame = set.monitor ? `<rect x="${set.monitor.x - 8}" y="${set.monitor.y - 8}" width="${set.monitor.w + 16}" height="${set.monitor.h + 16}" rx="6" fill="#3E4646"/>` : '';
    const props = (scene.props || []).map((p) => `<g class="kws-prop" data-id="${p.id}">${propSVG(p)}</g>`).join('');
    const labels = (scene.labels || []).map((l) => `<text class="kws-label" data-id="${l.id}" x="${l.x}" y="${l.y}" text-anchor="middle" ${FONT_DE} font-size="${l.size || 16}"></text>`).join('');
    const MIR = 'matrix(-1 0 0 1 920 0)';
    const svgStr = `<svg viewBox="0 0 800 500" role="img" aria-label="${esc(scene.alt || ('Illustration: ' + nameA + ' and ' + nameB + ' act out the conversation while it plays.'))}" preserveAspectRatio="xMidYMid slice">
      <defs>${pA.defs}${pB.defs}</defs>
      <g class="kws-world">
        ${set.back}
        ${monitorFrame}<g class="kws-scr">${screenStates}</g>
        ${texts}
        <g class="kws-pA">${pA.body}</g>
        <g transform="${MIR}"><g class="kws-pB">${pB.body}</g></g>
        ${set.top}
        ${props}
        <g class="kws-armsA">${pA.armF}${pA.armN}</g>
        <g transform="${MIR}"><g class="kws-armsB">${pB.armF}${pB.armN}</g></g>
        ${set.front}
        ${scene.split ? `<rect x="452" y="0" width="16" height="500" fill="${dk(set.wall || '#F3EEE4', 0.09)}"/><rect x="452" y="0" width="3" height="500" fill="${dk(set.wall || '#F3EEE4', 0.14)}"/>` : ''}
        ${labels}
      </g></svg>`;
    function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

    const host = document.createElement('div');
    host.className = 'kw-stage';
    host.innerHTML = svgStr;
    const svg = host.querySelector('svg');
    const q = (sel) => svg.querySelector(sel);
    const qa = (sel) => Array.from(svg.querySelectorAll(sel));

    /* ---------- placement: desktop = sticky left column, narrow = above the lines ---------- */
    const narrowMQ = window.matchMedia ? window.matchMedia('(max-width: 860px)') : null;
    const phoneMQ = window.matchMedia ? window.matchMedia('(max-width: 600px)') : null;
    split.classList.add('has-stage');
    // Homepage layout: one card — the picture with the controls under it,
    // beside (desktop) or above (narrow) the conversation.
    const side = document.createElement('div');
    side.className = 'kws-side';
    right.insertBefore(side, right.firstChild);
    side.append(host);
    if (controls) side.append(controls);
    function place() { fit(); }

    /* ---------- state ---------- */
    const mkP = () => ({ x: 0, by: 0, head: 0, nod: 0, shake: 0, ex: 2.2, ey: 0, blink: 0, brow: 0, smile: 0, mouth: 'X', bunLag: 0, m: [0, 0, 0.3, 0], talk: 0 });
    const RIGS = { A: pA.rig, B: pB.rig };
    const REST = {
      A: { N: { x: RIGS.A.shN[0] + RIGS.A.L2 - 6, y: 320 }, F: { x: RIGS.A.shF[0] + 4, y: 366 } },
      B: { N: { x: RIGS.B.shN[0] + RIGS.B.L2 - 6, y: 320 }, F: { x: RIGS.B.shF[0] + 4, y: 366 } },
    };
    const S = {
      cam: { k: 0, fx: 460, fy: 200, mx: 460, z: 1 },
      A: mkP(), B: mkP(),
      hand: { AN: { ...REST.A.N }, AF: { ...REST.A.F }, BN: { ...REST.B.N }, BF: { ...REST.B.F } },
      hs: { AN: 'rest', AF: 'rest', BN: 'rest', BF: 'rest' },   // hand shapes
    };
    const G = {
      A: grabParts(q('.kws-pA'), q('.kws-armsA')),
      B: grabParts(q('.kws-pB'), q('.kws-armsB')),
    };
    function grabParts(body, arms) {
      const g = { body, head: body.querySelector('.kws-head'), gaze: body.querySelector('.kws-gaze'), brows: body.querySelector('.kws-brows'), mouth: body.querySelector('.kws-mouth'), bun: body.querySelector('.kws-bun') };
      g.m = g.mouth.querySelector('.m'); g.mc = g.mouth.querySelector('.mc'); g.teeth = g.mouth.querySelector('.teeth'); g.tongue = g.mouth.querySelector('.tongue');
      g.eyes = Array.from(body.querySelectorAll('.kws-eye')); g.glint = body.querySelector('.kws-glint');
      g.armN = arms.querySelector('.kws-armN'); g.armF = arms.querySelector('.kws-armF');
      [g.armN, g.armF].forEach((a) => { a._up = a.querySelector('.up'); a._fo = a.querySelector('.fo'); });
      return g;
    }
    const mir = (p, x) => (p === 'B' ? 920 - x : x);
    // props: world positions + who holds them
    const PROPS = {};
    (scene.props || []).forEach((p) => {
      const el = svg.querySelector(`.kws-prop[data-id="${p.id}"]`);
      PROPS[p.id] = { def: p, el, x: p.x, y: p.y || 330, home: { x: p.x, y: p.y || 330 }, hold: null, up: 0, rot: 0, flat: el && el.querySelector('.kws-flat'), upEl: el && el.querySelector('.kws-up') };
    });

    /* ---------- tweens ---------- */
    let tweens = [];
    function tw(obj, key, to, dur, ease, delay) {
      tweens = tweens.filter((x) => { if (x.obj === obj && x.key === key) { x.res(); return false; } return true; });
      return new Promise((res) => {
        if (reduce || !dur) { obj[key] = to; res(); kick(); return; }
        tweens.push({ obj, key, from: null, to, dur, ease: EASE[ease || 'inOut'], start: performance.now() + (delay || 0), res });
        kick();
      });
    }
    function stepTweens(now) {
      tweens = tweens.filter((x) => {
        if (now < x.start) return true;
        if (x.from === null) x.from = x.obj[x.key];
        const t = Math.min(1, (now - x.start) / x.dur);
        x.obj[x.key] = x.from + (x.to - x.from) * x.ease(t);
        if (t >= 1) { x.res(); return false; }
        return true;
      });
    }
    const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));

    /* ---------- IK ---------- */
    function ik(rig, which, tx, ty, ox, oy) {
      const sh = which === 'N' ? rig.shN : rig.shF;
      const sx = sh[0] + ox, sy = sh[1] + oy;
      let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy);
      const max = (rig.L1 + rig.L2) * 0.94, min = Math.abs(rig.L1 - rig.L2) + 6;
      if (d > max) { dx *= max / d; dy *= max / d; d = max; }
      if (d < min) d = min;
      const phi = Math.atan2(-dx, dy);
      const a = Math.acos(clamp1((rig.L1 * rig.L1 + d * d - rig.L2 * rig.L2) / (2 * rig.L1 * d)));
      const b = Math.acos(clamp1((rig.L1 * rig.L1 + rig.L2 * rig.L2 - d * d) / (2 * rig.L1 * rig.L2)));
      const k = 180 / Math.PI;
      // Natural range: the upper arm never swings up behind the shoulder or
      // over the head (that read as the arm turning in a circle), and the
      // elbow only bends one way. Out of range → clamp the upper arm and aim
      // the forearm at the target from there.
      const wrap = (v) => { while (v > 180) v -= 360; while (v <= -180) v += 360; return v; };
      let up = wrap((phi + a) * k), fo = -(Math.PI - b) * k;
      if (up < -150 || up > 55) {
        up = clamp(up, -150, 55);
        const ex = sx - Math.sin(up / k) * rig.L1, ey = sy + Math.cos(up / k) * rig.L1;
        fo = clamp(wrap(Math.atan2(-(tx - ex), ty - ey) * k - up), -170, 0);
      }
      return [sx, sy, up, fo];
    }
    // a hand's WORLD position (for holding props)
    function handWorld(p, which) { const h = S.hand[p + which], c = S[p]; return { x: mir(p, h.x + c.x), y: h.y + c.by }; }

    /* ---------- render ---------- */
    const setA = (el, a, v) => { if (el && el._c !== v) { el.setAttribute(a, v); el._c = v; } };
    const world = q('.kws-world');
    // desktop framing: the people and the table edge, not the empty table front
    const DESK = scene.view || [130, 62, 640, 320];
    host.style.setProperty('--kws-ar', DESK[2] + ' / ' + DESK[3]);
    const view = { w: 560, h: 380 };
    let phone = !!(phoneMQ && phoneMQ.matches);
    function renderP(p, t) {
      const c = S[p], g = G[p];
      c.by = reduce ? 0 : Math.sin(t / (p === 'A' ? 690 : 770)) * 0.9;
      setA(g.body, 'transform', `translate(${r2(c.x)} ${r2(c.by)})`);
      const live = audioFrame(p);
      const tgt = live || VISEME[c.mouth] || VISEME.X;
      const kf = live ? 0.7 : 0.45;
      for (let i = 0; i < 4; i++) c.m[i] += (tgt[i] - c.m[i]) * kf;
      c.talk += (((live ? live[0] : 0) * 1.4) - c.talk) * 0.15;
      const mp = mouthPath(c.m[0], c.m[1], c.m[2], c.smile * (1 - c.m[0]), c.m[3]);
      setA(g.m, 'd', mp.d); setA(g.mc, 'd', mp.d);
      setA(g.teeth, 'y', r2(mp.top - 0.4)); setA(g.teeth, 'height', r2(c.m[3] > 0.5 ? 3 : 2.2 + 1.2 * c.m[2]));
      setA(g.teeth, 'opacity', c.m[0] > 0.12 || c.m[3] > 0.5 ? 1 : 0);
      setA(g.tongue, 'cy', r2(mp.bot * 1.15)); setA(g.tongue, 'rx', r2(mp.w * 0.55));
      setA(g.tongue, 'opacity', c.m[0] > 0.35 ? 1 : 0);
      const sh = Math.sin(c.shake * Math.PI) * 2.2;
      setA(g.head, 'transform', `translate(${r2(sh * 0.7)} 0) rotate(${r2(c.head + c.nod + c.talk)} 302 232)`);
      setA(g.gaze, 'transform', `translate(${r2(c.ex + sh * 0.5)} ${r2(c.ey)})`);
      const ry = r2(3.8 * Math.max(0.08, 1 - c.blink) * (1 - 0.42 * c.smile));
      g.eyes.forEach((e) => setA(e, 'ry', ry));
      setA(g.glint, 'opacity', ry > 2 ? 0.9 : 0);
      setA(g.brows, 'transform', `translate(0 ${r2(-c.brow * 2.6)})`);
      if (g.bun) {
        const h = c.head + c.nod;
        c.bunLag += (h - c.bunLag) * 0.1;
        setA(g.bun, 'transform', `rotate(${r2((c.bunLag - h) * 1.8)} 290 166)`);
      }
      ['N', 'F'].forEach((w) => {
        const h = S.hand[p + w];
        const [sx, sy, a1, a2] = ik(RIGS[p], w, h.x + c.x, h.y, c.x, c.by);
        const arm = w === 'N' ? g.armN : g.armF;
        setA(arm, 'data-hs', holding(p, w) ? 'grip' : S.hs[p + w]);
        setA(arm._up, 'transform', `translate(${r2(sx)} ${r2(sy)}) rotate(${r2(a1)})`);
        setA(arm._fo, 'transform', `translate(0 ${RIGS[p].L1}) rotate(${r2(a2)})`);
      });
    }
    function render(t) {
      renderP('A', t); renderP('B', t);
      Object.values(PROPS).forEach((o) => {
        if (o.hold) { const w = handWorld(o.hold[0], o.hold[1]); o.x = w.x - o.gx; o.y = w.y - o.gy; }
        setA(o.el, 'transform', `translate(${r2(o.x)} ${r2(o.y)}) rotate(${r2(o.rot)})`);
        if (o.flat) { setA(o.flat, 'opacity', r2(1 - o.up)); setA(o.upEl, 'opacity', r2(o.up)); }
      });
      if (phone) {
        const vw = view.w * S.cam.z, vh = view.h * S.cam.z;
        const x0 = clamp(S.cam.mx - vw / 2, 0, 800 - vw);
        const cy = (scene.camY !== undefined ? scene.camY : 206) - (1 - S.cam.z) * 60;
        const y0 = clamp(cy - vh / 2, 0, 500 - vh);
        setA(svg, 'viewBox', `${r2(x0)} ${r2(y0)} ${r2(vw)} ${r2(vh)}`);
        setA(world, 'transform', '');
        return;
      }
      setA(svg, 'viewBox', DESK.join(' '));
      const s = 1 + 0.025 * S.cam.k;
      setA(world, 'transform', `translate(${r2(S.cam.fx)} ${r2(S.cam.fy)}) scale(${r2(s * 1000) / 1000}) translate(${r2(-S.cam.fx)} ${r2(-S.cam.fy)})`);
    }

    /* ---------- acting primitives ---------- */
    const other = (p) => (p === 'A' ? 'B' : 'A');
    const busy = { A: 0, B: 0 };
    const busyFor = (p, ms) => { busy[p] = Math.max(busy[p], performance.now() + ms); };
    const handTok = { AN: 0, AF: 0, BN: 0, BF: 0 };
    function blink(p) { if (reduce) return; const c = S[p]; tw(c, 'blink', 1, 70, 'in').then(() => tw(c, 'blink', 0, 120, 'out')); }
    function look(p, ex, ey, head, slow) {
      const c = S[p];
      if (Math.abs(head - c.head) > 4) blink(p);
      tw(c, 'ex', ex, 140, 'out'); tw(c, 'ey', ey, 140, 'out');
      return tw(c, 'head', head, slow ? 700 : 460, 'inOut', 90);
    }
    const lookAtOther = (p, slow) => look(p, 2.2, 0, 2, slow);
    // look at a WORLD point (prop, board): eyes and head turn toward it
    function lookAt(p, wx, wy) {
      const c = S[p];
      const lx = mir(p, wx) - c.x, dx = lx - 315, dy = wy - 195;
      const ang = Math.atan2(dy, Math.abs(dx));
      const behind = dx < -10;
      const ex = clamp(dx / 40, -2.4, 2.4), ey = clamp(dy / 50, -2.6, 2.6);
      return look(p, ex, ey, behind ? -3 : clamp(ang * 9, -6, 7));
    }
    function nod(p, amt) { const c = S[p]; return tw(c, 'nod', amt || 2.6, 170, 'out').then(() => tw(c, 'nod', 0, 320, 'inOut')); }
    async function shake(p) {
      const c = S[p]; if (reduce) return;
      await tw(c, 'shake', 0.5, 130, 'inOut'); await tw(c, 'shake', -0.5, 220, 'inOut'); await tw(c, 'shake', 0.5, 220, 'inOut'); await tw(c, 'shake', 0, 140, 'inOut');
    }
    function smile(p, amt, hold) { const c = S[p]; tw(c, 'smile', amt, 260).then(() => wait(hold || 900)).then(() => { if (!c.keepSmile) tw(c, 'smile', 0, 400); }); }
    // hands: targets in the person's LOCAL frame (body-relative)
    function handTo(p, w, lx, ly, dur, ease) { const h = S.hand[p + w]; return Promise.all([tw(h, 'x', lx, dur, ease), tw(h, 'y', ly, dur, ease)]); }
    function handToWorld(p, w, wx, wy, dur, ease) { return handTo(p, w, mir(p, wx) - S[p].x, wy, dur, ease); }
    function handRest(p, w, dur) { const r = REST[p][w]; S.hs[p + w] = 'rest'; return handTo(p, w, r.x, r.y, dur || 480); }
    const holding = (p, w) => Object.values(PROPS).some((o) => o.hold && o.hold[0] === p && o.hold[1] === w);
    // a gesture: go, hold, come back — unless a newer action took the hand
    function gesture(p, w, lx, ly, hold, go, shape) {
      if (holding(p, w)) return;
      const k = p + w, tok = ++handTok[k];
      S.hs[k] = shape || 'open';
      handTo(p, w, lx, ly, go || 300, 'out').then(() => wait(hold)).then(() => { if (tok === handTok[k] && !holding(p, w)) handRest(p, w, 520); });
    }
    // Talking hands stay low: a small shift from the rest pose (a few units,
    // never above the chest), slow in and out, so the arm reads as body
    // movement rather than a gesture. Arms only rise for real actions
    // (writing, picking up, drinking).
    function soft(p, w, dx, dy, hold, shape) {
      if (holding(p, w)) return;
      const r = REST[p][w], k = p + w, tok = ++handTok[k];
      S.hs[k] = shape || 'rest';
      handTo(p, w, r.x + dx, r.y + dy, 520, 'inOut').then(() => wait(hold)).then(() => { if (tok === handTok[k] && !holding(p, w)) handRest(p, w, 700); });
    }
    const G_ = {
      chest: (p) => soft(p, 'N', -10, -6, 600),
      offer: (p) => soft(p, 'N', 12, -8, 600, 'open'),
      palm: (p) => { soft(p, 'N', 8, -8, 600, 'open'); S[p].brow = Math.max(S[p].brow, 0); tw(S[p], 'brow', 1, 200, 'out'); },
      beat: (p) => soft(p, 'N', 4 + Math.random() * 4, -3 - Math.random() * 4, 260),
      think: (p) => { soft(p, 'N', -6, -4, 700); look(p, 1.2, -2.4, -3, true); },
      open: (p) => { soft(p, 'N', 12, -8, 700, 'open'); soft(p, 'F', -8, -6, 700, 'open'); },
    };
    // Pointing: look at the thing; the hand only turns a little toward it.
    function point(p, wx, wy) {
      lookAt(p, wx, wy);
      const r = REST[p].N, lx = mir(p, wx) - S[p].x;
      soft(p, 'N', clamp((lx - r.x) * 0.12, -6, 14), -8, 800, 'point');
    }

    /* ---------- props + texts ---------- */
    async function pick(p, id, w) {
      const o = PROPS[id]; if (!o) return;
      w = w || 'N';
      const k = p + w, tok = ++handTok[k];
      busyFor(p, 1600);
      o.gx = 0; o.gy = o.def && (o.def.type === 'mug' || o.def.type === 'glass') ? -13 : -2;   // cups are held by the body
      lookAt(p, o.x, o.y);
      await handToWorld(p, w, o.x, o.y + o.gy, 560, 'inOut'); if (tok !== handTok[k]) return;
      o.hold = [p, w];
      tw(o, 'up', 1, 240);
      await handTo(p, w, 384, 302, 560, 'inOut');
      lookAtOther(p);
    }
    async function show(p, id) {            // hold it out toward the other person
      const o = PROPS[id]; if (!o) return;
      if (!o.hold) await pick(p, id);
      const w = o.hold ? o.hold[1] : 'N';
      await handTo(p, w, 400, 300, 560, 'inOut');
    }
    async function toEar(p, id) {
      const o = PROPS[id]; if (!o) return;
      const w = 'F';
      const k = p + w, tok = ++handTok[k];
      busyFor(p, 2400);
      lookAt(p, o.x, o.y);
      await handToWorld(p, w, o.x, o.y - 2, 600, 'inOut'); if (tok !== handTok[k]) return;
      o.gx = 0; o.gy = -2; o.hold = [p, w]; tw(o, 'up', 1, 240);
      await handTo(p, w, 282, 214, 800, 'inOut');
      look(p, 1.4, 0.6, -2, true);
    }
    async function sip(p, id) {             // lift a cup to the mouth, drink, set it down
      const o = PROPS[id]; if (!o) return;
      if (!o.hold) await pick(p, id);
      if (!o.hold) return;
      const w = o.hold[1], k = p + w, tok = handTok[k];
      busyFor(p, 2600);
      await handTo(p, w, 380, 256, 800, 'inOut'); if (tok !== handTok[k]) return;
      look(p, 1.6, 0.6, 1, true);
      await wait(700); if (tok !== handTok[k]) return;
      putBack(id);
    }
    async function putBack(id) {
      const o = PROPS[id]; if (!o || !o.hold) return;
      const [p, w] = o.hold;
      await handToWorld(p, w, o.home.x, o.home.y + o.gy, 640, 'inOut');
      o.hold = null; o.x = o.home.x; o.y = o.home.y; tw(o, 'up', 0, 200);
      handRest(p, w);
    }
    function screenState(id, n) {
      const host2 = id === 'screen' ? q('.kws-scr') : (PROPS[id] && PROPS[id].el);
      if (!host2) return;
      host2.querySelectorAll('.kws-state').forEach((s) => {
        const on = String(s.dataset.state) === String(n);
        s.style.transition = reduce ? '' : 'opacity 400ms cubic-bezier(.16,1,.3,1)';
        s.setAttribute('opacity', on ? 1 : 0);
        s.classList.toggle('walking', on && !reduce && s.querySelector('.kws-walker') !== null);
      });
    }
    const TXT = {};
    (scene.texts || []).forEach((t) => { const g = svg.querySelector(`.kws-text[data-id="${t.id}"]`); TXT[t.id] = { def: t, g, clip: g.querySelector('.kws-wr'), text: g.querySelector('text'), w: 0 }; });
    async function writeText(p, id, color, instant) {
      const T = TXT[id]; if (!T) return;
      if (color) T.text.setAttribute('fill', color);
      T.g.setAttribute('opacity', 1);
      const full = 600;
      if (instant || reduce || !p) { T.clip.setAttribute('width', full); return; }
      // the writer reaches to the text and writes it left to right
      const bb = T.text.getBBox();
      const k = p + 'N', tok = ++handTok[k];
      busyFor(p, 1400);
      lookAt(p, bb.x + bb.width / 2, bb.y + bb.height / 2);
      await handToWorld(p, 'N', bb.x, bb.y + bb.height * 0.7, 700, 'inOut');
      const st = { v: 0 };
      const x0 = T.def.anchor === 'middle' ? T.def.x - 200 : T.def.x;
      const len = (bb.x - x0) + bb.width;
      const run = tw(st, 'v', 1, Math.max(260, 70 * (T.def.t.length + 2)), 'lin');
      const step = () => {
        T.clip.setAttribute('width', r2((bb.x - x0) + bb.width * st.v + (st.v >= 1 ? full : 0)));
        if (tok === handTok[k]) { const h = S.hand[k]; h.x = mir(p, bb.x + bb.width * st.v) - S[p].x; h.y = bb.y + bb.height * (0.55 + 0.25 * Math.sin(st.v * 18)); }
        if (st.v < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      await run;
      T.clip.setAttribute('width', len + full);
      if (tok === handTok[k]) wait(300).then(() => { if (tok === handTok[k]) handRest(p, 'N', 520); });
    }
    function showLabel(id, wordEl, text) {
      const L = svg.querySelector(`.kws-label[data-id="${id}"]`); if (!L) return;
      if (wordEl) L.setAttribute('fill', getComputedStyle(wordEl).color);
      L.textContent = text || (wordEl ? wordEl.textContent.replace(/[.,!?]/g, '').trim() : '');
      L.classList.add('on');
    }
    const hideLabels = () => qa('.kws-label').forEach((l) => l.classList.remove('on'));

    /* ---------- lip sync ---------- */
    const TR = scene.tracks || {};
    const live = { p: null, i: -1 };
    function currentAudio() { return window.KW_currentAudio ? window.KW_currentAudio() : null; }
    function audioFrame(p) {
      if (live.p !== p) return null;
      const tr = TR[live.i];
      const a = currentAudio();
      if (!tr || !a || a.paused || a.ended || !a.src || a.src.indexOf(tr.id) < 0) return null;
      const f = a.currentTime * 50, i = Math.floor(f), u = f - i;
      if (i < 0 || i >= tr.o.length) return null;
      const at = (str, j) => dec(str[Math.min(j, str.length - 1)]);
      const o = at(tr.o, i) * (1 - u) + at(tr.o, i + 1) * u;
      const closed = tr.c[i] === '1', tuck = tr.f[i] === '1';
      return [closed ? 0 : (tuck ? 0.08 : o), at(tr.r, i), at(tr.s, i), tuck ? 1 : 0];
    }
    // Fallback (no track for this clip, e.g. browser speech): mouth shapes per word.
    const mouthT = { A: [], B: [] };
    function stopMouth(p) { mouthT[p].forEach(clearTimeout); mouthT[p] = []; S[p].mouth = 'X'; }
    function sayWord(p, text) {
      stopMouth(p);
      if (audioFrame(p)) return;
      const w = text.toLowerCase().replace(/[^a-zäöüß]/g, '');
      if (reduce) { S[p].mouth = 'E'; return; }
      const syl = Math.max(1, (w.match(/[aeiouyäöü]+/g) || []).length);
      const dur = 140 + 150 * syl + 10 * w.length;
      const seq = [];
      for (const ch of w) { const v = VIS[ch]; if (v && v !== seq[seq.length - 1]) seq.push(v); }
      if (!seq.length) seq.push('E');
      const step = dur / (seq.length + 0.4);
      seq.forEach((v, k) => mouthT[p].push(setTimeout(() => { if (!audioFrame(p)) S[p].mouth = v; }, k * step)));
      mouthT[p].push(setTimeout(() => { S[p].mouth = 'X'; }, dur));
    }
    // A clip with no word sync and no track (speech synthesis): a soft talking loop.
    let loopT = null;
    function talkLoop(p) {
      clearInterval(loopT);
      loopT = setInterval(() => {
        if (live.p !== p) { clearInterval(loopT); return; }
        const a = currentAudio();
        const synth = window.speechSynthesis && window.speechSynthesis.speaking;
        const playing = (a && !a.paused && !a.ended) || synth;
        if (!playing || audioFrame(p) || mouthT[p].length) { if (!mouthT[p].length && !audioFrame(p)) S[p].mouth = 'X'; return; }
        S[p].mouth = reduce ? 'E' : ['A', 'E', 'O', 'M', 'E', 'X'][(Math.random() * 6) | 0];
      }, 115);
    }

    /* ---------- camera ---------- */
    function camTo(p) {
      tw(S.cam, 'mx', p === 'A' ? 438 + S.A.x * 0.4 : p === 'B' ? 486 : 460, 1000, 'inOut');
      tw(S.cam, 'z', p ? 0.88 : 1, 1100, 'inOut');
      if (reduce) return;
      const pt = p === 'A' ? [S.A.x + 312, 200] : p === 'B' ? [608 - S.B.x, 200] : null;
      if (pt) { tw(S.cam, 'fx', pt[0], 900); tw(S.cam, 'fy', pt[1], 900); }
      tw(S.cam, 'k', pt ? 1 : 0, 1000, 'inOut');
    }

    /* ---------- the director ---------- */
    const CUES = {};
    (scene.cues || []).forEach((c) => { const k = c.l + ':' + (c.w === undefined ? 'start' : c.w); (CUES[k] = CUES[k] || []).push(c); });
    const runCue = (c, i, wordEl) => {
      if (c.delay && !c._d) { setTimeout(() => runCue(Object.assign({}, c, { _d: 1 }), i, wordEl), reduce ? 0 : c.delay); return; }
      const by = c.by || lineP[i];
      switch (c.a) {
        case 'write': writeText(by, c.id, c.color === 'word' && wordEl ? getComputedStyle(wordEl).color : c.color); break;
        case 'show-text': writeText(null, c.id, c.color === 'word' && wordEl ? getComputedStyle(wordEl).color : c.color, true); break;
        case 'pick': pick(by, c.p, c.hand); break;
        case 'show': show(by, c.p); break;
        case 'ear': toEar(by, c.p); break;
        case 'put': putBack(c.p); break;
        case 'point': { const t = c.p && PROPS[c.p] ? [PROPS[c.p].x, PROPS[c.p].y - 16] : (c.text && TXT[c.text] ? (() => { const b = TXT[c.text].text.getBBox(); return [b.x + b.width / 2, b.y + b.height / 2]; })() : c.at); if (t) point(by, t[0], t[1]); if (c.look !== false && t) lookAt(other(by), t[0], t[1]); break; }
        case 'look': { const t = c.p && PROPS[c.p] ? [PROPS[c.p].x, PROPS[c.p].y - 16] : c.at; if (t) lookAt(by, t[0], t[1]); break; }
        case 'screen': screenState(c.s || 'screen', c.n); break;
        case 'label': showLabel(c.id, wordEl, c.text); break;
        case 'smile': smile(by, c.amt || 0.9, c.hold || 1200); if (c.both) smile(other(by), 0.7, c.hold || 1200); break;
        case 'nod': nod(by, c.amt || 3); break;
        case 'open': G_.open(by); break;
        case 'gesture': if (G_[c.g]) G_[c.g](by); break;
        case 'step': tw(S[by], 'x', c.x || 0, c.dur || 700, 'inOut'); break;
        case 'type': typing(by, c.p, c.dur || 1600); break;
        case 'sip': sip(by, c.p); break;
        default: break;
      }
    };
    async function typing(p, id, dur) {
      const o = PROPS[id]; if (!o) return;
      const k1 = p + 'N', t1 = ++handTok[k1];
      await handToWorld(p, 'N', o.x + (p === 'A' ? -10 : 10), o.y - 8, 300, 'inOut');
      const end = performance.now() + dur;
      while (performance.now() < end && t1 === handTok[k1]) {
        await handToWorld(p, 'N', o.x + (p === 'A' ? -16 : 16) + Math.random() * 14, o.y - 10 + Math.random() * 4, 110, 'inOut');
      }
      if (t1 === handTok[k1]) handRest(p, 'N');
    }
    let lastGesture = { A: 0, B: 0 }, words = 0;
    function lineStart(i) {
      const p = lineP[i], o = other(p);
      live.p = p; live.i = i; words = 0;
      busyFor(p, 2400); busyFor(o, 2400);
      camTo(p);
      lookAtOther(p); lookAtOther(o);
      const text = (cards[i] && cards[i].querySelector('.story-line') || {}).textContent || '';
      if (/\?\s*$/.test(text)) tw(S[p], 'brow', 0.8, 260, 'out'); else tw(S[p], 'brow', 0, 260);
      tw(S[o], 'brow', 0, 300);
      (CUES[i + ':start'] || []).forEach((c) => runCue(c, i, null));
      talkLoop(p);
    }
    function lineEnd(i) {
      const p = lineP[i];
      live.p = null; clearInterval(loopT);
      stopMouth(p);
      if (!holding(p, 'N')) { handTok[p + 'N']++; handRest(p, 'N', 560); }
      hideLabels();
      (CUES[i + ':end'] || []).forEach((c) => runCue(c, i, null));
      // the listener answers the end of a line with a small nod
      if (!reduce && Math.random() < 0.6) setTimeout(() => nod(other(p), 2), 180);
    }
    function onWord(i, wi, el) {
      const p = lineP[i], o = other(p);
      const raw = el.textContent.trim();
      const w = raw.toLowerCase().replace(/[^a-zäöüß]/g, '');
      sayWord(p, raw);
      words++;
      const now = performance.now();
      const cues = CUES[i + ':' + wi] || [];
      cues.forEach((c) => runCue(c, i, el));
      const cueHands = cues.some((c) => /write|pick|show|ear|point|open|gesture|type/.test(c.a));
      if (YES.has(w)) nod(p, 3);
      if (NO.has(w) && w !== 'nicht' && w !== 'kein' && w !== 'keine') shake(p);
      if (GOOD.has(w) || (w.length > 6 && Array.from(GOOD).some((g) => g.length > 5 && w.indexOf(g) === 0))) { smile(p, 0.8, 900); smile(o, 0.6, 900); }
      if (cueHands || now - lastGesture[p] < 1800) return;
      let g = null;
      if (SELF.has(w) && /\br-(subject|possessive|pronoun|reflexive)\b/.test(el.className + ' r-subject')) g = 'chest';
      else if (YOU.has(w) || raw === 'Sie' && wi > 0) g = 'offer';
      else if (THINK.has(w)) g = 'think';
      else if (ASK.has(w) && wi < 3) g = 'palm';
      else if (POINT.has(w)) g = 'pointOut';
      else if (/\br-(verb|object|adjective|akkusativ|dativ|noun)\b/.test(el.className) && Math.random() < 0.25) g = 'beat';
      if (!g) return;
      lastGesture[p] = now;
      if (g === 'pointOut') {
        const tgt = scene.pointAt ? scene.pointAt : null;
        if (tgt) { point(p, tgt[0], tgt[1]); lookAt(o, tgt[0], tgt[1]); }
        else G_.offer(p);
      } else G_[g](p);
    }
    function outro() {
      if (reduce) return;
      busyFor('A', 2600); busyFor('B', 2600);
      camTo(null);
      lookAtOther('A'); lookAtOther('B');
      setTimeout(() => { smile('A', 0.8, 1400); smile('B', 0.8, 1400); nod('B', 2.4); }, 300);
      (scene.outro || []).forEach((c, k) => setTimeout(() => runCue(c, dlg.length - 1, null), 500 + k * 600));
    }

    /* ---------- idle life ---------- */
    const idle = { A: { blink: 0, look: 0 }, B: { blink: 0, look: 0 } };
    const glances = (p) => {
      const opts = [[2.2, 0, 2], [2.2, 0, 3], [2.2, 0.4, 1], [1.2, 2.2, 4], [-1.6, 0.6, -3]];
      return opts[(Math.random() * opts.length) | 0];
    };
    function idleTick(now) {
      if (reduce) return;
      ['A', 'B'].forEach((p) => {
        const I = idle[p];
        if (now > I.blink) { blink(p); if (Math.random() < 0.18) setTimeout(() => blink(p), 260); I.blink = now + 2200 + Math.random() * 3600; }
        if (now > busy[p] && now > I.look) {
          const g = glances(p); look(p, g[0], g[1], g[2], true);
          I.look = now + 2600 + Math.random() * 3200;
        }
        // while the other speaks, an attentive nod now and then
        if (live.p === other(p) && now > busy[p] - 1200 && Math.random() < 0.004) nod(p, 1.8);
      });
    }

    /* ---------- frame loop (only while on screen) ---------- */
    let visible = false, raf = 0;
    function frame(now) {
      raf = 0;
      stepTweens(now); idleTick(now); render(now);
      if (visible || tweens.length) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }

    /* ---------- follow the Story player ---------- */
    let prev = -1, prevWord = null, wasPlaying = false, queued = false;
    function update() {
      queued = false;
      let active = -1;
      for (let k = 0; k < cards.length; k++) if (cards[k].classList.contains('is-active')) { active = k; break; }
      if (active !== prev) {
        if (prev >= 0) lineEnd(prev);
        prevWord = null;
        if (active >= 0) lineStart(active);
        else { camTo(null); if (prev === cards.length - 1) outro(); }
        prev = active;
      }
      const wordEl = active >= 0 ? cards[active].querySelector('.rw.speaking') : null;
      if (wordEl && wordEl !== prevWord) {
        const wi = Array.prototype.indexOf.call(cards[active].querySelectorAll('.story-line .rw'), wordEl);
        onWord(active, wi, wordEl);
      }
      prevWord = wordEl;
      const playing = !!(controls && controls.classList.contains('is-playing'));
      if (playing !== wasPlaying) { wasPlaying = playing; pin(playing); }
      kick();
    }
    const mo = new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(update); } });
    mo.observe(thread, { subtree: true, attributes: true, attributeFilter: ['class'] });
    if (controls) mo.observe(controls, { attributes: true, attributeFilter: ['class'] });

    /* ---------- narrow screens: the picture pins under the controls while the conversation plays ---------- */
    function pin(on) {
      const narrow = !!(narrowMQ && narrowMQ.matches);
      host.classList.toggle('is-pinned', on && narrow);
      side.classList.toggle('is-pinned', on && narrow);
      pinTop();
    }
    function pinTop() {
      const v = controls ? parseFloat(controls.style.getPropertyValue('--story-pin-top')) : NaN;
      const tb = document.getElementById('topbar'), nav = document.querySelector('.dash-nav');
      const top = isFinite(v) ? v : (tb ? tb.offsetHeight : 0) + (nav ? nav.offsetHeight : 0);
      side.style.setProperty('--kws-top', r2(top) + 'px');
    }
    function fit() {
      phone = !!(phoneMQ && phoneMQ.matches);
      const narrow = !!(narrowMQ && narrowMQ.matches);
      if (narrow) {
        const w = host.clientWidth || right.clientWidth || 320;
        const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
        const h = Math.round(clamp(Math.min(w * (phone ? 0.5 : 0.46), vh * 0.25), 140, 360));
        host.style.setProperty('--kws-h', h + 'px');
        if (phone) {
          let vh2 = Math.min(380, 560 * h / w), vw = vh2 * w / h;
          if (vw < 440) { vw = 440; vh2 = Math.min(500, vw * h / w); }
          view.w = vw; view.h = vh2;
        }
      }
      pinTop();
      kick();
    }

    /* ---------- go ---------- */
    (scene.texts || []).forEach((t) => { if (t.shown) writeText(null, t.id, null, true); });
    place();
    if (narrowMQ) (narrowMQ.addEventListener ? narrowMQ.addEventListener('change', place) : narrowMQ.addListener(place));
    if (phoneMQ) (phoneMQ.addEventListener ? phoneMQ.addEventListener('change', fit) : phoneMQ.addListener(fit));
    window.addEventListener('resize', fit, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((es) => {
        visible = es.some((e) => e.isIntersecting);
        if (visible) { kick(); if (es.some((e) => e.intersectionRatio >= 0.35)) enter(); }
      }, { threshold: [0, 0.35] }).observe(host);
    } else visible = true;
    let entered = false;
    function enter() {
      if (entered) return; entered = true;
      if (reduce) return;
      busyFor('A', 2000); busyFor('B', 2000);
      lookAtOther('A'); lookAtOther('B');
      setTimeout(() => { smile('A', 0.8, 900); tw(S.A, 'brow', 1, 200, 'out').then(() => wait(700)).then(() => tw(S.A, 'brow', 0, 300)); }, 400);
      setTimeout(() => smile('B', 0.7, 900), 700);
    }
    render(performance.now());
    host.classList.add('ready');
    kick();
    // debugging/testing hook (read-only snapshot)
    host._kws = { S, PROPS, lineP, live };
    return host;
  }

  /* ============================================================
     Boot: wait for the Story to render, then load its scene
     ============================================================ */
  function injectCSS() {
    if (document.getElementById('kw-stage-css')) return;
    const st = document.createElement('style'); st.id = 'kw-stage-css'; st.textContent = CSS; document.head.append(st);
  }
  const scenes = {};
  function loadScene(id) {
    if (!scenes[id]) {
      const url = new URL('stage/' + encodeURIComponent(id) + '.json?v=1', SCRIPT_SRC);
      url.search = new URL(SCRIPT_SRC).search;   // same cache-bust as this file
      scenes[id] = fetch(url.toString(), { credentials: 'same-origin' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    }
    return scenes[id];
  }
  function tryMount() {
    const C = window.CHAPTER;
    if (!C || !C.id || !C.story) return;
    document.querySelectorAll('.story-split').forEach((split) => {
      if (split._kws || !split.querySelector('.story-card')) return;
      split._kws = true;
      loadScene(C.id).then((scene) => {
        if (!scene || !split.isConnected) return;
        injectCSS();
        try { mountStage(split, scene, C.story); } catch (e) { if (window.console) console.warn('[story-stage]', e); }
      });
    });
  }
  // css: lets a page that mounts a stage itself (homepage, public/kw-home-stage.js) add the stylesheet.
  window.KW_StoryStage = { mount: mountStage, refresh: tryMount, css: injectCSS, castFor, personSVG };
  tryMount();
  new MutationObserver(() => tryMount()).observe(document.documentElement, { childList: true, subtree: true });
})();
