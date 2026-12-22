// ── the illustrated header's picture ──────────────────────────────────────────
// A primary school's classroom: the alphabet on the wall, the blackboard, a window, the desks and a globe.
export function schoolRoomSvg(night) {
  const k = (day, dark) => (night ? dark : day);
  const letter = (c, i) => `<rect x="${224 + i * 12}" y="4" width="10" height="9" rx="1" fill="${["#ff7a90", "#3fb8e8", "#ffc531", "#6bb04f"][i % 4]}"/><text x="${229 + i * 12}" y="11.2" text-anchor="middle" font-size="7" font-weight="700" fill="#fff" font-family="sans-serif">${c}</text>`;
  return `${[..."ABCDEFG"].map(letter).join("")}
    <rect x="226" y="17" width="86" height="38" fill="${k("#a87447", "#6b4d35")}" rx="1.5"/>
    <rect x="229" y="20" width="80" height="32" fill="#2f5a48"/>
    <text x="254" y="37" text-anchor="middle" font-size="12" font-weight="500" fill="#fff" font-family="sans-serif">2+3=5</text>
    <path d="M284 28l5 9l5 -9ZM300 28v9M236 44h34" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
    <rect x="240" y="53" width="20" height="2" fill="#fff" rx="0.6"/>
    <rect x="331.5" y="1.5" width="35" height="27" rx="1.5" fill="${k("#fff", "#8b95a6")}"/>
    <rect x="334" y="4" width="30" height="22" fill="${k("#b7dff8", "#1f3255")}"/>
    <svg x="334" y="4" width="30" height="22" viewBox="334 4 30 22">${night ? `<circle cx="355" cy="10.16" r="9.6" fill="${k("#ffdf70", "#dfe8ff")}" opacity="${k("0.26", "0.14")}"/><circle cx="355" cy="10.16" r="3.2" fill="#f1ecd2"/><g fill="#d6cfae" opacity=".8"><circle cx="353" cy="8.66" r="0.77"/><circle cx="357.2" cy="11.56" r="0.96"/><circle cx="354.4" cy="13.56" r="0.48"/></g>` : `<circle cx="355.6" cy="10.6" r="10.8" fill="${k("#ffdf70", "#dfe8ff")}" opacity="${k("0.26", "0.14")}"/><circle cx="355.6" cy="10.6" r="3.6" fill="#ffb400"/>`}<g transform="translate(343 13.24) scale(0.32)"><g fill="${k("#e7f0f9", "#485c7e")}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g><path d="M-15 -6a9 9 0 0 1 9 -7M-1 -17a11 11 0 0 1 9 -2.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="${k("1", "0.22")}"/><path d="M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6" stroke="${k("#b7cfe6", "#2c3c5b")}" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".75"/></g><path d="M334 22.04q9 -3.96 18 -1.1t15 0V26H334Z" fill="${k("#8ccb6d", "#1f4a3a")}"/></svg>
    <path d="M349 4V26M334 15H364" stroke="${k("#fff", "#8b95a6")}" stroke-width="1.7"/>
    <rect x="329.5" y="28" width="39" height="2.4" rx="1" fill="${k("#e6e9ee", "#717b8c")}"/>
    <rect x="262" y="62" width="38" height="3.5" fill="${k("#d9a86a", "#7a5a40")}" rx="1"/>
    <path d="M266 65V80M296 65V80" stroke="#7b8794" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="270" y="58" width="14" height="4" fill="#e2574c" rx="0.6"/>
    <rect x="272" y="55" width="11" height="3" fill="#4f86c6" rx="0.6"/>
    <rect x="312" y="62" width="38" height="3.5" fill="${k("#d9a86a", "#7a5a40")}" rx="1"/>
    <path d="M316 65V80M346 65V80" stroke="#7b8794" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="318" y="60" width="15" height="2" fill="#fff"/>
    <path d="M336 61l8 -5" stroke="#ffb400" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="362" y="62" width="38" height="3.5" fill="${k("#d9a86a", "#7a5a40")}" rx="1"/>
    <path d="M366 65V80M396 65V80" stroke="#7b8794" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="383" cy="51" r="8.5" fill="#4aa3df"/>
    <path d="M378 47q4 -3 7 0q1 3 -2 4q-4 1 -5 -4M384 54q4 -2 6 1q-2 3 -5 3Z" fill="#6bbf59"/>
    <path d="M374.5 46a10 10 0 0 0 14 13M383 60v2" stroke="#a87447" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}
