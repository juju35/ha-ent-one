// ── The top bar's scenes ──
// One per tab, at the primary school: the classroom, the exercise book, the coat rack and the liaison book, the letter
// box, the noticeboard at the gate, the photos of the class and the abacus. `k` is the drawing kit (hdKit), `d` what the
// tab says (hdFacts); each gives its wall (day and night), what is behind it, its picture and the part kept on a phone.

const hdHome = (k, d) => {
  const { night, p, TONE, BOOKS, R, C, F, L, G, TL, T, I, card, flat, kid, KIDS, table, pencil, sheet, pane, backdrop } = k;
  const s = [];
  // The alphabet and the blackboard: the date, or the name of the closure
  [..."ABCDEFGHIJ"].forEach((c, i) => {
    s.push(R(4 + i * 19, 3, 17, 13, ["#ff7a90", "#3fb8e8", "#ffc531", "#6bb04f"][i % 4], 2), T(12.5 + i * 19, 13.2, 10.5, "#fff", c));
  });
  s.push(R(4, 22, 190, 52, "#0b1d33", 2, 'opacity=".2"'), R(4, 20, 190, 52, p.wood2, 2), R(8, 24, 182, 44, night ? "#1f4a3c" : "#2f6b57", 1), TL(16, 37, 11, "#fff", d.closure || d.today, 166), L("M16 41h98", "#ffd257", 1.4), TL(16, 58, 14, "#fff", "7 × 8 = 56", 0, "", 'opacity=".9"'), L("M136 60l13 -24l13 24ZM168 40h16v16h-16Z", "#fff", 1.6, 'opacity=".9"'), R(8, 70, 182, 3, p.wood3, 1), R(30, 68.6, 12, 2, "#fff", 1), R(48, 68.6, 9, 2, "#ff9db0", 1));
  s.push(pane(214, 8, 58, 40, night ? "#a9683a" : "#ff9d5c"));
  // The map of the world, the desks
  s.push(R(292, 6, 74, 46, p.metal2, 2), R(294, 8, 70, 42, night ? "#3d6a8c" : "#bfe6fb", 1), F("M300 22q6 -10 15 -7q3 6 -2 9q2 8 -4 10q-6 -4 -9 -12ZM326 14q12 -5 19 1q0 8 -7 8q1 9 -4 14q-7 -3 -6 -12q-4 -5 -2 -11ZM346 30q8 -2 11 3q-3 7 -9 5Z", "#79c36a"));
  const desk = (x) => table(x, 60, 62, 4) + R(x + 6, 64, 50, 6, p.wood2, 1, 'opacity=".6"');
  s.push(desk(218), flat(226, 60, 24, 4, BOOKS[0]), flat(229, 56, 19, 4, BOOKS[1]), pencil(262, 60, 14, "#f2b03d", 62, 3.4), desk(294), sheet(302, 57, 22, 3, 0), G(338, 60, 1, C(0, -12, 9.5, "#4aa3df") + F("M-6 -16q5 -4 9 0q1 4 -3 5q-5 1 -6 -5ZM1 -8q5 -2 7 1q-2 4 -6 4Z", "#6bbf59") + L("M-9.5 -18a11.5 11.5 0 0 0 16 16M1 -1v1M-5 0h11", p.wood2, 1.8)));
  s.push(kid(388, 80, 1.6, { top: "#2fae9a", leg: "#38517a", hair: "#8a4a24", long: true, wave: true }));
  // What is waiting
  if (!d.closed) {
    s.push(kid(420, 80, 1.05, KIDS[0]), kid(442, 80, 1, KIDS[1]), card(466, 6, 90, 68, 6));
    d.counts.slice(0, 3).forEach(({ icon, label, count, tone }, i) => {
      const y = 18 + i * 21.5;
      s.push(C(478, y, 8, count ? TONE[tone] : TONE.ok), I(count ? icon : "checkBold", 478, y, 10.5, "#fff"), TL(490, y + 3.5, 9.6, p.ink, label, 44), T(545, y + 4.4, 12.5, count ? p.ink : p.mut, String(count), 18));
    });
  }
  return { wall: ["#fff6dd", "#fbe4b2", "#3a3322", "#2a2418"], back: backdrop({}), scene: s.join(""), focus: d.closed ? [510, 74] : [466, 92] };
};

