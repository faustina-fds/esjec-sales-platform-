export interface AtvTrim {
  id: 'track' | 'recreation' | 'agri';
  name: string;
  badge: string;
  subtitle: string;
  priceInr: number;
  priceDisplay: string;
  peakPower: string;
  torque: string;
  range: string;
  topSpeed: string;
  battery: string;
  chargeTime: string;
  weight: string;
  groundClearance: string;
  payload: string;
  gradeability: string;
  drivetrain: string;
  protection: string;
  bestFor: string;
  image: string;
  highlights: string[];
}

export interface AnatomyHotspot {
  id: string;
  index: number;
  title: string;
  subsystem: string;
  x: number;
  y: number;
  summary: string;
  specs: { label: string; value: string }[];
  aiPrompt: string;
}

export interface SpecCategory {
  id: string;
  label: string;
  rows: { param: string; track: string; recreation: string; agri: string }[];
}

export interface ApplicationCase {
  id: 'offroad' | 'recreation' | 'agriculture';
  label: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  metrics: { label: string; value: string }[];
  benefits: string[];
  recommendedTrim: AtvTrim['id'];
  aiPrompt: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  role: string;
  location: string;
  rating: number;
  category: 'Performance' | 'Reliability' | 'Support' | 'Utility';
  useCase: 'Off-Road' | 'Recreation' | 'Agriculture';
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface MaintenanceTask {
  id: string;
  interval: 'Daily' | 'Monthly / 500 km' | '6 Months / 2,000 km' | 'Annual';
  title: string;
  detail: string;
  estimatedTime: string;
}

export interface TroubleshootItem {
  id: string;
  symptom: string;
  subsystem: string;
  severity: 'Low' | 'Medium' | 'High';
  steps: string[];
  escalateTeam: string;
}

export interface ServiceTicket {
  id: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  vehicleModel: string;
  supportTeam: string;
  priority: 'Standard' | 'Urgent' | 'Critical';
  subject: string;
  description: string;
  status: 'Received' | 'Assigned' | 'In Review';
}

export interface AchievementItem {
  year: string;
  title: string;
  event: string;
  result: string;
  location: string;
  highlight?: boolean;
  detail: string;
}

export interface DevUpdate {
  id: string;
  date: string;
  tag: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  body: string[];
}

export const BRAND_INFO = {
  name: 'ESJEC Racing',
  teamFull: 'Team eSJEC Racing',
  tagline: 'Powering Innovation. Connecting Customers. Driving the Future.',
  institution: 'St. Joseph Engineering College (SJEC)',
  club: 'SAEINDIA SJEC Collegiate Club',
  founded: 'March 2019',
  address: 'St. Joseph Engineering College, Vamanjoor, Mangaluru – 575028, Karnataka, India',
  email: 'teamesjecracing@sjec.ac.in',
  phone: '+91 824 286 8100',
  hours: 'Mon – Sat · 09:00 – 17:30 IST (AI Assistant 24/7)',
  instagram: '@team_esjec_racing',
};

export const ATV_TRIMS: AtvTrim[] = [
  {
    id: 'track',
    name: 'Beetle 8.0 Track',
    badge: 'New Model',
    subtitle: 'Competition-grade single-seat electric ATV engineered for endurance, acceleration, and rock-crawling torque.',
    priceInr: 485000,
    priceDisplay: '₹4.85 Lakh*',
    peakPower: '14.5 kW',
    torque: '72 Nm',
    range: '60 km',
    topSpeed: '62 km/h',
    battery: '72V 80Ah (about 5.8 kWh)',
    chargeTime: '3.5 hrs',
    weight: '195 kg',
    groundClearance: '16 in (406 mm)',
    payload: '140 kg',
    gradeability: '42°',
    drivetrain: '2WD, rear-wheel drive',
    protection: 'IP67 Sealed HV Pack',
    bestFor: 'Collegiate racing, off-road arenas, extreme trail dynamics',
    image: '/images/app-offroad.jpg',
    highlights: [
      '870 Nm torque at the wheel, designed for rough terrain and slopes',
      '16 in (406 mm) ground clearance for uneven ground',
      'Lightweight 195 kg build (260 kg with driver)',
      '72V 80Ah battery with integrated air cooling, 3.5 hr charging',
      '7 in LED display: speed, RPM, battery and temperature',
      'Roll cage and driver harnesses for protection',
      'Zero tailpipe emissions and quieter than petrol ATVs',
    ],
  },
  {
    id: 'recreation',
    name: 'Beetle Stag',
    badge: 'Recreational Edition',
    subtitle: 'Lightweight, compact electric ATV with easy handling and beginner-friendly controls.',
    priceInr: 0,
    priceDisplay: 'On request',
    peakPower: 'To be confirmed',
    torque: '560 Nm',
    range: 'To be confirmed',
    topSpeed: '60 km/h',
    battery: 'To be confirmed',
    chargeTime: 'To be confirmed',
    weight: 'To be confirmed',
    groundClearance: 'To be confirmed',
    payload: 'To be confirmed',
    gradeability: 'To be confirmed',
    drivetrain: 'CVT transmission',
    protection: 'To be confirmed',
    bestFor: 'Adventure parks, resorts, recreational off-roading',
    image: '/images/app-recreation.jpg',
    highlights: [
      'CVT transmission for smooth acceleration',
      'Lightweight and compact construction',
      'Easy handling and manoeuvrability',
      'Beginner-friendly controls',
      'Balanced speed and torque for recreational driving',
    ],
  },
  {
    id: 'agri',
    name: 'Beetle Rhyno',
    badge: 'Heavy-Duty Edition',
    subtitle: 'Reinforced electric ATV built for demanding off-road conditions.',
    priceInr: 0,
    priceDisplay: 'On request',
    peakPower: 'To be confirmed',
    torque: '~750 Nm',
    range: 'To be confirmed',
    topSpeed: '~100 km/h',
    battery: 'To be confirmed',
    chargeTime: 'To be confirmed',
    weight: 'To be confirmed',
    groundClearance: 'To be confirmed',
    payload: 'To be confirmed',
    gradeability: 'To be confirmed',
    drivetrain: 'Two-mode: High-Speed and High-Torque',
    protection: 'To be confirmed',
    bestFor: 'Military, police, firefighting and rescue operations',
    image: '/images/app-agriculture.jpg',
    highlights: [
      'Two-mode transmission: High-Speed and High-Torque',
      'Optimised speed for open terrain',
      'Enhanced wheel torque for steep slopes',
      'Reinforced heavy-duty construction',
      'Designed for demanding off-road conditions',
    ],
  },
];

export const ANATOMY_HOTSPOTS: AnatomyHotspot[] = [
  {
    id: 'suspension',
    index: 1,
    title: 'Double-Wishbone Suspension',
    subsystem: 'Chassis & Ride Control',
    x: 26.5,
    y: 54,
    summary:
      'Independent unequal-length A-arm front geometry paired with nitrogen-charged coilover shocks and anti-roll tuning for composed cornering over rocks and ruts.',
    specs: [
      { label: 'Front Travel', value: '280 mm' },
      { label: 'Ground Clearance', value: '406 mm' },
      { label: 'Geometry', value: 'Unequal A-Arm' },
    ],
    aiPrompt: 'Tell me about the suspension travel and off-road handling of Beetle 8.0 Track.',
  },
  {
    id: 'brakes',
    index: 2,
    title: 'Hydraulic Disc & Regen Brakes',
    subsystem: 'Safety & Deceleration',
    x: 17,
    y: 72,
    summary:
      'Cross-drilled ventilated rotors with twin-piston calipers work alongside proportional regenerative braking that recovers up to 14% kinetic energy on steep descents.',
    specs: [
      { label: 'Layout', value: '4-Wheel Hydraulic' },
      { label: 'Regen Recovery', value: 'Up to 14%' },
      { label: 'Stop (40–0)', value: '8.4 m dry' },
    ],
    aiPrompt: 'How does regenerative braking work and how often do brake pads need service?',
  },
  {
    id: 'rollcage',
    index: 3,
    title: 'AISI 4130 Chromoly Roll Cage',
    subsystem: 'Structural Safety',
    x: 55.5,
    y: 18,
    summary:
      'FEA-validated tubular spaceframe fabricated with precision TIG welding, delivering high torsional rigidity and multi-impact rollover protection compliant with SAE standards.',
    specs: [
      { label: 'Material', value: 'AISI 4130 Steel' },
      { label: 'Factor of Safety', value: '> 2.1 (Roll)' },
      { label: 'Bodywork', value: 'Carbon Composite' },
    ],
    aiPrompt: 'What safety features and roll-cage material are used in ESJEC Racing ATVs?',
  },
  {
    id: 'telemetry',
    index: 4,
    title: 'Smart CAN-Bus Cockpit',
    subsystem: 'Driver Interface & AI Link',
    x: 42.5,
    y: 43,
    summary:
      'Weatherproof digital dash displays live State of Charge, cell temperature, motor RPM, torque curve, fault codes, and trip efficiency in real time.',
    specs: [
      { label: 'Bus Protocol', value: 'CAN 2.0B' },
      { label: 'Drive Modes', value: 'Eco / Sport / Crawl' },
      { label: 'Kill Switches', value: 'Dual Cockpit + Ext' },
    ],
    aiPrompt: 'What information and error codes appear on the smart cockpit dashboard?',
  },
  {
    id: 'battery',
    index: 5,
    title: 'IP67 LiFePO4 Battery Pack',
    subsystem: 'High-Voltage Energy Storage',
    x: 77.5,
    y: 53,
    summary:
      'Thermally safe lithium iron phosphate chemistry housed inside a CNC-finned aluminum enclosure with active BMS cell balancing, thermal cutoff, and rapid swap mounts.',
    specs: [
      { label: 'Capacity', value: '5.8 kWh (Beetle 8.0)' },
      { label: 'Cycle Life', value: '2,500+ cycles' },
      { label: 'Ingress Rating', value: 'IP67 Sealed' },
    ],
    aiPrompt: 'What is the battery lifespan, range, and charging cost of the LiFePO4 pack?',
  },
  {
    id: 'motor',
    index: 6,
    title: 'Mid-Drive PMSM Powertrain',
    subsystem: 'Propulsion & HV Bus',
    x: 68.5,
    y: 67,
    summary:
      'Liquid-assisted/air-cooled Permanent Magnet Synchronous Motor delivers instant zero-RPM torque through a sealed reduction gearbox and double-insulated orange HV harness.',
    specs: [
      { label: 'Peak Output', value: '14.5 kW' },
      { label: 'Peak Torque', value: '72 Nm' },
      { label: 'Efficiency', value: '94% Motor Peak' },
    ],
    aiPrompt: 'Compare the electric PMSM powertrain maintenance against a petrol ATV engine.',
  },
];

export const SPEC_CATEGORIES: SpecCategory[] = [
  {
    id: 'powertrain',
    label: 'Powertrain',
    rows: [
      { param: 'Motor Architecture', track: 'Mid-drive PMSM', recreation: 'TBC', agri: 'TBC' },
      { param: 'Peak Power Output', track: '14.5 kW (19.4 hp)', recreation: 'TBC', agri: 'TBC' },
      { param: 'Peak Torque (Motor)', track: '72 Nm', recreation: 'TBC', agri: 'TBC' },
      { param: 'Torque at Wheel', track: '870 Nm', recreation: '560 Nm (proposed)', agri: '~750 Nm (proposed)' },
      { param: 'Transmission', track: '2WD, rear-wheel drive', recreation: 'CVT', agri: 'Two-mode: Speed / Torque' },
      { param: 'Top Speed', track: '62 km/h', recreation: '60 km/h (proposed)', agri: '~100 km/h (proposed)' },
      { param: 'Gradeability', track: '42° incline', recreation: 'TBC', agri: 'TBC' },
      { param: 'Drive Modes', track: 'Race / Trail / Crawl', recreation: 'TBC', agri: 'TBC' },
    ],
  },
  {
    id: 'battery',
    label: 'Battery & Charging',
    rows: [
      { param: 'Cell Chemistry', track: 'LiFePO4 (LFP)', recreation: 'TBC', agri: 'TBC' },
      { param: 'System Voltage / Energy', track: '72V · 5.8 kWh', recreation: 'TBC', agri: 'TBC' },
      { param: 'Real-World Range', track: 'Up to 60 km', recreation: 'TBC', agri: 'TBC' },
      { param: 'Charging Time (15A AC)', track: '3.5 hrs', recreation: 'TBC', agri: 'TBC' },
      { param: 'Expected Cycle Life', track: '2,500+ cycles (80% SoH)', recreation: 'TBC', agri: 'TBC' },
      { param: 'Enclosure Rating', track: 'IP67 Dust & Immersion', recreation: 'TBC', agri: 'TBC' },
    ],
  },
  {
    id: 'chassis',
    label: 'Chassis & Safety',
    rows: [
      { param: 'Frame Material', track: 'AISI 4130 Chromoly', recreation: 'TBC', agri: 'TBC' },
      { param: 'Front Suspension', track: 'Double Wishbone + Gas', recreation: 'TBC', agri: 'TBC' },
      { param: 'Wheel Travel (F / R)', track: '280 / 260 mm', recreation: 'TBC', agri: 'TBC' },
      { param: 'Braking System', track: '4-Wheel Hydraulic + Regen', recreation: 'TBC', agri: 'TBC' },
      { param: 'Steering', track: 'Rack & Pinion (Direct)', recreation: 'TBC', agri: 'TBC' },
      { param: 'HV Safety Interlocks', track: 'Dual Kill + IMD + BMS', recreation: 'TBC', agri: 'TBC' },
    ],
  },
  {
    id: 'dimensions',
    label: 'Dimensions & Utility',
    rows: [
      { param: 'Kerb Weight', track: '195 kg', recreation: 'TBC', agri: 'TBC' },
      { param: 'Ground Clearance', track: '406 mm', recreation: 'TBC', agri: 'TBC' },
      { param: 'Wheelbase × Width', track: '1,480 × 1,560 mm', recreation: 'TBC', agri: 'TBC' },
      { param: 'Payload Capacity', track: '140 kg', recreation: 'TBC', agri: 'TBC' },
      { param: 'Towing Rating', track: '—', recreation: 'TBC', agri: 'TBC' },
      { param: 'Noise Level', track: '< 65 dB', recreation: 'TBC', agri: 'TBC' },
    ],
  },
];

export const APPLICATIONS: ApplicationCase[] = [
  {
    id: 'offroad',
    label: 'Off-Road & Racing',
    headline: 'Proven on national dirt tracks, rock crawls, and 4-hour endurance heats.',
    description:
      'Born directly from eBAJA SAEINDIA and ATVC championships, the Beetle platform combines instant low-RPM torque with an FEA-validated chromoly roll cage that thrives in mud pits, steep climbs, and high-G landings.',
    image: '/images/app-offroad.jpg',
    imageAlt: 'ESJEC Racing electric ATV jumping over a rocky red-mud off-road endurance track',
    metrics: [
      { label: '0–40 km/h', value: '3.8 s' },
      { label: 'Max Incline', value: '42°' },
      { label: 'Wheel Travel', value: '280 mm' },
    ],
    benefits: [
      'Instant torque modulation gives precise traction control on loose gravel and boulders.',
      'Zero intake stalling during deep water crossings thanks to IP67 HV sealing.',
      'Balanced mid-rear weight bias improves airborne stability and corner exit speed.',
    ],
    recommendedTrim: 'track',
    aiPrompt: 'How does Beetle 8.0 Track perform in off-road racing and endurance events?',
  },
  {
    id: 'recreation',
    label: 'Recreational Trail',
    headline: 'Easy, electric off-road fun for resorts and adventure parks.',
    description:
      'Beetle Stag is a lightweight, compact electric ATV with a CVT transmission and beginner-friendly controls, designed for recreational off-roading.',
    image: '/images/app-recreation.jpg',
    imageAlt: 'Electric off-road ATV carving a scenic coastal laterite trail at golden hour',
    metrics: [
      { label: 'Max Speed (proposed)', value: '60 km/h' },
      { label: 'Torque (proposed)', value: '560 Nm' },
      { label: 'Transmission', value: 'CVT' },
    ],
    benefits: [
      'Easy handling and manoeuvrability for first-time riders.',
      'CVT transmission gives smooth acceleration.',
      'Electric drive with zero tailpipe emissions.',
    ],
    recommendedTrim: 'recreation',
    aiPrompt: 'Is the Beetle Stag suitable for adventure parks and resorts?',
  },
  {
    id: 'agriculture',
    label: 'Rescue & Defence',
    headline: 'Heavy-duty mobility for demanding off-road work.',
    description:
      'Beetle Rhyno is a reinforced electric ATV with a two-mode transmission, proposed for military, police, firefighting and rescue operations.',
    image: '/images/app-agriculture.jpg',
    imageAlt: 'Electric off-road utility vehicle on a rough track',
    metrics: [
      { label: 'Max Speed (proposed)', value: '~100 km/h' },
      { label: 'Torque (proposed)', value: '~750 Nm' },
      { label: 'Transmission', value: 'Two-mode' },
    ],
    benefits: [
      'High-Speed mode for open terrain.',
      'High-Torque mode for steep slopes.',
      'Reinforced heavy-duty construction.',
    ],
    recommendedTrim: 'agri',
    aiPrompt: 'Tell me about the Beetle Rhyno for rescue and defence use.',
  },
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-3',
    author: 'Vikram Deshmukh',
    role: 'SAE Alumni & Chassis Mentor',
    location: 'Pune, MH',
    rating: 5,
    category: 'Reliability',
    useCase: 'Off-Road',
    title: 'Solid TIG craftsmanship and impressive suspension composure',
    comment:
      'Watched Team eSJEC Racing evolve from Beetle 4.0 and 5.0 prototypes to the Beetle 8.0 platform. The weight distribution and gas-charged coilovers soak up landings remarkably well. Would love to see a tool-less skid plate next.',
    date: '2026-09-14',
    verified: true,
  },
  {
    id: 'rev-4',
    author: 'Karthik Shetty',
    role: 'Fleet & EV Enthusiast',
    location: 'Mangaluru, KA',
    rating: 4,
    category: 'Support',
    useCase: 'Recreation',
    title: 'Fast diagnostic help through the AI assistant & team',
    comment:
      'Got clear step-by-step advice on checking the BMS interlock after a muddy weekend ride. Would appreciate a downloadable mobile maintenance logbook in the next platform release.',
    date: '2026-08-22',
    verified: true,
  },
];

