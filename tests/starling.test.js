// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com>

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { computeStarling } from '../src/starling.js';

describe('computeStarling', () => {
  it('calcula deltaP, deltaPi, NFP y GFR fisiológicos', () => {
    const res = computeStarling({ pgc: 55, pbs: 15, pigc: 30, pibs: 0, kf: 12.5 });
    assert.equal(res.deltaP, 40);
    assert.equal(res.deltaPi, 30);
    assert.equal(res.nfp, 10);
    assert.equal(res.gfr, 125);
  });

  it('devuelve GFR 0 cuando NFP es negativa', () => {
    const res = computeStarling({ pgc: 40, pbs: 25, pigc: 30, pibs: 0, kf: 12.5 });
    assert.equal(res.nfp, -15);
    assert.equal(res.gfr, 0);
  });
});