const hdHomework = (k, d) => {
  const { night, num, R, C, F, L, G, A, TL, I, shade, box, table, pencil, backdrop } = k;
  const s = [table(0, 72, 556, 8, false)];
  // The exercise book open on its ruled pages: the next day and what is left for it, each line ticked once done
  const paper = night ? "#e3e6ea" : "#fff";
  const page = (x, skew, content) => `<g transform="translate(${x} 72) skewX(${skew})">${R(0, -62, 106, 62, paper, 1)}${Array.from({ length: 9 }, (_, i) => L(`M0 ${num(-6 - i * 6.2)}h106`, i % 2 ? "#c9d6ee" : "#a9bde3", 0.8)).join("")}${Array.from({ length: 9 }, (_, i) => L(`M${11 + i * 11} -62v62`, "#cfdaf0", 0.7)).join("")}${content}</g>`;
  const rows = [...d.todo, ...d.done].slice(0, 3);
  s.push(shade(190, 73, 150), R(72, 68, 236, 5, "#3f7fd0", 2));
  s.push(page(78, 6, L("M16 -62v62", "#f08a94", 1.2) + TL(20, -46, 10, "#2f5fc4", d.day, 80) + L("M20 -42h40", "#e5383b", 1.2) + rows.slice(0, 2).map((h, i) => TL(20, -28 + i * 16, 9.4, "#2f5fc4", h.due, 80)).join("")));
  s.push(page(192, -6, L("M96 -62v62", "#f08a94", 1.2) + (rows.length ? rows.map((h, i) => R(13, -53 + i * 17, 11, 11, "#fff", 2, 'stroke="#2f5fc4" stroke-width="1.4"') + (h.done ? L(`M15.5 ${num(-47.5 + i * 17)}l2.6 3l5.5 -7`, "#2f9e44", 2.4) : "") + TL(29, -43.5 + i * 17, 10, "#2f5fc4", h.title, 64)).join("") : I("checkBold", 52, -30, 26, "#2f9e44"))), L("M190 10V72", "#93a5c0", 2, 'opacity=".6"'));
  // A star once all is done, else the pen writing
  if (!d.todo.length) s.push(I("starFace", 312, 26, 27, "#ffb520"));
  else s.push(A("float", `<g transform="translate(306 66) rotate(24)">${R(-4.5, -58, 9, 46, "#2f5fc4", 3)}${R(-4.5, -30, 9, 4, "#ffd257")}${R(1, -58, 3, 46, "#000", 1, 'opacity=".15"')}${F("M-4.5 -12h9L1.2 0h-2.4Z", "#c8d2de")}${R(4.5, -56, 2, 18, "#dfe5ec", 1)}</g>`));
  // The rubber, the glue, the pencil case, the ruler
  s.push(G(30, 72, 1, box(-22, -13, 44, 13, "#fff", 2) + R(-22, -13, 26, 13, "#3f8fe0", 2) + R(4, -13, 4, 13, "#e5383b")), G(28, 59, 1, box(-6, -32, 12, 32, "#ffd23f", 2) + R(-6, -22, 12, 12, "#e5383b") + R(-6.5, -40, 13, 10, "#e5383b", 2)));
  s.push(pencil(356, 42, 18, "#4aa564", -12), pencil(374, 42, 24, "#f2b03d", -3), pencil(392, 42, 20, "#8f6bd0", 5), pencil(411, 42, 25, "#3f8fe0", 13), G(390, 72, 1, shade(0, 0, 60) + F("M-56 0q-6 0 -6 -6v-16q0 -10 10 -10H50q10 0 10 10v16q0 6 -6 6Z", "#e2574c") + F("M-62 -14H60V-6q0 6 -6 6H-56q-6 0 -6 -6Z", "#000", 'opacity=".1"') + L("M-52 -27H50", "#fff", 2.4, 'stroke-dasharray="2 2"') + R(-2, -29, 14, 4.5, "#ffd257", 2) + C(-34, -13, 7, "#fff", 'opacity=".9"') + I("star", -34, -13, 10, "#ffb520")));
  s.push(R(462, 58, 92, 14, "#ffd86b", 1.5, 'stroke="#d9a520"'), Array.from({ length: 17 }, (_, i) => L(`M${467 + i * 5} 58v${i % 5 ? 4 : 7}`, "#6b4d10", 1)).join(""), F("M470 56L548 56L548 12ZM510 48H540V31Z", night ? "#6fb7d8" : "#9bdcf5", 'fill-rule="evenodd" opacity=".75" stroke="#3f97bd"'));
  return { wall: ["#e8f3ff", "#c8def8", "#1b2c48", "#121e34"], back: backdrop({ pattern: "dots" }), scene: s.join(""), focus: [462, 92] };
};