export const MAINTENANCE_TASKS: MaintenanceTask[] = [
  {
    id: 'm1',
    interval: 'Daily',
    title: 'Tire Pressure & Visual Frame Walkaround',
    detail: 'Verify 10–14 psi (terrain dependent), inspect sidewall cuts, wheel lug torque, and remove caked mud from brake rotors.',
    estimatedTime: '5 min',
  },
  {
    id: 'm2',
    interval: 'Daily',
    title: 'Cockpit Kill-Switch & SoC Check',
    detail: 'Test both emergency kill switches, verify zero active CAN-Bus warning codes, and ensure charge port weather cap is latched.',
    estimatedTime: '2 min',
  },
  {
    id: 'm3',
    interval: 'Monthly / 500 km',
    title: 'Brake Pads, Fluid & Suspension Bushings',
    detail: 'Measure disc pad thickness (replace below 2.5 mm), inspect hydraulic hoses for abrasion, and grease A-arm pivot bushings.',
    estimatedTime: '25 min',
  },
  {
    id: 'm4',
    interval: 'Monthly / 500 km',
    title: 'Drivetrain Fasteners & HV Cable Routing',
    detail: 'Check gearbox oil weep, verify orange HV conduit clips are tight, and inspect battery pack cooling fins for dust buildup.',
    estimatedTime: '20 min',
  },
  {
    id: 'm5',
    interval: '6 Months / 2,000 km',
    title: 'Gearbox Oil & Wheel Alignment',
    detail: 'Replace synthetic reduction gearbox lubricant (GL-4), check front toe/camber settings, and bleed brake lines if lever feels soft.',
    estimatedTime: '60 min',
  },
  {
    id: 'm6',
    interval: 'Annual',
    title: 'Comprehensive BMS Cell Balance & IP67 Seal Audit',
    detail: 'Perform full capacity SoH calibration, torque-check main roll-cage mounts, and pressure-verify battery enclosure gasket seals.',
    estimatedTime: '90 min',
  },
];

