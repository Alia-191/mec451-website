// Registry of all 3D scenes. Module data refers to these names.
import { hero, heatTransfer, envelope, soundWave, parabolicTrough, formulaOrbit } from './scenesA.js';
import { waterSupply, pump, thermosyphon, psychroChart, mixingDuct, coolingRoom, heatBalanceWall } from './scenesB.js';

export const builders = { hero, heatTransfer, envelope, soundWave, parabolicTrough, formulaOrbit, waterSupply, pump, thermosyphon, psychroChart, mixingDuct, coolingRoom, heatBalanceWall };

import { isAr, sceneTitlesAr } from '../i18n.js';

const sceneTitlesEn = {
  hero: 'Technical systems of a building',
  heatTransfer: 'Conduction · Convection · Radiation',
  envelope: 'Building envelope & insulation',
  soundWave: 'Sound waves, reflection & ANC',
  parabolicTrough: 'Parabolic trough collector',
  formulaOrbit: 'Key equations',
  waterSupply: 'Building water supply & pressure',
  pump: 'Centrifugal pump',
  thermosyphon: 'Thermosyphon solar water heater',
  psychroChart: 'Interactive psychrometric chart',
  mixingDuct: 'Air mixing & cooling coil',
  coolingRoom: 'Room cooling load',
  heatBalanceWall: 'Heat Balance method (sunlit wall)'
};

export const sceneTitles = new Proxy(sceneTitlesEn, { get: (o, k) => (isAr() && sceneTitlesAr[k]) || o[k] });