const hdWords = (k, d) => {
  const { night, p, R, C, F, L, G, A, TL, I, shade, box, mark, bag, backdrop } = k;
  const s = [];
  // The coat rack of the corridor
  s.push(box(2, 10, 314, 9, p.wood, 2));
  ["cat", "fish", "flower", "tree", "rocketLaunch", "duck"].forEach((m, i) => {
    const x = 28 + i * 52;
    s.push(R(x - 9, -1, 18, 10, "#fff", 2, `opacity="${night ? 0.8 : 1}"`), I(m, x, 4, 9, ["#ff7a90", "#3fb8e8", "#ffc531", "#6bb04f", "#8f6bd0", "#ff8a4c"][i]), L(`M${x} 19v4`, p.metal2, 3));
  });
  const coat = (x, color, dark) => F(`M${x - 4} 20h8l11 7l4 23l-7 2l-3 -13v24h-18V39l-3 13l-7 -2l4 -23Z`, color) + L(`M${x} 21v41`, dark, 1.4) + [32, 42, 52].map((y) => C(x + 3, y, 1.2, "#fff")).join("") + F(`M${x - 5} 20q5 6 10 0l-2 7h-6Z`, dark);
  s.push(coat(28, "#e2574c", "#a93931"), bag(80, 66, 0.95, "#3f8fe0", "#2a69ad"), coat(132, "#f2b03d", "#b97c17"), bag(184, 66, 0.95, "#4aa564", "#2f7a46"), coat(236, "#8f6bd0", "#654799"), bag(288, 66, 0.95, "#ef7f4d", "#b9552a"));
  s.push(R(2, 70, 314, 5, p.wood3, 1.5), R(14, 75, 5, 5, p.wood2), R(300, 75, 5, 5, p.wood2));
  // The liaison book open on the word to sign, or on the last one, signed
  s.push(shade(414, 80, 80), R(334, 8, 164, 70, "#c93c34", 5), R(338, 11, 77, 63, p.paper, 2), R(417, 11, 77, 63, p.paper, 2), L("M416 11v63", "#b9a7a3", 2), TL(344, 25, 9.6, "#b5332c", d.word?.title || "—", 66), L("M345 32h62M345 39h62M345 46h50M345 53h58M345 60h40", "#b9c6da", 1.7), TL(424, 25, 9, "#5b6b80", d.t.sign, 62), R(424, 31, 63, 30, "#f4f7fb", 3, 'stroke="#aebccd" stroke-dasharray="3 2.5"'));
  if (d.toSign) s.push(A("float", `<g transform="translate(452 58) rotate(52)">${R(-4, -52, 8, 42, "#1f2d42", 3)}${R(-4, -26, 8, 3.5, "#ffd257")}${F("M-4 -10h8L1 0h-2Z", "#d5dce6")}</g>`), mark(490, 14, "crit", String(d.toSign), 8));
  else if (d.word) s.push(L("M430 51q6 -16 11 -9t-3 9q9 -14 14 -8q3 5 6 2q4 -5 6 1q3 4 14 -3", "#2f5fc4", 2.2), mark(490, 14, "ok", "", 8));
  // The stamp
  s.push(G(530, 80, 1, shade(0, 0, 22) + box(-19, -9, 38, 9, "#5b4a8a", 2) + box(-14, -20, 28, 12, "#7b63b8", 2) + R(-4, -42, 8, 22, p.wood2, 2) + C(0, -45, 8, p.wood)));
  return { wall: ["#ffe9e4", "#f9c9be", "#3c2523", "#291918"], back: backdrop({ floor: "tiles" }), scene: s.join(""), focus: [413, 90] };
};

