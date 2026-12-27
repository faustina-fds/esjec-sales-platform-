import { ATV_TRIMS, BRAND_INFO } from './platformData';

export interface ChatStructuredCard {
  type: 'specs' | 'checklist' | 'pricing';
  title: string;
  items: { label: string; value: string }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  card?: ChatStructuredCard;
  followUps?: string[];
  escalateSuggested?: {
    team: string;
    subject: string;
    description: string;
  };
}

export const QUICK_PROMPTS = [
  'Compare all 3 electric ATV trims',
  'What is the price?',
  'Vehicle won’t power on — troubleshoot',
  'Which ATV suits rescue work?',
  'Show battery life & charging schedule',
  'Tell me about ESJEC Racing achievements',
];

function nowTime(): string {
  return new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function createWelcomeMessage(): ChatMessage {
  return {
    id: 'msg-welcome',
    sender: 'ai',
    timestamp: nowTime(),
    text: `Welcome to **ESJEC Racing AI**! I'm your 24/7 assistant for the **Beetle 8.0 Electric ATV** lineup.\n\nAsk me anything about **specifications, pricing, real-world applications, maintenance, troubleshooting**, or **Team eSJEC Racing's** heritage—or pick a quick prompt below.`,
    followUps: [
      'Compare all 3 electric ATV trims',
      'What is the price?',
      'Vehicle won’t power on — troubleshoot',
    ],
  };
}

export function generateAIResponse(rawInput: string): ChatMessage {
  const q = rawInput.toLowerCase().trim();
  const id = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const timestamp = nowTime();

  // 1. Pricing & ROI / cost vs petrol
  if (
    q.includes('price') ||
    q.includes('cost') ||
    q.includes('inr') ||
    q.includes('lakh') ||
    q.includes('budget') ||
    q.includes('roi') ||
    q.includes('petrol') ||
    q.includes('buy') ||
    q.includes('quote')
  ) {
    return {
      id,
      sender: 'ai',
      timestamp,
      text: `Pricing is available on request. Send a quote request and the team will get back to you.`,
      followUps: [
        'Compare all 3 electric ATV trims',
        'Book a demo or sales quote',
        'Show battery life & charging schedule',
      ],
      escalateSuggested: {
        team: 'Sales, Fleet & Demo Inquiry',
        subject: 'Pricing quote & demo request',
        description: `Customer asked about pricing: "${rawInput}"`,
      },
    };
  }

  // 2. Troubleshooting: Won't power on / dead / blank dash
  if (
    q.includes('won’t power') ||
    q.includes("won't power") ||
    q.includes('not starting') ||
    q.includes('blank') ||
    q.includes('dead') ||
    q.includes('turn on') ||
    q.includes('kill switch') ||
    q.includes('troubleshoot')
  ) {
    return {
      id,
      sender: 'ai',
      timestamp,
      text: `Let's run through the **4-step no-power safety diagnostic**. Most no-start conditions trace back to the dual emergency kill-switch interlock or charger lockout:`,
      card: {
        type: 'checklist',
        title: 'No-Power Quick Triage',
        items: [
          { label: 'Step 1 · Kill Switches', value: 'Twist both external red buttons fully out' },
          { label: 'Step 2 · Charger Lockout', value: 'Ensure charging cable is disconnected & cap shut' },
          { label: 'Step 3 · 12V Aux Fuse', value: 'Inspect front relay box fuse for blown filament' },
          { label: 'Step 4 · BMS LED', value: 'Check pack window for blinking amber fault code' },
        ],
      },
      followUps: [
        'Charger LED blinking fault',
        'Brake squeal or pulling issue',
        'Escalate this to the EV Powertrain team',
      ],
      escalateSuggested: {
        team: 'EV Powertrain & Battery Team',
        subject: 'Vehicle no-power diagnostic escalation',
        description: `No-power issue reported via AI chat: "${rawInput}". Basic kill-switch & fuse checks provided.`,
      },
    };
  }

  // 3. Charger issues
  if (q.includes('charger') || q.includes('blinking') || q.includes('not charging') || q.includes('plug')) {
    return {
      id,
      sender: 'ai',
      timestamp,
      text: `ESJEC Racing smart chargers actively check **voltage stability, earth grounding, and cell temperature** before beginning a charge cycle.`,
      card: {
        type: 'checklist',
        title: 'Charging Fault Recovery',
        items: [
          { label: 'Earthing Check', value: 'Confirm 15A socket has proper earth (no floating ground)' },
          { label: 'Voltage Window', value: 'Wall supply should be 215–245V AC steady' },
          { label: 'Port Cleaning', value: 'Blow dry any mud or moisture out of charge pins' },
          { label: 'Thermal Wait', value: 'Let pack cool 15 min if ridden hard before charging' },
        ],
      },
      followUps: [
        'Show battery life & charging schedule',
        'Vehicle won’t power on — troubleshoot',
      ],
      escalateSuggested: {
        team: 'EV Powertrain & Battery Team',
        subject: 'Smart charger fault LED assistance',
        description: `Customer reported charger fault via AI chat: "${rawInput}".`,
      },
    };
  }

  // 4. Brakes / steering / suspension issues
  if (
    q.includes('brake') ||
    q.includes('squeal') ||
    q.includes('regen') ||
    q.includes('suspension') ||
    q.includes('steering') ||
    q.includes('pull')
  ) {
    return {
      id,
      sender: 'ai',
      timestamp,
      text: `The **Beetle 8.0** pairs **4-wheel hydraulic disc brakes** with **proportional regenerative braking** (recovering up to **14%** energy on descents) and double-wishbone gas-charged coilovers with **280 mm front wheel travel**.`,
      card: {
        type: 'checklist',
        title: 'Brake & Suspension Service Check',
        items: [
          { label: 'Rotor Grit', value: 'Rinse fine laterite mud with low-pressure water' },
          { label: 'Pad Thickness', value: 'Replace sintered pads below 2.5 mm' },
          { label: 'Tire Pressure', value: 'Match left/right at 10–14 psi for straight tracking' },
          { label: 'Safety Stop', value: 'Do not ride if brake pedal sinks—escalate immediately' },
        ],
      },
      followUps: [
        'What is the full maintenance schedule?',
        'Compare all 3 electric ATV trims',
      ],
      escalateSuggested: {
        team: 'Chassis & Suspension Team',
        subject: 'Brake / suspension inspection request',
        description: `Brake or suspension query from AI chat: "${rawInput}".`,
      },
    };
  }

  // Farm / plantation
  if (['agri', 'farm', 'estate', 'coffee', 'arecanut', 'plantation'].some((word) => q.includes(word))) {
    return {
      id,
      sender: 'ai',
      timestamp,
      text: `The **Beetle 8.0** is proposed for agricultural and plantation use, to move across rough and uneven land with zero tailpipe emissions.`,
      card: {
        type: 'specs',
        title: 'Beetle 8.0 (Proposed)',
        items: [
          { label: 'Ground Clearance', value: '16 in (406 mm)' },
          { label: 'Range', value: '60 km' },
          { label: 'Torque at Wheel', value: '870 Nm' },
        ],
      },
      followUps: ['What is the price?', 'What is the full maintenance schedule?'],
      escalateSuggested: {
        team: 'Sales, Fleet & Demo Inquiry',
        subject: 'Farm / plantation enquiry: Beetle 8.0',
        description: `Customer asked about farm use: "${rawInput}"`,
      },
    };
  }

  // 5. Rescue / heavy duty
  if (
    q.includes('rhyno') ||
    q.includes('rescue') ||
    q.includes('police') ||
    q.includes('military') ||
    q.includes('agri') ||
    q.includes('farm') ||
    q.includes('estate') ||
    q.includes('coffee') ||
    q.includes('arecanut') ||
    q.includes('plantation') ||
    q.includes('tow') ||
    q.includes('cargo')
  ) {
    const agri = ATV_TRIMS[2];
    return {
      id,
      sender: 'ai',
      timestamp,
      text: `The **RHYNO** is the heavy-duty edition, proposed for military, police, firefighting and rescue operations, with High-Speed and High-Torque modes.`,
      card: {
        type: 'specs',
        title: 'RHYNO (Proposed)',
        items: [
          { label: 'Max Speed', value: agri.topSpeed },
          { label: 'Torque', value: agri.torque },
          { label: 'Transmission', value: agri.drivetrain },
        ],
      },
      followUps: [
        'What is the price?',
        'Is it safe in heavy monsoon rain?',
        'Book a demo or sales quote',
      ],
      escalateSuggested: {
        team: 'Sales, Fleet & Demo Inquiry',
        subject: 'Demo request: RHYNO',
        description: `Interested in RHYNO: "${rawInput}".`,
      },
    };
  }

  // 6. Recreation / resort / dunes / coastal
  if (
    q.includes('stag') ||
    q.includes('resort') ||
    q.includes('recreation') ||
    q.includes('dune') ||
    q.includes('coast') ||
    q.includes('adventure') ||
    q.includes('park') ||
    q.includes('trail') ||
    q.includes('tour')
  ) {
    const rec = ATV_TRIMS[1];
    return {
      id,
      sender: 'ai',
      timestamp,
      text: `The **STAG** is the recreational edition for adventure parks and resorts: lightweight, with a CVT and beginner-friendly controls.`,
      card: {
        type: 'specs',
        title: 'STAG (Proposed)',
        items: [
          { label: 'Max Speed', value: rec.topSpeed },
          { label: 'Torque', value: rec.torque },
          { label: 'Transmission', value: rec.drivetrain },
        ],
      },
      followUps: [
        'What is the price?',
        'Compare all 3 electric ATV trims',
      ],
      escalateSuggested: {
        team: 'Sales, Fleet & Demo Inquiry',
        subject: 'Fleet inquiry: STAG',
        description: `Customer inquired about recreational fleet suitability: "${rawInput}".`,
      },
    };
  }

  // 7. Battery, range, charging, monsoon/IP67
  if (
    q.includes('battery') ||
    q.includes('range') ||
    q.includes('charge') ||
    q.includes('lifepo4') ||
    q.includes('nmc') ||
    q.includes('lfp') ||
    q.includes('rain') ||
    q.includes('water') ||
    q.includes('monsoon') ||
    q.includes('ip67')
  ) {
    return {
      id,
      sender: 'ai',
      timestamp,
      text: `The Beetle 8.0 uses an **NMC lithium-ion** battery (72V nominal, 84V peak, 80Ah) sealed inside an **IP67 CNC-finned aluminum enclosure**—built to withstand dust storms, river crossings, and Mangaluru monsoons.`,
      card: {
        type: 'specs',
        title: 'Battery & Charging Architecture',
        items: [
          { label: 'Chemistry', value: 'NMC Li-ion · 72V nominal, 84V peak, 80Ah' },
          { label: 'Pack Capacities', value: '5.8 kWh (72V, Beetle 8.0); STAG and RHYNO to be confirmed' },
          { label: 'Charge Time', value: '3.5 hrs (Beetle 8.0)' },
          { label: 'Water Sealing', value: 'IP67 Dust & Immersion rated' },
        ],
      },
      followUps: [
        'What is the full maintenance schedule?',
        'What is the price?',
      ],
    };
  }

  // 8. Maintenance schedule
  if (q.includes('maintenance') || q.includes('service') || q.includes('schedule') || q.includes('oil') || q.includes('care')) {
    return {
      id,
      sender: 'ai',
      timestamp,
      text: `With **no engine oil, spark plugs, air filters, or exhaust**, electric ATV maintenance is roughly **60% simpler** than a combustion buggy. Here is our recommended service cadence:`,
      card: {
        type: 'checklist',
        title: 'Recommended Preventive Care',
        items: [
          { label: 'Daily (5 min)', value: 'Tire pressure (10–14 psi), kill switches, rotor mud check' },
          { label: 'Monthly / 500 km', value: 'Brake pads (>2.5 mm), A-arm bushings, HV conduit clips' },
          { label: '6 Months / 2,000 km', value: 'GL-4 gearbox lubricant change & wheel alignment' },
          { label: 'Annual', value: 'BMS cell-balance calibration & IP67 gasket audit' },
        ],
      },
      followUps: [
        'Vehicle won’t power on — troubleshoot',
        'Book a service request',
      ],
      escalateSuggested: {
        team: 'General Warranty & Support',
        subject: 'Scheduled maintenance booking',
        description: `Customer requested maintenance guidance/booking via AI chat: "${rawInput}".`,
      },
    };
  }

  // 9. Compare trims / specs / offroad / beetle 8.0
  if (
    q.includes('spec') ||
    q.includes('compare') ||
    q.includes('trim') ||
    q.includes('power') ||
    q.includes('torque') ||
    q.includes('speed') ||
    q.includes('weight') ||
    q.includes('beetle') ||
    q.includes('off-road') ||
    q.includes('offroad') ||
    q.includes('safety') ||
    q.includes('roll') ||
    q.includes('cockpit') ||
    q.includes('dash')
  ) {
    return {
      id,
      sender: 'ai',
      timestamp,
      text: `All three trims share our **FEA-validated AISI 4130 Chromoly roll cage**, **IP67 battery enclosure**, and **CAN-Bus digital cockpit**. Here is a quick side-by-side snapshot:`,
      card: {
        type: 'specs',
        title: 'Lineup Quick Comparison',
        items: [
          { label: 'Beetle 8.0', value: '70 Nm · 870 Nm at wheel · 60 km · 5.8 kWh' },
          { label: 'Roll Cage Safety', value: 'AISI 4130 Steel · >2.1 FoS' },
          { label: 'Dashboard Telemetry', value: 'Live SoC, Battery Temp, RPM & Fault Codes' },
        ],
      },
      followUps: [
        'Which ATV suits rescue work?',
        'What is the price?',
        'Tell me about ESJEC Racing achievements',
      ],
    };
  }

  // 10. Achievements / about / team / contact / location
  if (
    q.includes('achievement') ||
    q.includes('about') ||
    q.includes('team') ||
    q.includes('esjec') ||
    q.includes('atvc') ||
    q.includes('baja') ||
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('location') ||
    q.includes('mangaluru') ||
    q.includes('sjec') ||
    q.includes('history')
  ) {
    return {
      id,
      sender: 'ai',
      timestamp,
      text: `**${BRAND_INFO.teamFull}** was founded in **${BRAND_INFO.founded}** under the **${BRAND_INFO.club}** at **${BRAND_INFO.institution}**, Vamanjoor, Mangaluru.`,
      card: {
        type: 'specs',
        title: 'Verified Achievements & Contact',
        items: [
          { label: 'Beetle 8.0 (2026–27)', value: 'Capt. Prateek Moras · VC Lakshith' },
          { label: 'eBAJA 2024 (Hyderabad)', value: 'AIR 12 / 145 Teams (BEETLE)' },
          { label: 'ATVC 2023 (Pune)', value: 'Overall Champions' },
          { label: 'eBAJA 2023 (HP)', value: '9th Runner-Up Overall' },
          { label: 'Mega ATV 2022 (Goa)', value: 'Overall Champions' },
          { label: 'Official Email', value: BRAND_INFO.email },
        ],
      },
      followUps: [
        'Compare all 3 electric ATV trims',
        'Book a demo or sales quote',
      ],
    };
  }

  // 11. Escalation / demo / human support
  if (
    q.includes('escalate') ||
    q.includes('human') ||
    q.includes('support') ||
    q.includes('demo') ||
    q.includes('call') ||
    q.includes('ticket') ||
    q.includes('warranty')
  ) {
    return {
      id,
      sender: 'ai',
      timestamp,
      text: `I'd be happy to connect you directly with the right engineering team at **ESJEC Racing**. Click **"Escalate to Support Form"** below and I'll pre-fill your ticket so you only need to add your contact details.`,
      followUps: [
        'Compare all 3 electric ATV trims',
        'What is the full maintenance schedule?',
      ],
      escalateSuggested: {
        team: q.includes('demo') ? 'Sales, Fleet & Demo Inquiry' : 'General Warranty & Support',
        subject: q.includes('demo') ? 'Test drive / demo request' : 'Customer support assistance',
        description: `Escalated from ESJEC AI Assistant: "${rawInput}"`,
      },
    };
  }

  // Fallback smart response
  return {
    id,
    sender: 'ai',
    timestamp,
    text: `Great question! I'm trained on **ESJEC Racing's** Beetle electric ATV lineup, specifications, pricing enquiries, maintenance schedules, troubleshooting diagnostics, and team achievements.\n\nTry asking about a specific topic below, or escalate directly to our engineering team for custom inquiries.`,
    followUps: [
      'Compare all 3 electric ATV trims',
      'What is the price?',
      'Vehicle won’t power on — troubleshoot',
      'Which ATV suits rescue work?',
    ],
    escalateSuggested: {
      team: 'General Warranty & Support',
      subject: 'Custom inquiry from AI Assistant',
      description: `Customer query: "${rawInput}"`,
    },
  };
}
