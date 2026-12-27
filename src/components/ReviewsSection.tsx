import { sendToTeam, type SendStatus } from '../data/sendToTeam';
import { useEffect, useMemo, useState } from 'react';
import { Star, MessageSquarePlus, CheckCircle2 } from 'lucide-react';
import {
  INITIAL_REVIEWS,
  type CustomerReview,
} from '../data/platformData';

const STORAGE_KEY = 'esjec_racing_reviews_v2';

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/;

const DOMAIN_TYPOS: Record<string, string> = {
  'gmial.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmail.con': 'gmail.com',
  'gamil.com': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahoo.con': 'yahoo.com',
  'hotmial.com': 'hotmail.com',
  'outlok.com': 'outlook.com',
};

function checkEmail(value: string): string {
  const email = value.trim();
  if (!EMAIL_PATTERN.test(email) || email.includes('..')) {
    return 'Please enter a valid email, for example name@gmail.com';
  }
  const domain = email.split('@')[1].toLowerCase();
  if (DOMAIN_TYPOS[domain]) return `Did you mean @${DOMAIN_TYPOS[domain]}?`;
  return '';
}

export function ReviewsSection() {
  const [reviews, setReviews] = useState<CustomerReview[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_REVIEWS;
  });

  const [submitted, setSubmitted] = useState(false);

  // Feedback form fields
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [sendStatus, setSendStatus] = useState<SendStatus>('idle');
  const [rating, setRating] = useState(5);
  const [category, setCategory] = useState<CustomerReview['category']>('Performance');
  const [useCase, setUseCase] = useState<CustomerReview['useCase']>('Off-Road');
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // ignore storage errors
    }
  }, [reviews]);

  const stats = useMemo(() => {
    const count = reviews.length;
    const avg = count > 0 ? reviews.reduce((acc, r) => acc + r.rating, 0) / count : 0;
    const dist = [5, 4, 3, 2, 1].map((s) => {
      const c = reviews.filter((r) => r.rating === s).length;
      return { stars: s, count: c, pct: count ? Math.round((c / count) * 100) : 0 };
    });
    return { count, avg, dist };
  }, [reviews]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;
    const problem = checkEmail(email);
    setEmailError(problem);
    if (problem) return;

    const newRev: CustomerReview = {
      id: `rev-${Date.now()}`,
      author: author.trim(),
      email: email.trim(),
      role: `${useCase} Community Member`,
      location: location.trim() || 'India',
      rating,
      category,
      useCase,
      title: title.trim() || `${category} feedback for ESJEC Racing`,
      comment: comment.trim(),
      date: new Date().toISOString().slice(0, 10),
      verified: false,
    };

    setReviews((prev) => [newRev, ...prev]);
    setSendStatus('sending');
    sendToTeam(`Website feedback: ${newRev.title}`, {
      name: newRev.author,
      email: email.trim(),
      city: newRev.location,
      rating: `${newRev.rating} / 5`,
      topic: newRev.category,
      use_case: newRev.useCase,
      message: newRev.comment,
    }).then((ok) => setSendStatus(ok ? 'sent' : 'failed'));
    setAuthor('');
    setLocation('');
    setEmail('');
    setRating(5);
    setTitle('');
    setComment('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 15000);
  };

  return (
    <section id="reviews" className="bg-[#F4F5F7] text-[#0A0D12]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-28">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-zinc-300/80">
          <div className="max-w-2xl">
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#3F6212] font-semibold">
              03 · Customer Feedback & Reviews
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-tight leading-[1.06]">
              Voices shaping our next electric build.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#525B68] leading-relaxed">
            Every review, feature suggestion, and trail report feeds straight into our Beetle engineering backlog—turning customer expectations into measurable upgrades.
          </p>
        </div>

        {/* Analytics Row */}
        <div className="mt-10 grid lg:grid-cols-12 gap-6">
          {/* Aggregate Rating */}
          {reviews.length > 0 && (
          <div className="lg:col-span-12 bg-white rounded-3xl p-6 sm:p-8 border border-zinc-200/90 shadow-xs">
            <div className="flex items-end gap-4">
              <div className="font-condensed font-bold text-6xl leading-none text-[#0A0D12]">
                {stats.avg.toFixed(1)}
              </div>
              <div className="pb-1.5">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`w-4 h-4 ${
                        n <= Math.round(stats.avg)
                          ? 'fill-[#0A0D12] text-[#0A0D12]'
                          : 'text-zinc-300'
                      }`}
                    />
                  ))}
                </div>
                <div className="font-mono-spec text-[11px] text-[#525B68] mt-1">
                  Based on {stats.count} community reviews
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              {stats.dist.map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-8 font-mono-spec text-[#525B68]">{row.stars} ★</span>
                  <div className="flex-1 h-2 rounded-full bg-zinc-200 overflow-hidden">
                    <div
                      className="h-full bg-[#0A0D12] rounded-full transition-all duration-500"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <span className="w-9 text-right font-mono-spec text-[#525B68]">{row.pct}%</span>
                </div>
              ))}
            </div>
          </div>
          )}
        </div>

        {/* Reviews Grid + Feedback Form */}
        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
          {/* Review Feed */}
          {reviews.length > 0 && (
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-4">
              {reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="bg-white rounded-2xl p-6 border border-zinc-200/90 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-4 h-4 ${
                            n <= rev.rating
                              ? 'fill-[#0A0D12] text-[#0A0D12]'
                              : 'text-zinc-300'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F4F5F7] border border-zinc-200 font-mono-spec text-[10px] uppercase tracking-wider text-[#3A424E]">
                        {rev.category}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#C8FF2E]/35 font-mono-spec text-[10px] uppercase tracking-wider text-[#1F3106]">
                        {rev.useCase}
                      </span>
                    </div>
                  </div>

                  <h4 className="mt-3 font-display font-bold text-lg text-[#0A0D12]">
                    {rev.title}
                  </h4>
                  <p className="mt-2 text-sm text-[#404854] leading-relaxed">{rev.comment}</p>

                  <div className="mt-4 pt-4 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-2 text-xs text-[#525B68]">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#0A0D12]">{rev.author}</span>
                      <span>·</span>
                      <span>{rev.role}</span>
                      <span>·</span>
                      <span>{rev.location}</span>
                    </div>
                    <span className="font-mono-spec text-[11px]">{rev.date}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
          )}

          {/* Interactive Feedback Form */}
          <div className={`${reviews.length > 0 ? 'lg:col-span-5' : 'lg:col-span-12'} bg-white rounded-3xl p-6 sm:p-8 border border-zinc-200/90 shadow-sm lg:sticky lg:top-24`}>
            <div className="flex items-center gap-2 text-[#0A0D12]">
              <MessageSquarePlus className="w-5 h-5" />
              <h3 className="font-display font-bold text-xl">Share Feedback or Review</h3>
            </div>
            <p className="mt-1.5 text-xs text-[#525B68]">
              Your submission immediately appears in the feed and is emailed to our team through FormSubmit.
            </p>

            {submitted && (
              <div className="mt-4 rounded-xl bg-[#ECFCCB] border border-[#BEF264] px-4 py-3 flex items-center gap-2.5 text-xs font-medium text-[#1A2E05]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {sendStatus === 'sending' && 'Sending your feedback to the team...'}
                {sendStatus === 'sent' && 'Thank you! Your feedback was sent to the team.'}
                {sendStatus === 'failed' && `We could not send this to the team. Please email ${'team.esjecracing@sjec.ac.in'} directly.`}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* Star Rating Picker */}
              <div>
                <label className="block text-xs font-semibold text-[#0A0D12] mb-1.5">
                  Overall Rating
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      aria-label={`Rate ${n} stars`}
                      className="p-1 cursor-pointer hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          n <= rating
                            ? 'fill-[#0A0D12] text-[#0A0D12]'
                            : 'text-zinc-300 hover:text-zinc-400'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 font-mono-spec text-xs text-[#525B68]">{rating} / 5</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="rev-author" className="block text-xs font-semibold text-[#0A0D12] mb-1">
                    Your Name *
                  </label>
                  <input
                    id="rev-author"
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. Suresh Bhat"
                    className="w-full rounded-xl border border-zinc-300 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0A0D12] focus:outline-none focus:border-[#0A0D12]"
                  />
                </div>
                <div>
                  <label htmlFor="rev-location" className="block text-xs font-semibold text-[#0A0D12] mb-1">
                    City / State
                  </label>
                  <input
                    id="rev-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Mangaluru, KA"
                    className="w-full rounded-xl border border-zinc-300 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0A0D12] focus:outline-none focus:border-[#0A0D12]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="rev-email" className="block text-xs font-semibold text-[#0A0D12] mb-1">
                  Email *
                </label>
                <input
                  id="rev-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailError('');
                  }}
                  placeholder="e.g. name@gmail.com"
                  className="w-full rounded-xl border border-zinc-300 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0A0D12] focus:outline-none focus:border-[#0A0D12]"
                />
                {emailError && <p className="mt-1 text-xs text-red-600">{emailError}</p>}
                <p className="mt-1 text-[11px] text-[#525B68]">Your email is not shown with your review.</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="rev-cat" className="block text-xs font-semibold text-[#0A0D12] mb-1">
                    Feedback Topic
                  </label>
                  <select
                    id="rev-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as CustomerReview['category'])}
                    className="w-full rounded-xl border border-zinc-300 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0A0D12] focus:outline-none focus:border-[#0A0D12]"
                  >
                    <option value="Performance">Performance</option>
                    <option value="Reliability">Reliability</option>
                    <option value="Utility">Utility</option>
                    <option value="Support">Support</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="rev-use" className="block text-xs font-semibold text-[#0A0D12] mb-1">
                    Primary Use Case
                  </label>
                  <select
                    id="rev-use"
                    value={useCase}
                    onChange={(e) => setUseCase(e.target.value as CustomerReview['useCase'])}
                    className="w-full rounded-xl border border-zinc-300 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0A0D12] focus:outline-none focus:border-[#0A0D12]"
                  >
                    <option value="Off-Road">Off-Road</option>
                    <option value="Recreation">Recreation</option>
                    <option value="Agriculture">Agriculture</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="rev-title" className="block text-xs font-semibold text-[#0A0D12] mb-1">
                  Headline
                </label>
                <input
                  id="rev-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Short summary or improvement idea"
                  className="w-full rounded-xl border border-zinc-300 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0A0D12] focus:outline-none focus:border-[#0A0D12]"
                />
              </div>

              <div>
                <label htmlFor="rev-comment" className="block text-xs font-semibold text-[#0A0D12] mb-1">
                  Detailed Feedback / Suggestion *
                </label>
                <textarea
                  id="rev-comment"
                  required
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us what works great or what accessory/feature (e.g. battery swap, cargo rack, skid plate, mobile logbook) would help you most."
                  className="w-full rounded-xl border border-zinc-300 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0A0D12] focus:outline-none focus:border-[#0A0D12] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#0A0D12] hover:bg-[#1D2430] text-white py-3 text-sm font-semibold transition-colors cursor-pointer"
              >
                Submit Feedback
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