const hdMessages = (k, d) => {
  const { night, p, R, C, F, L, A, TL, T, I, shade, box, card, kid, envelope, cloud, tree, backdrop, stars } = k;
  const s = [cloud(40, 22, 0.75), cloud(380, 14, 0.55), tree(24, 80, 1.15)];
  // The yellow letter box
  s.push(shade(118, 80, 36), R(94, 66, 48, 14, night ? "#5d6b82" : "#6f7c8c", 1), box(82, 14, 72, 56, "#ffc52b", 6), R(82, 14, 72, 11, "#e6a400", 6), R(92, 31, 52, 8, "#22303f", 2), L("M95 35h46", "#000", 2), R(94, 45, 48, 18, "#fff", 2), T(118, 57, 8.4, "#1d4f8f", d.t.tab_messages, 44));
  const plane = `<g transform="translate(306 22) rotate(-6)">${F("M-22 4L24 -12L6 15L0 6Z", "#fff", 'stroke="#9fb4c8" stroke-width=".8"')}${F("M0 6L24 -12L4 10Z", "#c9d8e8")}</g>`;
  if (d.unread) s.push(A("float", `<g transform="rotate(-7 118 26)">${envelope(118, 24, 40, 24)}</g>`), L("M176 44q30 -26 58 -10t50 -12", night ? "#a9c0e0" : "#fff", 2.2, 'stroke-dasharray="4 5"'), A("float", plane));
  // The pigeonholes: a letter for each unread message
  const slots = [1, 5, 2, 4, 7, 0, 6, 3].slice(0, d.unread);
  s.push(R(204, 34, 158, 46, p.wood2, 2));
  for (let i = 0; i < 8; i++) {
    const x = 208 + (i % 4) * 38;
    const y = 37 + (i >> 2) * 21;
    s.push(R(x, y, 35, 18.5, night ? "#2c2118" : "#7a5230", 1), R(x, y + 14, 35, 4.5, p.wood3), slots.includes(i) ? envelope(x + 17.5, y + 8, 23, 14) : i % 3 ? R(x + 5, y + 8, 25, 6, "#fff", 1, 'opacity=".75"') : "");
  }
  s.push(kid(394, 80, 1.62, { top: "#2f6fc4", leg: "#22385c", hair: "#2b2320", skin: "#c98f63", wave: true }), d.unread ? envelope(415, 18, 26, 16) : "");
  // The last senders
  s.push(card(440, 6, 116, 68, 7));
  d.messages.slice(0, 2).forEach((m, i) => {
    const y = 24 + i * 31;
    s.push(C(456, y, 10, i ? "#ef7f4d" : "#4aa564"), I("account", 456, y, 14, "#fff"), TL(472, y - 1, 9.8, p.ink, m.sender, 62), TL(472, y + 9, 7.8, p.mut, m.subject, 72), m.unread ? C(546, y - 3, 4, "#2f80ed") : I("checkAll", 544, y - 3, 12, "#2f9e44"));
  });
  if (!d.messages.length) s.push(I("emailOpenOutline", 498, 40, 30, p.mut));
  return { wall: ["#bfe0fb", "#f4faff", "#14233f", "#33507a"], back: stars() + backdrop({ floor: "concrete", skirt: false, hills: night ? ["#1f4a3a", "#1a3f31"] : ["#cfe8c4", "#a9d58c"] }), scene: s.join(""), focus: [78, 86] };
};

