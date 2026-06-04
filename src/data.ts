import { SectorInfo, NewsItem, StatItem, Language } from "./types";

export const STATS: Record<Language, StatItem[]> = {
  en: [
    { value: "20+", label: "Years of Applied R&D", desc: "Leading renewable technological paths across Europe since 2002." },
    { value: "200+", label: "Specialized Staff", desc: "Scientific experts, senior researchers, and technology developers." },
    { value: "🇪🇸 🇪🇺", label: "Global Reach", desc: "Strategic advisor for the Spanish state and international institutions." },
    { value: "3", label: "World-Class Labs", desc: "Featuring LEA, BIO2C, and Solar labs with unprecedented dimensions." },
  ],
  uz: [
    { value: "20+", label: "Amaliy ILT tajribasi", desc: "2002-yildan beri qayta tiklanuvchi energiya texnologiyalarini rivojlantirish." },
    { value: "200+", label: "Ixtisoslashgan xodimlar", desc: "Ilmiy ekspertlar, yetakchi tadqiqotchilar va texnologiya ishlab chiqaruvchilar." },
    { value: "🇺🇿", label: "Global miqyos", desc: "O'zbekiston va xalqaro miqyosdagi qayta tiklanuvchi energiya bo'yicha strategik hamkor." },
    { value: "3", label: "Yuqori darajadagi laboratoriyalar", desc: "Katta imkoniyatlarga ega zamonaviy shamol, quyosh va bioenergetika laboratoriyalari." },
  ],
};