export const TROUBLESHOOT_ITEMS: TroubleshootItem[] = [
  {
    id: 't1',
    symptom: 'Vehicle does not power on or dashboard stays blank',
    subsystem: 'Powertrain & Kill-Switch Interlock',
    severity: 'High',
    steps: [
      'Confirm both cockpit and external red emergency kill switches are twisted fully out (released).',
      'Check the 12V auxiliary fuse inside the front relay box and confirm key/ignition switch engages cleanly.',
      'Ensure the charger connector is unplugged—safety interlock prevents drive engagement while plugged in.',
      'If still blank, note any blinking amber LED on the BMS window and submit a request to the EV Powertrain Team.',
    ],
    escalateTeam: 'EV Powertrain & Battery Team',
  },
  {
    id: 't2',
    symptom: 'Reduced range or sudden power limit (Limp Mode) on hills',
    subsystem: 'Battery & Thermal BMS',
    severity: 'Medium',
    steps: [
      'Check the live cell-temp readout on the CAN dash; BMS derates output above 55°C to protect LiFePO4 cells.',
      'Pause in shade for 15 minutes and clear any mud blocking the rear aluminum pack cooling fins.',
      'Inspect tire pressures—under-inflated knobby tires on soft soil can cut range by 15–20%.',
      'Run a full 100% balance charge after returning to let the BMS equalize individual cell voltages.',
    ],
    escalateTeam: 'EV Powertrain & Battery Team',
  },
  {
    id: 't3',
    symptom: 'Charger LED flashes red/amber and refuses to start charging',
    subsystem: 'Charging System',
    severity: 'Medium',
    steps: [
      'Verify wall socket delivers stable 215–245V AC with proper earth grounding (chargers halt on missing earth).',
      'Inspect the charging port pins for moisture, red mud, or debris; dry carefully with compressed air or dry cloth.',
      'Power-cycle the AC supply for 30 seconds before re-seating the plug firmly until it clicks.',
      'Record the blink pattern (e.g., 3 flashes = thermal wait) and share it with support or ESJEC AI.',
    ],
    escalateTeam: 'EV Powertrain & Battery Team',
  },
  {
    id: 't4',
    symptom: 'Brake squeal, soft pedal feel, or vehicle pulling to one side',
    subsystem: 'Braking & Suspension',
    severity: 'High',
    steps: [
      'Rinse fine laterite grit from rotors and caliper slides using low-pressure water (avoid jetting bearings).',
      'Compare front-left and front-right tire pressures and confirm suspension preload rings match side to side.',
      'Inspect brake pads for uneven wear and check reservoir fluid level for leaks around banjo bolts.',
      'Stop driving if pedal sinks to the floor—escalate immediately to the Chassis & Suspension Team.',
    ],
    escalateTeam: 'Chassis & Suspension Team',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    year: '2026–27',
    title: 'Beetle 8.0 Flagship Build',
    event: 'Capt. Prateek Moras · VC Lakshith',
    result: 'Current Season',
    location: 'Mangaluru, KA',
    highlight: true,
    detail:
      'Next-generation electric ATV platform integrating enhanced BMS thermal management, refined suspension tuning, and AI-powered customer experience telemetry.',
  },
  {
    year: '2025–26',
    title: 'Beetle 7.0 Campaign',
    event: 'Capt. Dayal · VC Prateek Moras',
    result: '7th Gen Build',
    location: 'National eBAJA / ATVC',
    detail:
      'Continued iterative weight reduction, drivetrain efficiency upgrades, and rigorous endurance validation under the SAEINDIA SJEC Collegiate Club.',
  },
  {
    year: '2024',
    title: 'eBAJA SAEINDIA National Dynamics',
    event: 'BVRIT Hyderabad · 145 Competing Teams',
    result: 'AIR 12 Overall',
    location: 'Hyderabad, TS',
    highlight: true,
    detail:
      'Team eSJEC Racing’s electric ATV “BEETLE” (5.0 generation) secured All-India Rank 12 out of 145 participating teams in March 2024.',
  },
  {
    year: '2023',
    title: 'ATVC Season 6 Champions',
    event: 'Aravalli Terrain Vehicle Championship',
    result: 'Overall Champions',
    location: 'Pune, MH',
    highlight: true,
    detail:
      'Claimed the Overall Championship trophy after dominating brake, acceleration, maneuverability, suspension/traction, sledge pull, and final endurance.',
  },
  {
    year: '2023',
    title: 'eBAJA SAEINDIA Top-10 Finish',
    event: 'National Electric ATV Event',
    result: '9th Runner-Up',
    location: 'Himachal Pradesh',
    detail:
      'Demonstrated consistent reliability and strong powertrain tuning in high-altitude, rugged terrain conditions.',
  },
  {
    year: '2022',
    title: 'Mega ATV Championship',
    event: 'National Off-Road Showcase',
    result: 'Overall Champions',
    location: 'Goa',
    detail:
      'Brought home the overall championship title, validating our lightweight chassis and custom electric drivetrain architecture.',
  },
  {
    year: '2022',
    title: 'eBAJA SAEINDIA Pithampur',
    event: 'NATRAX Test Grounds',
    result: '8th Overall',
    location: 'Pithampur, MP',
    detail:
      'Breakout electric rollout placing inside India’s top 10 electric collegiate teams.',
  },
  {
    year: '2019',
    title: 'Team eSJEC Racing Founded',
    event: 'SAEINDIA SJEC Collegiate Club',
    result: 'Genesis · March 2019',
    location: 'Mangaluru, KA',
    detail:
      'Established alongside sister combustion team Team SJEC Racing to champion sustainable electric mobility and student-led EV engineering.',
  },
];