const hdNews = (k, d) => {
  const { night, p, num, R, C, F, L, G, A, T, I, box, kid, KIDS, tree, backdrop, stars } = k;
  const s = [];
  // The gate of the school, with its name
  const green = night ? "#46705e" : "#3f8f70";
  s.push(tree(16, 80, 1.3));
  for (let x = 40; x < 176; x += 11) s.push(R(x, 26, 3, 54, green), F(`M${x - 1} 26l2.5 -6l2.5 6Z`, green));
  s.push(R(36, 34, 142, 3.5, green), R(36, 70, 142, 3.5, green), box(174, 14, 18, 66, night ? "#7a5a48" : "#d9a07c", 1), R(171, 11, 24, 5, p.metal, 1), R(54, 42, 104, 22, night ? "#dfe4ea" : "#fff", 3), T(106, 57, 11.5, "#b5562a", d.school || "ENT ONE", 96));
  // The noticeboard: a poster for each news
  s.push(R(214, 60, 5, 20, p.wood2), R(424, 60, 5, 20, p.wood2), F("M200 12L322 -4L443 12Z", night ? "#74382c" : "#cf5a40"), R(206, 11, 231, 56, p.wood, 2), R(211, 16, 221, 46, night ? "#8a6540" : "#e9c08c", 1));
  const icons = ["bullhorn", "calendarStar", "school", "informationOutline"];
  const posters = d.news.slice(0, 4);
  const w = Math.min(96, 218 / (posters.length || 1) - 6);
  posters.forEach((n, i) => {
    const step = 218 / posters.length;
    const x = 212.5 + step * i + (step - w) / 2;
    s.push(`<g transform="rotate(${[-2, 1.5, -1, 2][i]} ${num(x + w / 2)} 18)">${R(x + 1, 20, w, 41, "#0b1d33", 1, 'opacity=".2"')}${R(x, 18, w, 41, ["#4a7fd0", "#3f9a5a", "#8f5fc4", "#e2744a"][i], 1.5)}${I(icons[i], x + w / 2, 32, 16, "#fff")}${T(x + w / 2, 48.5, 8.4, "#fff", n.title, w - 5)}${T(x + w / 2, 56.4, 7, "#fff", n.when, w - 5)}${C(x + w / 2, 19, 2.2, "#fff", 'stroke="#33445c" stroke-width=".6"')}</g>`);
  });
  if (!d.news.length) s.push(I("bullhornOutline", 322, 39, 28, "#fff", 'opacity=".7"'));
  if (d.news[0]?.fresh) s.push(A("pulse", C(num(212.5 + 109 / posters.length + w / 2), 16, 7.5, "#e5383b", 'stroke="#fff" stroke-width="1.4"') + I("star", num(212.5 + 109 / posters.length + w / 2), 16, 9.5, "#fff")));
  s.push(kid(464, 80, 1.5, { top: "#c2417f", leg: "#4a3560", hair: "#d9a441", long: true }), kid(490, 80, 1.02, KIDS[2]), G(530, 80, 1, R(-2.5, -48, 5, 48, p.metal2) + C(0, -52, 13, "#ffc531") + I("bullhorn", 0, -52, 17, "#7a4a08") + (d.news[0]?.fresh ? A("glow", L("M17 -60l6 -4M19 -52h7M17 -44l6 4", "#e2744a", 2.6)) : "")));
  return { wall: ["#ffe1b8", "#fff6e6", "#14233f", "#33507a"], back: stars() + backdrop({ floor: "grass", skirt: false, hills: night ? ["#1f4a3a", "#1a3f31"] : ["#d8e6b4", "#a7cf7a"] }), scene: s.join(""), focus: [450, 100] };
};