export const SECTORS: Record<Language, SectorInfo[]> = {
  en: [
    {
      id: "wind",
      title: "Wind Energy",
      subtitle: "Wind Turbine Testing & Aerodynamics",
      shortDesc: "Comprehensive technological assistance for wind farm developers and component validation at the highest scale.",
      description: "CENER's Wind Energy Department is an international leader, providing applied research and customized technical services to turbine manufacturers and wind farm developers. Our work spans multi-megawatt aerodynamic optimization, aeroacoustic tunnel evaluations, digital twins for predictive maintenance, and structural blade load calibration.",
      unsplash: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=1200",
      facilities: [
        "Wind Turbine Test Laboratory (LEA) in Sangüesa - featuring full-scale, multi-megawatt structural blade testing and powertrain characterization.",
        "ALAIZ Experimental Wind Farm - situated at 1000m altitude for complex mountain terrain aerodynamic testing with multi-tech turbines."
      ],
      capabilities: [
        "Blade structural fatigue testing up to 100+ meters length",
        "Aeroacoustic and aerodynamic wind tunnel characterization",
        "LIDAR wind resource assessments and digital wind-farm modeling",
        "Grid code compliance and acoustic certification trials"
      ],
      calculator: {
        title: "Aerodynamic Yield & Acoustic Noise Estimator",
        description: "Calculate approximate wind swept power extraction and acoustic sound emission profile at the blade tips.",
        inputs: [
          { id: "diameter", label: "Rotor Diameter", min: 50, max: 250, step: 5, defaultValue: 120, unit: "m" },
          { id: "speed", label: "Wind Velocity", min: 1, max: 25, step: 0.5, defaultValue: 11, unit: "m/s" },
          { id: "temp", label: "Ambient Temperature", min: -10, max: 40, step: 1, defaultValue: 15, unit: "°C" }
        ],
        outputs: [
          {
            label: "Rotor Swept Area",
            formula: (vals) => Math.PI * Math.pow(vals[0] / 2, 2),
            decimals: 0,
            unit: "m²"
          },
          {
            label: "Estimated Electrical Power Output",
            formula: (vals) => {
              const d = vals[0];
              const v = vals[1];
              const t = vals[2];
              const rho = 353.05 / (t + 273.15); // standard gas density law approximation
              const cp = 0.44; // average high-tech power coefficient
              const efficiency = 0.94; // generator/transformer efficiency
              
              // P = 0.5 * rho * r^2 * pi * v^3 * cp * eff
              const area = Math.PI * Math.pow(d / 2, 2);
              const kwPower = 0.5 * rho * area * Math.pow(v, 3) * cp * efficiency / 1000;
              // Clip if below cut-in (3 m/s) or above cutout (25 m/s)
              if (v < 3) return 0;
              if (v > 25) return 0;
              // Limit by average rated generator size for this rotor scale (e.g. 5000kW max)
              const maxSize = Math.round(Math.pow(d / 50, 2) * 800);
              return Math.min(kwPower, maxSize);
            },
            decimals: 1,
            unit: "kW"
          },
          {
            label: "Blade-Tip Aeroacoustic Sound",
            formula: (vals) => {
              const v = vals[1];
              // Decibel sound power estimation curves
              if (v < 3) return 30;
              return 92 + (v - 5) * 1.5;
            },
            decimals: 1,
            unit: "dB(A)"
          }
        ]
      }
    },
    {
      id: "solar_thermal",
      title: "Solar Thermal Energy",
      subtitle: "Optical Receivers & Concentrating Power (CSP)",
      shortDesc: "Applied design and qualification benchmark for thermo-solar system technology.",
      description: "We lead CSP (Concentrated Solar Power) innovation globally, evaluating receiver tubes, high-precision collectors, thermal storage systems (such as high-temperature molecular molten salts), and supporting the deployment of parabolic trough and solar central tower technologies.",
      unsplash: "https://images.unsplash.com/photo-1548613112-e3400a457012?auto=format&fit=crop&q=80&w=1200",
      facilities: [
        "Solar Collector Characterization Bench - qualification of optical parameters and thermodynamic performance.",
        "Receiver Tube Test Station (Spatially resolved receiver testing up to 600°C)."
      ],
      capabilities: [
        "Optical geometry analysis using photogrammetry and laser scanners",
        "Heat loss tests in thermal vacuum chambers for receiver pipes",
        "High-temperature heat transfer fluids (thermal oil, solar salts) validation"
      ],
      calculator: {
        title: "CSP Concentrator Thermal Extraction Model",
        description: "Simulate CSP parabolic field thermal capture based on direct normal solar irradiance.",
        inputs: [
          { id: "dni", label: "Direct Normal Irradiance (DNI)", min: 100, max: 1200, step: 50, defaultValue: 850, unit: "W/m²" },
          { id: "area", label: "Aperture Area", min: 10, max: 500, step: 10, defaultValue: 120, unit: "m²" },
          { id: "flow", label: "Molten Salt Flow Rate", min: 0.5, max: 10, step: 0.1, defaultValue: 2.2, unit: "kg/s" }
        ],
        outputs: [
          {
            label: "Captured Solar Energy Power",
            formula: (vals) => {
              const dni = vals[0];
              const area = vals[1];
              return (dni * area) / 1000; // kW
            },
            decimals: 1,
            unit: "kW"
          },
          {
            label: "Simulated Net Heat Output",
            formula: (vals) => {
              const dni = vals[0];
              const area = vals[1];
              const flow = vals[2];
              const efficiency = 0.74 - (300 / (dni + 1)); // temperature-dependent efficiency drops at low irradiance
              return ((dni * area * efficiency) / 1000);
            },
            decimals: 1,
            unit: "kW (thermal)"
          },
          {
            label: "Collector Thermal Efficiency",
            formula: (vals) => {
              const dni = vals[0];
              const eff = (0.74 - (300 / (dni + 1))) * 100;
              return Math.max(0, Math.min(85, eff));
            },
            decimals: 1,
            unit: "%"
          }
        ]
      }
    },
    {
      id: "photovoltaic",
      title: "Solar Photovoltaics",
      subtitle: "High-Tech PV Module Characterization",
      shortDesc: "Advanced qualification, material development, and lifetime prediction studies under solar simulation.",
      description: "CENER evaluates PV performance under standard and extreme weather settings. Our laboratory provides cell and module diagnostic analysis, solar simulator validation under high spectral matching, and outdoor environmental exposure tests to predict degradation and secure investment viability.",
      unsplash: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1200",
      facilities: [
        "Photovoltaic Module Testing Laboratory (ISO 17025 accredited for premium validation).",
        "Spectral Flash Solar Simulator - evaluating IV curve parameters in milliseconds."
      ],
      capabilities: [
        "LID (Light-Induced Degradation) and PID testing",
        "Electroluminescence & thermal imaging of micro-cracks",
        "High-precision power rating certification for international modules"
      ],
      calculator: {
        title: "PV Generation & Angular Loss Estimator",
        description: "Calculate expected solar PV system yield including angle orientation alignment correction.",
        inputs: [
          { id: "panel_area", label: "Solar Panel Area", min: 5, max: 200, step: 5, defaultValue: 40, unit: "m²" },
          { id: "efficiency", label: "Cell Nominal Efficiency", min: 10, max: 30, step: 0.5, defaultValue: 21.5, unit: "%" },
          { id: "tilt", label: "Installation Angle / Tilt", min: 0, max: 90, step: 2, defaultValue: 35, unit: "deg" },
          { id: "irradiance", label: "Solar Peak Irradiance (GHI)", min: 200, max: 1100, step: 50, defaultValue: 900, unit: "W/m²" }
        ],
        outputs: [
          {
            label: "Nominal System Peak Capacity",
            formula: (vals) => {
              const area = vals[0];
              const eff = vals[1] / 100;
              return area * 1000 * eff / 1000; // kWp
            },
            decimals: 2,
            unit: "kWp"
          },
          {
            label: "Estimated Active Daily Production",
            formula: (vals) => {
              const area = vals[0];
              const eff = vals[1] / 100;
              const tilt = vals[3] ? vals[2] : 35;
              const ghi = vals[3];
              
              // Angle correction coefficient factor
              const optimalTilt = 38; // standard optimum tilt in Spain (Navarra)
              const angleDiff = Math.abs(tilt - optimalTilt);
              const angleCorrection = Math.cos((angleDiff * Math.PI) / 180);
              const lossCoeff = 0.81; // standard inverter and temperature losses
              
              return (area * (ghi / 1000) * eff * angleCorrection * lossCoeff * 5.2); // 5.2 nominal helio hours equivalent
            },
            decimals: 1,
            unit: "kWh/day"
          },
          {
            label: "Annual Carbon Offset Saved",
            formula: (vals) => {
              // Standard carbon offset conversion ~0.25 kg CO2 per kWh
              const area = vals[0];
              const eff = vals[1] / 100;
              const ghi = vals[3];
              const tilt = vals[2];
              const angleDiff = Math.abs(tilt - 38);
              const angleCorrection = Math.cos((angleDiff * Math.PI) / 180);
              const daily = area * (ghi / 1000) * eff * angleCorrection * 0.81 * 5.2;
              return daily * 365 * 0.25;
            },
            decimals: 0,
            unit: "kg CO₂/year"
          }
        ]
      }
    },
    {
      id: "biomass",
      title: "Biomass & Bioenergy",
      subtitle: "Biorefineries & Biomaterials Testing",
      shortDesc: "Sustainably converting organic resources and solid waste into biofuels and valuable biochemical platforms.",
      description: "CENER is at the heart of bioenergy development across Spain and Europe. At our BIO2C center, we test and perfect raw biological conversion pathways. Through chemical, thermochemical, and biochemical pilot networks, we validate fuel standards, syngas refining, oil cracking, and solid waste carbon recovery.",
      unsplash: "https://images.unsplash.com/photo-1534224039826-c7a0eda0e6b3?auto=format&fit=crop&q=80&w=1200",
      facilities: [
        "Biorefinery and Bioenergy Centre (BIO2C) in Sangüesa - featuring fully integrated thermochemical & biochemical demonstration facilities.",
        "Solid Biomass Characterization & Ash Evaluation Laboratory."
      ],
      capabilities: [
        "Enzymatic hydrolysis and industrial fermentation scaling",
        "Fast of flash pyrolysis and gasification system optimization",
        "Production of 2nd-generation advanced transport biofuels (SAF)",
        "Combustion emissions diagnostics and feedstock logistics styling"
      ],
      calculator: {
        title: "BIO2C Biofuel & carbon recovery estimation",
        description: "Estimate advanced liquid biofuel yields and corresponding greenhouse gas reduction indices.",
        inputs: [
          { id: "feedstock", label: "Feedstock Feed Rate", min: 50, max: 1000, step: 50, defaultValue: 250, unit: "kg/hr" },
          { id: "efficiency", label: "Conversion Efficiency", min: 20, max: 70, step: 2, defaultValue: 42, unit: "%" },
          { id: "carbon_content", label: "Syngas Heat Yield", min: 10, max: 30, step: 1, defaultValue: 18, unit: "MJ/kg" }
        ],
        outputs: [
          {
            label: "Equivalent Advanced Fuel Flow",
            formula: (vals) => {
              const feed = vals[0];
              const eff = vals[1] / 100;
              // Feedrate in kg/hr converted to fuel volume (approx 0.8 kg per liter)
              return (feed * eff) / 0.8;
            },
            decimals: 1,
            unit: "Liters / hour"
          },
          {
            label: "Daily Energy Thermal Power Equivalent",
            formula: (vals) => {
              const feed = vals[0];
              const syngasYield = vals[2];
              return (feed * syngasYield * 24) / 3600; // MW
            },
            decimals: 2,
            unit: "MW (thermal equivalent)"
          },
          {
            label: "CO₂ Avoided over Fossil Fuels",
            formula: (vals) => {
              const feed = vals[0];
              // Approx 1.2 kg CO2 saved per kg of sustainably treated biomass
              return feed * 1.2 * 24 * 365 / 1000;
            },
            decimals: 1,
            unit: "Tonnes CO₂ / year"
          }
        ]
      }
    },
    {
      id: "grids",
      title: "Smart Grids & Transition",
      subtitle: "Grid Integration & Active Microgrids",
      shortDesc: "Decentralized control modeling, multi-scale energy storage, and smart electrical grid validation.",
      description: "CENER shapes the grids of tomorrow. We assist utility providers, tech developers, and smart cities in designing complex distribution grids. Our test labs specialize in battery performance assessment, smart system control, power quality profiling, and regional virtual powerplant integration platforms.",
      unsplash: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=1200",
      facilities: [
        "Microgrid and Active Power Laboratory in Sarriguren - testing smart battery storage controllers and grid interactions.",
        "Real-Time Digital Simulator (RTDS) - modeling national grids with heavy renewable penetration and grid inertia constraints."
      ],
      capabilities: [
        "Hardware-in-the-Loop (HIL) qualification of controller nodes",
        "Battery life degradation profiles under thermal loading",
        "E-mobility heavy vehicle vehicle-to-grid (V2G) interaction analysis",
        "Energy community smart management algorithm deployment"
      ],
      calculator: {
        title: "Microgrid Stability & Autonomy Index Modeling",
        description: "Simulate decentralized grid energy dependency dynamics based on household demand and solar injection.",
        inputs: [
          { id: "demand", label: "Local Load Peak Demand", min: 10, max: 200, step: 5, defaultValue: 45, unit: "kW" },
          { id: "solar", label: "Active PV Local Supply", min: 0, max: 250, step: 5, defaultValue: 60, unit: "kW" },
          { id: "battery", label: "Active Storage Capacity", min: 5, max: 300, step: 5, defaultValue: 100, unit: "kWh" }
        ],
        outputs: [
          {
            label: "Local Supply Coverage Index",
            formula: (vals) => {
              const demand = vals[0];
              const solar = vals[1];
              if (solar >= demand) return 100;
              return (solar / demand) * 100;
            },
            decimals: 1,
            unit: "%"
          },
          {
            label: "Grid Exchange Flow",
            formula: (vals) => {
              const demand = vals[0];
              const solar = vals[1];
              return solar - demand; // positive is solar excess, negative is grid draw
            },
            decimals: 1,
            unit: "kW (+ surplus, - deficit)"
          },
          {
            label: "Autonomous Backup Runtime",
            formula: (vals) => {
              const demand = vals[0];
              const solar = vals[1];
              const battery = vals[2];
              
              const netConsumption = demand - solar;
              if (netConsumption <= 0) return 99; // infinite as solar meets load
              return battery / netConsumption;
            },
            decimals: 1,
            unit: "Hours (at current net state)"
          }
        ]
      }
    },
    {
      id: "hydrogen",
      title: "Hydrogen & Storage",
      subtitle: "Green Hydrogen Research & Engineering",
      shortDesc: "Applied system technology for safe, high-efficiency water electrolyzers and chemical energy vectors.",
      description: "CENER is at the forefront of the hydrogen transition, developing customized simulation models and experimental benches for green hydrogen technologies. Our work addresses high-capacity water electrolyzer integration, fuel cell longevity under dynamic electrical current supplies, and hydrogen hybrid grid design.",
      unsplash: "https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&q=80&w=1200",
      facilities: [
        "Hydrogen Technology Assessment Bench (high-precision pressure analysis).",
        "Electrochemical Cell Diagnosis and Spectroscopy Laboratory."
      ],
      capabilities: [
        "Proton exchange membrane (PEM) stack durability diagnostics",
        "Simulating power-to-X production chain optimization",
        "Safety validation under dynamic compression parameters"
      ],
      calculator: {
        title: "Electrolyzer Volumetric Hydrogen Yield",
        description: "Estimate hydrogen generation volume and clean carbon offsets of standard water electrolyzers.",
        inputs: [
          { id: "power", label: "Input Electric Power", min: 10, max: 1000, step: 10, defaultValue: 150, unit: "kW" },
          { id: "stack_eff", label: "Stack Performance Efficiency", min: 50, max: 90, step: 1, defaultValue: 68, unit: "%" },
          { id: "flow_water", label: "Pure Water Input", min: 1, max: 150, step: 1, defaultValue: 25, unit: "L/hr" }
        ],
        outputs: [
          {
            label: "Hydrogen Flow Output",
            formula: (vals) => {
              const power = vals[0];
              const eff = vals[1] / 100;
              // Approx 1 Nm3/hr per 3.5-4.5 kWh of active electric stack input
              return (power * eff) / 4.2;
            },
            decimals: 2,
            unit: "Nm³/hr"
          },
          {
            label: "Net Weight Hydrogen Yield",
            formula: (vals) => {
              const power = vals[0];
              const eff = vals[1] / 100;
              const flowNm3 = (power * eff) / 4.2;
              // 1 Nm3 of Hydrogen approximates 0.089 kg
              return flowNm3 * 0.089 * 24;
            },
            decimals: 1,
            unit: "kg / day"
          },
          {
            label: "Coal-Power Emission Offset Savings",
            formula: (vals) => {
              const power = vals[0];
              // Assuming 0.65 kg CO2 emission per grid kWh saved if utilizing clean wind/solar inputs
              return power * 0.65;
            },
            decimals: 1,
            unit: "kg CO₂ / hour offset"
          }
        ]
      }
    }
  ],
  uz: [
    {
      id: "wind",
      title: "Shamol energetikasi",
      subtitle: "Shamol turbinalarini sinash va aerodinamika",
      shortDesc: "Asistencia tecnológica integral para desarrolladores de parques eólicos y validación de componentes a gran escala.",
      description: "El Departamento de Energía Eólica de CENER es un referente internacional que ofrece investigación aplicada y servicios técnicos a fabricantes de aerogeneradores y desarrolladores. Nuestro alcance comprende la optimización aerodinámica y aeroacústica en túnel de viento, gemelos digitales para mantenimiento predictivo y ensayos de palas.",
      unsplash: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=1200",
      facilities: [
        "Laboratorio de Ensayo de Aerogeneradores (LEA) en Sangüesa - ensayos estructurales de palas de hasta 100 metros y trenes de potencia.",
        "Parque Eólico Experimental de ALAIZ - situado a 1000m de altitud para ensayos en terreno complejo de montaña."
      ],
      capabilities: [
        "Ensayos estáticos y de fatiga en palas de aerogeneradores de más de 100 metros",
        "Caracterización aerodinámica y aeroacústica en túnel de viento de alta velocidad",
        "Evaluación de recurso eólico mediante LIDAR y modelado digital de parques",
        "Pruebas de conformidad con códigos de red locales y certificación acústica"
      ],
      calculator: {
        title: "Estimador de Rendimiento Aerodinámico y Ruido",
        description: "Calcule la potencia eólica extraída estimativa y el perfil de emisión acústica en las puntas de pala.",
        inputs: [
          { id: "diameter", label: "Diámetro de Rotor", min: 50, max: 250, step: 5, defaultValue: 120, unit: "m" },
          { id: "speed", label: "Velocidad del Viento", min: 1, max: 25, step: 0.5, defaultValue: 11, unit: "m/s" },
          { id: "temp", label: "Temperatura Ambiente", min: -10, max: 40, step: 1, defaultValue: 15, unit: "°C" }
        ],
        outputs: [
          {
            label: "Área Barrida por el Rotor",
            formula: (vals) => Math.PI * Math.pow(vals[0] / 2, 2),
            decimals: 0,
            unit: "m²"
          },
          {
            label: "Potencia Eléctrica Estimada",
            formula: (vals) => {
              const d = vals[0];
              const v = vals[1];
              const t = vals[2];
              const rho = 353.05 / (t + 273.15);
              const cp = 0.44;
              const efficiency = 0.94;
              
              const area = Math.PI * Math.pow(d / 2, 2);
              const kwPower = 0.5 * rho * area * Math.pow(v, 3) * cp * efficiency / 1000;
              if (v < 3 || v > 25) return 0;
              const maxSize = Math.round(Math.pow(d / 50, 2) * 800);
              return Math.min(kwPower, maxSize);
            },
            decimals: 1,
            unit: "kW"
          },
          {
            label: "Presión Acústica en Punta de Pala",
            formula: (vals) => {
              const v = vals[1];
              if (v < 3) return 30;
              return 92 + (v - 5) * 1.5;
            },
            decimals: 1,
            unit: "dB(A)"
          }
        ]
      }
    },
    {
      id: "solar_thermal",
      title: "Quyosh issiqlik energetikasi",
      subtitle: "Optik qabul qiluvchilar va konsentrlangan quyosh issiqligi (CSP)",
      shortDesc: "Diseño aplicado y laboratorios de ensayo de referencia para tecnologías termo-solares de alta temperatura.",
      description: "Lideramos la innovación en CSP, calificando tubos receptores solares, colectores de alta precisión, y sistemas de almacenamiento térmico de sales fundidas moleculares para centrales de torre y colectores cilindroparabólicos.",
      unsplash: "https://images.unsplash.com/photo-1548613112-e3400a457012?auto=format&fit=crop&q=80&w=1200",
      facilities: [
        "Banco de Calificación de Colectores Solares en Sarriguren - análisis de parámetros ópticos y termodinámicos.",
        "Laboratorio de Ensayo de Tubos Receptores (análisis de propiedades físicas y térmicas de hasta 600°C)."
      ],
      capabilities: [
        "Metrología y análisis óptico mediante fotogrametría digital y escáner láser",
        "Ensayos de pérdida térmica en vacío para tubos receptores CSP",
        "Validación de fluidos caloportadores (aceite térmico, sales solares)"
      ],
      calculator: {
        title: "Modelo de Captación Térmica en Colectores CSP",
        description: "Simule la captura térmica del campo CSP basándose en la radiación solar directa normal (DNI).",
        inputs: [
          { id: "dni", label: "Radiación Directa Normal (DNI)", min: 100, max: 1200, step: 50, defaultValue: 850, unit: "W/m²" },
          { id: "area", label: "Área de Apertura del Colector", min: 10, max: 500, step: 10, defaultValue: 120, unit: "m²" },
          { id: "flow", label: "Caudal de Sales Fundidas", min: 0.5, max: 10, step: 0.1, defaultValue: 2.2, unit: "kg/s" }
        ],
        outputs: [
          {
            label: "Energía Solar Incidente",
            formula: (vals) => {
              const dni = vals[0];
              const area = vals[1];
              return (dni * area) / 1000;
            },
            decimals: 1,
            unit: "kW"
          },
          {
            label: "Calor Térmico Neto Generado",
            formula: (vals) => {
              const dni = vals[0];
              const area = vals[1];
              const efficiency = 0.74 - (300 / (dni + 1));
              return ((dni * area * efficiency) / 1000);
            },
            decimals: 1,
            unit: "kW (térmicos)"
          },
          {
            label: "Eficiencia Térmica Instantánea",
            formula: (vals) => {
              const dni = vals[0];
              const eff = (0.74 - (300 / (dni + 1))) * 100;
              return Math.max(0, Math.min(85, eff));
            },
            decimals: 1,
            unit: "%"
          }
        ]
      }
    },
    {
      id: "photovoltaic",
      title: "Quyosh fotovoltaikasi",
      subtitle: "Fotovoltik modullarni sinash va xarakterlash",
      shortDesc: "Ensayos avanzados de materiales, resistencia a la intemperie y predicción de degradación bajo simuladores solares.",
      description: "CENER evalúa el rendimiento y la durabilidad de módulos FV en condiciones extremas. Disponemos de simuladores solares de alta precisión con tecnología adaptada y campos experimentales para acelerar estudios de degradación.",
      unsplash: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1200",
      facilities: [
        "Laboratorio de Ensayo de Módulos Fotovoltaicos - acreditado por la norma ISO 17025 para máxima confiabilidad bancaria.",
        "Simulador Solar de Destello Espectral - caracterización de curva I-V en milisegundos."
      ],
      capabilities: [
        "Investigación de degradación por inducción lumínica (LID) y potencial (PID)",
        "Análisis de microfisuras mediante electroluminiscencia y termografía",
        "Calificación técnica independiente para plantas de generación a gran escala"
      ],
      calculator: {
        title: "Estimador Angular y Rendimiento FV",
        description: "Simule la salida en corriente alterna diaria de una instalación solar estimando las pérdidas por ángulo de inclinación.",
        inputs: [
          { id: "panel_area", label: "Área de Paneles Solar", min: 5, max: 200, step: 5, defaultValue: 40, unit: "m²" },
          { id: "efficiency", label: "Eficiencia Celular Nominal", min: 10, max: 30, step: 0.5, defaultValue: 21.5, unit: "%" },
          { id: "tilt", label: "Inclinación de Instalación", min: 0, max: 90, step: 2, defaultValue: 35, unit: "grados" },
          { id: "irradiance", label: "Radiación Pico Global (GHI)", min: 200, max: 1100, step: 50, defaultValue: 900, unit: "W/m²" }
        ],
        outputs: [
          {
            label: "Capacidad Pico del Sistema",
            formula: (vals) => {
              const area = vals[0];
              const eff = vals[1] / 100;
              return area * 1000 * eff / 1000;
            },
            decimals: 2,
            unit: "kWp"
          },
          {
            label: "Producción Diaria de Electricidad",
            formula: (vals) => {
              const area = vals[0];
              const eff = vals[1] / 100;
              const tilt = vals[2];
              const ghi = vals[3];
              
              const optimalTilt = 38;
              const angleDiff = Math.abs(tilt - optimalTilt);
              const angleCorrection = Math.cos((angleDiff * Math.PI) / 180);
              const lossCoeff = 0.81;
              
              return (area * (ghi / 1000) * eff * angleCorrection * lossCoeff * 5.2);
            },
            decimals: 1,
            unit: "kWh/día"
          },
          {
            label: "Emisiones de CO₂ Evitadas",
            formula: (vals) => {
              const area = vals[0];
              const eff = vals[1] / 100;
              const ghi = vals[3];
              const tilt = vals[2];
              const angleDiff = Math.abs(tilt - 38);
              const angleCorrection = Math.cos((angleDiff * Math.PI) / 180);
              const daily = area * (ghi / 1000) * eff * angleCorrection * 0.81 * 5.2;
              return daily * 365 * 0.25;
            },
            decimals: 0,
            unit: "kg CO₂/año"
          }
        ]
      }
    },
    {
      id: "biomass",
      title: "Biomassa va bioyoqilg'ilar",
      subtitle: "Biomassa va biologik yoqilg'ilar tadqiqoti",
      shortDesc: "Conversión de recursos biológicos y residuos sólidos municipales en biocombustibles avanzados y bioquímica integral.",
      description: "CENER lidera el desarrollo de la bioenergía en España. En nuestro centro BIO2C realizamos pruebas piloto de rutas termoquímicas y bioquímicas para transformar materiales orgánicos en combustibles de aviación sostenible (SAF) y bio-óleos.",
      unsplash: "https://images.unsplash.com/photo-1534224039826-c7a0eda0e6b3?auto=format&fit=crop&q=80&w=1200",
      facilities: [
        "Centro de Biorrefinería y Bioenergía (BIO2C) en Sangüesa - instalaciones de demostración termoquímica y bioquímica.",
        "Laboratorio de Caracterización de Combustibles y Análisis de Cenizas."
      ],
      capabilities: [
        "Hidrólisis enzimática y fermentación anaerobia de residuos lignocelulósicos",
        "Optimización de gasificación y pirólisis rápida para producción de bio-oil",
        "Desarrollo de combustibles para aviación sostenible de segunda generación (SAF)",
        "Logística y adecuación de materias primas complejas del sector agro-industrial"
      ],
      calculator: {
        title: "Modelo de Biorrefinería BIO2C",
        description: "Estime los rendimientos de biocombustibles y el factor de reducción de emisiones de gases de efecto invernadero.",
        inputs: [
          { id: "feedstock", label: "Velocidad de Alimentación", min: 50, max: 1000, step: 50, defaultValue: 250, unit: "kg/h" },
          { id: "efficiency", label: "Eficiencia de Conversión", min: 20, max: 70, step: 2, defaultValue: 42, unit: "%" },
          { id: "carbon_content", label: "Poder de Gas Coque", min: 10, max: 30, step: 1, defaultValue: 18, unit: "MJ/kg" }
        ],
        outputs: [
          {
            label: "Caudal de Biocombustible Avanzado",
            formula: (vals) => {
              const feed = vals[0];
              const eff = vals[1] / 100;
              return (feed * eff) / 0.8;
            },
            decimals: 1,
            unit: "Litros / hora"
          },
          {
            label: "Energía Térmica Diaria Equivalente",
            formula: (vals) => {
              const feed = vals[0];
              const syngasYield = vals[2];
              return (feed * syngasYield * 24) / 3600;
            },
            decimals: 2,
            unit: "MW (equivalente térmico)"
          },
          {
            label: "Huella de CO₂ Evitada",
            formula: (vals) => {
              const feed = vals[0];
              return feed * 1.2 * 24 * 365 / 1000;
            },
            decimals: 1,
            unit: "Toneladas CO₂ / año"
          }
        ]
      }
    },
    {
      id: "grids",
      title: "Aqlli tarmoqlar va integratsiya",
      subtitle: "Aqlli elektr tarmoqlari va tizimlar integratsiyasi",
      shortDesc: "Algoritmos de control distribuido, caracterización de almacenamiento avanzado y optimización multifacética.",
      description: "CENER desarrolla algoritmos de control para operadores del sistema y comunidades de energía. Probamos bancos de baterías a gran escala, calidad de energía y simulamos redes masivas con nuestro simulador digital en tiempo real.",
      unsplash: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=1200",
      facilities: [
        "Laboratorio de Redes Eléctricas Inteligentes en Sarriguren - con equipos de control avanzados para microredes y baterías.",
        "Simulador Digital en Tiempo Real (RTDS) - emulación de redes nacionales de alta integración renovable."
      ],
      capabilities: [
        "Ensayos Hardware-in-the-Loop (HIL) de inversores y reguladores de carga",
        "Análisis de envejecimiento y degradación de tecnologías de litio",
        "Desarrollo e integración de recarga de vehículos eléctricos inteligentes (V2G)",
        "Control óptimo en tiempo real de microrredes industriales complejas"
      ],
      calculator: {
        title: "Índice de Estabilidad y Autonomía de Microrred",
        description: "Simule la interacción instantánea de la red basándose en una casa inteligente con generación FV y almacenamiento.",
        inputs: [
          { id: "demand", label: "Demanda de Carga Local", min: 10, max: 200, step: 5, defaultValue: 45, unit: "kW" },
          { id: "solar", label: "Inyección Solar FV Activa", min: 0, max: 250, step: 5, defaultValue: 60, unit: "kW" },
          { id: "battery", label: "Capacidad de Baterías", min: 5, max: 300, step: 5, defaultValue: 100, unit: "kWh" }
        ],
        outputs: [
          {
            label: "Cobertura de Demanda Local",
            formula: (vals) => {
              const demand = vals[0];
              const solar = vals[1];
              if (solar >= demand) return 100;
              return (solar / demand) * 100;
            },
            decimals: 1,
            unit: "%"
          },
          {
            label: "Carga Neta del Sistema",
            formula: (vals) => {
              const demand = vals[0];
              const solar = vals[1];
              return solar - demand;
            },
            decimals: 1,
            unit: "kW (+ excedente, - déficit)"
          },
          {
            label: "Autonomía de Suministro Independiente",
            formula: (vals) => {
              const demand = vals[0];
              const solar = vals[1];
              const battery = vals[2];
              
              const netConsumption = demand - solar;
              if (netConsumption <= 0) return 99;
              return battery / netConsumption;
            },
            decimals: 1,
            unit: "Horas (en el estado actual)"
          }
        ]
      }
    },
    {
      id: "hydrogen",
      title: "Vodorod va energiyani saqlash",
      subtitle: "Yashil vodorod tadqiqotlari va muhandisligi",
      shortDesc: "Soluciones de conversión energética integrada empleando electrolizadores y pilas de combustible.",
      description: "Desarrollamos modelos de eficiencia aplicados para la generación de hidrógeno libre de emisiones, optimizando catalizadores, analizando desgaste dinámico de pilas y garantizando acoplamientos eficientes con parques eólicos y solares.",
      unsplash: "https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&q=80&w=1200",
      facilities: [
        "Banco Tecnológico de Calificación de Hidrógeno en Sangüesa (ensayos de seguridad a presión).",
        "Diagnóstico Eléctrico y Laboratorio de Espectroscopia de Pilas de Combustible."
      ],
      capabilities: [
        "Evaluación técnica y durabilidad de pilas PEM con perfiles de carga fluctuantes",
        "Optimización de modelos híbridos Power-to-Gas (Inyección en redes de gas natural)",
        "Ensayos estructurales y de presión para tanques de almacenamiento e inyección en España"
      ],
      calculator: {
        title: "Estimador de Caudal de Electrólisis de Hidrógeno",
        description: "Estime los caudales de hidrógeno limpio generados volumétricamente según la potencia de entrada.",
        inputs: [
          { id: "power", label: "Potencia Eléctrica de Entrada", min: 10, max: 1000, step: 10, defaultValue: 150, unit: "kW" },
          { id: "stack_eff", label: "Eficiencia de la Celda Electrolítica", min: 50, max: 90, step: 1, defaultValue: 68, unit: "%" },
          { id: "flow_water", label: "Materia Prima Agua Pura", min: 1, max: 150, step: 1, defaultValue: 25, unit: "L/h" }
        ],
        outputs: [
          {
            label: "Caudal de Gas Hidrógeno Obtenido",
            formula: (vals) => {
              const power = vals[0];
              const eff = vals[1] / 100;
              return (power * eff) / 4.2;
            },
            decimals: 2,
            unit: "Nm³/h"
          },
          {
            label: "Rendimiento Neto en Masa",
            formula: (vals) => {
              const power = vals[0];
              const eff = vals[1] / 100;
              const flowNm3 = (power * eff) / 4.2;
              return flowNm3 * 0.089 * 24;
            },
            decimals: 1,
            unit: "kg / día"
          },
          {
            label: "Compensación de CO₂ contra Plantas de Carbón",
            formula: (vals) => {
              const power = vals[0];
              return power * 0.65;
            },
            decimals: 1,
            unit: "kg CO₂ / hora de compensación"
          }
        ]
      }
    }
  ],
};

