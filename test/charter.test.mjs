// ha-* charter: no filled button (an outline on a see-through face, the accent on the outline of the main action of a
// block), tiles with a 10 px radius, in the card and in the panel.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bundle } from '../scripts/bundle.mjs';

const css = bundle('src/ent-one-card/index.js') + bundle('src/ent-one-panel/index.js');
// The declarations of every CSS rule of the frontend with this exact selector.
const rules = (sel) => [...css.matchAll(new RegExp(`(?:^|['"\\s}])${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} ?\\{([^}]*)\\}`, 'g'))].map((m) => m[1]);
const rule = (sel) => rules(sel).join(';');

test('charter: no filled button', () => {
  for (const sel of ['.act', '.act.primary', '.file', '.filter', '.filter.on', '.kid', '.kid.on', '.pf-pill', '.pf-pill[aria-selected="true"]', '.pf-acts > .on']) {
    assert.ok(rule(sel), `${sel} is styled`);
    assert.doesNotMatch(rule(sel).replace(/background: ?(transparent|var\(--card-background-color, #fff\));?/g, ''), /background/, sel);
  }
  assert.match(rule('.act'), /border-radius: 18px/);
  assert.match(rule('.act'), /var\(--primary-text-color, #212121\) 18%, transparent/);
  assert.match(rule('.act.primary'), / 60%, transparent\)/);
  assert.equal(rules('.act.ghost').length, 0, 'Cancel is a plain neutral button');
});

test('charter: tiles with a 10 px radius', () => {
  const tiles = rules('.tile');
  assert.equal(tiles.length, 2);
  for (const r of tiles) assert.match(r, /border-radius: 10px/);
});
