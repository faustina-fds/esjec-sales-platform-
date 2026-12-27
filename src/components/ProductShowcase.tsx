import { useState } from 'react';
import {
  Sparkles,
  Check,
  ShieldCheck,
  Zap,
  Leaf,
  Wrench,
  Calculator,
  ArrowUpRight,
} from 'lucide-react';
import {
  ATV_TRIMS,
  ANATOMY_HOTSPOTS,
  SPEC_CATEGORIES,
  type AtvTrim,
} from '../data/platformData';

interface ProductShowcaseProps {
  onOpenAI: (prompt?: string) => void;
  onRequestQuote: (trimName: string) => void;
}

export function ProductShowcase({ onOpenAI, onRequestQuote }: ProductShowcaseProps) {
  const [selectedTrimId, setSelectedTrimId] = useState<AtvTrim['id']>('track');
  const [activeHotspotId, setActiveHotspotId] = useState<string>('battery');
  const [specTabId, setSpecTabId] = useState<string>('powertrain');
  const [annualKm, setAnnualKm] = useState<number>(8000);

  const selectedTrim = ATV_TRIMS.find((t) => t.id === selectedTrimId) ?? ATV_TRIMS[0];
  const activeHotspot = ANATOMY_HOTSPOTS.find((h) => h.id === activeHotspotId) ?? ANATOMY_HOTSPOTS[0];
  const activeSpecCat = SPEC_CATEGORIES.find((c) => c.id === specTabId) ?? SPEC_CATEGORIES[0];

  // Cost comparison math (indicative Indian market assumptions)
  const evCostPerKm = 0.55; // ₹8/kWh grid electricity
  const petrolCostPerKm = 4.2; // 400cc petrol ATV @ ~25 km/L, ₹105/L
  const evAnnualFuel = Math.round(annualKm * evCostPerKm);
  const petrolAnnualFuel = Math.round(annualKm * petrolCostPerKm);
  const evMaintenance = Math.round(annualKm * 0.45);
  const petrolMaintenance = Math.round(annualKm * 1.45);
  const annualSavings = petrolAnnualFuel + petrolMaintenance - (evAnnualFuel + evMaintenance);
  const co2SavedKg = Math.round(annualKm * 0.145);

  const formatINR = (n: number) => `₹${n.toLocaleString('en-IN')}`;

  return (
    <section id="showcase" className="bg-[#F4F5F7] text-[#0A0D12] bg-tech-grid-light">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-28">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-zinc-300/80">
          <div className="max-w-2xl">
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#3F6212] font-semibold">
              01 · Digital Product Showcase
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-tight text-[#0A0D12] leading-[1.06]">
              Engineered electric. Built for every terrain.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#525B68] leading-relaxed">
            One battle-tested AISI 4130 chromoly chassis tailored into three configurations—competition track, silent trail adventure, and heavy-duty estate utility.
          </p>
        </div>

        {/* Interactive Trim Selector */}
        <div className="mt-10">
          <div className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-zinc-200/80">
            {ATV_TRIMS.map((trim) => {
              const active = trim.id === selectedTrimId;
              return (
                <button
                  key={trim.id}
                  type="button"
                  onClick={() => setSelectedTrimId(trim.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0A0D12] text-white shadow-sm'
                      : 'text-[#3A424E] hover:text-[#0A0D12] hover:bg-white/60'
                  }`}
                >
                  {trim.name}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Trim Visual Card */}
            <div className="lg:col-span-7 relative rounded-3xl overflow-hidden bg-[#0A0D12] min-h-[320px] sm:min-h-[420px]">
              <img
                src={selectedTrim.image}
                alt={selectedTrim.name}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D12]/85 via-transparent to-transparent" />
              <div className="absolute top-5 left-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF2E] text-[#07090C] px-3 py-1 font-mono-spec text-[11px] font-semibold uppercase tracking-wider">
                  {selectedTrim.badge}
                </span>
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <span className="text-xs text-zinc-300 bg-black/50 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded-full">
                  Best for: {selectedTrim.bestFor}
                </span>
              </div>
            </div>

            {/* Trim Details Panel */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-zinc-200/90 flex flex-col justify-between shadow-sm">
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0A0D12]">
                  {selectedTrim.name}
                </h3>
                <p className="mt-2.5 text-sm text-[#525B68] leading-relaxed">
                  {selectedTrim.subtitle}
                </p>

                {/* Primary Spec Grid */}
                <div className="mt-6 grid grid-cols-2 gap-3.5">
                  {(selectedTrim.id === 'track'
                    ? [
                        { label: 'Peak Motor Torque', val: selectedTrim.torque },
                        { label: 'Torque at Wheel', val: '870 Nm' },
                        { label: 'Range / Charge', val: selectedTrim.range },
                        { label: 'Charging Time', val: selectedTrim.chargeTime },
                        { label: 'Battery Pack', val: selectedTrim.battery },
                        { label: 'Ground Clearance', val: selectedTrim.groundClearance },
                      ]
                    : [
                        { label: 'Peak Power', val: selectedTrim.peakPower },
                        { label: 'Max Torque', val: selectedTrim.torque },
                        { label: 'Range / Charge', val: selectedTrim.range },
                        { label: 'Top Speed', val: selectedTrim.topSpeed },
                        { label: 'Battery Pack', val: selectedTrim.battery },
                        { label: 'Ground Clearance', val: selectedTrim.groundClearance },
                      ]
                  ).map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl bg-[#F4F5F7] px-3.5 py-3 border border-zinc-200/70"
                    >
                      <div className="font-mono-spec text-[10px] uppercase tracking-wider text-[#525B68]">
                        {item.label}
                      </div>
                      <div className="font-display font-bold text-base text-[#0A0D12] mt-0.5">
                        {item.val}
                      </div>
                    </div>
                  ))}
                </div>

                {/* USPs */}
                <ul className="mt-6 space-y-2.5">
                  {selectedTrim.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[#242B35]">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#0A0D12] text-[#C8FF2E] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5" strokeWidth={3} />
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-zinc-200 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onRequestQuote(selectedTrim.name)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0A0D12] hover:bg-[#1E2530] text-white px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
                >
                  Request Demo / Quote
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAI(`Tell me detailed specs and pricing for ${selectedTrim.name}`)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-zinc-300 hover:border-[#0A0D12] text-[#0A0D12] px-4 py-3 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  Ask AI
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Engineering Anatomy Explorer */}
        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.2em] text-[#3F6212] font-semibold">
                Interactive Vehicle Anatomy
              </span>
              <h3 className="mt-1.5 font-display font-bold text-2xl sm:text-3xl text-[#0A0D12]">
                Inspect every electric subsystem
              </h3>
            </div>
            <p className="text-sm text-[#525B68]">
              Click any numbered marker on the Beetle 8.0 studio chassis to view specs.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Hotspot Image Canvas */}
            <div className="lg:col-span-8 relative rounded-3xl overflow-hidden bg-[#0D1116] border border-zinc-300/60 shadow-lg">
              <div className="relative aspect-[16/9] w-full">
                <img
                  src="/images/studio-anatomy.jpg"
                  alt="ESJEC Racing Beetle 8.0 electric ATV studio anatomy view"
                  className="w-full h-full object-cover object-center"
                />
                {ANATOMY_HOTSPOTS.map((spot) => {
                  const isActive = spot.id === activeHotspotId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.id)}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      aria-label={`Inspect ${spot.title}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full font-mono-spec text-xs font-bold flex items-center justify-center transition-all cursor-pointer z-10 ${
                        isActive
                          ? 'bg-[#C8FF2E] text-[#07090C] scale-110 shadow-[0_0_0_5px_rgba(200,255,46,0.28)]'
                          : 'hotspot-ring bg-[#07090C]/85 text-white border-2 border-[#C8FF2E] hover:scale-110'
                      }`}
                    >
                      {spot.index}
                    </button>
                  );
                })}
              </div>
              {/* Quick selector pills inside bottom of dark studio card */}
              <div className="px-4 py-3 bg-[#090C10] border-t border-white/10 flex gap-2 overflow-x-auto no-scrollbar">
                {ANATOMY_HOTSPOTS.map((spot) => {
                  const isActive = spot.id === activeHotspotId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.id)}
                      className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#C8FF2E] text-[#07090C]'
                          : 'text-zinc-400 hover:text-white bg-white/5'
                      }`}
                    >
                      {spot.index}. {spot.title.split(' ').slice(0, 2).join(' ')}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Subsystem Readout */}
            <div className="lg:col-span-4 rounded-3xl bg-[#0A0D12] text-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-spec text-[11px] uppercase tracking-[0.18em] text-[#C8FF2E]">
                    Node 0{activeHotspot.index} · {activeHotspot.subsystem}
                  </span>
                </div>
                <h4 className="mt-3 font-display font-bold text-2xl text-white">
                  {activeHotspot.title}
                </h4>
                <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                  {activeHotspot.summary}
                </p>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                  {activeHotspot.specs.map((s) => (
                    <div key={s.label} className="flex items-center justify-between text-sm">
                      <span className="text-zinc-400">{s.label}</span>
                      <span className="font-mono-spec font-semibold text-white">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenAI(activeHotspot.aiPrompt)}
                className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C8FF2E] hover:bg-[#D6FF5C] text-[#07090C] px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Ask AI About This System
              </button>
            </div>
          </div>
        </div>

        {/* Core USPs Row */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Leaf, title: 'Zero Tailpipe Emissions', desc: 'Clean electric drive safe for organic estates, eco-resorts, and indoor staging.' },
            { icon: Zap, title: 'Instant 100% Torque', desc: 'Peak low-RPM force from standstill climbs wet 42° slopes without clutch slip.' },
            { icon: Wrench, title: '60% Less Maintenance', desc: 'No oil changes, spark plugs, carburetors, or exhaust systems to service.' },
            { icon: ShieldCheck, title: 'IP67 Monsoon Sealed', desc: 'Engineered in coastal Mangaluru for heavy rain, mud, and water crossings.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl bg-white p-6 border border-zinc-200/80 shadow-xs"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0A0D12] text-[#C8FF2E] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h4 className="mt-4 font-display font-bold text-lg text-[#0A0D12]">{title}</h4>
              <p className="mt-1.5 text-sm text-[#525B68] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Tabbed Technical Specifications + Cost Savings Estimator */}
        <div className="mt-20 grid lg:grid-cols-12 gap-8 items-start">
          {/* Technical Matrix */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-zinc-200/90 overflow-hidden shadow-sm">
            <div className="p-6 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200">
              <div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0A0D12]">
                  Technical Specifications Matrix
                </h3>
                <p className="text-xs text-[#525B68] mt-1">
                  *Indicative production specifications based on Beetle 8.0 architecture.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SPEC_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSpecTabId(cat.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      cat.id === specTabId
                        ? 'bg-[#0A0D12] text-white'
                        : 'bg-zinc-100 text-[#525B68] hover:text-[#0A0D12]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="bg-[#F4F5F7] text-[11px] font-mono-spec uppercase tracking-wider text-[#525B68]">
                    <th className="py-3.5 px-6 font-semibold">Parameter</th>
                    <th className="py-3.5 px-4 font-semibold">Track</th>
                    <th className="py-3.5 px-4 font-semibold">X Trail</th>
                    <th className="py-3.5 px-4 font-semibold">Terra Agri</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/80 text-sm">
                  {activeSpecCat.rows.map((row) => (
                    <tr key={row.param} className="hover:bg-zinc-50/80 transition-colors">
                      <td className="py-3.5 px-6 font-medium text-[#0A0D12]">{row.param}</td>
                      <td className={`py-3.5 px-4 font-mono-spec text-xs sm:text-[13px] ${selectedTrimId === 'track' ? 'font-bold text-[#0A0D12] bg-[#C8FF2E]/20' : 'text-[#525B68]'}`}>
                        {row.track}
                      </td>
                      <td className={`py-3.5 px-4 font-mono-spec text-xs sm:text-[13px] ${selectedTrimId === 'recreation' ? 'font-bold text-[#0A0D12] bg-[#C8FF2E]/20' : 'text-[#525B68]'}`}>
                        {row.recreation}
                      </td>
                      <td className={`py-3.5 px-4 font-mono-spec text-xs sm:text-[13px] ${selectedTrimId === 'agri' ? 'font-bold text-[#0A0D12] bg-[#C8FF2E]/20' : 'text-[#525B68]'}`}>
                        {row.agri}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Running Cost Calculator */}
          <div className="lg:col-span-4 rounded-3xl bg-[#0A0D12] text-white p-6 sm:p-7">
            <div className="flex items-center gap-2 text-[#C8FF2E]">
              <Calculator className="w-4 h-4" />
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.18em]">
                Electric vs Petrol ROI
              </span>
            </div>
            <h3 className="mt-2 font-display font-bold text-xl">
              Annual Operating Savings
            </h3>
            <p className="mt-1.5 text-xs text-zinc-400">
              Slide your expected annual usage to estimate savings vs a 400cc petrol ATV.
            </p>

            <div className="mt-6">
              <div className="flex justify-between items-baseline mb-2">
                <span className="text-xs text-zinc-400">Annual Distance</span>
                <span className="font-mono-spec font-semibold text-base text-[#C8FF2E]">
                  {annualKm.toLocaleString('en-IN')} km / yr
                </span>
              </div>
              <input
                type="range"
                min={2000}
                max={25000}
                step={500}
                value={annualKm}
                onChange={(e) => setAnnualKm(Number(e.target.value))}
                className="w-full accent-[#C8FF2E] cursor-pointer"
                aria-label="Annual distance in kilometers"
              />
              <div className="flex justify-between text-[10px] font-mono-spec text-zinc-500 mt-1">
                <span>2,000 km</span>
                <span>25,000 km</span>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="font-mono-spec text-[10px] uppercase tracking-wider text-zinc-400">
                Estimated Yearly Savings
              </div>
              <div className="font-condensed font-bold text-4xl sm:text-5xl text-[#C8FF2E] mt-1 leading-none">
                {formatINR(annualSavings)}
              </div>
              <div className="mt-2 text-xs text-zinc-300">
                ~{co2SavedKg.toLocaleString('en-IN')} kg CO₂ tailpipe emissions avoided per year
              </div>
            </div>

            <div className="mt-5 space-y-2.5 text-xs">
              <div className="flex justify-between text-zinc-300">
                <span>ESJEC Electric (Power + Care)</span>
                <span className="font-mono-spec text-white font-semibold">
                  {formatINR(evAnnualFuel + evMaintenance)}
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#C8FF2E] rounded-full transition-all"
                  style={{
                    width: `${Math.max(12, Math.round(((evAnnualFuel + evMaintenance) / (petrolAnnualFuel + petrolMaintenance)) * 100))}%`,
                  }}
                />
              </div>
              <div className="flex justify-between text-zinc-400 pt-1">
                <span>400cc Petrol (Fuel + Oil + Service)</span>
                <span className="font-mono-spec text-zinc-300">
                  {formatINR(petrolAnnualFuel + petrolMaintenance)}
                </span>
              </div>
              <div className="h-2 rounded-full bg-zinc-700" />
            </div>

            <button
              type="button"
              onClick={() => onOpenAI(`What is the pricing & running cost vs petrol for ${annualKm} km per year?`)}
              className="mt-6 w-full rounded-full border border-white/20 hover:border-[#C8FF2E] text-white py-2.5 text-xs font-semibold transition-colors cursor-pointer"
            >
              Get full fleet ROI breakdown in AI Chat
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