const hdBlog = (k, d) => {
  const { night, p, BOOKS, R, C, F, L, G, A, T, I, shade, box, kid, KIDS, table, backdrop } = k;
  const s = [];
  const fresh = d.blog[0]?.fresh;
  // The camera on its tripod
  const body = night ? "#46536a" : "#2f3b4d";
  s.push(shade(44, 80, 30), L("M44 40L24 79M44 40L64 79M44 40V79", night ? "#8593a9" : "#4a5666", 3), box(18, 14, 52, 30, body, 5), R(32, 8, 22, 8, body, 2), C(44, 29, 12, "#8593a9"), C(44, 29, 9, "#16243a"), C(44, 29, 5, "#3f7fd0"), C(41, 26, 2, "#fff"), R(58, 18, 8, 5, "#ffe58a", 1), C(24, 20, 1.8, "#e5383b"), fresh ? A("glow", L("M74 14l8 -5M76 21h9M74 28l8 5", "#ffb520", 2.6)) : "");
  // A photo on the line for each post
  const arts = [
    R(0, 0, 56, 42, "#9bd8f8") + C(44, 9, 5, "#ffc531") + F("M0 30q14 -9 28 -3t28 -4v19H0Z", "#7cc36a") + F("M12 32L26 8L42 32Z", "#8a93a3") + F("M20 18L26 8L33 18l-4 3l-3 -3l-3 3Z", "#fff"),
    R(0, 0, 56, 42, "#ffe2b8") + kid(16, 40, 0.85, KIDS[0]) + kid(38, 40, 0.85, KIDS[1]) + R(0, 38, 56, 4, "#cf9a5f"),
    R(0, 0, 56, 42, "#cfe9c2") + R(0, 30, 56, 12, "#8a5a34") + [10, 22, 34, 46].map((x, i) => L(`M${x} 32v-12`, "#3f9a4a", 2) + C(x, 17, 5, BOOKS[i])).join(""),
    R(0, 0, 56, 42, "#26406e") + C(28, 22, 11, "#f2b03d") + `<ellipse cx="28" cy="22" rx="19" ry="4.5" fill="none" stroke="#fff" stroke-width="2" transform="rotate(-16 28 22)"/>` + C(8, 8, 1, "#fff") + C(48, 34, 1.2, "#fff") + C(46, 7, 1, "#fff"),
  ];
  s.push(L("M92 8Q250 24 402 6", p.wood2, 1.6));
  d.blog.slice(0, 4).forEach((b, i) => {
    const [x, y, r] = [[134, 11.5, -3], [206, 15, 2], [278, 15, -2], [350, 11, 3]][i];
    s.push(`<g transform="rotate(${r} ${x} ${y})">${R(x - 31, y + 3, 64, 60, "#0b1d33", 2, 'opacity=".2"')}${R(x - 32, y + 1, 64, 60, night ? "#e8ebef" : "#fff", 2)}<svg x="${x - 28}" y="${y + 5}" width="56" height="42" viewBox="0 0 56 42">${arts[i]}</svg>${T(x, y + 56.5, 8, "#33445c", b.title, 56)}${R(x - 2, y - 4, 4, 11, "#e2744a", 1)}</g>`);
  });
  // The latest post on the screen
  s.push(table(402, 66, 154), R(418, 10, 92, 50, "#1b2738", 4), R(421.5, 13.5, 85, 43, "#fff", 1), R(421.5, 13.5, 85, 9, "#1fa396"), T(464, 20.6, 6.8, "#fff", d.blog[0]?.blog || d.t.tab_blog, 80), R(426, 26, 30, 25, "#ffd98f", 1), I("image", 441, 38, 15, "#e2744a"), L("M461 29h40M461 35h40M461 41h28", "#aebccd", 2.4), fresh ? R(461, 45, 40, 7.5, "#e5383b", 3) + T(481, 51, 6, "#fff", d.blog[0].when, 37) : "", F("M408 66l9 -6h94l9 6Z", p.metal2), G(536, 66, 1, box(-9, -17, 16, 17, "#ff8a4c", 3) + L("M7 -13q7 1 0 8", "#ff8a4c", 2.6) + A("float", L("M-4 -21q-2 -3 0 -5M2 -21q2 -3 0 -5", p.mut, 1.6))));
  return { wall: ["#e3f7f4", "#bfe9e3", "#17353a", "#0f2529"], back: backdrop({ pattern: "stripe" }), scene: s.join(""), focus: [416, 98] };
};

