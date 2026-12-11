// Checks every calculator against the answers printed in the lecture slides.
import { runCalculator } from '../lib/calculators.js';

const cases = [
  ['temperature', {}, { 'ΔT|°F = R': 81 }],
  ['sensibleHeat', {}, { 'Heat Q|kWh': 6.97, 'Heating time|h': 2.32 }],
  ['conduction', {}, { 'Heat rate Q': 691.2 }],
  ['conduction', { k: 237, A: 0.0314, L: 0.004, t1: 105.43, t2: 105 }, { 'Heat rate Q': 800, tol: 0.02 }],
  ['convection', {}, { 'Q conv': 260 }],
  ['convection', { As: 0.01885, Ts: 152, Tinf: 15, Q: 90 }, { 'h': 34.85 }],
  ['radiation', {}, { 'Q emit,max (blackbody)': 14696.6, 'Q rad (net)': 11711.4 }],
  ['radiation', { A: 1.4, eps: 0.95, Ts: 30, Tsurr: 10 }, { 'Q rad (net)': 152 }],
  ['combined', {}, { 'Q conv': 480, 'Q rad': 377.1, 'h rad': 6.28 }],
  ['combined', { A: 2, eps: 0.9, Ts: 35, Tinf: 15, h: 6 }, { 'h rad': 5.41, 'Q total': 456 }],
  ['plates', {}, { '(a) Air: total': 1142.25, '(c) Urethane': 130 }],
  ['wallNetwork', {}, { 'Heat loss Q': 585.7, 'Inner surface T₁': 15.9, 'Outer surface T₂': -1, 'U': 1.95 }],
  ['insulation', {}, { 'Use (rounded)': 60, 'New heat loss': 149 }],
  ['windows', {}, { 'Q single': 354, 'Q Low-E': 96, 'Daily saving': 6.19 }],
  ['thermalStorage', {}, { 'Stored Q|kWh': 8.43, 'Charging time': 5.6 }],
  ['hydrostatic', {}, { 'Pressure|kPa': 245.25, 'Height for target': 15.29 }],
  ['topFloor', {}, { 'Pressure at fixture': 183, 'Max height served': 24.5 }],
  ['pipeSize', {}, { 'D min': 27.6, 'Actual velocity': 1.49 }],
  ['hotWaterDemand', {}, { 'Daily energy|kWh': 7.43, 'Period volume': 4800 }],
  ['hotWaterDemand', { Vp: 85 }, { 'Daily energy|kWh': 15.79 }],
  ['tankBalance', {}, { 'Tank loss Qtl': 63, 'Temperature change': 3.6 }],
  ['thermosyphon', {}, { 'Driving pressure Δp': 225.6 }],
  ['concentrator', {}, { 'Receiver area Ar': 1.6, 'Tube diameter': 50.9 }],
  ['heatExchanger', {}, { 'Heat transferred': 3.6, 'Water out': 29.4 }],
  ['moistAirPressures', {}, { 'Relative humidity': 68.6, 'Specific humidity ω': 0.0112, 'Specific volume v': 0.876 }],
  ['psychroState', {}, { 'Wet-bulb temperature': 22.0, 'Dew-point temperature': 18.4 }],
  ['mixing', {}, { 'Mixture DBT t₃': 17.8, 'Mixture WBT t′₃': 14.4 }],
  ['ventilationLoad', {}, { 'OASH': 1.71, 'OALH': 2.8, 'OATH|kW': 4.51 }],
  ['coolingLoad', {}, { 'RSH': 12.18, 'RLH': 2.07, 'GTH|kW': 16.84 }],
  ['coolingLoad', { Lx: 15, Ly: 10, H: 3.5, N: 55, ps: 85, pl: 75, to: 36, wo: 0.0168, walls: 5.5, glass: 3.8, part: 0.9, lights: 20, equipPP: 0, ach: 1, cmm: 0.4 }, { 'OASH': 5.39, 'OALH': 8.25 }],
  ['heatBalance', {}, { 'Sol-air t sa': 54.9, 'U': 2.15, 'Q wall': 1131, 'Supply air ṁs': 0.242 }]
];

let fail = 0;
for (const [id, input, expect] of cases) {
  const out = runCalculator(id, input);
  if (out.error) { console.log('✖', id, out.error); fail++; continue; }
  const tol = expect.tol ?? 0.012;
  for (const [key, want] of Object.entries(expect)) {
    if (key === 'tol') continue;
    const [label, unit] = key.split('|');
    const row = out.results.find(x => x.label === label && (!unit || x.unit === unit));
    const ok = row && Math.abs(row.value - want) <= Math.max(Math.abs(want) * tol, 0.051);
    if (!ok) fail++;
    console.log(ok ? '✔' : '✖', id.padEnd(18), label.padEnd(26), 'got', row?.value, 'expected', want);
  }
}
console.log(fail ? `\n${fail} check(s) failed` : '\nAll calculator checks passed');
process.exit(fail ? 1 : 0);