export const DEV_UPDATES: DevUpdate[] = [
  {
    id: 'upd-1',
    date: 'Dec 2026',
    tag: 'R&D · Powertrain',
    title: 'Beetle 8.0 Solid-Bus BMS & Thermal Fin Revamp enters track testing',
    excerpt:
      'Redesigned CNC aluminum cooling channels cut peak cell delta temperature by 7.4°C during sustained uphill endurance runs.',
    image: '/images/workshop-lab.jpg',
    readTime: '3 min read',
    body: [
      'During prolonged hill-climb cycles in coastal Karnataka humidity, passive heat soak inside sealed IP67 enclosures can trigger early BMS current limiting. Our powertrain sub-team re-engineered the internal thermal interface pads and added directionally milled aluminum cooling ribs.',
      'Across 20 simulated endurance laps at our Vamanjoor test pad, peak module temperature dropped by 7.4°C while maintaining consistent 14.5 kW delivery down to 18% State of Charge.',
      'Next milestone: integrating predictive thermal notifications straight into the ESJEC AI Customer Experience dashboard so fleet operators receive alerts before any power derating occurs.',
    ],
  },
  {
    id: 'upd-3',
    date: 'Oct 2026',
    tag: 'Digital · AI CX',
    title: 'Launching 24/7 ESJEC AI Diagnostics & One-Click Service Escalation',
    excerpt:
      'Instant troubleshooting checklists, INR running-cost estimates, and automated ticket routing to the right engineering team.',
    image: '/images/studio-anatomy.jpg',
    readTime: '2 min read',
    body: [
      'Every rider and fleet manager deserves immediate answers—whether checking kill-switch interlocks on a trail at dawn or comparing LiFePO4 battery ROI before placing an order.',
      'Our AI-Powered Digital Customer Experience Platform unifies live specifications, interactive engineering anatomy, feedback loops, and smart service triage in a single responsive interface.',
    ],
  },
];

export const INITIAL_TICKETS: ServiceTicket[] = [];

export const IMPROVEMENT_PRIORITIES = [
  { label: 'Modular Cargo & Hitch Accessories', keyword: 'cargo', baseScore: 78 },
  { label: 'Fast-Swap Battery Pack Ergonomics', keyword: 'battery', baseScore: 72 },
  { label: 'Tool-Less Skid Plate & Mud Protection', keyword: 'skid', baseScore: 64 },
  { label: 'Mobile Service Logbook & Diagnostics', keyword: 'logbook', baseScore: 59 },
];

export const SUPPORT_TEAMS = [
  'EV Powertrain & Battery Team',
  'Chassis & Suspension Team',
  'Sales, Fleet & Demo Inquiry',
  'General Warranty & Support',
];
