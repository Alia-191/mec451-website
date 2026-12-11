// =============================================================
//  Engineering calculators for MEC451.
//  Every calculator: id, title, module, description, inputs[]
//  (key, label, unit, default, min?, step?) and compute(x) that
//  returns { results: [{label, value, unit}], steps: [string] }.
//  Defaults reproduce the lecture examples.
// =============================================================
import * as psy from './psychro.js';

const SIGMA = 5.67e-8;
const G = 9.81;
const r = (v, d = 2) => Number.isFinite(v) ? Number(v.toFixed(d)) : v;
const res = (label, value, unit = '', d = 2) => ({ label, value: r(value, d), unit });

export const calculators = [
  // ---------------- Module 1 / 6 : heat transfer -----------------
  {
    id: 'temperature', module: 'heat-transfer', title: 'Temperature scale converter',
    description: 'Convert two temperatures (°C) to K, °F and R, plus their difference.',
    inputs: [
      { key: 't1', label: 'Temperature 1', unit: '°C', default: 60 },
      { key: 't2', label: 'Temperature 2', unit: '°C', default: 15 }
    ],
    compute: ({ t1, t2 }) => {
      const conv = t => ({ K: t + 273, F: 1.8 * t + 32, R: 1.8 * t + 32 + 459 });
      const a = conv(t1), b = conv(t2), dt = t1 - t2;
      return {
        results: [
          res('T₁', a.K, 'K', 1), res('T₁', a.F, '°F', 1), res('T₁', a.R, 'R', 1),
          res('T₂', b.K, 'K', 1), res('T₂', b.F, '°F', 1), res('T₂', b.R, 'R', 1),
          res('ΔT', dt, 'K', 1), res('ΔT', 1.8 * dt, '°F = R', 1)
        ],
        steps: [`T(K) = T(°C) + 273`, `T(°F) = 1.8 T(°C) + 32`, `T(R) = T(°F) + 459`, `ΔT(°F) = 1.8 ΔT(K) = ${r(1.8 * dt, 1)}`]
      };
    }
  },
  {
    id: 'sensibleHeat', module: 'heat-transfer', title: 'Sensible heat & heating time',
    description: 'Q = m C ΔT and the time an electric element needs (no losses).',
    inputs: [
      { key: 'V', label: 'Water volume', unit: 'L', default: 150 },
      { key: 'C', label: 'Specific heat C', unit: 'kJ/kg·K', default: 4.18 },
      { key: 't1', label: 'Initial temperature', unit: '°C', default: 15 },
      { key: 't2', label: 'Final temperature', unit: '°C', default: 55 },
      { key: 'P', label: 'Heater power', unit: 'kW', default: 3 }
    ],
    compute: ({ V, C, t1, t2, P }) => {
      const m = V; const Q = m * C * (t2 - t1); const kWh = Q / 3600; const t = kWh / P;
      return {
        results: [res('Heat Q', Q, 'kJ', 0), res('Heat Q', kWh, 'kWh'), res('Heating time', t, 'h'), res('Heating time', t * 60, 'min', 0)],
        steps: [`m = ρV = ${m} kg`, `Q = mCΔT = ${m} × ${C} × ${t2 - t1} = ${r(Q, 0)} kJ`, `t = Q / P = ${r(kWh)} / ${P} = ${r(t)} h`]
      };
    }
  },
  {
    id: 'conduction', module: 'heat-transfer', title: 'Conduction through a plane wall (Fourier)',
    description: 'Q = kA ΔT / L and the daily energy lost.',
    inputs: [
      { key: 'k', label: 'Thermal conductivity k', unit: 'W/m·K', default: 0.72 },
      { key: 'A', label: 'Area A', unit: 'm²', default: 12 },
      { key: 'L', label: 'Thickness L', unit: 'm', default: 0.25 },
      { key: 't1', label: 'Hot surface T₁', unit: '°C', default: 22 },
      { key: 't2', label: 'Cold surface T₂', unit: '°C', default: 2 }
    ],
    compute: ({ k, A, L, t1, t2 }) => {
      const Q = k * A * (t1 - t2) / L;
      return {
        results: [res('Heat rate Q', Q, 'W', 1), res('Daily energy', Q * 24 / 1000, 'kWh/day'), res('Heat flux q', Q / A, 'W/m²', 1), res('R wall', L / (k * A), 'K/W', 4)],
        steps: [`Q = kA(T₁ − T₂)/L = ${k} × ${A} × ${t1 - t2} / ${L}`, `Q = ${r(Q, 1)} W`]
      };
    }
  },
  {
    id: 'convection', module: 'heat-transfer', title: 'Convection (Newton\'s law of cooling)',
    description: 'Q = h As (Ts − T∞). Leave Q = 0 to compute Q from h, or give Q to find h.',
    inputs: [
      { key: 'As', label: 'Surface area As', unit: 'm²', default: 0.4 },
      { key: 'Ts', label: 'Surface temperature Ts', unit: '°C', default: 90 },
      { key: 'Tinf', label: 'Fluid temperature T∞', unit: '°C', default: 25 },
      { key: 'h', label: 'h (used if Q = 0)', unit: 'W/m²·K', default: 10 },
      { key: 'Q', label: 'Known Q (to find h)', unit: 'W', default: 0 }
    ],
    compute: ({ As, Ts, Tinf, h, Q }) => {
      const dT = Ts - Tinf;
      if (Q > 0) {
        const hh = Q / (As * dT);
        return { results: [res('h', hh, 'W/m²·K')], steps: [`h = Q / (As ΔT) = ${Q} / (${As} × ${dT}) = ${r(hh)} W/m²·K`] };
      }
      const q = h * As * dT;
      return { results: [res('Q conv', q, 'W', 1), res('R conv', 1 / (h * As), 'K/W', 4)], steps: [`Q = h As (Ts − T∞) = ${h} × ${As} × ${dT} = ${r(q, 1)} W`] };
    }
  },
  {
    id: 'radiation', module: 'heat-transfer', title: 'Radiation (Stefan-Boltzmann)',
    description: 'Blackbody emission, real emission and net exchange with large surroundings.',
    inputs: [
      { key: 'A', label: 'Surface area', unit: 'm²', default: 2 },
      { key: 'eps', label: 'Emissivity ε', unit: '', default: 0.85, step: 0.01 },
      { key: 'Ts', label: 'Surface temperature', unit: '°C', default: 327 },
      { key: 'Tsurr', label: 'Surroundings temperature', unit: '°C', default: 27 }
    ],
    compute: ({ A, eps, Ts, Tsurr }) => {
      const T1 = Ts + 273, T2 = Tsurr + 273;
      const qmax = SIGMA * A * T1 ** 4, qe = eps * qmax, qnet = eps * SIGMA * A * (T1 ** 4 - T2 ** 4);
      const hrad = eps * SIGMA * (T1 ** 2 + T2 ** 2) * (T1 + T2);
      return {
        results: [res('Q emit,max (blackbody)', qmax, 'W', 1), res('Q emit (real)', qe, 'W', 1), res('Q rad (net)', qnet, 'W', 1), res('h rad', hrad, 'W/m²·K')],
        steps: [`Ts = ${T1} K, Tsurr = ${T2} K`, `Q = εσA(Ts⁴ − Tsurr⁴) = ${eps} × 5.67e−8 × ${A} × (${T1}⁴ − ${T2}⁴)`, `Q = ${r(qnet, 1)} W`]
      };
    }
  },
  {
    id: 'combined', module: 'building-science', title: 'Combined convection + radiation',
    description: 'Total heat loss of a surface, hrad and the parallel resistances.',
    inputs: [
      { key: 'A', label: 'Area As', unit: 'm²', default: 1.5 },
      { key: 'eps', label: 'Emissivity ε', unit: '', default: 0.9, step: 0.01 },
      { key: 'Ts', label: 'Surface temperature', unit: '°C', default: 60 },
      { key: 'Tinf', label: 'Air & walls temperature', unit: '°C', default: 20 },
      { key: 'h', label: 'Convection h', unit: 'W/m²·K', default: 8 }
    ],
    compute: ({ A, eps, Ts, Tinf, h }) => {
      const T1 = Ts + 273, T2 = Tinf + 273;
      const qc = h * A * (Ts - Tinf); const qr = eps * SIGMA * A * (T1 ** 4 - T2 ** 4);
      const hr = eps * SIGMA * (T1 ** 2 + T2 ** 2) * (T1 + T2);
      const Rc = 1 / (h * A), Rr = 1 / (hr * A), Req = 1 / (1 / Rc + 1 / Rr);
      return {
        results: [res('Q conv', qc, 'W', 1), res('Q rad', qr, 'W', 1), res('Q total', qc + qr, 'W', 1), res('h rad', hr, 'W/m²·K'), res('R conv', Rc, 'K/W', 4), res('R rad', Rr, 'K/W', 4), res('R eq (parallel)', Req, 'K/W', 4)],
        steps: [`Q conv = hAΔT = ${r(qc, 1)} W`, `Q rad = εσA(Ts⁴ − T∞⁴) = ${r(qr, 1)} W`, `h rad = εσ(Ts² + Tsurr²)(Ts + Tsurr) = ${r(hr)} W/m²·K`]
      };
    }
  },
  {
    id: 'plates', module: 'heat-transfer', title: 'Two black parallel plates',
    description: 'Heat transfer per unit area through air, vacuum, urethane and superinsulation.',
    inputs: [
      { key: 'T1', label: 'Hot plate T₁', unit: 'K', default: 400 },
      { key: 'T2', label: 'Cold plate T₂', unit: 'K', default: 300 },
      { key: 'L', label: 'Gap L', unit: 'm', default: 0.02 },
      { key: 'kair', label: 'k air', unit: 'W/m·K', default: 0.03 },
      { key: 'kur', label: 'k urethane', unit: 'W/m·K', default: 0.026 },
      { key: 'ksup', label: 'k superinsulation', unit: 'W/m·K', default: 0.00002 }
    ],
    compute: ({ T1, T2, L, kair, kur, ksup }) => {
      const dT = T1 - T2; const rad = SIGMA * (T1 ** 4 - T2 ** 4);
      const air = kair * dT / L;
      return {
        results: [res('(a) Air: conduction', air, 'W'), res('(a) Air: radiation', rad, 'W'), res('(a) Air: total', air + rad, 'W'), res('(b) Evacuated', rad, 'W'), res('(c) Urethane', kur * dT / L, 'W'), res('(d) Superinsulation', ksup * dT / L, 'W', 3)],
        steps: ['Air transmits radiation, so Q = Q cond + Q rad.', 'Opaque insulation blocks direct radiation; its apparent k already includes it.']
      };
    }
  },
  // ---------------- Module 2 : building science ------------------
  {
    id: 'wallNetwork', module: 'building-science', title: 'Wall thermal resistance network',
    description: 'Convection – conduction – convection in series: R values, Q, surface temperatures, U.',
    inputs: [
      { key: 'A', label: 'Wall area A', unit: 'm²', default: 12 },
      { key: 'L', label: 'Thickness L', unit: 'm', default: 0.25 },
      { key: 'k', label: 'Conductivity k', unit: 'W/m·K', default: 0.72 },
      { key: 'Ti', label: 'Inside air T∞1', unit: '°C', default: 22 },
      { key: 'hi', label: 'Inside h₁', unit: 'W/m²·K', default: 8 },
      { key: 'To', label: 'Outside air T∞2', unit: '°C', default: -3 },
      { key: 'ho', label: 'Outside h₂', unit: 'W/m²·K', default: 25 }
    ],
    compute: ({ A, L, k, Ti, hi, To, ho }) => {
      const Ri = 1 / (hi * A), Rw = L / (k * A), Ro = 1 / (ho * A), Rt = Ri + Rw + Ro;
      const Q = (Ti - To) / Rt;
      return {
        results: [res('R inside', Ri, 'K/W', 4), res('R wall', Rw, 'K/W', 4), res('R outside', Ro, 'K/W', 4), res('R total', Rt, 'K/W', 4), res('Heat loss Q', Q, 'W', 1), res('Inner surface T₁', Ti - Q * Ri, '°C', 1), res('Outer surface T₂', To + Q * Ro, '°C', 1), res('UA', 1 / Rt, 'W/K', 1), res('U', 1 / (Rt * A), 'W/m²·K')],
        steps: [`R total = ${r(Ri, 4)} + ${r(Rw, 4)} + ${r(Ro, 4)} = ${r(Rt, 4)} K/W`, `Q = ΔT / R total = ${Ti - To} / ${r(Rt, 4)} = ${r(Q, 1)} W`]
      };
    }
  },
  {
    id: 'insulation', module: 'building-science', title: 'Required insulation thickness',
    description: 'Thickness of insulation so the heat loss does not exceed Q max.',
    inputs: [
      { key: 'Rexist', label: 'Existing R total', unit: 'K/W', default: 0.0427, step: 0.0001 },
      { key: 'dT', label: 'ΔT (inside − outside)', unit: 'K', default: 25 },
      { key: 'A', label: 'Area', unit: 'm²', default: 12 },
      { key: 'kins', label: 'k insulation', unit: 'W/m·K', default: 0.04 },
      { key: 'Qmax', label: 'Max heat loss', unit: 'W', default: 150 }
    ],
    compute: ({ Rexist, dT, A, kins, Qmax }) => {
      const Rreq = dT / Qmax, Rins = Rreq - Rexist, L = Rins * kins * A;
      const Lr = Math.ceil(L * 1000 / 10) * 10 / 1000;
      const Qnew = dT / (Rexist + Lr / (kins * A));
      return {
        results: [res('R required', Rreq, 'K/W', 4), res('R insulation', Rins, 'K/W', 4), res('Thickness L', L * 1000, 'mm', 1), res('Use (rounded)', Lr * 1000, 'mm', 0), res('New heat loss', Qnew, 'W', 0), res('Old heat loss', dT / Rexist, 'W', 0)],
        steps: [`R req = ΔT / Q max = ${dT} / ${Qmax}`, `R ins = R req − R existing`, `L = R ins · k · A = ${r(L * 1000, 1)} mm`]
      };
    }
  },
  {
    id: 'windows', module: 'building-science', title: 'Window glazing comparison (U-factor)',
    description: 'Heat loss through two window types and the daily energy saved.',
    inputs: [
      { key: 'A', label: 'Window area', unit: 'm²', default: 3 },
      { key: 'U1', label: 'U single pane', unit: 'W/m²·K', default: 5.9 },
      { key: 'U2', label: 'U Low-E double', unit: 'W/m²·K', default: 1.6 },
      { key: 'dT', label: 'ΔT', unit: 'K', default: 20 }
    ],
    compute: ({ A, U1, U2, dT }) => {
      const q1 = U1 * A * dT, q2 = U2 * A * dT, s = q1 - q2;
      return { results: [res('Q single', q1, 'W', 0), res('Q Low-E', q2, 'W', 0), res('Saving', s, 'W', 0), res('Saving', 100 * s / q1, '%', 0), res('Daily saving', s * 24 / 1000, 'kWh/day')], steps: ['Q = U A ΔT for each window'] };
    }
  },
  {
    id: 'thermalStorage', module: 'building-science', title: 'Heat stored in a slab',
    description: 'Thermal storage of a concrete floor and its charging time.',
    inputs: [
      { key: 'rho', label: 'Density ρ', unit: 'kg/m³', default: 2300 },
      { key: 'C', label: 'Specific heat C', unit: 'J/kg·K', default: 880 },
      { key: 'A', label: 'Area', unit: 'm²', default: 20 },
      { key: 'th', label: 'Thickness', unit: 'm', default: 0.15 },
      { key: 'dT', label: 'Temperature rise', unit: 'K', default: 5 },
      { key: 'P', label: 'Solar gain', unit: 'kW', default: 1.5 }
    ],
    compute: ({ rho, C, A, th, dT, P }) => {
      const m = rho * A * th, Q = m * C * dT / 1000, kWh = Q / 3600;
      return { results: [res('Mass', m, 'kg', 0), res('Stored Q', Q, 'kJ', 0), res('Stored Q', kWh, 'kWh'), res('Charging time', kWh / P, 'h', 1)], steps: [`m = ρ A t = ${r(m, 0)} kg`, `Q = m C ΔT = ${r(Q, 0)} kJ`] };
    }
  },
  // ---------------- Module 3 : sound -----------------------------
  {
    id: 'sound', module: 'acoustics-solar', title: 'Speed of sound & wavelength',
    description: 'c = 20 √(273 + T), λ = c / f.',
    inputs: [
      { key: 'T', label: 'Air temperature', unit: '°C', default: 25 },
      { key: 'f', label: 'Frequency', unit: 'Hz', default: 1000 }
    ],
    compute: ({ T, f }) => {
      const c = 20 * Math.sqrt(273 + T), lam = c / f;
      const band = f < 20 ? 'Infrasound (< 20 Hz)' : f > 20000 ? 'Ultrasound (> 20 kHz)' : (f >= 600 && f <= 4000 ? 'Audible, speech range' : 'Audible');
      return { results: [res('Speed c', c, 'm/s', 1), res('Wavelength λ', lam, 'm', 4), { label: 'Range', value: band, unit: '' }], steps: [`c = 20√(273 + ${T}) = ${r(c, 1)} m/s`, `λ = c / f = ${r(lam, 4)} m`] };
    }
  },
  // ---------------- Module 4 : water supply ----------------------
  {
    id: 'hydrostatic', module: 'water-supply', title: 'Hydrostatic pressure',
    description: 'P = ρgh, and the height needed for a target pressure.',
    inputs: [
      { key: 'h', label: 'Height of water', unit: 'm', default: 25 },
      { key: 'rho', label: 'Density ρ', unit: 'kg/m³', default: 1000 },
      { key: 'Ptarget', label: 'Target pressure', unit: 'kPa', default: 150 }
    ],
    compute: ({ h, rho, Ptarget }) => {
      const P = rho * G * h / 1000;
      return { results: [res('Pressure', P, 'kPa'), res('Pressure', P / 100, 'bar', 3), res('Height for target', Ptarget * 1000 / (rho * G), 'm')], steps: [`P = ρgh = ${rho} × 9.81 × ${h} = ${r(P)} kPa`] };
    }
  },
  {
    id: 'topFloor', module: 'water-supply', title: 'Pressure at the top-floor fixture',
    description: 'Street pressure minus friction and elevation losses.',
    inputs: [
      { key: 'Ps', label: 'Street pressure', unit: 'kPa', default: 400 },
      { key: 'Pf', label: 'Friction losses', unit: 'kPa', default: 60 },
      { key: 'h', label: 'Fixture height', unit: 'm', default: 16 },
      { key: 'Pmin', label: 'Minimum needed', unit: 'kPa', default: 100 }
    ],
    compute: ({ Ps, Pf, h, Pmin }) => {
      const Pe = 1000 * G * h / 1000, Pfix = Ps - Pf - Pe, hmax = (Ps - Pf - Pmin) * 1000 / (1000 * G);
      return { results: [res('Elevation loss', Pe, 'kPa'), res('Pressure at fixture', Pfix, 'kPa', 1), { label: 'Status', value: Pfix >= Pmin ? 'OK ✔ enough pressure' : 'Not enough ✖', unit: '' }, res('Max height served', hmax, 'm', 1)], steps: [`ΔP elev = ρgh = ${r(Pe)} kPa`, `P fixture = ${Ps} − ${Pf} − ${r(Pe)} = ${r(Pfix, 1)} kPa`] };
    }
  },
  {
    id: 'pipeSize', module: 'water-supply', title: 'Pipe sizing by velocity',
    description: 'Minimum diameter for a design velocity and the velocity in a chosen pipe.',
    inputs: [
      { key: 'Q', label: 'Flow rate', unit: 'L/s', default: 1.2 },
      { key: 'v', label: 'Design velocity', unit: 'm/s', default: 2 },
      { key: 'D', label: 'Chosen standard D', unit: 'mm', default: 32 }
    ],
    compute: ({ Q, v, D }) => {
      const q = Q / 1000, Dmin = Math.sqrt(4 * q / (Math.PI * v)), va = q / (Math.PI / 4 * (D / 1000) ** 2);
      return { results: [res('D min', Dmin * 1000, 'mm', 1), res('Actual velocity', va, 'm/s'), { label: 'Check', value: va <= 1.5 ? 'OK for thermoplastic (≤ 1.5 m/s)' : va <= 3 ? 'OK for metal pipe (1.5–3 m/s)' : 'Too fast (> 3 m/s)', unit: '' }], steps: [`D = √(4Q / πv) = ${r(Dmin * 1000, 1)} mm`, `v = Q / A = ${r(va)} m/s`] };
    }
  },
  // ---------------- Module 5 : solar water heating ----------------
  {
    id: 'hotWaterDemand', module: 'solar-water-heating', title: 'Hot water demand',
    description: 'Monthly volume and daily energy demand of a household.',
    inputs: [
      { key: 'N', label: 'Persons', unit: '', default: 4 },
      { key: 'Vp', label: 'Use per person', unit: 'L/day', default: 40 },
      { key: 'days', label: 'Days', unit: '', default: 30 },
      { key: 'Tm', label: 'Mains (cold) Tm', unit: '°C', default: 15 },
      { key: 'Tw', label: 'Delivery Tw', unit: '°C', default: 55 }
    ],
    compute: ({ N, Vp, days, Tm, Tw }) => {
      const Vd = N * Vp, D = Vd * 4.18 * (Tw - Tm);
      return { results: [res('Daily volume', Vd, 'L', 0), res('Period volume', Vd * days, 'L', 0), res('Daily energy', D, 'kJ', 0), res('Daily energy', D / 3600, 'kWh'), res('Period energy', D * days / 3600, 'kWh', 1)], steps: [`V = ${N} × ${Vp} × ${days} = ${Vd * days} L`, `D = ρVC(Tw − Tm) = ${Vd} × 4.18 × ${Tw - Tm} = ${r(D, 0)} kJ/day`] };
    }
  },
  {
    id: 'tankBalance', module: 'solar-water-heating', title: 'Storage tank energy balance',
    description: 'Qu − Ql − Qtl = ms cp dT/dt.',
    inputs: [
      { key: 'm', label: 'Tank mass ms', unit: 'kg', default: 200 },
      { key: 'C', label: 'cp', unit: 'J/kg·K', default: 4180 },
      { key: 'Qu', label: 'Solar input Qu', unit: 'W', default: 1500 },
      { key: 'Ql', label: 'Load Ql', unit: 'W', default: 600 },
      { key: 'UA', label: '(UA)s', unit: 'W/°C', default: 1.8 },
      { key: 'Ts', label: 'Tank temperature', unit: '°C', default: 55 },
      { key: 'Tenv', label: 'Room temperature', unit: '°C', default: 20 }
    ],
    compute: ({ m, C, Qu, Ql, UA, Ts, Tenv }) => {
      const Qtl = UA * (Ts - Tenv), net = Qu - Ql - Qtl, rate = net * 3600 / (m * C);
      return { results: [res('Tank loss Qtl', Qtl, 'W', 1), res('Net rate', net, 'W', 1), res('Temperature change', rate, 'K/h')], steps: [`Qtl = (UA)s (Ts − Tenv) = ${r(Qtl, 1)} W`, `dT/dt = Qnet × 3600 / (ms cp) = ${r(rate)} K/h`] };
    }
  },
  {
    id: 'thermosyphon', module: 'solar-water-heating', title: 'Thermosyphon driving pressure',
    description: 'Δp = (ρcold − ρhot) g H.',
    inputs: [
      { key: 'H', label: 'Tank height above collector', unit: 'm', default: 1 },
      { key: 'rc', label: 'ρ cold', unit: 'kg/m³', default: 998 },
      { key: 'rh', label: 'ρ hot', unit: 'kg/m³', default: 975 }
    ],
    compute: ({ H, rc, rh }) => {
      const dp = (rc - rh) * G * H;
      return { results: [res('Driving pressure Δp', dp, 'Pa', 1)], steps: [`Δp = (${rc} − ${rh}) × 9.81 × ${H} = ${r(dp, 1)} Pa`, 'Warm water is lighter and rises, so no pump is needed.'] };
    }
  },
  {
    id: 'concentrator', module: 'solar-water-heating', title: 'Concentrating collector receiver',
    description: 'Receiver area from CR, tube diameter and absorbed power.',
    inputs: [
      { key: 'Aa', label: 'Aperture area Aa', unit: 'm²', default: 40 },
      { key: 'CR', label: 'Concentration ratio', unit: '', default: 25 },
      { key: 'L', label: 'Receiver length', unit: 'm', default: 10 },
      { key: 'Gs', label: 'Solar radiation', unit: 'W/m²', default: 800 },
      { key: 'eta', label: 'Optical efficiency', unit: '', default: 0.8, step: 0.01 }
    ],
    compute: ({ Aa, CR, L, Gs, eta }) => {
      const Ar = Aa / CR, D = Ar / (Math.PI * L), Q = Gs * Aa * eta;
      return { results: [res('Receiver area Ar', Ar, 'm²'), res('Tube diameter', D * 1000, 'mm', 1), res('Absorbed power', Q / 1000, 'kW'), res('Flux on receiver', Q / Ar / 1000, 'kW/m²', 1)], steps: [`Ar = Aa / CR = ${r(Ar)} m²`, `D = Ar / (πL) = ${r(D * 1000, 1)} mm`] };
    }
  },
  {
    id: 'heatExchanger', module: 'solar-water-heating', title: 'Heat exchanger (closed loop)',
    description: 'Heat transferred and domestic water outlet temperature.',
    inputs: [
      { key: 'mh', label: 'Antifreeze flow', unit: 'kg/s', default: 0.05 },
      { key: 'ch', label: 'Antifreeze C', unit: 'J/kg·K', default: 3600 },
      { key: 'thi', label: 'Antifreeze in', unit: '°C', default: 60 },
      { key: 'tho', label: 'Antifreeze out', unit: '°C', default: 40 },
      { key: 'mc', label: 'Water flow', unit: 'kg/s', default: 0.06 },
      { key: 'cc', label: 'Water C', unit: 'J/kg·K', default: 4180 },
      { key: 'tci', label: 'Water in', unit: '°C', default: 15 }
    ],
    compute: ({ mh, ch, thi, tho, mc, cc, tci }) => {
      const Q = mh * ch * (thi - tho), tco = tci + Q / (mc * cc);
      const Cmin = Math.min(mh * ch, mc * cc), eff = Q / (Cmin * (thi - tci));
      return { results: [res('Heat transferred', Q / 1000, 'kW'), res('Water out', tco, '°C', 1), res('Effectiveness', eff, '', 3)], steps: [`Q = ṁh ch (Th,in − Th,out) = ${r(Q, 0)} W`, `Tc,out = Tc,in + Q / (ṁc cc) = ${r(tco, 1)} °C`] };
    }
  },
  // ---------------- Module 7 / 8 : psychrometry --------------------
  {
    id: 'psychroState', module: 'psychrometry', title: 'Moist air state (DBT + RH)',
    description: 'Full psychrometric state: ω, Pv, h, v, WBT, dew point.',
    inputs: [
      { key: 't', label: 'Dry-bulb temperature', unit: '°C', default: 30 },
      { key: 'rh', label: 'Relative humidity', unit: '%', default: 50 },
      { key: 'P', label: 'Total pressure', unit: 'kPa', default: 101.325, step: 0.001 }
    ],
    compute: ({ t, rh, P }) => {
      const s = psy.stateFromRH(t, rh / 100, P);
      return {
        results: [res('Saturation pressure Ps', s.ps, 'kPa', 3), res('Vapour pressure Pv', s.pv, 'kPa', 3), res('Dry air pressure Pa', s.pa, 'kPa', 3), res('Humidity ratio ω', s.w, 'kg/kg d.a.', 5), res('Enthalpy h', s.h, 'kJ/kg d.a.'), res('Specific volume v', s.v, 'm³/kg d.a.', 3), res('Wet-bulb temperature', s.twb, '°C', 1), res('Dew-point temperature', s.tdp, '°C', 1), res('Wet-bulb depression', t - s.twb, 'K', 1)],
        steps: [`Pv = φ Ps = ${rh / 100} × ${r(s.ps, 3)} = ${r(s.pv, 3)} kPa`, `ω = 0.622 Pv / (P − Pv) = ${r(s.w, 5)}`, `h = 1.006t + ω(2501 + 1.86t) = ${r(s.h)} kJ/kg`]
      };
    }
  },
  {
    id: 'moistAirPressures', module: 'psychrometry', title: 'Moist air from partial pressures',
    description: 'RH, ω and v from the vapour pressure (dew point) and saturation pressure.',
    inputs: [
      { key: 'P', label: 'Total pressure', unit: 'kPa', default: 98.1 },
      { key: 'pv', label: 'Vapour pressure Pv (=Ps at dew point)', unit: 'kPa', default: 1.707, step: 0.001 },
      { key: 'ps', label: 'Saturation pressure at DBT', unit: 'kPa', default: 2.49, step: 0.001 },
      { key: 't', label: 'Dry-bulb temperature', unit: '°C', default: 21 }
    ],
    compute: ({ P, pv, ps, t }) => {
      const phi = pv / ps, w = 0.622 * pv / (P - pv), v = 0.287 * (t + 273) / (P - pv);
      return { results: [res('Relative humidity', phi * 100, '%', 1), res('Specific humidity ω', w, 'kg/kg d.a.', 4), res('Specific volume v', v, 'm³/kg d.a.', 3)], steps: [`φ = Pv / Ps = ${pv} / ${ps}`, `ω = 0.622 Pv / (P − Pv)`, `v = R T / Pa = 0.287 × ${t + 273} / ${r(P - pv, 2)}`] };
    }
  },
  {
    id: 'mixing', module: 'ac-processes', title: 'Adiabatic mixing of two air streams',
    description: 'Each stream by volume flow, DBT and WBT, at 1 atm.',
    inputs: [
      { key: 'V1', label: 'Stream 1 flow', unit: 'm³/min', default: 30 },
      { key: 't1', label: 'Stream 1 DBT', unit: '°C', default: 15 },
      { key: 'wb1', label: 'Stream 1 WBT', unit: '°C', default: 13 },
      { key: 'V2', label: 'Stream 2 flow', unit: 'm³/min', default: 12 },
      { key: 't2', label: 'Stream 2 DBT', unit: '°C', default: 25 },
      { key: 'wb2', label: 'Stream 2 WBT', unit: '°C', default: 18 }
    ],
    compute: ({ V1, t1, wb1, V2, t2, wb2 }) => {
      const w1 = psy.wFromWetBulb(t1, wb1), w2 = psy.wFromWetBulb(t2, wb2);
      const v1 = psy.specificVolume(t1, w1), v2 = psy.specificVolume(t2, w2);
      const m1 = V1 / v1, m2 = V2 / v2, m3 = m1 + m2;
      const w3 = (m1 * w1 + m2 * w2) / m3, t3 = (m1 * t1 + m2 * t2) / m3;
      const s3 = psy.stateFromW(t3, w3);
      return {
        results: [res('ω₁', w1, 'kg/kg', 4), res('v₁', v1, 'm³/kg', 3), res('ω₂', w2, 'kg/kg', 4), res('v₂', v2, 'm³/kg', 3), res('ṁa₁', m1, 'kg/min', 1), res('ṁa₂', m2, 'kg/min', 1), res('ṁa₃', m3, 'kg/min', 1), res('ω₃', w3, 'kg/kg', 5), res('Mixture DBT t₃', t3, '°C', 1), res('Mixture WBT t′₃', s3.twb, '°C', 1), res('Mixture RH', s3.rh * 100, '%', 0), res('Mixture dew point', s3.tdp, '°C', 1)],
        steps: ['ṁa = V̇ / v for each stream (dry air mass is conserved, volume is not)', `ω₃ = (ṁa₁ω₁ + ṁa₂ω₂) / ṁa₃ = ${r(w3, 5)}`, `t₃ = (ṁa₁t₁ + ṁa₂t₂) / ṁa₃ = ${r(t3, 1)} °C`]
      };
    }
  },
  // ---------------- Module 9 / 10 : loads ---------------------------
  {
    id: 'ventilationLoad', module: 'ventilation-loads', title: 'Outside (ventilation) air load',
    description: 'OASH, OALH and OATH of the fresh air on the cooling coil.',
    inputs: [
      { key: 'N', label: 'Persons', unit: '', default: 20 },
      { key: 'cmm', label: 'Ventilation per person', unit: 'cmm', default: 0.28, step: 0.01 },
      { key: 'to', label: 'Outdoor DBT', unit: '°C', default: 40 },
      { key: 'wo', label: 'Outdoor ω', unit: 'kg/kg', default: 0.02, step: 0.0001 },
      { key: 'ti', label: 'Indoor DBT', unit: '°C', default: 25 },
      { key: 'wi', label: 'Indoor ω', unit: 'kg/kg', default: 0.01, step: 0.0001 }
    ],
    compute: ({ N, cmm, to, wo, ti, wi }) => {
      const V = N * cmm / 60, m = 1.2 * V, S = m * 1.02 * (to - ti), L = m * 2500 * (wo - wi), T = S + L;
      return { results: [res('Air flow', V, 'm³/s', 4), res('Mass flow', m, 'kg/s', 3), res('OASH', S, 'kW'), res('OALH', L, 'kW'), res('OATH', T, 'kW'), res('OATH', T / 3.517, 'TR'), res('Latent share', 100 * L / T, '%', 0)], steps: [`V̇ = ${N} × ${cmm} / 60 = ${r(V, 4)} m³/s`, `ṁ = ρV̇ = ${r(m, 3)} kg/s`, `OASH = ṁ cp Δt = ${r(S)} kW`, `OALH = ṁ hfg Δω = ${r(L)} kW`] };
    }
  },
  {
    id: 'coolingLoad', module: 'cooling-load', title: 'Room cooling load estimate',
    description: 'Full estimate: RSH, RLH, RTH, OASH, OALH, OATH, GTH (lecture 10 method).',
    inputs: [
      { key: 'Lx', label: 'Room length', unit: 'm', default: 10 },
      { key: 'Ly', label: 'Room width', unit: 'm', default: 8 },
      { key: 'H', label: 'Room height', unit: 'm', default: 3 },
      { key: 'N', label: 'Persons', unit: '', default: 15 },
      { key: 'ps', label: 'Sensible per person', unit: 'W', default: 80 },
      { key: 'pl', label: 'Latent per person', unit: 'W', default: 60 },
      { key: 'to', label: 'Outdoor DBT', unit: '°C', default: 40 },
      { key: 'wo', label: 'Outdoor ω', unit: 'kg/kg', default: 0.02, step: 0.0001 },
      { key: 'ti', label: 'Indoor DBT', unit: '°C', default: 24 },
      { key: 'wi', label: 'Indoor ω', unit: 'kg/kg', default: 0.0093, step: 0.0001 },
      { key: 'walls', label: 'Walls & roof gain', unit: 'kW', default: 3.2 },
      { key: 'glass', label: 'Glass gain', unit: 'kW', default: 2.5 },
      { key: 'part', label: 'Partitions gain', unit: 'kW', default: 0.6 },
      { key: 'lights', label: 'Lights', unit: 'W/m²', default: 15 },
      { key: 'equipPP', label: 'Equipment per person (sensible)', unit: 'W', default: 150 },
      { key: 'equipS', label: 'Other appliances sensible', unit: 'kW', default: 0 },
      { key: 'equipL', label: 'Other appliances latent', unit: 'kW', default: 0 },
      { key: 'ach', label: 'Infiltration', unit: 'ACH', default: 0.5 },
      { key: 'cmm', label: 'Ventilation per person', unit: 'cmm', default: 0.2, step: 0.01 },
      { key: 'sf', label: 'Safety factor', unit: '%', default: 5 }
    ],
    compute: (x) => {
      const area = x.Lx * x.Ly, vol = area * x.H, f = 1 + x.sf / 100, dt = x.to - x.ti, dw = x.wo - x.wi;
      const mInf = 1.2 * x.ach * vol / 3600, infS = mInf * 1.02 * dt, infL = mInf * 2500 * dw;
      const mV = 1.2 * x.N * x.cmm / 60, OASH = mV * 1.02 * dt, OALH = mV * 2500 * dw;
      const peopleS = x.N * x.ps / 1000, peopleL = x.N * x.pl / 1000, lights = x.lights * area / 1000, equip = x.N * x.equipPP / 1000 + x.equipS;
      const sumS = x.walls + x.glass + x.part + infS + peopleS + lights + equip;
      const sumL = infL + peopleL + x.equipL;
      const RSH = sumS * f, RLH = sumL * f, RTH = RSH + RLH, OATH = OASH + OALH, GTH = RTH + OATH;
      return {
        results: [res('Infiltration sensible', infS), res('Infiltration latent', infL), res('People sensible', peopleS), res('People latent', peopleL), res('Lights', lights), res('Equipment', equip), res('RSH', RSH, 'kW'), res('RLH', RLH, 'kW'), res('RTH', RTH, 'kW'), res('OASH', OASH, 'kW'), res('OALH', OALH, 'kW'), res('OATH', OATH, 'kW'), res('GTH', GTH, 'kW'), res('GTH', GTH / 3.517, 'TR')].map(o => ({ ...o, unit: o.unit || 'kW' })),
        breakdown: { walls: x.walls, glass: x.glass, partitions: x.part, infiltration: infS + infL, people: peopleS + peopleL, lights, equipment: equip + x.equipL, ventilation: OATH },
        steps: [`ṁ inf = 1.2 × ${x.ach} × ${vol} / 3600 = ${r(mInf, 3)} kg/s`, `ṁ vent = 1.2 × ${x.N} × ${x.cmm} / 60 = ${r(mV, 3)} kg/s`, `RSH = ${r(sumS)} × ${f} = ${r(RSH)} kW`, `RLH = ${r(sumL)} × ${f} = ${r(RLH)} kW`, `GTH = RTH + OATH = ${r(RTH)} + ${r(OATH)} = ${r(GTH)} kW`]
      };
    }
  },
  {
    id: 'homework1', module: 'cooling-load', title: 'Homework 1 from your student ID',
    description: 'Enter the last three digits of your ID (A B C). Appliance values default to the ones implied by the sample-check slide (ID …352); replace them with your values from the appliance table.',
    inputs: [
      { key: 'A', label: 'Digit A', unit: '', default: 3, min: 0, step: 1 },
      { key: 'B', label: 'Digit B', unit: '', default: 5, min: 0, step: 1 },
      { key: 'C', label: 'Digit C', unit: '', default: 2, min: 0, step: 1 },
      { key: 'ps', label: 'Diner sensible (table, 24°C)', unit: 'W', default: 85 },
      { key: 'pl', label: 'Diner latent (table, 24°C)', unit: 'W', default: 75 },
      { key: 'apS', label: '2 brewers + toaster sensible', unit: 'kW', default: 2.0 },
      { key: 'apL', label: '2 brewers + toaster latent', unit: 'kW', default: 0.5 }
    ],
    compute: ({ A, B, C, ps, pl, apS, apL }) => {
      const base = calculators.find(c => c.id === 'coolingLoad');
      const out = base.compute({ Lx: 10 + B, Ly: 10, H: 3.5, N: 40 + 5 * A, ps, pl, to: 34 + C, wo: 0.016 + 0.0004 * C, ti: 24, wi: 0.0093, walls: 5.5, glass: 3.8, part: 0.9, lights: 20, equipPP: 0, equipS: apS, equipL: apL, ach: 1, cmm: 0.4, sf: 5 });
      out.steps.unshift(`Room ${10 + B} × 10 × 3.5 m, ${40 + 5 * A} diners, to = ${34 + C}°C, ωo = ${r(0.016 + 0.0004 * C, 4)}`);
      return out;
    }
  },
  {
    id: 'heatBalance', module: 'cooling-load', title: 'Heat Balance method (Homework 2)',
    description: 'Sol-air temperature, wall U and flux, surface temperatures, RSH and supply air.',
    inputs: [
      { key: 'A', label: 'Wall area', unit: 'm²', default: 17 },
      { key: 'to', label: 'Outdoor air', unit: '°C', default: 36 },
      { key: 'I', label: 'Solar radiation I', unit: 'W/m²', default: 460 },
      { key: 'alpha', label: 'Absorptivity α', unit: '', default: 0.7, step: 0.01 },
      { key: 'L', label: 'Brick thickness', unit: 'm', default: 0.2 },
      { key: 'k', label: 'Brick k', unit: 'W/m·K', default: 0.7 },
      { key: 'ho', label: 'h outside', unit: 'W/m²·K', default: 17 },
      { key: 'hi', label: 'h inside', unit: 'W/m²·K', default: 8.3 },
      { key: 'ti', label: 'Room air', unit: '°C', default: 24 },
      { key: 'N', label: 'Persons (80 W each)', unit: '', default: 13 },
      { key: 'lights', label: 'Lights', unit: 'W', default: 300 },
      { key: 'ts', label: 'Supply air', unit: '°C', default: 14 }
    ],
    compute: (x) => {
      const tsa = x.to + x.alpha * x.I / x.ho, U = 1 / (1 / x.ho + x.L / x.k + 1 / x.hi), q = U * (tsa - x.ti), Qw = q * x.A;
      const tso = tsa - q / x.ho, tsi = x.ti + q / x.hi, RSH = Qw + x.N * 80 + x.lights, ms = RSH / 1000 / (1.02 * (x.ti - x.ts));
      return {
        results: [res('Sol-air t sa', tsa, '°C', 1), res('U', U, 'W/m²·K'), res('Flux q', q, 'W/m²', 1), res('Q wall', Qw, 'W', 0), res('Outside surface t so', tso, '°C', 1), res('Inside surface t si', tsi, '°C', 1), res('RSH', RSH, 'W', 0), res('Supply air ṁs', ms, 'kg/s', 3), res('Supply air', ms / 1.2 * 60, 'm³/min', 1)],
        steps: ['1. Outside face: t sa = to + αI/ho', '2. Wall conduction: q = U(t sa − ti)', '3. Inside face: t si = ti + q/hi', '4. Room air: ṁs = RSH / [cp(ti − ts)]']
      };
    }
  }
];

export function listCalculators() {
  return calculators.map(({ compute, ...meta }) => meta);
}

export function runCalculator(id, raw = {}) {
  const calc = calculators.find(c => c.id === id);
  if (!calc) return { error: `Unknown calculator "${id}"`, status: 404 };
  const input = {};
  for (const field of calc.inputs) {
    const v = raw[field.key] === undefined || raw[field.key] === '' ? field.default : Number(raw[field.key]);
    if (!Number.isFinite(v)) return { error: `"${field.label}" must be a number`, status: 400 };
    input[field.key] = v;
  }
  try {
    const out = calc.compute(input);
    const bad = out.results.find(x => typeof x.value === 'number' && !Number.isFinite(x.value));
    if (bad) return { error: `The inputs give an invalid result for "${bad.label}". Check the values.`, status: 422 };
    return { id, title: calc.title, input, ...out };
  } catch (e) {
    return { error: e.message, status: 400 };
  }
}
