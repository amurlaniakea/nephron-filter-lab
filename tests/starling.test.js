// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com>

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { computeStarling } from '../src/starling.js';

describe('computeStarling', () => {
  it('calcula valores fisiológicos estándar', () => {
    const res = computeStarling({ pgc: 60, pbs: 15, pigc: 29, kf: 12.5 });
    assert.equal(res.nfp, 16);
    assert.equal(res.gfr, 200);
  });

  it('refleja hipertensión glomerular', () => {
    const normal = computeStarling({ pgc: 60, pbs: 15, pigc: 29, kf: 12.5 });
    const htn = computeStarling({ pgc: 78, pbs: 15, pigc: 29, kf: 12.5 });
    assert.ok(htn.gfr > normal.gfr);
  });

  it('no permite GFR negativa cuando NFP es <= 0', () => {
    const res = computeStarling({ pgc: 40, pbs: 30, pigc: 25, kf: 12.5 });
    assert.equal(res.nfp, -15);
    assert.equal(res.gfr, 0);
  });
});