const hdSettings = (k, d) => {
  const { p, BOOKS, R, C, F, L, G, TL, I, shade, box, card, flat, toggle, backdrop } = k;
  const s = [];
  // The abacus
  s.push(shade(120, 80, 110), box(12, 2, 10, 78, p.wood, 3), box(218, 2, 10, 78, p.wood, 3), box(8, 0, 224, 7, p.wood2, 3), box(6, 72, 228, 8, p.wood2, 3));
  [["#e2574c", 4], ["#f2b03d", 7], ["#4aa564", 3], ["#3f8fe0", 6]].forEach(([color, left], i) => {
    const y = 16 + i * 15.5;
    s.push(R(22, y - 1, 196, 2, p.metal2));
    for (let j = 0; j < 10; j++) {
      const x = j < left ? 30 + j * 11.5 : 211 - (9 - j) * 11.5;
      s.push(`<ellipse cx="${x}" cy="${y}" rx="5.2" ry="7" fill="${color}"/><ellipse cx="${x - 1.5}" cy="${y - 2.5}" rx="1.4" ry="2" fill="#fff" opacity=".6"/>`);
    }
  });
  // The teacher's desk
  s.push(shade(320, 80, 66), box(256, 26, 128, 54, p.wood, 2), R(252, 22, 136, 6, p.wood3, 2));
  for (let i = 0; i < 4; i++) {
    const x = 261 + (i % 2) * 60;
    const y = 32 + (i >> 1) * 23;
    s.push(R(x, y, 57, 20, p.wood3, 2, `stroke="${p.wood2}"`), C(x + 28.5, y + 10, 3, p.metal), R(x + 14, y + 4, 29, 2, "#fff", 1, 'opacity=".35"'));
  }
  s.push(G(280, 22, 1, C(0, -9, 8.5, "#e2453c") + L("M0 -17q1 -4 4 -5", "#6b4a2a", 1.8) + F("M1 -19q6 -4 8 1q-5 3 -8 -1Z", "#4aa564") + L("M-5 -11q0 -4 3 -5", "#fff", 1.8, 'opacity=".7"')), flat(306, 22, 42, 6, BOOKS[1]), flat(310, 16, 34, 6, BOOKS[3]));
  // The tabs shown
  s.push(card(400, 4, 154, 71, 7));
  d.tabs.slice(0, 6).forEach(({ icon, label, color, on }, i) => {
    const x = 407 + (i % 2) * 73;
    const y = 17 + (i >> 1) * 22.5;
    s.push(C(x + 7, y, 7.5, color), I(icon, x + 7, y, 10, "#fff"), TL(x + 17, y + 3.3, 8.4, p.ink, label, 31), toggle(x + 50, y, on, 19));
  });
  return { wall: ["#f3f0ea", "#ded7ca", "#2e2a25", "#1e1b18"], back: backdrop({}), scene: s.join(""), focus: [140, 94] };
};

export const HD_SCENES = { home: hdHome, homework: hdHomework, words: hdWords, messages: hdMessages, news: hdNews, blog: hdBlog, settings: hdSettings };
