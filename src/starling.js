// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com>

export function computeStarling({ pgc, pbs, pigc, kf }) {
  const nfp = pgc - pbs - pigc;
  const gfr = kf * Math.max(0, nfp);
  return { nfp, gfr };
}
