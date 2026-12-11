// Formula summary for each lecture ("ملخص القوانين").
// Each item: [name EN, name AR, LaTeX, symbols EN, symbols AR]
// tips: short study notes in both languages.

export const summaries = {
  'heat-transfer': {
    items: [
      ['Temperature scales', 'تحويل درجات الحرارة', 'T_{F} = 1.8\\,T_{C} + 32,\\quad T_K = T_C + 273,\\quad T_R = 1.8\\,T_K', 'C, F, K, R: Celsius, Fahrenheit, Kelvin, Rankine', 'C و F و K و R: سيلزيوس، فهرنهايت، كلفن، رانكن'],
      ['Temperature differences', 'فروق درجات الحرارة', '\\Delta T_{C} = \\Delta T_{K},\\quad \\Delta T_{F} = \\Delta T_{R} = 1.8\\,\\Delta T_{K}', 'A difference of 1°C equals 1 K', 'فرق 1°C يساوي 1 K'],
      ['Sensible heat', 'الحرارة المحسوسة', 'Q = m\\,C\\,\\Delta T', 'm: mass (kg), C: specific heat (kJ/kg·K), ΔT: temperature change (K)', 'm: الكتلة (kg)، C: الحرارة النوعية (kJ/kg·K)، ΔT: التغير في الحرارة (K)'],
      ['Energy balance', 'اتزان الطاقة', 'E_{in} - E_{out} = \\Delta E_{system}', 'Energy cannot be created or destroyed', 'الطاقة لا تفنى ولا تُستحدث'],
      ['Fourier\'s law (conduction)', 'قانون فورييه (التوصيل)', '\\dot Q_{cond} = -kA\\,\\frac{\\Delta T}{\\Delta x}', 'k: conductivity (W/m·K), A: area (m²), Δx: thickness (m)', 'k: معامل التوصيل (W/m·K)، A: المساحة (m²)، Δx: السُمك (m)'],
      ['Thermal diffusivity', 'الانتشارية الحرارية', '\\alpha = \\frac{k}{\\rho C_p}\\quad (m^2/s)', 'ρ: density (kg/m³), Cp: specific heat (J/kg·K)', 'ρ: الكثافة (kg/m³)، Cp: الحرارة النوعية (J/kg·K)'],
      ['Newton\'s law (convection)', 'قانون نيوتن (الحمل)', '\\dot Q_{conv} = h A_s (T_s - T_\\infty)', 'h: convection coefficient (W/m²·K), Ts: surface, T∞: fluid', 'h: معامل الحمل (W/m²·K)، Ts: حرارة السطح، T∞: حرارة المائع'],
      ['Stefan-Boltzmann (radiation)', 'ستيفان-بولتزمان (الإشعاع)', '\\dot Q_{rad} = \\varepsilon \\sigma A_s (T_s^4 - T_{surr}^4),\\quad \\sigma = 5.67\\times10^{-8}', 'ε: emissivity (0 to 1), T in Kelvin only', 'ε: الانبعاثية (من 0 إلى 1)، T بالكلفن فقط']
    ],
    tips: {
      en: ['Always use Kelvin inside T⁴ for radiation.', 'Heat flows from hot to cold: that is why Fourier\'s law has a minus sign.', 'Radiation is the only mode that works through a vacuum.'],
      ar: ['استخدم الكلفن دائمًا داخل T⁴ في الإشعاع.', 'الحرارة تنتقل من الساخن للبارد، ولهذا توجد إشارة سالبة في قانون فورييه.', 'الإشعاع هو الطريقة الوحيدة التي تنتقل خلال الفراغ.']
    }
  },
  'building-science': {
    items: [
      ['Conduction resistance', 'مقاومة التوصيل', 'R_{wall} = \\frac{L}{kA}', 'L: thickness (m), k: conductivity, A: area. Unit: K/W', 'L: السُمك (m)، k: معامل التوصيل، A: المساحة. الوحدة K/W'],
      ['Convection resistance', 'مقاومة الحمل', 'R_{conv} = \\frac{1}{hA_s}', 'h: convection coefficient (W/m²·K)', 'h: معامل الحمل (W/m²·K)'],
      ['Radiation coefficient', 'معامل الإشعاع', 'h_{rad} = \\varepsilon\\sigma (T_s^2 + T_{surr}^2)(T_s + T_{surr}),\\quad R_{rad} = \\frac{1}{h_{rad}A_s}', 'Temperatures in K', 'درجات الحرارة بالكلفن'],
      ['Series network', 'مقاومات على التوالي', 'R_{total} = R_{conv,1} + R_{wall} + R_{conv,2},\\quad \\dot Q = \\frac{T_{\\infty1} - T_{\\infty2}}{R_{total}}', 'Same Q passes through every layer', 'نفس Q تمر خلال كل الطبقات'],
      ['Parallel resistances', 'مقاومات على التوازي', '\\frac{1}{R_{eq}} = \\frac{1}{R_1} + \\frac{1}{R_2}', 'e.g. convection and radiation from the same surface', 'مثل الحمل والإشعاع من نفس السطح'],
      ['Overall coefficient', 'المعامل الكلي', '\\dot Q = UA\\,\\Delta T,\\quad UA = \\frac{1}{R_{total}}', 'U: W/m²·K. Lower U means better insulation', 'U بوحدة W/m²·K. كلما قلّ U كان العزل أفضل'],
      ['Thermal storage', 'التخزين الحراري', 'Q_{stored} = \\rho V C \\Delta T', 'V: volume (m³)', 'V: الحجم (m³)']
    ],
    tips: {
      en: ['Draw the resistance network first, then add series resistances.', 'Insulation works by trapping still air in small pockets.', 'Low-E glass is transparent to light and reflects infrared.'],
      ar: ['ارسم شبكة المقاومات أولًا ثم اجمع المقاومات المتتالية.', 'العزل يعمل بحبس هواء ساكن في جيوب صغيرة.', 'زجاج Low-E شفاف للضوء ويعكس الأشعة تحت الحمراء.']
    }
  },
  'acoustics-solar': {
    items: [
      ['Speed of sound in air', 'سرعة الصوت في الهواء', 'c = 20\\sqrt{273 + T}\\quad (m/s)', 'T: air temperature (°C)', 'T: درجة حرارة الهواء (°C)'],
      ['Wavelength', 'الطول الموجي', '\\lambda = \\frac{c}{f}', 'f: frequency (Hz), λ: wavelength (m)', 'f: التردد (Hz)، λ: الطول الموجي (m)'],
      ['Sound level (decibel)', 'مستوى الصوت (ديسيبل)', 'L = 10\\log_{10}\\frac{I}{I_0},\\quad I_0 = 10^{-12}\\ W/m^2', '1 Bel = 10 dB', '1 بل = 10 dB'],
      ['Adding equal sources', 'جمع مصادر متساوية', 'L_{total} = L_1 + 10\\log_{10} n', 'Two equal sources add 3 dB', 'مصدران متساويان يزيدان 3 dB'],
      ['Audible range', 'مدى السمع', '20\\ Hz \\le f \\le 20\\ kHz', 'Below: infrasound. Above: ultrasound', 'أقل: تحت صوتي. أعلى: فوق صوتي'],
      ['Concentration ratio', 'نسبة التركيز', 'CR = \\frac{A_a}{A_r}', 'Aa: aperture area, Ar: receiver area', 'Aa: مساحة الفتحة، Ar: مساحة المستقبِل']
    ],
    tips: {
      en: ['Mass is the key to blocking airborne sound.', 'Above 85 dBA hearing protection is needed.', 'Flat plate < evacuated tube < trough < dish in operating temperature.'],
      ar: ['الكتلة هي مفتاح منع الصوت المنقول بالهواء.', 'فوق 85 dBA يلزم استخدام واقي للسمع.', 'ترتيب درجة التشغيل: المسطح < الأنابيب المفرغة < القطع المكافئ الحوضي < الطبق.']
    }
  },
  'water-supply': {
    items: [
      ['Hydrostatic pressure', 'الضغط الهيدروستاتيكي', 'P = \\rho g h', 'ρ = 1000 kg/m³, g = 9.81 m/s², h: depth (m)', 'ρ = 1000 kg/m³، g = 9.81 m/s²، h: العمق (m)'],
      ['Pressure budget', 'ميزانية الضغط', 'P_{fixture} = P_{street} - \\Delta P_{friction} - \\rho g h', 'h: height of the fixture above the main', 'h: ارتفاع الجهاز فوق الخط الرئيسي'],
      ['Continuity and pipe size', 'الاستمرارية وقطر الماسورة', 'Q = A v = \\frac{\\pi}{4}D^2 v \\;\\Rightarrow\\; D = \\sqrt{\\frac{4Q}{\\pi v}}', 'Q: flow (m³/s), v: velocity (m/s), usually ≤ 1.5 to 3 m/s', 'Q: التصرف (m³/s)، v: السرعة (m/s)، عادة ≤ 1.5 إلى 3 m/s'],
      ['Head from pressure', 'الضاغط من الضغط', 'H = \\frac{\\Delta P}{\\rho g}', 'H in metres of water', 'H بالمتر عمود ماء'],
      ['Pump power', 'قدرة الطلمبة', 'P = \\frac{\\rho g Q H}{\\eta}', 'η: pump efficiency', 'η: كفاءة الطلمبة'],
      ['Pumps in series / parallel', 'الطلمبات توالي / توازي', 'H_{series} \\approx 2H,\\quad Q_{parallel} < 2Q', 'Series adds head, parallel adds flow', 'التوالي يزيد الضاغط، والتوازي يزيد التصرف']
    ],
    tips: {
      en: ['Pressure depends only on depth, not on tank shape.', 'Cavitation: suction pressure below vapour pressure.', 'Water hammer comes from closing a valve too fast.'],
      ar: ['الضغط يعتمد على العمق فقط وليس على شكل الخزان.', 'التكهف: ضغط السحب أقل من ضغط البخار.', 'المطرقة المائية سببها قفل المحبس بسرعة.']
    }
  },
  'solar-water-heating': {
    items: [
      ['Hot water volume', 'حجم الماء الساخن', 'V = N_{persons} \\times V_{person} \\times N_{days}', 'V per person in L/day', 'V لكل شخص باللتر/يوم'],
      ['Energy demand', 'الطاقة المطلوبة', 'D = \\rho V C (T_w - T_m)', 'Tw: hot water, Tm: mains water temperature', 'Tw: حرارة الماء الساخن، Tm: حرارة ماء الشبكة'],
      ['Storage capacity', 'سعة التخزين', 'Q_s = m_s c_p \\Delta T_s', 'ms: water mass in the tank', 'ms: كتلة الماء في الخزان'],
      ['Tank energy balance', 'اتزان طاقة الخزان', 'Q_u - Q_l - Q_{tl} = m_s c_p \\frac{dT_s}{dt}', 'Qu: useful gain, Ql: load, Qtl: tank loss', 'Qu: الكسب المفيد، Ql: الحمل، Qtl: فقد الخزان'],
      ['Tank loss', 'فقد الخزان', 'Q_{tl} = (UA)_s (T_s - T_{env})', '', ''],
      ['Thermosyphon driving pressure', 'ضغط الدفع في الثرموسيفون', '\\Delta p = (\\rho_{cold} - \\rho_{hot})\\, g\\, H', 'H: height between tank and collector', 'H: الارتفاع بين الخزان والمجمع'],
      ['Collector loss', 'فقد المجمع', '\\dot Q_{loss} = UA(T_c - T_a)', 'Tc: collector, Ta: ambient', 'Tc: حرارة المجمع، Ta: الجو'],
      ['Heat exchanger balance', 'اتزان المبادل الحراري', '\\dot m_h c_h (T_{h,in} - T_{h,out}) = \\dot m_c c_c (T_{c,out} - T_{c,in})', 'Heat lost by hot side = heat gained by cold side', 'الحرارة المفقودة من الساخن = المكتسبة للبارد']
    ],
    tips: {
      en: ['1 kWh = 3600 kJ.', 'Thermosyphon needs the tank above the collector.', 'Closed loops with antifreeze suit cold climates.'],
      ar: ['1 kWh = 3600 kJ.', 'الثرموسيفون يحتاج الخزان أعلى من المجمع.', 'الدوائر المغلقة بمانع التجمد تناسب المناخ البارد.']
    }
  },
  'solved-examples': {
    items: [
      ['Heating water', 'تسخين الماء', 'Q = m\\,C\\,\\Delta T = 150 \\times 4.18 \\times 40 = 25{,}080\\ kJ', 'Example: 150 L from 15 to 55°C = 6.97 kWh', 'مثال: 150 لتر من 15 إلى 55°C = 6.97 kWh'],
      ['Plate with convection', 'لوح مع حمل', '\\dot Q = hA(T_s - T_\\infty)', 'Q is proportional to h', 'Q تتناسب طرديًا مع h'],
      ['Water column pressure', 'ضغط عمود الماء', 'P = \\rho g h = 1000 \\times 9.81 \\times 25 = 245\\ kPa', '', ''],
      ['Receiver area', 'مساحة المستقبِل', 'A_r = \\frac{A_a}{CR}', '', ''],
      ['Net radiation', 'صافي الإشعاع', '\\dot Q = \\varepsilon\\sigma A (T_s^4 - T_{surr}^4)', 'Convert to K before raising to the 4th power', 'حوّل إلى كلفن قبل الأس الرابع']
    ],
    tips: {
      en: ['Write the givens with units first, then pick one formula.', 'Check the answer order of magnitude at the end.'],
      ar: ['اكتب المعطيات بوحداتها أولًا ثم اختر القانون.', 'راجع منطقية رقم الإجابة في النهاية.']
    }
  },
  'psychrometry': {
    items: [
      ['Dalton\'s law', 'قانون دالتون', 'P = P_a + P_v', 'Pa: dry air, Pv: vapour partial pressure', 'Pa: ضغط الهواء الجاف، Pv: ضغط البخار الجزئي'],
      ['Humidity ratio', 'نسبة الرطوبة', '\\omega = 0.622\\,\\frac{P_v}{P - P_v}', 'kg vapour / kg dry air. 0.622 = 18.02/28.97', 'kg بخار / kg هواء جاف. 0.622 = 18.02/28.97'],
      ['Relative humidity', 'الرطوبة النسبية', '\\varphi = \\frac{P_v}{P_s}', 'Ps: saturation pressure at the DBT', 'Ps: ضغط التشبع عند درجة الحرارة الجافة'],
      ['ω and φ', 'العلاقة بين ω و φ', '\\omega = 0.622\\,\\varphi\\,\\frac{P_s}{P - \\varphi P_s}', '', ''],
      ['Enthalpy of moist air', 'إنثالبي الهواء الرطب', 'h = 1.005\\,t + \\omega\\,(2501 + 1.88\\,t)\\quad (kJ/kg_{da})', 't in °C', 't بالدرجة المئوية'],
      ['Specific volume', 'الحجم النوعي', 'v = \\frac{R_a T}{P - P_v},\\quad R_a = 0.287\\ kJ/kg\\cdot K', 'T in K, P in kPa', 'T بالكلفن، P بالكيلوباسكال'],
      ['Ideal gas', 'الغاز المثالي', 'PV = m R T,\\quad R = \\frac{8.314}{M}', '', '']
    ],
    tips: {
      en: ['Horizontal lines on the chart: constant ω (and dew point).', 'Vertical lines: constant DBT.', 'At 100% RH: DBT = WBT = DPT.'],
      ar: ['الخطوط الأفقية على الخريطة: ω ثابتة (ونقطة الندى).', 'الخطوط الرأسية: درجة حرارة جافة ثابتة.', 'عند 100% رطوبة: الجافة = الرطبة = نقطة الندى.']
    }
  },
  'ac-processes': {
    items: [
      ['Dry air mass balance', 'اتزان كتلة الهواء الجاف', '\\dot m_{a3} = \\dot m_{a1} + \\dot m_{a2}', '', ''],
      ['Moisture balance', 'اتزان الرطوبة', '\\dot m_{a3}\\,\\omega_3 = \\dot m_{a1}\\omega_1 + \\dot m_{a2}\\omega_2', '', ''],
      ['Mixture temperature', 'حرارة الخليط', 't_3 \\approx \\frac{\\dot m_{a1} t_1 + \\dot m_{a2} t_2}{\\dot m_{a3}}', 'Weighted by dry air mass', 'متوسط مرجّح بكتلة الهواء الجاف'],
      ['Lever rule', 'قاعدة الرافعة', '\\frac{\\overline{13}}{\\overline{32}} = \\frac{\\dot m_{a2}}{\\dot m_{a1}}', 'Point 3 is closer to the larger stream', 'النقطة 3 أقرب للتيار الأكبر'],
      ['Sensible heating / cooling', 'تسخين / تبريد محسوس', '\\dot Q = \\dot m_a\\,(h_2 - h_1) \\approx \\dot m_a\\,1.02\\,(t_2 - t_1)', 'ω stays constant', 'ω تظل ثابتة'],
      ['Coil bypass factor', 'معامل التجاوز للملف', 'BPF = \\frac{t_2 - t_{ADP}}{t_1 - t_{ADP}}', 'ADP: apparatus dew point', 'ADP: نقطة ندى الجهاز'],
      ['Sensible heat factor', 'معامل الحرارة المحسوسة', 'SHF = \\frac{Q_s}{Q_s + Q_L}', '', '']
    ],
    tips: {
      en: ['Dehumidification needs a coil surface below the dew point.', 'Comfort: 20 to 25°C and 40 to 60% RH.'],
      ar: ['إزالة الرطوبة تحتاج سطح ملف أقل من نقطة الندى.', 'الراحة: 20 إلى 25°C ورطوبة 40 إلى 60%.']
    }
  },
  'ventilation-loads': {
    items: [
      ['Mass flow', 'معدل التدفق الكتلي', '\\dot m = \\rho \\dot V', 'ρ ≈ 1.2 kg/m³, 1 cmm = 1 m³/min', 'ρ ≈ 1.2 kg/m³، و1 cmm = 1 m³/min'],
      ['Outdoor air sensible heat', 'الحرارة المحسوسة للهواء الخارجي', 'OASH = \\dot m\\, c_p (t_o - t_i)', 'cp ≈ 1.02 kJ/kg·K (moist air)', 'cp ≈ 1.02 kJ/kg·K (هواء رطب)'],
      ['Outdoor air latent heat', 'الحرارة الكامنة للهواء الخارجي', 'OALH = \\dot m\\, h_{fg} (\\omega_o - \\omega_i)', 'hfg ≈ 2500 kJ/kg', 'hfg ≈ 2500 kJ/kg'],
      ['Totals', 'المجاميع', 'OATH = OASH + OALH,\\quad RTH = RSH + RLH,\\quad GTH = RTH + OATH', '', ''],
      ['Lighting', 'الإضاءة', 'Q_{fluor} = W \\times 1.25,\\quad Q_{incand} = W', 'Sensible only', 'محسوسة فقط'],
      ['Refrigeration ton', 'طن التبريد', '1\\ TR = 3.517\\ kW', '', '']
    ],
    tips: {
      en: ['People give both sensible and latent heat; lights give sensible only.', 'Minimum ventilation is about 0.2 cmm per person.'],
      ar: ['الأشخاص يعطون حرارة محسوسة وكامنة، والإضاءة محسوسة فقط.', 'الحد الأدنى للتهوية حوالي 0.2 cmm لكل شخص.']
    }
  },
  'cooling-load': {
    items: [
      ['Infiltration flow', 'معدل التسرب', '\\dot V_{inf} = \\frac{ACH \\times V_{room}}{3600}\\quad (m^3/s)', 'ACH: air changes per hour', 'ACH: عدد مرات تغيير الهواء في الساعة'],
      ['Grand total heat', 'الحمل الكلي', 'GTH = RSH + RLH + OASH + OALH', '', ''],
      ['Sol-air temperature', 'درجة حرارة الشمس-هواء', 't_{sa} = t_o + \\frac{\\alpha I}{h_o}', 'α: absorptivity, I: solar radiation (W/m²)', 'α: الامتصاصية، I: الإشعاع الشمسي (W/m²)'],
      ['Wall U and heat flux', 'U للحائط والفيض', 'U = \\frac{1}{\\frac{1}{h_o} + \\frac{L}{k} + \\frac{1}{h_i}},\\quad q = U(t_{sa} - t_i)', '', ''],
      ['Surface temperatures', 'درجات حرارة الأسطح', 't_{so} = t_{sa} - \\frac{q}{h_o},\\quad t_{si} = t_i + \\frac{q}{h_i}', '', ''],
      ['Supply air', 'هواء الإمداد', '\\dot m_s = \\frac{RSH}{c_p (t_i - t_s)}', 'ts: supply temperature', 'ts: حرارة هواء الإمداد'],
      ['Cooling capacity in TR', 'السعة بطن التبريد', 'TR = \\frac{GTH\\ (kW)}{3.517}', '', '']
    ],
    tips: {
      en: ['Heat balance order: outside face → wall → inside face → room air.', 'The same q passes through every layer in steady state.'],
      ar: ['ترتيب اتزان الحرارة: السطح الخارجي ← الحائط ← السطح الداخلي ← هواء الغرفة.', 'نفس q تمر خلال كل الطبقات في الحالة المستقرة.']
    }
  }
};

export function summaryFor(moduleId, lang = 'en') {
  const s = summaries[moduleId];
  if (!s) return null;
  const ar = lang === 'ar';
  return {
    items: s.items.map(([nEn, nAr, tex, vEn, vAr]) => ({ name: ar ? nAr : nEn, tex, vars: ar ? vAr : vEn })),
    tips: ar ? s.tips.ar : s.tips.en
  };
}
