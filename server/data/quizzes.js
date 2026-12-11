// Multiple-choice questions per module. "answer" is the index of the
// correct option. Answers never leave the server until the quiz is graded.

export const quizzes = {
  'heat-transfer': [
    { q: 'Temperature is a measure of…', options: ['The total energy of a body', 'The average kinetic energy of its molecules', 'The heat stored in a body', 'The pressure of a gas'], answer: 1, explain: 'Temperature is the measure of the average kinetic energy of atoms and molecules.' },
    { q: 'The relation between Kelvin and Rankine is…', options: ['R = K + 459', 'R = 1.8 K', 'R = K / 1.8', 'R = 1.8 K + 32'], answer: 1, explain: 'Both are absolute scales: T(R) = 1.8 T(K), since a °F step equals 1/1.8 of a °C step.' },
    { q: 'Heat absorbed during a phase change at constant temperature is called…', options: ['Sensible heat', 'Specific heat', 'Latent heat', 'Radiant heat'], answer: 2, explain: 'Latent heat is absorbed or rejected during a phase change at constant temperature.' },
    { q: 'The negative sign in Fourier\'s law means that…', options: ['Heat is lost', 'Heat flows toward decreasing temperature', 'k is negative', 'The wall is cooling'], answer: 1, explain: 'Heat flows from hot to cold, opposite to the temperature gradient.' },
    { q: 'Which mode of heat transfer can occur through a vacuum?', options: ['Conduction', 'Natural convection', 'Forced convection', 'Radiation'], answer: 3, explain: 'Radiation is electromagnetic and needs no material medium.' },
    { q: 'For most liquids, thermal conductivity… with increasing temperature (water is an exception).', options: ['Increases', 'Decreases', 'Stays constant', 'Becomes zero'], answer: 1, explain: 'For most liquids, k decreases as temperature increases.' },
    { q: 'Forced convection differs from natural convection because…', options: ['It occurs only in liquids', 'The fluid motion comes from an external source such as a fan or pump', 'It needs no temperature difference', 'It is caused by buoyancy'], answer: 1, explain: 'Natural convection is driven by buoyancy; forced convection by fans, pumps or wind.' },
    { q: 'Thermal diffusivity α equals…', options: ['ρCp / k', 'k / (ρCp)', 'kA / L', 'h / k'], answer: 1, explain: 'α = heat conducted / heat stored = k/(ρCp).' }
  ],
  'building-science': [
    { q: 'The conduction resistance of a plane wall is…', options: ['kA / L', 'L / (kA)', '1 / (hA)', 'hA'], answer: 1, explain: 'R_wall = L/(kA) in K/W.' },
    { q: 'The overall heat transfer coefficient relation is…', options: ['UA = R total', 'UA = 1 / R total', 'U = R total / A', 'U = k / L only'], answer: 1, explain: 'Q = UAΔT with UA = 1/R_total.' },
    { q: 'Embodied energy is…', options: ['Energy used for heating and cooling during service life', 'Total energy consumed through a material\'s life cycle', 'Solar energy stored in walls', 'Energy lost by infiltration'], answer: 1, explain: 'Embodied energy covers manufacturing, construction and transport, as opposed to operational energy.' },
    { q: 'Insulation works mainly by…', options: ['Reflecting all heat', 'Trapping motionless gas in small pockets', 'Increasing wall density only', 'Absorbing moisture'], answer: 1, explain: 'Trapped, motionless air has low k and small pockets prevent convection currents.' },
    { q: 'A lower window U-factor means…', options: ['More heat transfer', 'Better thermal performance', 'More solar gain', 'Thinner glass'], answer: 1, explain: 'Lower U means lower heat transfer and higher efficiency.' },
    { q: 'Low-E coatings are…', options: ['Opaque to visible light', 'Transparent to visible light and reflective to infrared', 'Tinted to absorb heat', 'Only used in single glazing'], answer: 1, explain: 'They let daylight in while reducing radiant heat transfer.' },
    { q: 'Which is NOT one of the three categories of indoor air contaminants?', options: ['Biological organisms', 'Gases and odors', 'Fine particulate matter', 'Visible light'], answer: 3, explain: 'The three categories are biological, gaseous, and particulate.' },
    { q: 'Moisture problems occur mainly when…', options: ['Moisture enters an assembly faster than it can escape', 'Walls are too thick', 'Windows are double glazed', 'Ventilation is excessive'], answer: 0, explain: 'Accumulation happens when entry exceeds drying.' }
  ],
  'acoustics-solar': [
    { q: 'The audible range of a normal human ear is about…', options: ['2–2000 Hz', '20 Hz – 20 kHz', '600–4000 Hz', '20–200 kHz'], answer: 1, explain: 'Below 20 Hz is infrasound, above 20 kHz is ultrasound.' },
    { q: '1 Bel equals…', options: ['1 dB', '10 dB', '100 dB', '0.1 dB'], answer: 1, explain: '1 B = 10 dB.' },
    { q: 'Hearing protection should be used when noise exceeds…', options: ['60 dBA', '70 dBA', '85 dBA', '120 dBA'], answer: 2, explain: 'Above 85 dBA protection is needed; above 100 dBA damage can be permanent.' },
    { q: 'Footsteps heard in the room below are an example of…', options: ['Airborne sound', 'Structure-borne sound', 'Ultrasound', 'Active noise control'], answer: 1, explain: 'Structure-borne sound travels through floors, walls and ceilings.' },
    { q: 'Sound passes least readily through…', options: ['Light porous materials', 'Heavy dense massive assemblies', 'Open windows', 'Thin panels'], answer: 1, explain: 'Mass is the key to sound isolation.' },
    { q: 'Active noise control cancels noise by…', options: ['Absorption', 'Destructive interference with an antinoise wave', 'Reflection', 'Increasing wall mass'], answer: 1, explain: 'A speaker emits an antinoise wave that interferes destructively.' },
    { q: 'Which collector is a point-focus, two-axis tracking type reaching above 1500°C?', options: ['Flat plate', 'Parabolic trough', 'Parabolic dish reflector', 'Evacuated tube'], answer: 2, explain: 'PDR concentrates onto a receiver at the focal point of the dish.' },
    { q: 'An evacuated tube collector runs hotter than an FPC because…', options: ['It tracks the sun', 'The vacuum reduces convection and conduction losses', 'It uses mirrors', 'It is black'], answer: 1, explain: 'The vacuum envelope cuts convective and conductive losses.' }
  ],
  'water-supply': [
    { q: 'The vertical pipe that carries water to different floors is the…', options: ['Building main', 'Riser', 'Fixture branch', 'Water service'], answer: 1, explain: 'A riser runs vertically in walls or pipe chases.' },
    { q: 'Hydrostatic pressure is…', options: ['Dependent on container shape', 'Proportional to depth: P = ρgh', 'Constant everywhere', 'Proportional to velocity'], answer: 1, explain: 'It depends only on depth, not on container size or shape.' },
    { q: 'Maximum water velocity in supply piping is usually limited to…', options: ['0.1–0.5 m/s', '1.5–3 m/s', '5–10 m/s', '20 m/s'], answer: 1, explain: 'About 1.5 m/s for thermoplastic pipe.' },
    { q: 'Cavitation occurs in a pump when…', options: ['Suction pressure drops below the vapor pressure', 'The flow is too low', 'The pipe is insulated', 'Water is too cold'], answer: 0, explain: 'Bubbles form at low pressure and implode when pressure recovers.' },
    { q: 'The loud banging when a valve is closed quickly is…', options: ['Cavitation', 'Water hammer', 'Cross-connection', 'Thermal expansion'], answer: 1, explain: 'Water hammer is caused by a sudden change in water velocity.' },
    { q: 'Two identical pumps in series…', options: ['Double the flow', 'Double the head at the same flow', 'Halve the head', 'Have no effect'], answer: 1, explain: 'Series pumping increases head; parallel pumping increases flow (less than double).' },
    { q: 'Cold water pipes are insulated mainly to…', options: ['Reduce heat loss', 'Prevent surface condensation', 'Reduce noise', 'Increase pressure'], answer: 1, explain: 'Insulation prevents moisture condensing on the cold surface.' },
    { q: 'A cross-connection is dangerous because it…', options: ['Raises pressure', 'Lets nonpotable water enter the potable supply', 'Causes cavitation', 'Wastes energy'], answer: 1, explain: 'It can contaminate drinking water.' }
  ],
  'solar-water-heating': [
    { q: 'The most important design parameter of a water-heating system is…', options: ['Pipe material', 'Hot water demand over a period', 'Collector color', 'Tank shape'], answer: 1, explain: 'Demand (hourly, daily or monthly) drives sizing.' },
    { q: 'In a thermosyphon system, water circulates because…', options: ['A pump drives it', 'Warm water is less dense and rises to the tank', 'Gravity pulls hot water down', 'Of mains pressure'], answer: 1, explain: 'Natural convection: the tank must be above the collector.' },
    { q: 'An indirect (closed-loop) system…', options: ['Heats potable water directly in the collector', 'Uses a heat transfer fluid and a heat exchanger', 'Has no pump ever', 'Cannot use antifreeze'], answer: 1, explain: 'The collector fluid heats the domestic water through a heat exchanger.' },
    { q: 'Why is antifreeze used in active closed-loop systems?', options: ['To raise efficiency', 'To prevent freezing in subzero temperatures', 'To clean the pipes', 'To increase CR'], answer: 1, explain: 'Closed loops suit cold climates.' },
    { q: 'The concentration ratio CR is…', options: ['Ar / Aa', 'Aa / Ar', 'Qu / Ql', 'τ × α'], answer: 1, explain: 'Aperture area over receiver area; higher CR allows higher temperature.' },
    { q: 'Unglazed collectors have…', options: ['Lower transmissivity and lower U', 'Higher transmissivity but higher losses (U)', 'No losses', 'Higher efficiency at large Tc − Ta'], answer: 1, explain: 'No glazing means more input, but more convective and radiative loss.' },
    { q: 'The heart of a flat-plate collector is the…', options: ['Casing', 'Glazing', 'Absorber plate', 'Insulation'], answer: 2, explain: 'The dark absorber plate converts radiation into heat.' }
  ],
  'solved-examples': [
    { q: '150 L of water heated from 15°C to 55°C needs about…', options: ['2.5 kWh', '6.97 kWh', '25 kWh', '69.7 kWh'], answer: 1, explain: 'Q = 150 × 4.18 × 40 = 25,080 kJ = 6.97 kWh.' },
    { q: 'A fan raises h from 10 to 50 W/m²·K on the same plate. The heat loss becomes…', options: ['Twice', 'Five times', 'Half', 'Unchanged'], answer: 1, explain: 'Q is proportional to h.' },
    { q: 'Between black plates, urethane gives less heat transfer than air even though k is higher because…', options: ['It is thicker', 'It blocks radiation', 'It is colder', 'It conducts less'], answer: 1, explain: 'Air transmits radiation; opaque insulation blocks it.' },
    { q: 'A 25 m water column gives a pressure of about…', options: ['24.5 kPa', '245 kPa', '2450 kPa', '25 kPa'], answer: 1, explain: 'P = 1000 × 9.81 × 25 = 245.25 kPa.' },
    { q: 'A receiver area for Aa = 40 m² and CR = 25 is…', options: ['1000 m²', '1.6 m²', '0.625 m²', '15 m²'], answer: 1, explain: 'Ar = Aa / CR = 1.6 m².' }
  ],
  'psychrometry': [
    { q: 'Dalton\'s law states that…', options: ['Total volume equals the sum of partial volumes', 'Total pressure equals the sum of partial pressures', 'PV = constant', 'RH = ω / ωs'], answer: 1, explain: 'P_total = P_dry air + P_water vapor.' },
    { q: 'The constant 0.622 in ω = 0.622 Pv/(P − Pv) is…', options: ['R of air', 'The ratio of molecular weights 18.02 / 28.97', 'cp of air', 'The density of air'], answer: 1, explain: 'It is Mwv / Ma.' },
    { q: 'When air is saturated (RH = 100%), the wet-bulb depression is…', options: ['Maximum', 'Zero', 'Negative', '100'], answer: 1, explain: 'No evaporation, so t′ = t.' },
    { q: 'On the psychrometric chart, horizontal lines are lines of constant…', options: ['Dry-bulb temperature', 'Humidity ratio ω', 'Relative humidity', 'Enthalpy'], answer: 1, explain: 'Moving left along one reaches the dew point.' },
    { q: 'Summer air conditioning mostly uses…', options: ['Heating and humidifying', 'Cooling and dehumidifying', 'Heating only', 'Humidifying only'], answer: 1, explain: 'Winter commonly uses heating and humidifying.' },
    { q: 'The gas constant of air is approximately…', options: ['8.314 kJ/kg·K', '0.287 kJ/kg·K', '1.005 kJ/kg·K', '0.622 kJ/kg·K'], answer: 1, explain: 'R_air = 8.31447 / 28.97 ≈ 0.287.' }
  ],
  'ac-processes': [
    { q: 'In adiabatic mixing, which quantity is conserved?', options: ['Volume flow', 'Mass of dry air', 'Relative humidity', 'Wet-bulb temperature'], answer: 1, explain: 'Dry air mass is conserved; volume is not.' },
    { q: 'The mixture state point on the chart lies…', options: ['On the saturation line', 'On the straight line joining the two states, closer to the larger mass', 'At the midpoint always', 'Below both states'], answer: 1, explain: 'Lever rule: (1–3)/(3–2) = ṁa2/ṁa1.' },
    { q: 'Simple dehumidification (without heating or cooling) is…', options: ['Common', 'Impossible', 'Used in winter', 'Done by DX coils only'], answer: 1, explain: 'It is always accompanied by simultaneous cooling or heating.' },
    { q: 'Large central plants usually use…', options: ['DX coils', 'Chilled-water coils', 'Brine coils', 'No coils'], answer: 1, explain: 'DX is for compact units; brine for industrial low temperatures.' },
    { q: 'For dehumidification, the coil surface temperature must be…', options: ['Above the DBT', 'Below the dew point', 'Equal to the WBT', 'Above the dew point'], answer: 1, explain: 'Moisture condenses only below the dew point.' },
    { q: 'ASHRAE comfort RH range is…', options: ['10–20%', '40–60%', '70–90%', '100%'], answer: 1, explain: 'With 20–25°C in summer cooling.' }
  ],
  'ventilation-loads': [
    { q: 'OALH is computed from…', options: ['ṁ cp (to − ti)', 'ṁ hfg (ωo − ωi)', 'UAΔT', 'ρgh'], answer: 1, explain: 'The latent load depends on the humidity ratio difference.' },
    { q: 'The minimum ventilation requirement is about…', options: ['0.02 cmm/person', '0.2 cmm/person', '2 cmm/person', '20 cmm/person'], answer: 1, explain: 'Smoking areas need 0.4–0.7 cmm/person.' },
    { q: 'Lighting load is treated as…', options: ['Latent only', 'Sensible only', 'Half sensible, half latent', 'Neglected'], answer: 1, explain: 'It raises DBT but adds no moisture.' },
    { q: 'Heat gain of fluorescent lighting equals…', options: ['Total watts', 'Total watts × 1.25', 'Total watts × 0.5', 'Lumens × 1.25'], answer: 1, explain: 'The factor includes the ballast; incandescent is total watts.' },
    { q: 'RTH equals…', options: ['OASH + OALH', 'RSH + RLH', 'RSH − RLH', 'GTH − RSH'], answer: 1, explain: 'Room total heat is the sum of room sensible and latent heat.' },
    { q: '1 TR is about…', options: ['1 kW', '3.517 kW', '12 kW', '0.284 kW'], answer: 1, explain: '1 ton of refrigeration = 3.517 kW.' }
  ],
  'cooling-load': [
    { q: 'Grand total heat on the cooling coil is…', options: ['RSH + RLH', 'RTH + OATH', 'OASH + OALH', 'RSH × 1.05'], answer: 1, explain: 'GTH = RTH + OATH.' },
    { q: 'Infiltration flow of 0.5 ACH in a 240 m³ room is…', options: ['0.0333 m³/s', '120 m³/s', '2 m³/s', '0.5 m³/s'], answer: 0, explain: '0.5 × 240 / 3600 = 0.0333 m³/s.' },
    { q: 'The first process in the Heat Balance method is…', options: ['Room-air heat balance', 'Outside-face heat balance', 'Inside-face heat balance', 'Wall conduction'], answer: 1, explain: 'Outside face → wall conduction → inside face → room air.' },
    { q: 'The sol-air temperature is…', options: ['to − αI/ho', 'to + αI/ho', 'ti + q/hi', 'U(tsa − ti)'], answer: 1, explain: 'It adds the effect of absorbed solar radiation to the outdoor air temperature.' },
    { q: 'In steady state, the heat flux through the outside face, the wall and the inside face is…', options: ['Different at each step', 'The same q', 'Zero', 'Doubled'], answer: 1, explain: 'The same q passes through every layer.' }
  ]
};

export function publicQuiz(moduleId) {
  const list = quizzes[moduleId];
  if (!list) return null;
  return list.map((item, i) => ({ id: i, q: item.q, options: item.options }));
}

export function gradeQuiz(moduleId, answers = {}) {
  const list = quizzes[moduleId];
  if (!list) return null;
  const details = list.map((item, i) => {
    const chosen = answers[i] === undefined || answers[i] === null ? null : Number(answers[i]);
    return { id: i, chosen, correct: item.answer, isCorrect: chosen === item.answer, explain: item.explain };
  });
  const score = details.filter(d => d.isCorrect).length;
  return { score, total: list.length, percent: Math.round(100 * score / list.length), details };
}
