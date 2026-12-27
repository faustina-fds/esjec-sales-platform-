import { checkEmail } from '../data/checkEmail';
import { sendToTeam, type SendStatus } from '../data/sendToTeam';
import { useEffect, useState } from 'react';
import {
  ChevronDown,
  CheckSquare,
  Square,
  Sparkles,
  Wrench,
  LifeBuoy,
  CheckCircle2,
  Send,
  Clock,
} from 'lucide-react';
import {
  MAINTENANCE_TASKS,
  TROUBLESHOOT_ITEMS,
  INITIAL_TICKETS,
  SUPPORT_TEAMS,
  type ServiceTicket,
} from '../data/platformData';

const TICKETS_KEY = 'esjec_racing_tickets_v1';

export interface PrefillRequest {
  team: string;
  subject: string;
  description: string;
  stamp: number;
}

interface SupportSectionProps {
  onOpenAI: (prompt?: string) => void;
  prefill: PrefillRequest | null;
}

export function SupportSection({ onOpenAI, prefill }: SupportSectionProps) {
  const [checkedTasks, setCheckedTasks] = useState<string[]>(['m1']);
  const [openFaqId, setOpenFaqId] = useState<string>('t1');

  const [tickets, setTickets] = useState<ServiceTicket[]>(() => {
    try {
      const saved = localStorage.getItem(TICKETS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return INITIAL_TICKETS;
  });

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleModel, setVehicleModel] = useState('Beetle 8.0');
  const [supportTeam, setSupportTeam] = useState(SUPPORT_TEAMS[0]);
  const [priority, setPriority] = useState<ServiceTicket['priority']>('Standard');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [lastTicketId, setLastTicketId] = useState<string | null>(null);
  const [sendStatus, setSendStatus] = useState<SendStatus>('idle');

  useEffect(() => {
    if (prefill) {
      setSupportTeam(SUPPORT_TEAMS.includes(prefill.team) ? prefill.team : SUPPORT_TEAMS[0]);
      setSubject(prefill.subject);
      setDescription(prefill.description);
      const el = document.getElementById('service-request-form');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [prefill]);

  useEffect(() => {
    try {
      localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
    } catch {
      // ignore
    }
  }, [tickets]);

  const toggleTask = (id: string) => {
    setCheckedTasks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !email.trim() || !description.trim()) return;
    const emailProblem = checkEmail(email);
    if (emailProblem) {
      alert(emailProblem);
      return;
    }

    const ticketId = `ESJ-2026-${Math.floor(1000 + Math.random() * 8999)}`;
    const newTicket: ServiceTicket = {
      id: ticketId,
      createdAt: new Date().toLocaleString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim() || '—',
      vehicleModel,
      supportTeam,
      priority,
      subject: subject.trim() || `${vehicleModel} service inquiry`,
      description: description.trim(),
      status: 'Received',
    };

    setTickets((prev) => [newTicket, ...prev]);
    setSendStatus('sending');
    sendToTeam(`Service request ${newTicket.id}: ${newTicket.subject}`, {
      name: newTicket.customerName,
      email: newTicket.email,
      phone: newTicket.phone,
      vehicle: newTicket.vehicleModel,
      support_team: newTicket.supportTeam,
      priority: newTicket.priority,
      message: newTicket.description,
    }).then((ok) => setSendStatus(ok ? 'sent' : 'failed'));
    setLastTicketId(ticketId);
    setCustomerName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setDescription('');
    setPriority('Standard');
  };

  return (
    <section id="support" className="bg-[#07090C] text-white bg-tech-grid-dark">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-28">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div className="max-w-2xl">
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#C8FF2E] font-semibold">
              04 · Customer Support & Service Assistance
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-tight leading-[1.06]">
              Keep running at peak voltage.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-zinc-400 leading-relaxed">
            Interactive maintenance schedules, rapid fault troubleshooting, and direct ticket routing to our specialized EV engineering sub-teams.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Maintenance Checklist + Troubleshooting */}
          <div className="lg:col-span-6 space-y-10">
            {/* Interactive Maintenance Checklist */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-[#C8FF2E]" />
                  <h3 className="font-display font-bold text-xl">
                    Preventive Maintenance Checklist
                  </h3>
                </div>
                <span className="font-mono-spec text-xs text-zinc-400">
                  {checkedTasks.length}/{MAINTENANCE_TASKS.length} checked
                </span>
              </div>

              <div className="space-y-2.5">
                {MAINTENANCE_TASKS.map((task) => {
                  const done = checkedTasks.includes(task.id);
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer flex items-start gap-3.5 ${
                        done
                          ? 'bg-[#C8FF2E]/10 border-[#C8FF2E]/40'
                          : 'bg-[#0F1319] border-white/10 hover:border-white/25'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {done ? (
                          <CheckSquare className="w-5 h-5 text-[#C8FF2E]" />
                        ) : (
                          <Square className="w-5 h-5 text-zinc-500" />
                        )}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`text-sm font-semibold ${
                              done ? 'text-white' : 'text-zinc-200'
                            }`}
                          >
                            {task.title}
                          </span>
                          <span className="font-mono-spec text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-zinc-300">
                            {task.interval} · {task.estimatedTime}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                          {task.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Troubleshooting Accordion */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <LifeBuoy className="w-4 h-4 text-[#C8FF2E]" />
                <h3 className="font-display font-bold text-xl">
                  Quick Troubleshooting Guide
                </h3>
              </div>

              <div className="space-y-3">
                {TROUBLESHOOT_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-[#0F1319] border border-white/10 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono-spec text-[10px] uppercase tracking-wider text-zinc-400">
                              {item.subsystem}
                            </span>
                            <span
                              className={`font-mono-spec text-[9px] uppercase px-2 py-0.5 rounded-full ${
                                item.severity === 'High'
                                  ? 'bg-amber-500/20 text-amber-300'
                                  : 'bg-white/10 text-zinc-300'
                              }`}
                            >
                              {item.severity} Priority
                            </span>
                          </div>
                          <div className="text-sm font-semibold text-white">
                            {item.symptom}
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-[#C8FF2E]' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 border-t border-white/10 space-y-3">
                          <ol className="space-y-2 list-decimal list-inside text-xs sm:text-sm text-zinc-300 leading-relaxed">
                            {item.steps.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ol>
                          <div className="pt-2 flex flex-wrap gap-2.5">
                            <button
                              type="button"
                              onClick={() => onOpenAI(`Troubleshoot: ${item.symptom}`)}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF2E] text-[#07090C] px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                              Ask AI Copilot
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setSupportTeam(item.escalateTeam);
                                setSubject(item.symptom);
                                setDescription(
                                  `Followed checklist for "${item.symptom}" and still need team assistance.`
                                );
                                document
                                  .getElementById('service-request-form')
                                  ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 hover:border-white text-white px-3.5 py-1.5 text-xs font-medium cursor-pointer"
                            >
                              Route to {item.escalateTeam.split(' ')[0]} Team
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Service Request Form + Ticket Tracker */}
          <div className="lg:col-span-6 space-y-6">
            <div
              id="service-request-form"
              className="rounded-3xl bg-[#0F1319] border border-white/12 p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono-spec text-[11px] uppercase tracking-[0.18em] text-[#C8FF2E]">
                    Direct Team Routing
                  </span>
                  <h3 className="mt-1 font-display font-bold text-2xl text-white">
                    Submit a Service or Inquiry Request
                  </h3>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 text-xs text-zinc-400">
                  <Clock className="w-3.5 h-3.5 text-[#C8FF2E]" />
                  <span>Avg SLA &lt; 24h</span>
                </div>
              </div>

              {lastTicketId && (
                <div className="mt-5 rounded-2xl bg-[#C8FF2E]/12 border border-[#C8FF2E]/40 p-4 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C8FF2E] shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <div className="font-semibold text-white">
                      Service Ticket Created ·{' '}
                      <span className="font-mono-spec text-[#C8FF2E]">{lastTicketId}</span>
                    </div>
                    <p className="text-xs text-zinc-300 mt-0.5">
                      {sendStatus === 'sending' && 'Sending your request to the team...'}
                      {sendStatus === 'sent' && 'Your request was emailed to the ESJEC Racing team.'}
                      {sendStatus === 'failed' && `We could not send this to the team. Please email ${'team.esjecracing@sjec.ac.in'} directly.`}
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="sup-name" className="block text-xs font-medium text-zinc-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      id="sup-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-[#07090C] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#C8FF2E]"
                    />
                  </div>
                  <div>
                    <label htmlFor="sup-email" className="block text-xs font-medium text-zinc-300 mb-1">
                      Email Address *
                    </label>
                    <input
                      id="sup-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl bg-[#07090C] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#C8FF2E]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="sup-phone" className="block text-xs font-medium text-zinc-300 mb-1">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="sup-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl bg-[#07090C] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#C8FF2E]"
                    />
                  </div>
                  <div>
                    <label htmlFor="sup-model" className="block text-xs font-medium text-zinc-300 mb-1">
                      ATV Configuration
                    </label>
                    <select
                      id="sup-model"
                      value={vehicleModel}
                      onChange={(e) => setVehicleModel(e.target.value)}
                      className="w-full rounded-xl bg-[#07090C] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#C8FF2E]"
                    >
                      <option value="Beetle 8.0">Beetle 8.0</option>
                      <option value="STAG">STAG</option>
                      <option value="RHYNO">RHYNO</option>
                      <option value="Custom Fleet / Demo">Custom Fleet / Demo</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="sup-team" className="block text-xs font-medium text-zinc-300 mb-1">
                      Route to Support Team
                    </label>
                    <select
                      id="sup-team"
                      value={supportTeam}
                      onChange={(e) => setSupportTeam(e.target.value)}
                      className="w-full rounded-xl bg-[#07090C] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#C8FF2E]"
                    >
                      {SUPPORT_TEAMS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="sup-priority" className="block text-xs font-medium text-zinc-300 mb-1">
                      Priority Level
                    </label>
                    <select
                      id="sup-priority"
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as ServiceTicket['priority'])}
                      className="w-full rounded-xl bg-[#07090C] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#C8FF2E]"
                    >
                      <option value="Standard">Standard (24h response)</option>
                      <option value="Urgent">Urgent (8h response)</option>
                      <option value="Critical">Critical (Safety / Immobilized)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="sup-subject" className="block text-xs font-medium text-zinc-300 mb-1">
                    Request Subject
                  </label>
                  <input
                    id="sup-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Demo request or BMS warning check"
                    className="w-full rounded-xl bg-[#07090C] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#C8FF2E]"
                  />
                </div>

                <div>
                  <label htmlFor="sup-desc" className="block text-xs font-medium text-zinc-300 mb-1">
                    Describe Your Issue or Requirement *
                  </label>
                  <textarea
                    id="sup-desc"
                    required
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Include any dashboard fault code, terrain context, or preferred demo dates..."
                    className="w-full rounded-xl bg-[#07090C] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#C8FF2E] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C8FF2E] hover:bg-[#D6FF5C] text-[#07090C] py-3.5 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Submit Service Request
                </button>
              </form>
            </div>

            {/* Recent Tickets Tracker */}
            <div className="rounded-2xl bg-[#0F1319] border border-white/10 p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-display font-bold text-base text-white">
                  Recent Support Tickets
                </h4>
                <span className="font-mono-spec text-[11px] text-zinc-400">
                  {tickets.length} tracked
                </span>
              </div>
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {tickets.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-xl bg-[#07090C] border border-white/10 p-3.5 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-spec font-semibold text-[#C8FF2E]">{t.id}</span>
                      <span className="px-2 py-0.5 rounded-full bg-white/10 text-zinc-200 font-mono-spec text-[10px]">
                        {t.status} · {t.priority}
                      </span>
                    </div>
                    <div className="mt-1.5 font-semibold text-white">{t.subject}</div>
                    <div className="mt-1 text-zinc-400">
                      {t.supportTeam} · {t.vehicleModel} · {t.createdAt}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
