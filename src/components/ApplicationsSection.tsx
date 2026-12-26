import { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { APPLICATIONS, type ApplicationCase } from '../data/platformData';

interface ApplicationsSectionProps {
  onOpenAI: (prompt?: string) => void;
  onRequestQuote: (subject: string) => void;
}

export function ApplicationsSection({ onOpenAI, onRequestQuote }: ApplicationsSectionProps) {
  const [activeId, setActiveId] = useState<ApplicationCase['id']>('offroad');
  const active = APPLICATIONS.find((a) => a.id === activeId) ?? APPLICATIONS[0];

  return (
    <section id="applications" className="bg-[#07090C] text-white bg-tech-grid-dark">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#C8FF2E] font-semibold">
              02 · Real-World Applications
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-tight leading-[1.06]">
              From endurance pits to coffee estates.
            </h2>
          </div>

          {/* Domain Tabs */}
          <div className="inline-flex flex-wrap gap-2 p-1.5 rounded-full bg-white/5 border border-white/10">
            {APPLICATIONS.map((app) => {
              const isSelected = app.id === activeId;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setActiveId(app.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#C8FF2E] text-[#07090C]'
                      : 'text-zinc-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {app.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Showcase Panel */}
        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-white/10 bg-[#0F1319] aspect-[16/10]">
            <img
              src={active.image}
              alt={active.imageAlt}
              className="w-full h-full object-cover object-center transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07090C]/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 grid grid-cols-3 gap-3">
              {active.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl bg-[#07090C]/75 backdrop-blur-md border border-white/15 px-3.5 py-3"
                >
                  <div className="font-condensed font-bold text-xl sm:text-2xl text-[#C8FF2E] leading-none">
                    {m.value}
                  </div>
                  <div className="font-mono-spec text-[10px] uppercase tracking-wider text-zinc-300 mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                Use Case · {active.label}
              </span>
              <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-white leading-tight">
                {active.headline}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                {active.description}
              </p>
            </div>

            <div className="space-y-3 pt-2 border-t border-white/10">
              {active.benefits.map((b) => (
                <div key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#C8FF2E] shrink-0 mt-1" />
                  <span className="text-sm text-zinc-200 leading-relaxed">{b}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onRequestQuote(`${active.label} Demo Inquiry`)}
                className="inline-flex items-center gap-2 rounded-full bg-[#C8FF2E] hover:bg-[#D6FF5C] text-[#07090C] px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
              >
                Explore This Setup
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenAI(active.aiPrompt)}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-[#C8FF2E] text-white px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#C8FF2E]" />
                Ask AI Use-Case Advisor
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