export const NEWS: Record<Language, NewsItem[]> = {
  en: [
    {
      id: "news1",
      date: "May 25, 2026",
      category: "wind",
      title: "CENER Pioneers Novel Multi-Megawatt Wind Rotor Calibration Methodology",
      excerpt: "The Wind Energy department completes validation tests for a unique structural calibration technique, significantly accelerating turbine certification cycles.",
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=600",
      readTime: "4 min read"
    },
    {
      id: "news2",
      date: "May 12, 2026",
      category: "biomass",
      title: "CENER Coordinates EU BIO-BOOST Project for Regional Circular Economy",
      excerpt: "Deploying high-efficiency biorefineries in Navarra to transform agricultural residues into sustainable aviation fuels (SAF). Progress reported in Sangüesa.",
      image: "https://images.unsplash.com/photo-1518152006812-edab29b069ca?auto=format&fit=crop&q=80&w=600",
      readTime: "5 min read"
    },
    {
      id: "news3",
      date: "April 29, 2026",
      category: "solar",
      title: "High-Temperature CSP Molten Salt Receiver Optimization Success",
      excerpt: "CENER solar testing facility qualifies next-gen coating materials, pushing thermal collectors to withstand elevated temperatures safely.",
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=600",
      readTime: "3 min read"
    },
  ],
  uz: [
    {
      id: "news1",
      date: "25 de Mayo, 2026",
      category: "wind",
      title: "CENER desarrolla un método pionero para la calibración de rotores eólicos multi-megavatio",
      excerpt: "El departamento de Energía Eólica finaliza ensayos de validación estructural reduciendo de manera drástica los tiempos de certificación para fabricantes de aerogeneradores.",
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=600",
      readTime: "Lectura: 4 min"
    },
    {
      id: "news2",
      date: "12 de Mayo, 2026",
      category: "biomass",
      title: "CENER de España lidera el proyecto europeo BIO-BOOST para la bioeconomía circular",
      excerpt: "La implantación en Navarra de biorrefinerías avanzadas para transformar residuos agropecuarios en combustibles SAF muestra excelentes avances comerciales en el centro BIO2C.",
      image: "https://images.unsplash.com/photo-1518152006812-edab29b069ca?auto=format&fit=crop&q=80&w=600",
      readTime: "Lectura: 5 min"
    },
    {
      id: "news3",
      date: "29 de Abril, 2026",
      category: "solar",
      title: "Finalizan con éxito los ensayos de sales fundidas de alta temperatura para CSP",
      excerpt: "Los laboratorios CENER certifican un recubrimiento innovador capaz de ampliar las temperaturas límites del receptor térmico aumentando la eficiencia general.",
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=600",
      readTime: "Lectura: 3 min"
    },
  ]
};
