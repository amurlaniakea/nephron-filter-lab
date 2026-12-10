// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Copyright (C) 2026 Pedro Sordo Martínez
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as
// published by the Free Software Foundation, either version 3 of the
// License, or (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public
// License along with this program. If not, see
// <https://www.gnu.org/licenses/>.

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