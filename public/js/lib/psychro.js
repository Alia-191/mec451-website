// Same code as server/lib/psychro.js, used in the browser for live 3D scenes.
// Psychrometric relations (ASHRAE Fundamentals, SI units).
// Temperatures in °C, pressures in kPa, humidity ratio in kg w.v./kg d.a.

export const P_ATM = 101.325;

// Saturation pressure of water vapour (Hyland-Wexler), kPa
export function pSat(t) {
  const T = t + 273.15;
  let lnP;
  if (t >= 0) {
    lnP = -5.8002206e3 / T + 1.3914993 - 4.8640239e-2 * T + 4.1764768e-5 * T ** 2
      - 1.4452093e-8 * T ** 3 + 6.5459673 * Math.log(T);
  } else {
    lnP = -5.6745359e3 / T + 6.3925247 - 9.677843e-3 * T + 6.2215701e-7 * T ** 2
      + 2.0747825e-9 * T ** 3 - 9.484024e-13 * T ** 4 + 4.1635019 * Math.log(T);
  }
  return Math.exp(lnP) / 1000;
}

export const wFromPv = (pv, P = P_ATM) => 0.622 * pv / (P - pv);
export const pvFromW = (w, P = P_ATM) => w * P / (0.622 + w);
export const wFromRH = (t, rh, P = P_ATM) => wFromPv(rh * pSat(t), P);
export const rhFromW = (t, w, P = P_ATM) => pvFromW(w, P) / pSat(t);
export const enthalpy = (t, w) => 1.006 * t + w * (2501 + 1.86 * t); // kJ/kg d.a.
export const specificVolume = (t, w, P = P_ATM) => 0.287042 * (t + 273.15) * (1 + 1.607858 * w) / P; // m3/kg d.a.

// Humidity ratio from dry-bulb and wet-bulb (psychrometric equation)
export function wFromWetBulb(t, twb, P = P_ATM) {
  const wsStar = wFromPv(pSat(twb), P);
  if (twb >= 0) {
    return ((2501 - 2.326 * twb) * wsStar - 1.006 * (t - twb)) / (2501 + 1.86 * t - 4.186 * twb);
  }
  return ((2830 - 0.24 * twb) * wsStar - 1.006 * (t - twb)) / (2830 + 1.86 * t - 2.1 * twb);
}

function bisect(f, lo, hi, iters = 80) {
  let flo = f(lo);
  for (let i = 0; i < iters; i++) {
    const mid = (lo + hi) / 2;
    const fm = f(mid);
    if (Math.sign(fm) === Math.sign(flo)) { lo = mid; flo = fm; } else { hi = mid; }
  }
  return (lo + hi) / 2;
}

export function wetBulb(t, w, P = P_ATM) {
  return bisect(twb => wFromWetBulb(t, twb, P) - w, -40, t);
}

export function dewPoint(w, P = P_ATM) {
  const pv = pvFromW(w, P);
  if (pv <= 0) return -Infinity;
  return bisect(td => pSat(td) - pv, -60, 100);
}

// Full state from dry-bulb + relative humidity (0..1)
export function stateFromRH(t, rh, P = P_ATM) {
  const ps = pSat(t);
  const pv = rh * ps;
  const w = wFromPv(pv, P);
  return {
    t, rh, w, pv, ps,
    pa: P - pv,
    h: enthalpy(t, w),
    v: specificVolume(t, w, P),
    twb: wetBulb(t, w, P),
    tdp: dewPoint(w, P)
  };
}

export function stateFromW(t, w, P = P_ATM) {
  return stateFromRH(t, rhFromW(t, w, P), P);
}
