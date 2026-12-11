// =============================================================
//  MEC451 Technical Systems and Installations: course content
//  Source: the 10 lecture files by Dr. Islam M. Mesallam,
//  Sphinx University, Faculty of Engineering, Mechatronics.
//  Formulas are written in LaTeX and rendered with KaTeX.
// =============================================================

export const course = {
  code: 'MEC 451',
  title: 'Technical Systems and Installations',
  titleAr: 'الأنظمة والتركيبات الفنية',
  university: 'Sphinx University · Faculty of Engineering',
  program: 'Mechatronics Engineering Program',
  instructor: 'Dr. Islam M. Mesallam'
};

export const modules = [
  // ---------------------------------------------------------- 1
  {
    id: 'heat-transfer',
    number: 1,
    title: 'Heat Transfer Fundamentals',
    titleAr: 'أساسيات انتقال الحرارة',
    color: '#C2584A',
    icon: '🔥',
    scenes: ['heatTransfer'],
    summary: 'Temperature scales, sensible and latent heat, the first and second laws of thermodynamics, and the three heat transfer mechanisms: conduction (Fourier), convection (Newton) and radiation (Stefan-Boltzmann).',
    summaryAr: 'المحاضرة دي بتشرح يعني إيه درجة حرارة وإزاي نحوّل بين المقاييس (C, F, K, R)، والفرق بين الحرارة المحسوسة والكامنة، وقانوني الديناميكا الحرارية الأول والتاني، وبعدين طرق انتقال الحرارة التلاتة: التوصيل (قانون فورييه)، الحمل (قانون نيوتن للتبريد)، والإشعاع (قانون ستيفان-بولتزمان).',
    sections: [
      {
        title: 'Temperature (T)',
        points: [
          'Temperature is the measure of the average kinetic energy of atoms and molecules in a substance.',
          'It reflects the intensity or degree of hotness of a substance.',
          'On the Celsius scale 0°C is the melting point of ice and 100°C the boiling point of water, both at atmospheric pressure.',
          'A thermometer is an instrument used to measure the temperature of a body or substance quantitatively.'
        ]
      },
      {
        title: 'Celsius, Fahrenheit, Kelvin and Rankine',
        points: [
          'Celsius divides the interval between the ice point and the boiling point into 100 equal divisions (0°C → 100°C).',
          'Fahrenheit divides the same interval into 180 equal divisions (32°F → 212°F).',
          'Kelvin is the absolute scale related to Celsius; Rankine is the absolute scale related to Fahrenheit.',
          'A temperature difference is the same in °C and K, and the same in °F and R.'
        ],
        formulas: [
          { label: 'Celsius → Fahrenheit', tex: 'T_{(^\\circ F)} = 1.8\\,T_{(^\\circ C)} + 32 = \\tfrac{9}{5}T_{(^\\circ C)} + 32' },
          { label: 'Kelvin', tex: 'T_{(K)} = T_{(^\\circ C)} + 273' },
          { label: 'Rankine', tex: 'T_{(R)} = T_{(^\\circ F)} + 459' },
          { label: 'Kelvin ↔ Rankine', tex: 'T_{(R)} = 1.8\\,T_{(K)}' },
          { label: 'Differences', tex: '\\Delta T_{(^\\circ C)} = \\Delta T_{(K)}, \\quad \\Delta T_{(^\\circ F)} = \\Delta T_{(R)}' }
        ]
      },
      {
        title: 'Heat: Sensible and Latent',
        points: [
          'Heat is the agitation and motion of atoms and molecules. It always flows from a higher-temperature substance to a lower-temperature one until thermal equilibrium is reached.',
          'Sensible heat is absorbed or rejected by a substance and results in a change of temperature.',
          'Latent heat is absorbed or rejected during a phase change, which occurs at constant temperature.',
          'Latent heat of fusion: absorbed during melting, released during freezing. Latent heat of vaporization: absorbed during vaporization, released during condensation.',
          'Latent heat explains why temperature stays constant during melting, freezing, boiling or condensation at fixed pressure.'
        ],
        formulas: [
          { label: 'Sensible heat', tex: 'Q = m\\,C\\,\\Delta T' }
        ]
      },
      {
        title: 'Specific Heats',
        points: [
          'Specific heat at constant volume (Cv): energy needed to raise the temperature of unit mass by one degree at constant volume.',
          'Specific heat at constant pressure (Cp): energy needed to raise the temperature of unit mass by one degree at constant pressure.'
        ]
      },
      {
        title: 'First and Second Laws of Thermodynamics',
        points: [
          'First law (conservation of energy): energy can neither be created nor destroyed; it can only change forms.',
          'Second law: heat always flows from hot to cold. The first law explains the energy balance; the second law explains the direction.',
          'A hot coffee cup cools in a cold room, but the reverse never happens. A resistor heats a room, but heat in the room never generates electricity in the wires.',
          'A process must satisfy both laws to occur. The first law deals with the amount of energy; the second deals with its quality and how it degrades.'
        ],
        formulas: [
          { label: 'Energy balance', tex: 'E_{in} - E_{out} = \\Delta E_{system}' }
        ]
      },
      {
        title: 'Conduction and Fourier\'s Law',
        points: [
          'Heat can be transferred in three modes: conduction, convection and radiation. All require a temperature difference.',
          'Conduction is energy transfer from more energetic particles to adjacent less energetic ones through particle interactions.',
          'The rate depends on geometry, thickness, material and temperature difference.',
          'Conduction is most effective in solids, especially metals, because free electrons carry energy quickly. Insulators like wood conduct poorly.',
          'The negative sign in Fourier\'s law shows that heat flows in the direction of decreasing temperature.'
        ],
        formulas: [
          { label: 'Fourier\'s law', tex: '\\dot Q_{cond} = -kA\\,\\frac{\\Delta T}{\\Delta x} \\quad (W)' }
        ]
      },
      {
        title: 'Thermal Conductivity and Diffusivity',
        points: [
          'High k means a good conductor; low k means a poor conductor (thermal insulator).',
          'Gases: k increases with temperature and as molar mass decreases (helium M=4 conducts far better than air M≈29 or argon M=40).',
          'Liquids: k lies between solids and gases and usually decreases with temperature (water is an exception).',
          'In general: solids > liquids > gases, because particles are more closely packed in solids.',
          'Pure metals have high k; an alloy usually has a much lower k than either of its constituent metals.',
          'Thermal diffusivity α shows how quickly heat spreads: high α materials heat up and cool down quickly.'
        ],
        formulas: [
          { label: 'Thermal diffusivity', tex: '\\alpha = \\frac{\\text{heat conducted}}{\\text{heat stored}} = \\frac{k}{\\rho C_p} \\quad (m^2/s)' }
        ]
      },
      {
        title: 'Convection and Newton\'s Law of Cooling',
        points: [
          'Convection is the transfer of energy between a solid surface and an adjacent moving fluid. Fluid motion enhances heat transfer.',
          'With no fluid motion, heat transfer between the surface and the fluid is pure conduction.',
          'Natural (free) convection: motion caused by buoyancy forces from density differences (warm fluid rises, cool fluid sinks).',
          'Forced convection: motion generated by an external source such as fans, pumps or wind, and it needs external energy.',
          'h depends on surface geometry, type of fluid motion, fluid properties and fluid velocity.'
        ],
        formulas: [
          { label: 'Newton\'s law of cooling', tex: '\\dot Q_{conv} = h A_s (T_s - T_\\infty) \\quad (W)' }
        ]
      },
      {
        title: 'Radiation and the Stefan-Boltzmann Law',
        points: [
          'Radiation is energy transfer by electromagnetic waves (photons). It needs no material medium and travels at the speed of light.',
          'All bodies above absolute zero (0 K = −273°C) emit thermal radiation. Solar energy reaches Earth by radiation.',
          'A blackbody is an ideal surface that emits the maximum possible radiation. Real surfaces emit less, according to their emissivity ε.',
          'For a surface enclosed by much larger surroundings, the net exchange uses the difference of the fourth powers of absolute temperatures.'
        ],
        formulas: [
          { label: 'Blackbody emission', tex: '\\dot Q_{emit,max} = \\sigma A_s T_s^4, \\quad \\sigma = 5.67\\times10^{-8}\\ W/m^2K^4' },
          { label: 'Real surface', tex: '\\dot Q_{emit} = \\varepsilon \\sigma A_s T_s^4' },
          { label: 'Net radiation', tex: '\\dot Q_{rad} = \\varepsilon \\sigma A_s (T_s^4 - T_{surr}^4)' }
        ]
      }
    ],
    examples: [
      {
        title: 'Aluminum pan bottom',
        problem: 'An aluminum pan (k = 237 W/m·°C) has a flat bottom of diameter 20 cm and thickness 0.4 cm. Heat is transferred steadily to boiling water at 800 W. If the inner surface is at 105°C, find the outer surface temperature.',
        steps: [
          'A = \\tfrac{\\pi}{4}D^2 = \\tfrac{\\pi}{4}(0.2)^2 = 0.0314\\ m^2',
          '800 = 237 \\times 0.0314 \\times \\frac{T_2 - 105}{0.004}'
        ],
        answer: 'T₂ = 105.43°C',
        calc: 'conduction',
        calcInput: { k: 237, A: 0.0314, L: 0.004, t1: 105.43, t2: 105 }
      },
      {
        title: 'Convection coefficient of a heated wire',
        problem: 'A 2 m long, 0.3 cm diameter wire in a room at 15°C has a surface temperature of 152°C. Voltage drop 60 V, current 1.5 A. Neglecting radiation, find h.',
        steps: [
          '\\dot Q = IV = 60 \\times 1.5 = 90\\ W',
          'A_s = \\pi D L = \\pi(0.003)(2) = 0.01885\\ m^2',
          'h = \\frac{\\dot Q}{A_s(T_s - T_\\infty)} = \\frac{90}{0.01885(152-15)}'
        ],
        answer: 'h = 34.9 W/m²·K',
        calc: 'convection',
        calcInput: { As: 0.01885, Ts: 152, Tinf: 15, h: 10, Q: 90 }
      },
      {
        title: 'Person in a room: winter vs summer radiation',
        problem: 'A person (A = 1.4 m², Ts = 30°C, ε = 0.95) stands in a room whose walls are at 10°C in winter and 25°C in summer. Find the radiation heat transfer.',
        steps: [
          '\\dot Q_{winter} = 0.95(5.67\\times10^{-8})(1.4)[(303)^4 - (283)^4] = 152\\ W',
          '\\dot Q_{summer} = 0.95(5.67\\times10^{-8})(1.4)[(303)^4 - (298)^4] = 40.9\\ W'
        ],
        answer: 'Winter 152 W, summer 40.9 W',
        calc: 'radiation',
        calcInput: { A: 1.4, eps: 0.95, Ts: 30, Tsurr: 10 }
      },
      {
        title: 'Parallel plates: air, vacuum, urethane, superinsulation',
        problem: 'Two black plates at 300 K and 200 K are 1 cm apart. Find the heat transfer per m² if the gap is (a) air k=0.0219, (b) evacuated, (c) urethane k=0.026, (d) superinsulation k=0.00002 W/m·K.',
        steps: [
          '(a)\\ \\dot Q_{cond} = 0.0219 \\times \\frac{100}{0.01} = 219\\ W,\\quad \\dot Q_{rad} = 5.67\\times10^{-8}(300^4-200^4)=368\\ W',
          '(b)\\ \\dot Q = \\dot Q_{rad} = 368\\ W',
          '(c)\\ \\dot Q = 0.026\\times\\frac{100}{0.01} = 260\\ W \\ (\\text{insulation blocks radiation})',
          '(d)\\ \\dot Q = 0.00002\\times\\frac{100}{0.01} = 0.2\\ W'
        ],
        answer: '(a) 587 W  (b) 368 W  (c) 260 W  (d) 0.2 W',
        calc: 'plates',
        calcInput: { T1: 300, T2: 200, L: 0.01, kair: 0.0219, kur: 0.026, ksup: 0.00002 }
      }
    ],
    questions: [
      'Find the relationship between Kelvin (K) and Rankine (R).',
      'What is the difference between sensible and latent heat?',
      'State the first and second laws of thermodynamics with an example of each.',
      'Why are metals good conductors and wood a poor conductor?',
      'Compare natural and forced convection.',
      'Why can radiation travel through a vacuum while conduction and convection cannot?'
    ]
  },

  // ---------------------------------------------------------- 2
  {
    id: 'building-science',
    number: 2,
    title: 'Thermal Resistance & Building Science',
    titleAr: 'المقاومة الحرارية وعلوم المباني',
    color: '#C9A97E',
    icon: '🏠',
    scenes: ['envelope'],
    summary: 'The thermal resistance concept and the overall heat transfer coefficient, the building envelope, insulation, thermal storage, window glazing types, indoor air quality, ventilation and moisture control.',
    summaryAr: 'هنا بنحوّل انتقال الحرارة لـ "مقاومات حرارية" زي الكهربا، ونحسب معامل الانتقال الكلي U. وبعدين ندخل في علوم المباني: غلاف المبنى، العزل الحراري وأنواعه، التخزين الحراري، أنواع زجاج الشبابيك (مفرد، معزول، ملوّن، عاكس، Low-E، Super)، جودة الهواء الداخلي، التهوية، والتحكم في الرطوبة.',
    sections: [
      {
        title: 'The Thermal Resistance Concept',
        points: [
          'Heat flow is analogous to electric current: temperature difference is the driving potential and R is the resistance.',
          'R_wall is the conduction resistance of the wall; R_conv is the convection resistance of a surface; R_rad is the radiation resistance.',
          'Resistances in series add up; the same heat rate passes through every layer in steady state.'
        ],
        formulas: [
          { label: 'Conduction resistance', tex: 'R_{wall} = \\frac{L}{kA}, \\quad \\dot Q = \\frac{T_1 - T_2}{R_{wall}}' },
          { label: 'Convection resistance', tex: 'R_{conv} = \\frac{1}{hA_s}, \\quad \\dot Q = \\frac{T_s - T_\\infty}{R_{conv}}' },
          { label: 'Radiation coefficient', tex: 'h_{rad} = \\varepsilon\\sigma (T_s^2 + T_{surr}^2)(T_s + T_{surr}), \\quad R_{rad} = \\frac{1}{h_{rad}A_s}' },
          { label: 'Series network', tex: 'R_{total} = R_{conv,1} + R_{wall} + R_{conv,2}, \\quad \\dot Q = \\frac{T_{\\infty1} - T_{\\infty2}}{R_{total}}' },
          { label: 'Parallel resistances', tex: '\\frac{1}{R_{eq}} = \\frac{1}{R_{conv}} + \\frac{1}{R_{rad}}' },
          { label: 'Overall coefficient', tex: '\\dot Q = UA\\,\\Delta T, \\quad UA = \\frac{1}{R_{total}}' }
        ]
      },
      {
        title: 'Building Structure and Envelope',
        points: [
          'A building has a superstructure (everything above the foundation: columns, beams, floors, walls) and a substructure (the foundation that transfers loads to the ground).',
          'The building envelope (shell) is the boundary between indoor and outdoor environments: walls, roof, floors, windows and doors, insulation, air barriers, vapor retarders, weather stripping and caulking.',
          'It protects against weather and controls heat, air and moisture transfer, with a major impact on HVAC efficiency.',
          'A high-performance envelope provides airtightness, thermal insulation, reduced heating and cooling loads and low embodied energy.'
        ]
      },
      {
        title: 'Embodied Energy',
        points: [
          'Embodied energy is the total energy consumed throughout a material\'s life cycle.',
          'It includes direct energy (manufacturing and construction) and indirect energy (supporting processes and transportation).',
          'Operational energy is different: it is used during the building\'s service life for heating, cooling, lighting and equipment.'
        ]
      },
      {
        title: 'Thermal Insulation',
        points: [
          'Insulation reduces heat transfer through the envelope by conduction, convection and radiation, which improves comfort and lowers energy costs and HVAC loads.',
          'Common materials: fiberglass, cellulose, mineral wool, foam and fiberboard.',
          'Insulation works by trapping gas (usually air) in small pockets. Gases have low k, and tiny pockets prevent convection currents.',
          'Multi-layer systems with reflective films and air gaps also reduce radiation.',
          'For most insulation, k increases slightly (R-value decreases) as temperature increases.',
          'Compressing insulation creates smaller air pockets, so density affects its overall conductivity.'
        ]
      },
      {
        title: 'Thermal Storage',
        points: [
          'Materials with high heat capacity store more energy and show greater thermal lag (slower temperature response).',
          'They are effective for thermal energy storage and peak load shifting.',
          'The thermal diffusivity of wood is about 75 times lower than that of steel.',
          'Low-diffusivity materials like concrete and masonry delay heat transfer and moderate indoor temperature swings.'
        ],
        formulas: [
          { label: 'Stored heat', tex: 'Q_{stored} = \\rho V C \\Delta T' }
        ]
      },
      {
        title: 'Windows and Glazing',
        points: [
          'A window consists of glazing (glass or plastic) and a frame. Windows affect heat transfer, natural ventilation and passive solar heating and cooling.',
          'The U-factor measures how easily heat passes through the whole window; lower U means better performance. It depends on glazing type, frame, size, coatings and the gas between panes.',
          'Single-pane: one layer that transmits about 88% of solar radiation, causing high solar gain and low efficiency.',
          'Insulated glazing: two or more panes with a sealed space of dry air or argon or krypton.',
          'Tinted (heat-absorbing): absorbs part of the solar radiation, reduces glare, but re-radiates some heat inward.',
          'Reflective: a metallic coating reflects infrared. It suits hot climates but reduces daylight.',
          'Low-E coatings: thin metal or metallic-oxide layers that are transparent to visible light and reflective to infrared, which lowers the U-factor.',
          'Super glazing: multiple Low-E coatings, low-conductivity gas fills, convection barriers and insulated frames.'
        ]
      },
      {
        title: 'Indoor Air Quality and Ventilation',
        points: [
          'IAQ covers the physical, chemical and biological characteristics of indoor air, and it affects comfort, health and productivity.',
          'Indoor air must provide normal respiratory gases, adequately diluted contaminants and thermal comfort.',
          'Contaminants: biological (bacteria, viruses, mold, spores), gases and odors (combustion products, radon), and fine particles (asbestos, dust).',
          'Ventilation supplies oxygen, removes odors and dilutes water vapor, CO₂ and pollutants.',
          'Natural ventilation happens through cracks and gaps (air infiltration). Mechanical ventilation (the "V" in HVAC) uses fans and blowers.'
        ]
      },
      {
        title: 'Moisture in Buildings',
        points: [
          'Sources: occupant respiration, cooking, bathing and cleaning.',
          'Wood expands with moisture, shrinks when dry, warps when uneven and rots at high humidity. Metals corrode.',
          'Problems happen when moisture enters an assembly faster than it can escape, for example in tightly sealed cavities, lightweight materials, or with misused vapor retarders.',
          'Control: limit rain and groundwater entry, ventilate wet spaces, use vapor retarders and air barriers correctly, and let assemblies dry.'
        ]
      }
    ],
    examples: [
      {
        title: 'Brick wall with convection on both sides',
        problem: 'A brick wall (A = 12 m², L = 0.25 m, k = 0.72 W/m·K) separates room air at 22°C (h = 8) from outside air at −3°C (h = 25 W/m²·K). Find R values, Q, surface temperatures and U.',
        steps: [
          'R_i = \\frac{1}{8\\times12}=0.0104,\\ R_{wall}=\\frac{0.25}{0.72\\times12}=0.0289,\\ R_o=\\frac{1}{25\\times12}=0.0033\\ K/W',
          'R_{total}=0.0427\\ K/W,\\quad \\dot Q = \\frac{22-(-3)}{0.0427} = 586\\ W',
          'T_1 = 22 - \\dot Q R_i = 15.9^\\circ C,\\quad T_2 = -3 + \\dot Q R_o = -1.0^\\circ C',
          'UA = 1/R_{total} = 23.4\\ W/K,\\quad U = 1.95\\ W/m^2K'
        ],
        answer: 'Q = 586 W, T₁ = 15.9°C, T₂ = −1.0°C, U = 1.95 W/m²·K',
        calc: 'wallNetwork'
      },
      {
        title: 'Insulation thickness',
        problem: 'Insulate the same wall with mineral wool (k = 0.04 W/m·K) so that the heat loss does not exceed 150 W.',
        steps: [
          'R_{req} = \\frac{25}{150} = 0.1667\\ K/W',
          'R_{ins} = 0.1667 - 0.0427 = 0.124\\ K/W',
          'L_{ins} = R_{ins} k A = 0.124 \\times 0.04 \\times 12 \\approx 0.060\\ m'
        ],
        answer: 'L ≈ 60 mm, Q drops from 586 W to 149 W (−75%)',
        calc: 'insulation'
      },
      {
        title: 'Single glazing vs Low-E double glazing',
        problem: 'A 2 m × 1.5 m window: single pane U = 5.9, Low-E double U = 1.6 W/m²·K, indoor 20°C, outdoor 0°C.',
        steps: [
          '\\dot Q_{single} = 5.9 \\times 3 \\times 20 = 354\\ W',
          '\\dot Q_{low-E} = 1.6 \\times 3 \\times 20 = 96\\ W'
        ],
        answer: 'Saving 258 W (73%) = 6.19 kWh/day',
        calc: 'windows'
      }
    ],
    questions: [
      'Define building science.',
      'Define embodied energy.',
      'With respect to energy use, describe the difference between external-load-dominated and internal-load-dominated buildings.',
      'Explain how thermal insulation restricts the flow of heat.',
      'Why is limiting window area important in keeping heat loss low?',
      'What is indoor air quality?',
      'Describe the three categories of indoor air contaminants.',
      'Describe the purpose of ventilating a building.',
      'How do you control moisture in a building?',
      'Mention the causes of moisture problems in buildings.'
    ]
  },

  // ---------------------------------------------------------- 3
  {
    id: 'acoustics-solar',
    number: 3,
    title: 'Building Acoustics & Solar Collectors',
    titleAr: 'الصوتيات في المباني والمجمعات الشمسية',
    color: '#9C8FB5',
    icon: '🔊',
    scenes: ['soundWave', 'parabolicTrough'],
    summary: 'Sound, frequency and wavelength, the decibel scale, noise exposure, sound transmission and absorption, acoustical design and active noise control. Then solar energy collectors: stationary (FPC, CPC, ETC) and sun-tracking concentrators (PTC, PDR, HFC).',
    summaryAr: 'الجزء الأول عن الصوت: التردد والطول الموجي، الديسيبل، الضوضاء وخطرها على السمع، انتقال الصوت في المباني (هوائي وإنشائي)، الامتصاص والعزل، تصميم الغرف صوتياً، وإلغاء الضوضاء النشط. الجزء التاني عن المجمعات الشمسية لتسخين المياه: الثابتة (FPC و CPC و ETC) والمركّزة اللي بتتبع الشمس (PTC و PDR و HFC).',
    sections: [
      {
        title: 'Sound',
        points: [
          'Sound is a rapidly varying pressure wave that propagates through a fluid medium such as air or water. It is produced when a medium is disturbed (speaking, clapping, vibrating objects).',
          'Frequency f is the number of cycles per second (Hz). Wavelength λ is the distance between successive crests. Lower frequency means longer wavelength.',
          'Audible range: about 20 Hz to 20 kHz. Speech: about 600 to 4000 Hz. Below 20 Hz is infrasound; above 20 kHz is ultrasound (medical imaging, inspection).'
        ],
        formulas: [
          { label: 'Speed of sound in air (T in °C)', tex: 'c = 20\\sqrt{273 + T} \\quad (m/s)' },
          { label: 'Wavelength', tex: '\\lambda = \\frac{c}{f}' }
        ]
      },
      {
        title: 'Intensity of Sound (Decibels)',
        points: [
          'The decibel (dB) measures sound intensity: 0 dB is the faintest audible sound; over 180 dB is extremely high. 1 Bel = 10 dB.',
          'Below 40 dB is reasonably quiet; 70 dB and above becomes increasingly noticeable.',
          'Quiet room: about 30 to 40 dB. Normal conversation: about 60 dB.'
        ]
      },
      {
        title: 'Behavior of Sound',
        points: [
          'Sound travels in a straight line unless interrupted. On striking an object it may be reflected, absorbed or transmitted.',
          'Sound level decreases as distance from the source increases.',
          'High frequencies pass through thin materials and curve more easily around barriers.',
          'Low frequencies are easily reflected by relatively thin materials and do not bend around most barriers.'
        ]
      },
      {
        title: 'Noise and Hearing',
        points: [
          'Noise is any undesirable sound that interferes with rest, sleep, concentration or speech.',
          'Exposure above 100 dBA can cause permanent hearing loss; hearing protection is needed above 85 dBA. The damage is cumulative and irreversible, and tinnitus is a common result.',
          'Above 90 dB at plants and sites: reduce working time or use ear muffs or plugs.',
          'Typical noise ordinance: 80 dBA during the day (7 AM to 7 PM) and 70 dBA at night.'
        ]
      },
      {
        title: 'Sound Transmission in Buildings',
        points: [
          'Airborne sound travels through air (speech, traffic). Structure-borne sound travels through walls, floors and ceilings (footsteps, machinery vibration).',
          'Sound passes more readily through light, porous materials and less readily through heavy, dense, massive assemblies.',
          'Transmission Loss (TL) measures sound insulation; higher TL is better. NIC (Noise Isolation Class) is a single-number rating between rooms.',
          'The absorption coefficient α is the fraction of incident sound absorbed (not reflected) by a surface.'
        ]
      },
      {
        title: 'Acoustical Design',
        points: [
          'Consider the surroundings, room layout, room shape, reflecting surfaces, background noise, and isolation of vibration, impact and sound.',
          'Separate noisy and quiet rooms by the greatest distance, using corridors and less sensitive rooms as buffer zones.',
          'Avoid long narrow rooms; use splayed (angled) surfaces for diffuse reflection.',
          'Massive thick walls isolate sound well up to an economic limit. Staggered studs with blanket insulation, or two unconnected walls, are effective.',
          'Large concave surfaces focus sound; baffles and banners act as anti-focusing devices and absorb reverberation.'
        ]
      },
      {
        title: 'Active Noise Control (ANC)',
        points: [
          'ANC (or ANR) reduces unwanted sound through energy cancellation.',
          'A microphone and circuitry recognize the noise, and a speaker generates an antinoise wave.',
          'The antinoise wave produces destructive interference that cancels the noise.'
        ]
      },
      {
        title: 'Stationary Solar Collectors',
        points: [
          'Fixed in position, they do not track the sun: Flat-Plate (FPC), Compound Parabolic (CPC) and Evacuated Tube (ETC) collectors.',
          'FPC: heats water, water with antifreeze, or air. The goal is maximum energy at the lowest total cost with a long life.',
          'CPC: reflects all incident radiation within wide limits to the absorber using multiple internal reflections and accepts a wide range of angles.',
          'ETC: a heat pipe inside a vacuum-sealed tube. The vacuum cuts convection and conduction losses, so it runs hotter than an FPC.'
        ]
      },
      {
        title: 'Sun-Tracking Concentrating Collectors',
        points: [
          'Types: Parabolic Trough (PTC), Parabolic Dish Reflector (PDR) and Heliostat Field Collector (HFC).',
          'Advantages: higher working fluid temperatures, higher efficiency (small loss area), and reflectors need less material than FPCs.',
          'PTC: produces heat at 50 to 400°C. The largest application is SEGS in southern California (354 MWe). Tracking must be reliable and return the collector at night.',
          'PDR: a point-focus collector tracking in two axes, reaching more than 1500°C. Heat drives an engine-generator at the focus or is piped to a central plant.',
          'HFC: many flat mirrors (heliostats) on altazimuth mounts reflect sunlight onto a central receiver to make high-temperature, high-pressure steam.'
        ]
      }
    ],
    examples: [
      {
        title: 'Speed of sound and wavelength',
        problem: 'Find the speed of sound in air at 25°C and the wavelength of a 1000 Hz tone.',
        steps: ['c = 20\\sqrt{273+25} = 20\\sqrt{298} = 345\\ m/s', '\\lambda = c/f = 345/1000 = 0.345\\ m'],
        answer: 'c ≈ 345 m/s, λ ≈ 0.345 m',
        calc: 'sound'
      }
    ],
    questions: [
      'What is sound?',
      'What units are used to identify the intensity of sound?',
      'What is the difference between sound and noise?',
      'What is sound transmission?',
      'What is the difference between airborne and structure-borne sound?',
      'How can the surrounding environment affect sound control?',
      'Compare stationary and sun-tracking solar collectors.',
      'Why can an evacuated tube collector operate at higher temperatures than a flat-plate collector?'
    ]
  },

  // ---------------------------------------------------------- 4
  {
    id: 'water-supply',
    number: 4,
    title: 'Water Supply Systems & Pumps',
    titleAr: 'شبكات إمداد المياه والمضخات',
    color: '#7FA0B8',
    icon: '🚰',
    scenes: ['waterSupply', 'pump'],
    summary: 'Parts of a building water supply system, hydrostatic pressure, friction and elevation losses, water velocity limits, cavitation, cross-connections, water hammer, thermal expansion, pipe insulation, hot water recirculation and pumps (centrifugal, series and parallel, capacity, TDH).',
    summaryAr: 'مكونات شبكة المياه في المبنى من خط الخدمة للعداد للماسورة الرئيسية للصاعد للفرع للجهاز. الضغط الهيدروستاتيكي ρgh، فواقد الاحتكاك والارتفاع، حدود سرعة المياه، التكهف (Cavitation)، التوصيل العرضي، المطرقة المائية، التمدد الحراري، عزل المواسير، ودوائر إعادة تدوير المياه الساخنة. وفي الآخر المضخات: الطرد المركزي، التوصيل على التوالي والتوازي، السعة، والـ TDH.',
    sections: [
      {
        title: 'Main Parts of a Water Supply System',
        points: [
          'Building supply (water service): a large pipe carrying potable water from a district or city system or another source.',
          'Water meter: measures and records consumption, in a meter box near the street or inside the building.',
          'Building main: the principal artery, extending to the furthest riser.',
          'Riser: a vertical pipe in walls or pipe chases that distributes water to different floors.',
          'Fixture branch: runs from the riser or main to the fixture, in the floor or in the wall behind fixtures.',
          'Fixture connection: from the branch to the fixture (the terminal point of use), with shut-off valves on hot and cold lines.'
        ]
      },
      {
        title: 'Rigid-Pipe Distribution',
        points: [
          'Hot and cold pipes run parallel to each other and to walls and floors.',
          'Space them at least 150 mm apart or insulate between them to prevent heat interchange.',
          'In top-quality work both are insulated: hot pipes to reduce heat loss, cold pipes to prevent surface condensation.'
        ]
      },
      {
        title: 'Hydrostatic Pressure and Water Pressure',
        points: [
          'Hydrostatic pressure is directly proportional to depth and independent of the container\'s size or shape.',
          'A pressure difference is the driving force behind flow. Pressure drops through the system due to friction and to lifting water to higher elevations.',
          'Too little pressure gives low flow; too much wastes water and damages fixtures.',
          'Friction losses depend on flow rate, velocity, diameter, material and roughness, length, and the number of fittings and valves. Pressure-drop charts are used in design.'
        ],
        formulas: [
          { label: 'Hydrostatic pressure', tex: 'P = \\rho g h' },
          { label: 'Pressure budget', tex: 'P_{fixture} = P_{street} - \\Delta P_{friction} - \\rho g h' }
        ]
      },
      {
        title: 'Water Velocity',
        points: [
          'Noise, erosion and the economics of installation, operation and maintenance set velocity limits.',
          'Small pipes are cheaper but noisier, erode more and cost more to pump. Large pipes are the opposite, so an intermediate diameter is best.',
          'Maximum velocity is usually limited to 1.5 to 3 m/s, and about 1.5 m/s for thermoplastic pipe.'
        ],
        formulas: [
          { label: 'Continuity', tex: 'Q = A v = \\frac{\\pi}{4}D^2 v \\;\\Rightarrow\\; D = \\sqrt{\\frac{4Q}{\\pi v}}' }
        ]
      },
      {
        title: 'Cavitation',
        points: [
          'A drastic pressure drop makes the liquid vaporize into bubbles. When pressure recovers, the bubbles implode, causing noise and severe erosion.',
          'It occurs in partially closed valves and in pumps when the suction pressure drops below the vapor pressure.',
          'Pump signs: unusual noise, excessive vibration and reduced performance (a sharp drop in discharge pressure).'
        ]
      },
      {
        title: 'Cross-Connections, Water Hammer, Expansion, Viscosity',
        points: [
          'Cross-connection: an unsatisfactory piping arrangement that lets nonpotable water enter the potable system. It is unsanitary and potentially hazardous.',
          'Water hammer: a large pressure surge when fast-flowing water is suddenly stopped, for example by quickly closing a valve. The symptom is loud banging.',
          'Thermal expansion: every pipe expands with temperature changes. If ignored, stresses develop in pipes and supports.',
          'Viscosity decreases as temperature increases. Colder water needs more pumping energy.'
        ]
      },
      {
        title: 'Pipe Insulation and Hot Water Recirculation',
        points: [
          'Insulation (foam or covered fiberglass) reduces heat loss and prevents condensation on cold pipes.',
          'A recirculating system continuously circulates hot water from the heater through the supply piping and back. This improves availability and reduces water wasted while waiting.',
          'Hot water demand peaks in the morning and early evening, so heaters are sized for peak demand.'
        ]
      },
      {
        title: 'Pumps',
        points: [
          'A pump converts mechanical energy into pressure energy (head), which is expressed as an equivalent height of fluid.',
          'Centrifugal pump: a casing, a rotating impeller and a stationary volute. Fluid enters at the impeller eye, is thrust radially outward, and the vacuum created draws in more fluid.',
          'Parallel pumps: two identical pumps give less than double the flow. Pumps of different sizes can serve low and high demand.',
          'Series pumps: the discharge of the first feeds the suction of the second, which doubles the head at the same flow.',
          'Pump capacity (flow rate in gpm, L/min or m³/h) depends on pressure, temperature, viscosity, specific gravity, impeller size and speed, and vane cavities.',
          'Total Dynamic Head (TDH): the height of liquid column the pump can generate. Higher TDH means it can lift higher or overcome more resistance.'
        ],
        formulas: [
          { label: 'Head from pressure', tex: 'H = \\frac{\\Delta P}{\\rho g}' }
        ]
      }
    ],
    examples: [
      {
        title: 'Pressure from a roof tank',
        problem: 'A roof tank surface is 25 m above a fixture. Find the pressure at the fixture, at the bottom of a 2 m deep tank, and the height needed for 150 kPa.',
        steps: ['P = 1000(9.81)(25) = 245.25\\ kPa', 'P_{bottom} = 1000(9.81)(2) = 19.62\\ kPa', 'h = \\frac{150000}{1000 \\times 9.81} = 15.29\\ m'],
        answer: '245.25 kPa, 19.62 kPa, 15.29 m',
        calc: 'hydrostatic'
      },
      {
        title: 'Is the pressure enough at the top floor?',
        problem: 'Street pressure 400 kPa, friction losses 60 kPa, fixture 16 m above the street needing 100 kPa.',
        steps: ['\\Delta P_{elev} = 1000(9.81)(16) = 156.96\\ kPa', 'P_{fixture} = 400 - 60 - 156.96 = 183.0\\ kPa > 100', 'h_{max} = \\frac{(400-60-100)\\times10^3}{9810} = 24.5\\ m'],
        answer: 'P = 183.0 kPa (OK), h max ≈ 24.5 m',
        calc: 'topFloor'
      },
      {
        title: 'Sizing a pipe by velocity',
        problem: 'Carry 1.2 L/s at v = 2 m/s, then check a standard 32 mm pipe.',
        steps: ['D = \\sqrt{\\frac{4(0.0012)}{\\pi(2)}} = 27.6\\ mm \\Rightarrow 32\\ mm', 'v = \\frac{0.0012}{\\frac{\\pi}{4}(0.032)^2} = 1.49\\ m/s'],
        answer: 'D min ≈ 27.6 mm → 32 mm, v ≈ 1.49 m/s',
        calc: 'pipeSize'
      }
    ],
    questions: [
      'Identify and describe the main parts of a building water supply system.',
      'What factors dictate the minimum and maximum water velocity in a plumbing system?',
      'What is cavitation and where might it occur?',
      'What is a cross-connection and where might it occur?',
      'What is water hammer, and how can it be reduced?',
      'How can thermal expansion damage a pipe?',
      'Why is pipe insulation necessary and where is it used?',
      'What is the difference between recirculating and noncirculating hot water systems?',
      'With respect to a pump, what is total dynamic head?',
      'What are parallel and series pumping?',
      'What factors influence pump capacity?'
    ]
  },

  // ---------------------------------------------------------- 5
  {
    id: 'solar-water-heating',
    number: 5,
    title: 'Solar Water Heating & Heat Storage',
    titleAr: 'التسخين الشمسي للمياه وتخزين الحرارة',
    color: '#D0A15A',
    icon: '☀️',
    scenes: ['thermosyphon', 'parabolicTrough'],
    summary: 'Hot water demand, heat storage tanks and their energy balance, direct and indirect, passive and active solar water heaters, flat-plate collector construction and losses, concentrating collectors (concentration ratio) and heat exchangers.',
    summaryAr: 'إزاي نحسب احتياج المياه الساخنة والطاقة اللازمة، وخزانات التخزين الحراري وموازنة الطاقة فيها. أنواع السخانات الشمسية: مباشرة/غير مباشرة، وسلبية (Thermosyphon بدون طلمبة)/نشطة (بطلمبة ومبادل حراري وسائل ضد التجمد). تركيب المجمّع المسطح وفواقده، والمجمّعات المركّزة ونسبة التركيز CR، والمبادلات الحرارية.',
    sections: [
      {
        title: 'Hot Water Demand',
        points: [
          'The most important design parameter is the hot water demand over a period (hourly, daily or monthly).',
          'It depends on the volumetric consumption V and on the cold mains temperature Tm and the delivery temperature Tw.',
          'Consumption is estimated per person using low, medium and high demand values (litres per person per day).'
        ],
        formulas: [
          { label: 'Volume', tex: 'V = N_{persons} \\times V_{person} \\times N_{days}' },
          { label: 'Energy demand', tex: 'D = \\rho V C (T_w - T_m)' }
        ]
      },
      {
        title: 'Heat Storage Systems',
        points: [
          'Thermal storage is one of the main parts of heating, cooling and power systems, and it is needed for continuous operation.',
          'A storage tank provides thermal capacitance against sudden peak loads or loss of solar input, and it keeps the collector fluid from overheating, which improves efficiency.',
          'Water is the most common medium: cheap, non-toxic, high capacity by weight and volume, and easy to pump.',
          'The tank should be as close as possible to the heat source to avoid long pipe runs.'
        ],
        formulas: [
          { label: 'Storage capacity', tex: 'Q_s = m_s c_p \\Delta T_s' },
          { label: 'Tank energy balance', tex: 'Q_u - Q_l - Q_{tl} = m_s c_p \\frac{dT_s}{dt}' },
          { label: 'Tank loss', tex: 'Q_{tl} = (UA)_s (T_s - T_{env})' }
        ]
      },
      {
        title: 'Solar Water-Heating Systems',
        points: [
          'Direct (open loop): potable water is heated directly in the collector.',
          'Indirect (closed loop): a heat transfer fluid heated in the collector passes through a heat exchanger to heat the domestic water.',
          'Passive: no pump. Natural circulation by natural convection (thermosiphoning).',
          'Active: a pump or fan forces circulation through the collector.'
        ]
      },
      {
        title: 'Thermosyphon Solar Water Heater',
        points: [
          'The sun heats the absorber plate, and the water in the tubes warms up.',
          'Warm water becomes less dense and rises naturally into the storage tank, which must be above the collector.',
          'Cooler water from the tank sinks into the collector, forming a continuous loop: the thermosyphon effect.'
        ],
        formulas: [
          { label: 'Driving pressure', tex: '\\Delta p = (\\rho_{cold} - \\rho_{hot})\\, g\\, H' }
        ]
      },
      {
        title: 'Active Closed-Loop Solar Water Heater',
        points: [
          'A pump circulates an antifreeze solution through the collector, preventing freezing in cold climates.',
          'The heated antifreeze transfers its heat to potable water through a heat exchanger, so the two never mix.',
          'An optional electric backup heater works on cloudy days or at night for year-round reliability.'
        ]
      },
      {
        title: 'Flat-Plate Solar Collector',
        points: [
          'Uses: domestic hot water, industrial process heat, and space heating with HVAC.',
          'Construction: a dark absorber plate (the heart of the collector), transparent glazing, back and side insulation, fluid tubes bonded to the plate, and a casing.',
          'Glazing lets radiation in and reduces convective and radiative losses. Efficiency depends on glazing transmissivity τ and plate absorptivity α.',
          'Advantages: simple, easy to install, works in moderate climates, long life. Limitations: lower efficiency in very cold or cloudy climates and needs a larger area for high demand.',
          'Unglazed collectors get more input (higher τ) but lose more heat (higher U), especially when Tc − Ta is large.'
        ],
        formulas: [
          { label: 'Collector heat loss', tex: '\\dot Q_{loss} = UA(T_c - T_a)' }
        ]
      },
      {
        title: 'Concentrating Solar Collector',
        points: [
          'Optical concentration focuses sunlight from a large aperture area Aa onto a smaller receiver area Ar.',
          'The most common design is the parabolic trough, which uses a parabolic mirror and a linear receiver tube carrying a heat transfer fluid (oil or molten salt).',
          'Higher CR means higher achievable temperatures. Applications: industrial process heat, solar thermal power plants and hybrid systems with storage.'
        ],
        formulas: [
          { label: 'Concentration ratio', tex: 'CR = \\frac{A_a}{A_r}' }
        ]
      },
      {
        title: 'Heat Exchangers',
        points: [
          'A heat exchanger transfers heat from one fluid to another. In solar systems one fluid is usually the domestic water.',
          'In closed systems it also isolates circuits at different pressures and separates fluids that must not mix.'
        ],
        formulas: [
          { label: 'Heat balance', tex: 'Q = \\dot m_h c_h (T_{h,in} - T_{h,out}) = \\dot m_c c_c (T_{c,out} - T_{c,in})' }
        ]
      }
    ],
    examples: [
      {
        title: 'Family hot water demand',
        problem: '4 persons × 40 L/day, cold water 15°C, hot water 55°C. Find the monthly volume and daily energy (and with 85 L/person).',
        steps: ['V = 4 \\times 40 \\times 30 = 4800\\ L', 'D = 160 \\times 4.18 \\times 40 = 26752\\ kJ = 7.43\\ kWh/day', 'D_{max} = 340 \\times 4.18 \\times 40 = 15.79\\ kWh/day'],
        answer: '4800 L/month, 7.43 kWh/day (normal), 15.79 kWh/day (max)',
        calc: 'hotWaterDemand'
      },
      {
        title: 'Tank heating rate with energy loss',
        problem: '200 kg tank, solar 1500 W, load 600 W, (UA)s = 1.8 W/°C, tank 55°C, room 20°C.',
        steps: ['Q_{tl} = 1.8(55-20) = 63\\ W', 'Q_{net} = 1500 - 600 - 63 = 837\\ W', '\\frac{dT}{dt} = \\frac{837 \\times 3600}{200 \\times 4180} = 3.60\\ K/h'],
        answer: 'Tank warms 3.60 K/h',
        calc: 'tankBalance'
      },
      {
        title: 'Thermosyphon driving pressure',
        problem: 'Tank 1.0 m above the collector, cold water 998 kg/m³, hot water 975 kg/m³.',
        steps: ['\\Delta p = (998 - 975)(9.81)(1.0) = 226\\ Pa'],
        answer: 'Δp ≈ 226 Pa, natural circulation with no pump',
        calc: 'thermosyphon'
      }
    ],
    questions: [
      'What is the most important parameter in designing a water-heating system?',
      'List the main functions of a storage tank.',
      'Why is water the most frequently used storage medium?',
      'Compare direct and indirect solar water heating systems.',
      'Explain the thermosyphon effect.',
      'Describe the components of a flat-plate solar collector.',
      'Why is an active closed-loop system preferred in cold climates?',
      'Define the concentration ratio and its effect on performance.'
    ]
  },

  // ---------------------------------------------------------- 6
  {
    id: 'solved-examples',
    number: 6,
    title: 'Solved Examples Workshop',
    titleAr: 'ورشة المسائل المحلولة',
    color: '#B08A6A',
    icon: '🧮',
    scenes: ['formulaOrbit'],
    summary: 'The worked examples that cover heat transfer, thermal resistance, water supply, pumps, solar water heating and storage. Every example here is linked to a live calculator on the server, so you can change the numbers and see the solution again.',
    summaryAr: 'ملف المسائل المحلولة بيغطي كل اللي فات: تحويل درجات الحرارة، الحرارة المحسوسة، التوصيل والحمل والإشعاع، شبكة المقاومات، سُمك العزل، الشبابيك، التخزين الحراري، ضغط المياه، تحجيم المواسير، الطلب على المياه الساخنة، الخزانات، المبادل الحراري والثرموسيفون. كل مسألة هنا ليها حاسبة حيّة تقدر تغيّر فيها الأرقام.',
    sections: [
      {
        title: 'How to use this workshop',
        points: [
          'Each example follows the lecture method: Given → Find → equation first → substitution → answer.',
          'Press "Open calculator" on any example to load its numbers into the live calculator, then change the inputs.',
          'The calculators run on the backend (Node.js API), so the same engine checks your homework.'
        ]
      }
    ],
    examples: [
      { title: '1.1 Converting temperature scales', problem: 'A water-heater thermostat is set to 60°C and the cold supply is at 15°C. Express both in K, °F and R, and the difference too.', steps: ['60^\\circ C = 333\\ K = 140^\\circ F = 599\\ R', '15^\\circ C = 288\\ K = 59^\\circ F = 518\\ R', '\\Delta T = 45\\ K = 81^\\circ F = 81\\ R'], answer: 'ΔT = 45 K = 81°F = 81 R', calc: 'temperature' },
      { title: '1.2 Heating water in an electric heater', problem: '150 L of water from 15°C to 55°C, C = 4.18 kJ/kg·K. Heat needed and time for a 3 kW element.', steps: ['Q = 150 \\times 4.18 \\times 40 = 25080\\ kJ = 6.97\\ kWh', 't = 6.97/3 = 2.32\\ h'], answer: 'Q = 25,080 kJ, t ≈ 2.32 h (139 min)', calc: 'sensibleHeat' },
      { title: '1.4 Heat loss through a brick wall', problem: 'k = 0.72 W/m·°C, L = 0.25 m, A = 12 m², inner 22°C, outer 2°C.', steps: ['\\dot Q = 0.72 \\times 12 \\times \\frac{20}{0.25} = 691.2\\ W', 'E = 691.2 \\times 24 = 16.59\\ kWh/day'], answer: 'Q = 691.2 W, 16.59 kWh/day', calc: 'conduction' },
      { title: '1.6 Natural vs forced convection', problem: 'Plate 0.5 × 0.8 m at 90°C, air 25°C, h = 10 (natural) and 50 (forced).', steps: ['\\dot Q_{nat} = 10(0.4)(65) = 260\\ W', '\\dot Q_{forced} = 50(0.4)(65) = 1300\\ W'], answer: 'The fan increases heat transfer five times.', calc: 'convection' },
      { title: '1.7 Radiation from a hot surface', problem: 'A = 2 m², ε = 0.85, Ts = 327°C, surroundings at 27°C.', steps: ['\\dot Q_{max} = \\sigma A T^4 = 14697\\ W', '\\dot Q_{emit} = 0.85 \\times 14697 = 12492\\ W', '\\dot Q_{rad} = \\varepsilon\\sigma A(600^4 - 300^4) = 11711\\ W'], answer: '≈ 11.7 kW net', calc: 'radiation' },
      { title: '1.8 Heat loss from a warm panel', problem: 'A = 1.5 m², ε = 0.9, Ts = 60°C, room and walls 20°C, h = 8.', steps: ['\\dot Q_{conv} = 8(1.5)(40) = 480\\ W', '\\dot Q_{rad} = 377.1\\ W', 'h_{rad} = 6.28\\ W/m^2K'], answer: 'Q total = 857.1 W', calc: 'combined' },
      { title: '1.9 Two black plates', problem: '400 K and 300 K, 2 cm apart: air, vacuum, urethane, superinsulation.', steps: ['(a)\\ 150 + 992 = 1142\\ W', '(b)\\ 992\\ W', '(c)\\ 130\\ W', '(d)\\ 0.1\\ W'], answer: 'Insulation wins because it blocks radiation.', calc: 'plates' },
      { title: '2.3 Radiation coefficient and parallel resistances', problem: 'A = 2 m², ε = 0.9, Ts = 35°C, room 15°C, h conv = 6.', steps: ['h_{rad} = 5.41\\ W/m^2K', 'R_{rad} = 0.0925,\\ R_{conv} = 0.0833\\ K/W', '\\dot Q = 456\\ W'], answer: 'Q ≈ 456 W', calc: 'combined', calcInput: { A: 2, eps: 0.9, Ts: 35, Tinf: 15, h: 6 } },
      { title: '2.6 Heat stored in a concrete floor', problem: 'ρ = 2300, C = 880, A = 20 m², 0.15 m thick, ΔT = 5 K, solar gain 1.5 kW.', steps: ['m = 2300 \\times 3 = 6900\\ kg', 'Q = 6900 \\times 880 \\times 5 = 30360\\ kJ = 8.43\\ kWh', 't = 8.43/1.5 = 5.6\\ h'], answer: 'Q = 8.43 kWh, t ≈ 5.6 h', calc: 'thermalStorage' },
      { title: '5.2 Energy stored in a hot water tank', problem: '300 L from 20°C to 60°C with a 3 kW element.', steps: ['Q_s = 300 \\times 4.18 \\times 40 = 50160\\ kJ = 13.93\\ kWh', 't = 4.64\\ h'], answer: 'Qs = 13.93 kWh, t ≈ 4.64 h', calc: 'sensibleHeat', calcInput: { V: 300, C: 4.18, t1: 20, t2: 60, P: 3 } },
      { title: '5.6 Receiver of a concentrating collector', problem: 'Aa = 40 m², CR = 25, receiver tube 10 m long.', steps: ['A_r = 40/25 = 1.60\\ m^2', 'D_r = \\frac{A_r}{\\pi L} = 51\\ mm'], answer: 'Ar = 1.60 m², Dr ≈ 51 mm', calc: 'concentrator' },
      { title: '5.7 Heat exchanger in a closed loop', problem: 'Antifreeze 0.05 kg/s, C = 3600, 60→40°C heats water 0.06 kg/s, C = 4180, entering at 15°C.', steps: ['Q = 0.05 \\times 3600 \\times 20 = 3600\\ W', 'T_{w,out} = 15 + \\frac{3600}{0.06 \\times 4180} = 29.4^\\circ C'], answer: 'Q = 3.6 kW, T out = 29.4°C', calc: 'heatExchanger' }
    ],
    questions: []
  },

  // ---------------------------------------------------------- 7
  {
    id: 'psychrometry',
    number: 7,
    title: 'Psychrometry: Properties of Moist Air',
    titleAr: 'السيكرومترية: خواص الهواء الرطب',
    color: '#86A6A0',
    icon: '💧',
    scenes: ['psychroChart'],
    summary: 'Dry air composition, Dalton\'s and Amagat\'s laws, mole fractions, dry-bulb and wet-bulb temperatures, specific humidity, relative humidity, and how to read and build the psychrometric chart.',
    summaryAr: 'الهواء الجوي = هواء جاف + بخار ماء. قانون دالتون للضغوط الجزئية وقانون أماجات للحجوم الجزئية، الكسر المولي، درجة الحرارة الجافة والرطبة، الرطوبة النوعية ω والرطوبة النسبية φ، وإزاي نقرا ونرسم الخريطة السيكرومترية (خط التشبع، خطوط RH الثابتة، خطوط الترمومتر المبلل).',
    sections: [
      {
        title: 'Air and Moist Air',
        points: [
          'Dry air is a mixture of gases: nitrogen ≈ 78%, oxygen ≈ 21%, trace gases ≈ 1%.',
          'Water vapor may be saturated (the maximum capacity at a given temperature) or superheated (less than the maximum).',
          'Moist air is treated as a mixture of dry air and water vapor.'
        ]
      },
      {
        title: 'Dalton\'s Law of Additive Pressures',
        points: [
          'Total pressure equals the sum of the partial pressures that each component would exert alone at the same T and V.',
          'The pressure fraction Pi/Pt is the contribution of gas i, and all fractions sum to 1.',
          'It is the basis of humidity and psychrometric calculations, including dew point, RH and comfort.'
        ],
        formulas: [
          { label: 'Dalton', tex: 'P_{total} = \\sum P_i = P_{dry\\,air} + P_{water\\,vapor}' },
          { label: 'Ideal gas', tex: 'PV = n\\bar R T, \\quad \\bar R = 8.31447\\ kJ/kmol\\cdot K' },
          { label: 'Gas constant of air', tex: 'R_{air} = \\frac{8.31447}{28.97} \\approx 0.287\\ kJ/kg\\cdot K' }
        ]
      },
      {
        title: 'Amagat\'s Law and Mole Fractions',
        points: [
          'Amagat: the mixture volume equals the sum of the volumes each gas would occupy alone at the mixture T and P.',
          'Moist air volume = dry air volume + water vapor volume.',
          'The pressure ratio and the volume ratio both equal the mole fraction.'
        ],
        formulas: [
          { label: 'Amagat', tex: 'V_{total} = \\sum V_i' },
          { label: 'Mole fraction', tex: 'y_i = \\frac{P_i}{P_t} = \\frac{V_i}{V_t}' }
        ]
      },
      {
        title: 'Dry-Bulb Temperature (DBT)',
        points: [
          'The actual temperature of moist air, measured by an ordinary thermometer shielded from radiation and moisture.',
          'It is the most common temperature in air-conditioning calculations and represents the sensible heat content.'
        ]
      },
      {
        title: 'Specific Humidity (Humidity Ratio) ω',
        points: [
          'ω is the mass of water vapor per kg of dry air (kg w.v./kg d.a.).',
          'At saturation it is ωs, corresponding to the saturation pressure Ps at temperature T.',
          '0.622 is the ratio of molecular weights of water vapor and dry air: 18.02 / 28.97.'
        ],
        formulas: [
          { label: 'Humidity ratio', tex: '\\omega = 0.622\\,\\frac{P_v}{P - P_v}' },
          { label: 'At saturation', tex: '\\omega_s = 0.622\\,\\frac{P_s}{P - P_s}' }
        ]
      },
      {
        title: 'Relative Humidity (RH, φ)',
        points: [
          'RH is the ratio of the vapor mass in moist air to the vapor mass in saturated air at the same temperature.',
          'RH = 100% means saturated air; RH < 100% means unsaturated air.',
          'RH is dimensionless (a percentage) while ω is a mass ratio.'
        ],
        formulas: [
          { label: 'Definitions', tex: '\\varphi = \\frac{m_v}{m_{vs}} = \\frac{P_v}{P_s} = \\frac{v_s}{v_v}' },
          { label: 'ω ↔ φ', tex: '\\omega = 0.622\\,\\varphi\\,\\frac{P_s}{P_a}, \\quad \\varphi = \\frac{\\omega}{0.622}\\,\\frac{P_a}{P_s}' },
          { label: 'Specific volume', tex: 'v = \\frac{R_{air} T}{P_a}, \\quad P_a = P - P_v' }
        ]
      },
      {
        title: 'Wet-Bulb Temperature (WBT)',
        points: [
          'The wet-bulb thermometer\'s bulb is covered by a wetted wick; it reads the temperature of the liquid water in the wick (t′).',
          'In unsaturated air water evaporates from the wick and cools it, so t′ < t.',
          'Wet-bulb depression WBD = t − t′. In saturated air (RH = 100%) there is no evaporation, so t′ = t and WBD = 0.',
          'WBT is therefore an indirect measure of the dryness of air.'
        ]
      },
      {
        title: 'Reading the Psychrometric Chart',
        points: [
          'Vertical lines: constant dry-bulb temperature.',
          'Horizontal lines: constant humidity ratio ω. Moving left along one reaches the dew-point temperature.',
          'Curves: the top curve is the saturation line (100% RH); the lower curves are constant RH.',
          'Sloping lines: constant wet-bulb temperature.',
          'Example: 20°C saturated gives Ps = 2342 N/m², Pa = 98983 N/m², ωs = 0.01472. At 50% RH, Pv = 1171 N/m² and ω = 0.00727.',
          'The ω = 0 line also corresponds to 0% RH.'
        ]
      },
      {
        title: 'Psychrometric Processes',
        points: [
          'A change of state of moist air: cooling, heating, dehumidifying and humidifying, alone or combined.',
          'Summer air conditioning mostly uses cooling with dehumidifying; winter uses heating with humidifying.'
        ]
      }
    ],
    examples: [
      {
        title: 'Moist air at 21°C, dew point 15°C',
        problem: 'Mixture at 21°C, total pressure 736 mm Hg (98.1 kPa), dew point 15°C (Ps = 1.707 kPa), Ps at 21°C = 2.49 kPa. Find RH, ω and v.',
        steps: ['\\varphi = \\frac{1.707}{2.49} = 0.685 = 68.5\\%', '\\omega = 0.622\\,\\frac{1.705}{98.1-1.705} = 0.011\\ kg/kg', 'v = \\frac{0.287 \\times 294}{96.4} = 0.876\\ m^3/kg'],
        answer: 'RH = 68.5%, ω = 0.011, v = 0.876 m³/kg d.a.',
        calc: 'moistAirPressures'
      }
    ],
    questions: [
      'State Dalton\'s law and Amagat\'s law.',
      'Define specific humidity and relative humidity and derive the relation between them.',
      'What is the wet-bulb depression? When does it equal zero?',
      'Explain how the saturation line and RH lines are built on the psychrometric chart.',
      'Which processes are used in summer and winter air conditioning?'
    ]
  },

  // ---------------------------------------------------------- 8
  {
    id: 'ac-processes',
    number: 8,
    title: 'Air-Conditioning Processes',
    titleAr: 'عمليات تكييف الهواء',
    color: '#8AA37A',
    icon: '❄️',
    scenes: ['mixingDuct'],
    summary: 'The adiabatic mixing of two air streams, the basic and combined processes in conditioning air, latent heat processes, cooling and dehumidifying coils (DX, chilled water, brine), the effect of coil design, and inside design conditions.',
    summaryAr: 'خلط تيارين هواء (موازنة كتلة الهواء الجاف والرطوبة)، العمليات الأساسية (تسخين، تبريد، ترطيب، تجفيف) والمركّبة، ملفات التبريد وإزالة الرطوبة (DX، مياه مثلجة، Brine)، علاقة حرارة الملف بنقطة الندى، وظروف التصميم الداخلية (تخزين بارد، صناعي، راحة حرارية).',
    sections: [
      {
        title: 'Adiabatic Mixing of Two Streams',
        points: [
          'Two air streams at different states mix adiabatically at constant pressure.',
          'The mass of dry air is conserved in mixing; the volume is not. Convert each flow with ṁa = V̇/v.',
          'On the chart, point 3 lies on the straight line joining 1 and 2, closer to the stream with the larger mass.'
        ],
        formulas: [
          { label: 'Dry air balance', tex: '\\dot m_{a3} = \\dot m_{a1} + \\dot m_{a2}' },
          { label: 'Moisture balance', tex: '\\dot m_{a3}\\,\\omega_3 = \\dot m_{a1}\\omega_1 + \\dot m_{a2}\\omega_2' },
          { label: 'Mixture DBT', tex: '\\dot m_{a3}\\,t_3 = \\dot m_{a1} t_1 + \\dot m_{a2} t_2' },
          { label: 'Lever rule', tex: '\\frac{\\overline{13}}{\\overline{32}} = \\frac{\\dot m_{a2}}{\\dot m_{a1}}' }
        ]
      },
      {
        title: 'Basic Processes in Conditioning Air',
        points: [
          'Basic: sensible heating, sensible cooling, humidifying and dehumidifying.',
          'Combined: heating and humidifying, cooling and dehumidifying, cooling and humidifying, heating and dehumidifying.',
          'If a building gains or loses moisture it has a latent heat load. Moisture loss requires evaporating water to humidify the air.'
        ]
      },
      {
        title: 'Cooling and Dehumidifying',
        points: [
          'Sensible cooling happens when air flows over a dry coil whose surface temperature is below the air DBT but above its dew point.',
          'As air passes a cold wet coil, the contacted fraction reaches saturation at the coil surface temperature; the uncontacted fraction stays at entering conditions. The leaving state is their mixture, set by the bypass factor (BPF).',
          'DX coils: compact systems (split and packaged units). Chilled-water coils: large central plants. Brine coils: industrial refrigeration at lower temperatures.',
          'Coil rows, fin spacing and refrigerant type affect capacity, dehumidification and energy use.'
        ]
      },
      {
        title: 'Effect of Coil Design',
        points: [
          'More coil rows improve heat transfer efficiency.',
          'The dew point is the boundary between sensible cooling and combined cooling and dehumidifying.',
          'For comfort cooling, coil temperatures are often set just above the dew point; for dehumidification, deliberately below it.',
          'There is no method of simple dehumidification: it is always accompanied by simultaneous cooling or heating.'
        ]
      },
      {
        title: 'Heat Transfer at a Wet Coil',
        points: [
          'Sensible heat transfer is driven by t − ts and lowers the DBT.',
          'Latent heat transfer is driven by condensation (the coil is below the dew point). Its potential is pv − pvs, or ω − ωs, and it lowers the humidity ratio.',
          'Both occur simultaneously on a wet coil.'
        ]
      },
      {
        title: 'Inside Design Conditions',
        points: [
          'Cold storage: preserves food. Temperature depends on the product; humidity is controlled against frost and dehydration.',
          'Industrial: for manufacturing (electronics, pharmaceuticals, textiles), often 40 to 60% RH.',
          'Comfort (ASHRAE): 20 to 25°C in summer cooling, 20 to 22°C in winter heating, and 40 to 60% RH.'
        ]
      }
    ],
    examples: [
      {
        title: 'Mixing two air streams',
        problem: '30 m³/min at 15°C DBT, 13°C WBT mixes with 12 m³/min at 25°C DBT, 18°C WBT at 1 atm. Find the mixture DBT and WBT.',
        steps: [
          '\\omega_1 = 0.0084,\\ v_1 = 0.827;\\quad \\omega_2 = 0.0100,\\ v_2 = 0.859',
          '\\dot m_{a1} = 30/0.827 = 36.2,\\ \\dot m_{a2} = 12/0.859 = 13.9\\ kg/min',
          '\\omega_3 = \\frac{36.2(0.0084)+13.9(0.01)}{50.1} = 0.00884',
          't_3 = \\frac{36.2(15)+13.9(25)}{50.1} = 17.8^\\circ C,\\quad t\'_3 \\approx 14.4^\\circ C'
        ],
        answer: 'DBT ≈ 17.8°C, WBT ≈ 14.4°C',
        calc: 'mixing'
      }
    ],
    questions: [
      'Write the mass and moisture balances for adiabatic mixing.',
      'Why is the mass of dry air (not the volume) used in mixing calculations?',
      'List the basic and combined psychrometric processes.',
      'Why is simple dehumidification impossible?',
      'Compare DX, chilled-water and brine coils.',
      'What are the ASHRAE comfort design conditions?'
    ]
  },

  // ---------------------------------------------------------- 9
  {
    id: 'ventilation-loads',
    number: 9,
    title: 'Ventilation & HVAC Load Classification',
    titleAr: 'التهوية وتصنيف أحمال التكييف',
    color: '#9AAFC6',
    icon: '🌬️',
    scenes: ['coolingRoom'],
    summary: 'Purposes of ventilation, outside air sensible and latent loads, HVAC load classification (RSH, RLH, RTH, OASH, OALH, OATH), external, internal and infiltration loads, occupancy, lighting and appliance loads, and the components of room sensible and latent heat.',
    summaryAr: 'ليه التهوية ضرورية، وحساب حمل الهواء الخارجي المحسوس OASH والكامن OALH والكلي OATH. تصنيف الأحمال: حمل الغرفة (RSH و RLH و RTH) وحمل التهوية، والأحمال الخارجية والداخلية (أشخاص، إضاءة، أجهزة) والتسرّب، ومكونات الـ RSH والـ RLH بالتفصيل.',
    sections: [
      {
        title: 'Purposes of Ventilation',
        points: [
          'Fresh (ventilation) air is a must in any comfort air-conditioning system. It is a health requirement, not just comfort.',
          'It provides oxygen, removes CO₂ and odors, removes excess heat and humidity, and dilutes indoor pollutants (chemicals, smoke, VOCs).',
          'Minimum: 0.2 cmm per person (5 to 7.5 m²/person, 2.4 m ceiling). Smoking: 0.4 to 0.7 cmm per person. Offices (recommended): 0.28 cmm per person.'
        ]
      },
      {
        title: 'Outside Ventilation Air Loads',
        points: [
          'Fresh air must be conditioned before mixing with indoor air.',
          'The sensible load accounts for the temperature difference; the latent load accounts for the humidity ratio difference.',
          'Take ρ = 1.2 kg/m³, cp = 1.02 kJ/kg·K, hfg = 2500 kJ/kg, and 1 TR = 3.517 kW. Convert cmm (m³/min) to m³/s.'
        ],
        formulas: [
          { label: 'Mass flow', tex: '\\dot m = \\rho \\dot V' },
          { label: 'OASH', tex: '\\dot Q_{so} = \\dot m\\, c_p (t_o - t_i)' },
          { label: 'OALH', tex: '\\dot Q_{Lo} = \\dot m\\, h_{fg} (\\omega_o - \\omega_i)' },
          { label: 'OATH', tex: 'OATH = OASH + OALH' }
        ]
      },
      {
        title: 'HVAC Load Classification',
        points: [
          'Room load (internal sources): RSH from occupants, lights, equipment and walls; RLH from occupants, cooking and infiltration.',
          'Ventilation load (fresh air intake): OASH and OALH.'
        ],
        formulas: [
          { label: 'Room total heat', tex: 'RTH = RSH + RLH' },
          { label: 'Grand total heat', tex: 'GTH = RTH + OATH' }
        ]
      },
      {
        title: 'Sources of Cooling Load',
        points: [
          'External: walls, roof and windows (conduction and solar), and partitions, ceiling and floor (conduction from adjacent spaces). They depend on design and insulation.',
          'Internal: lights (sensible), people (sensible and latent), appliances (sensible and sometimes latent). They depend on occupancy and usage.',
          'Infiltration: air leakage through cracks, doors and windows, plus moisture migration (latent). It depends on tightness and pressure differences.'
        ]
      },
      {
        title: 'Occupancy, Lighting and Appliance Loads',
        points: [
          'Occupants give out heat at a metabolic rate that depends on their activity.',
          'Lights generate heat equal to the electric power consumed and are always sensible. 33.5 W/m² gives about 540 lumens/m² (standard office); 20 W/m² is the minimum.',
          'Appliances add sensible and latent heat: drying, cooking and washing release moisture, and gas appliances add combustion moisture.',
          'Hot pipes and tanks add sensible heat. Evaporation from free water surfaces adds latent heat.'
        ],
        formulas: [
          { label: 'Fluorescent lighting', tex: 'Q = \\text{Total watts} \\times 1.25' },
          { label: 'Incandescent lighting', tex: 'Q = \\text{Total watts}' }
        ]
      },
      {
        title: 'Room Sensible Heat (RSH) Components',
        points: [
          'a. Solar and transmission gain: walls and roof.',
          'b. Solar and transmission gain: glass.',
          'c. Transmission gain: partitions, ceiling and floor.',
          'd. Infiltration.',
          'e. Internal heat gain: people, lights, appliances, machines and piping.',
          'f. Additional heat gain: miscellaneous plus a safety factor.',
          'g. Supply duct heat gain, leakage loss and fan horsepower.',
          'h. Bypassed outside air load. The sum (a) to (h) is the effective room sensible heat (ERSH).'
        ]
      },
      {
        title: 'Room Latent Heat (RLH) Components',
        points: [
          'a. Infiltration. b. Internal gain: people, steam, appliances. c. Vapor transmission through walls and materials.',
          'd. Additional heat gain plus safety factor. e. Supply duct leakage loss. f. Bypassed outside air load.',
          'The sum (a) to (f) is the effective room latent heat (ERLH).'
        ]
      }
    ],
    examples: [
      {
        title: 'Ventilation load of an office',
        problem: '20 persons, 0.28 cmm/person. Outdoor 40°C, ω = 0.020; indoor 25°C, ω = 0.010.',
        steps: ['\\dot V = 20 \\times 0.28 = 5.6\\ m^3/min = 0.0933\\ m^3/s', '\\dot m = 1.2 \\times 0.0933 = 0.112\\ kg/s', 'OASH = 0.112(1.02)(15) = 1.71\\ kW', 'OALH = 0.112(2500)(0.01) = 2.80\\ kW', 'OATH = 4.51\\ kW = 1.28\\ TR'],
        answer: 'OATH = 4.51 kW (latent is about 62% of the total)',
        calc: 'ventilationLoad'
      }
    ],
    questions: [
      'List the purposes of ventilation.',
      'Write the equations of OASH and OALH.',
      'Classify HVAC loads into room and ventilation loads.',
      'Distinguish external, internal and infiltration loads.',
      'Why is lighting always treated as sensible heat?',
      'List the components of RSH and RLH.'
    ]
  },

  // ---------------------------------------------------------- 10
  {
    id: 'cooling-load',
    number: 10,
    title: 'Cooling Load Estimate & Heat Balance Method',
    titleAr: 'تقدير حمل التبريد وطريقة الاتزان الحراري',
    color: '#B5605A',
    icon: '📐',
    scenes: ['coolingRoom', 'heatBalanceWall'],
    summary: 'A full cooling load estimate for an office (infiltration, ventilation, RSH, RLH, RTH, OATH, GTH) and the four processes of the Heat Balance (HB) method, plus the two ID-based homeworks with self-check calculators.',
    summaryAr: 'مثال كامل لحساب حمل التبريد لمكتب: التسرّب، التهوية، RSH و RLH و RTH و OATH وصولاً للحمل الكلي GTH بالكيلووات وطن التبريد. وبعدين طريقة الاتزان الحراري (HB) بخطواتها الأربعة، والواجبين اللي بيعتمدوا على رقم الـ ID بتاعك مع حاسبة تراجع بيها حلّك.',
    sections: [
      {
        title: 'Cooling Load Estimate Procedure',
        points: [
          'Infiltration: V̇inf = ACH × room volume / 3600. It adds sensible ṁcpΔt and latent ṁhfgΔω to the room.',
          'Ventilation: V̇v = persons × cmm/person. OASH and OALH go to the coil (OATH).',
          'RSH = walls and roof + glass + partitions + infiltration sensible + people sensible + lights + equipment, then add the safety factor.',
          'RLH = infiltration latent + people latent, then add the safety factor.',
          'RTH = RSH + RLH; GTH = RTH + OATH; TR = GTH / 3.517.'
        ],
        formulas: [
          { label: 'Infiltration', tex: '\\dot V_{inf} = \\frac{ACH \\times V_{room}}{3600}' },
          { label: 'Grand total', tex: 'GTH = RSH + RLH + OASH + OALH' }
        ]
      },
      {
        title: 'Heat Balance (HB) Method',
        points: [
          '1. Outside-face heat balance: solar radiation and outdoor air on the external surface (absorbed, reflected, transmitted).',
          '2. Wall conduction: heat conducted through walls, roofs and partitions (Fourier\'s law, thermal resistance).',
          '3. Inside-face heat balance: conduction from outside balanced with convection and radiation into the room air.',
          '4. Room-air heat balance: all sensible and latent gains (infiltration, people, lights, appliances, system loads), giving the room cooling load.',
          'In steady state the same q passes through the outside face, the wall and the inside face to the room air.'
        ],
        formulas: [
          { label: 'Sol-air temperature', tex: 't_{sa} = t_o + \\frac{\\alpha I}{h_o}' },
          { label: 'Wall U and flux', tex: 'U = \\frac{1}{\\frac{1}{h_o} + \\frac{L}{k} + \\frac{1}{h_i}}, \\quad q = U(t_{sa} - t_i)' },
          { label: 'Surface temperatures', tex: 't_{so} = t_{sa} - \\frac{q}{h_o}, \\quad t_{si} = t_i + \\frac{q}{h_i}' },
          { label: 'Supply air', tex: '\\dot m_s = \\frac{RSH}{c_p (t_i - t_s)}' }
        ]
      },
      {
        title: 'Homework 1 (data from your student ID)',
        points: [
          'Take the last three digits of your ID as A B C (e.g. …352 → A = 3, B = 5, C = 2).',
          'Restaurant (10 + B) m × 10 m × 3.5 m serving (40 + 5A) diners.',
          'Outdoor to = (34 + C)°C, ωo = 0.016 + 0.0004C; indoor 24°C, ωi = 0.0093.',
          'Walls and roof 5.50 kW, glass 3.80 kW, partitions 0.90 kW; lights 20 W/m²; 2 coffee brewers and 1 toaster; 1 ACH; 0.4 cmm/person; 5% safety.',
          'Required: RSH, RLH, RTH; OASH, OALH, OATH; GTH in kW. Sample check for ID …352: GTH ≈ 45.1 kW.'
        ]
      },
      {
        title: 'Homework 2 (Heat Balance method)',
        points: [
          'Sunlit brick wall of (12 + B) m² facing to = (34 + C)°C with I = (400 + 20A) W/m².',
          'Wall 0.2 m brick, k = 0.7; α = 0.7; ho = 17, hi = 8.3 W/m²·K; ti = 24°C.',
          '(10 + A) persons at 80 W sensible and 300 W of lights; supply air at 14°C.',
          'Sample check for ID …352: tsa ≈ 54.9°C, U ≈ 2.15, q ≈ 66.5 W/m², Qwall ≈ 1131 W, RSH ≈ 2471 W, ṁs ≈ 0.242 kg/s.'
        ]
      }
    ],
    examples: [
      {
        title: 'Cooling load of an office 10 × 8 × 3 m',
        problem: '15 persons (office work), to = 40°C, ωo = 0.020, ti = 24°C, ωi = 0.0093. Walls and roof 3.2 kW, glass 2.5 kW, partitions 0.6 kW, lights 15 W/m², computers 150 W/person, 0.5 ACH, 0.2 cmm/person, 5% safety.',
        steps: [
          '\\dot m_{inf} = 1.2 \\times \\frac{0.5 \\times 240}{3600} = 0.040\\ kg/s \\Rightarrow 0.65\\ kW\\ (S),\\ 1.07\\ kW\\ (L)',
          '\\dot m_v = 1.2 \\times 0.05 = 0.060\\ kg/s \\Rightarrow OASH = 0.98,\\ OALH = 1.61\\ kW',
          'RSH = 1.05 \\times (3.2+2.5+0.6+0.65+1.2+1.2+2.25) = 12.18\\ kW',
          'RLH = 1.05 \\times (1.07 + 0.90) = 2.07\\ kW,\\quad RTH = 14.25\\ kW',
          'GTH = 14.25 + 2.58 = 16.84\\ kW'
        ],
        answer: 'GTH ≈ 16.84 kW ≈ 4.8 TR',
        calc: 'coolingLoad'
      },
      {
        title: 'Homework 2 sample (ID …352)',
        problem: 'Wall 17 m², to = 36°C, I = 460 W/m², 13 persons.',
        steps: ['t_{sa} = 36 + 0.7(460)/17 = 54.9^\\circ C', 'U = 2.15,\\ q = 66.5\\ W/m^2,\\ Q_{wall} = 1131\\ W', 't_{so} = 51.0^\\circ C,\\ t_{si} = 32.0^\\circ C', 'RSH = 2471\\ W,\\ \\dot m_s = 0.242\\ kg/s'],
        answer: 'ṁs ≈ 0.242 kg/s ≈ 12.1 m³/min',
        calc: 'heatBalance'
      }
    ],
    questions: [
      'List the steps for estimating the cooling load of a room.',
      'How is infiltration converted into sensible and latent loads?',
      'Describe the four processes of the Heat Balance method.',
      'What is the sol-air temperature?',
      'How is the supply air mass flow found from RSH?'
    ]
  }
];

export function findModule(id) {
  return modules.find(m => m.id === id);
}
