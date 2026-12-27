import { checkEmail } from '../data/checkEmail';
import { sendToTeam } from '../data/sendToTeam';
import { useState } from 'react';
import {
  Trophy,
  Target,
  Compass,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Globe,
  
  
  ArrowUpRight,
  X,
  CheckCircle2,
} from 'lucide-react';
import {
  BRAND_INFO,
  ACHIEVEMENTS,
  DEV_UPDATES,
  type DevUpdate,
} from '../data/platformData';

export function BrandSection() {
  const [selectedUpdate, setSelectedUpdate] = useState<DevUpdate | null>(null);
  const [newsEmail, setNewsEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    const emailProblem = checkEmail(newsEmail);
    if (emailProblem) {
      alert(emailProblem);
      return;
    }
    const ok = await sendToTeam('Website: new updates subscriber', { email: newsEmail.trim() });
    if (!ok) {
      alert(`We could not sign you up. Please email ${'team.esjecracing@sjec.ac.in'} directly.`);
      return;
    }
    setSubscribed(true);
    setNewsEmail('');
  };

  return (
    <section id="brand" className="bg-[#0B0E14] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-28">
        {/* Vision / Mission / Workshop Story */}
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#C8FF2E] font-semibold">
              05 · Digital Brand Presence & Heritage
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-tight leading-[1.06]">
              Forged in Mangaluru. Proven nationwide.
            </h2>
            <p className="mt-5 text-sm sm:text-base text-zinc-300 leading-relaxed">
              Founded in <strong className="text-white">{BRAND_INFO.founded}</strong> under the{' '}
              <strong className="text-white">{BRAND_INFO.club}</strong> at{' '}
              <strong className="text-white">{BRAND_INFO.institution}</strong>, {BRAND_INFO.teamFull} unites mechanical, electrical, electronics, and software engineers to design custom electric off-road vehicles from raw chromoly tubing to embedded BMS firmware.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#11161F] border border-white/10 p-5">
                <div className="w-9 h-9 rounded-lg bg-[#C8FF2E]/15 text-[#C8FF2E] flex items-center justify-center">
                  <Target className="w-4 h-4" />
                </div>
                <h3 className="mt-3 font-display font-bold text-lg text-white">Our Vision</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  Accelerate India’s transition to zero-emission off-road and rural utility mobility through resilient, accessible electric engineering.
                </p>
              </div>
              <div className="rounded-2xl bg-[#11161F] border border-white/10 p-5">
                <div className="w-9 h-9 rounded-lg bg-[#C8FF2E]/15 text-[#C8FF2E] flex items-center justify-center">
                  <Compass className="w-4 h-4" />
                </div>
                <h3 className="mt-3 font-display font-bold text-lg text-white">Our Mission</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  Combine championship-validated EV hardware with intelligent AI-driven customer support for racers, trail riders, and rescue teams.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden border border-white/12 bg-[#07090C] aspect-square">
              <img
                src="/images/team-workshop.jpg"
                alt="Team eSJEC Racing members building a buggy frame in the workshop"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { val: '2019', lbl: 'Established' },
                { val: '2×', lbl: 'Overall Champs' },
                { val: 'AIR 12', lbl: 'eBAJA 2024' },
              ].map((kpi) => (
                <div
                  key={kpi.lbl}
                  className="rounded-2xl bg-[#11161F] border border-white/10 px-4 py-3 text-center"
                >
                  <div className="font-condensed font-bold text-2xl sm:text-3xl text-[#C8FF2E] leading-none">
                    {kpi.val}
                  </div>
                  <div className="font-mono-spec text-[10px] uppercase tracking-wider text-zinc-400 mt-1">
                    {kpi.lbl}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Championship Achievements Timeline */}
        <div className="mt-20">
          <div className="flex items-center gap-2 mb-6">
            <Trophy className="w-4 h-4 text-[#C8FF2E]" />
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Championship Milestones
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={`${ach.year}-${ach.title}`}
                className={`rounded-2xl p-6 border transition-colors ${
                  ach.highlight
                    ? 'bg-[#C8FF2E]/[0.08] border-[#C8FF2E]/40'
                    : 'bg-[#11161F] border-white/10'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-condensed font-bold text-3xl text-[#C8FF2E] leading-none">
                    {ach.year}
                  </span>
                  <span className="font-mono-spec text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-zinc-200">
                    {ach.result}
                  </span>
                </div>
                <h4 className="mt-3 font-display font-bold text-lg text-white">{ach.title}</h4>
                <div className="text-xs font-mono-spec text-zinc-400 mt-0.5">
                  {ach.event} · {ach.location}
                </div>
                <p className="mt-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {ach.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Product Development Updates */}
        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.2em] text-[#C8FF2E]">
                Engineering Dispatches
              </span>
              <h3 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-white">
                Product Development Updates
              </h3>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {DEV_UPDATES.map((upd) => (
              <button
                key={upd.id}
                type="button"
                onClick={() => setSelectedUpdate(upd)}
                className="group text-left rounded-3xl overflow-hidden bg-[#11161F] border border-white/10 hover:border-[#C8FF2E]/50 transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#07090C]">
                  <img
                    src={upd.image}
                    alt={upd.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono-spec text-zinc-400">
                      <span className="text-[#C8FF2E]">{upd.tag}</span>
                      <span>
                        {upd.date} · {upd.readTime}
                      </span>
                    </div>
                    <h4 className="mt-2.5 font-display font-bold text-lg text-white group-hover:text-[#C8FF2E] transition-colors leading-snug">
                      {upd.title}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {upd.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-white group-hover:text-[#C8FF2E]">
                    Read dispatch
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Contact & Newsletter Connectivity */}
        <div className="mt-20 grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-3xl bg-[#11161F] border border-white/10 p-6 sm:p-8">
            <h3 className="font-display font-bold text-2xl text-white">
              Connect With ESJEC Racing
            </h3>
            <p className="mt-1.5 text-sm text-zinc-400">
              Reach our engineering pit crew, partnership desk, or demo team directly.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-5 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C8FF2E] mt-1 shrink-0" />
                <div>
                  <div className="font-mono-spec text-[10px] uppercase tracking-wider text-zinc-400">
                    Official Email
                  </div>
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="text-white hover:text-[#C8FF2E] transition-colors font-medium break-all"
                  >
                    {BRAND_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C8FF2E] mt-1 shrink-0" />
                <div>
                  <div className="font-mono-spec text-[10px] uppercase tracking-wider text-zinc-400">
                    Workshop Hours
                  </div>
                  <div className="text-zinc-200">{BRAND_INFO.hours}</div>
                </div>
              </div>
              <div className="sm:col-span-2 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C8FF2E] mt-1 shrink-0" />
                <div>
                  <div className="font-mono-spec text-[10px] uppercase tracking-wider text-zinc-400">
                    Location
                  </div>
                  <div className="text-zinc-200">{BRAND_INFO.address}</div>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
              {[
                { icon: Instagram, label: BRAND_INFO.instagram, href: 'https://www.instagram.com/team_esjec_racing' },
                { icon: Globe, label: 'Team Website', href: 'https://esjecracing.netlify.app/' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/5 hover:bg-[#C8FF2E] hover:text-[#07090C] border border-white/15 px-4 py-2 text-xs font-medium transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-[#C8FF2E] text-[#07090C] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.2em] font-semibold">
                Launch & Track Updates
              </span>
              <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl leading-tight">
                Follow Beetle 8.0 from CAD to dirt track.
              </h3>
              <p className="mt-2 text-sm text-[#1F2D06]">
                Get seasonal competition dispatches, demo day invites in Mangaluru, and EV engineering notes.
              </p>
            </div>

            {subscribed ? (
              <div className="mt-6 rounded-2xl bg-[#07090C] text-white px-4 py-3.5 flex items-center gap-2.5 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#C8FF2E] shrink-0" />
                Subscribed! You’ll receive our next engineering dispatch.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-6 flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  required
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 rounded-full bg-[#07090C]/10 border border-[#07090C]/25 px-4 py-3 text-sm text-[#07090C] placeholder:text-[#07090C]/60 focus:outline-none focus:border-[#07090C]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#07090C] hover:bg-[#1D2430] text-white px-6 py-3 text-sm font-semibold transition-colors cursor-pointer shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Article Modal */}
      {selectedUpdate && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedUpdate(null)}
        >
          <div
            className="bg-[#0F1319] border border-white/15 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#07090C]">
              <img
                src={selectedUpdate.image}
                alt={selectedUpdate.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedUpdate(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/70 text-white hover:bg-[#C8FF2E] hover:text-[#07090C] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close update"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <div className="font-mono-spec text-xs text-[#C8FF2E]">
                {selectedUpdate.tag} · {selectedUpdate.date} · {selectedUpdate.readTime}
              </div>
              <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-white">
                {selectedUpdate.title}
              </h3>
              <div className="mt-5 space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                {selectedUpdate.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
