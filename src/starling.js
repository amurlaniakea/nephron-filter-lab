// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com>

export function computeStarling({ pgc, pbs, pigc, pibs = 0, kf }) {
  const deltaP = pgc - pbs;
  const deltaPi = pigc - pibs;
  const nfp = deltaP - deltaPi;
  const gfr = kf * nfp > 0 ? kf * nfp : 0;
  return { pgc, pbs, pigc, pibs, deltaP, deltaPi, nfp, kf, gfr };
}
