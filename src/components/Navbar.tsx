import { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Zap } from 'lucide-react';

interface NavbarProps {
  onOpenAI: (prompt?: string) => void;
}

const NAV_LINKS = [
  { label: 'Showcase', href: '#showcase' },
  { label: 'Applications', href: '#applications' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Support', href: '#support' },
  { label: 'About', href: '#brand' },
];

export function Navbar({ onOpenAI }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#07090C]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#07090C]/85 via-[#07090C]/40 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <a href="#top" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-8 h-8 rounded bg-[#C8FF2E] text-[#07090C] flex items-center justify-center transition-transform group-hover:scale-105">
            <Zap className="w-4 h-4 fill-[#07090C]" strokeWidth={2.2} />
          </span>
          <div className="leading-none">
            <span className="font-display font-bold tracking-tight text-lg text-white">
              ESJEC<span className="text-[#C8FF2E]">.</span>
            </span>
            <span className="block font-mono-spec text-[10px] tracking-[0.22em] text-zinc-400 uppercase">
              Racing
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-300 hover:text-white transition-colors tracking-tight"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenAI()}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#C8FF2E] hover:bg-[#D6FF5C] text-[#07090C] px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#07090C] animate-pulse" />
            <Sparkles className="w-3.5 h-3.5" />
            Ask ESJEC AI
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0A0D12] border-b border-white/10 px-5 py-5 space-y-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-base font-medium text-zinc-200 hover:text-[#C8FF2E] border-b border-white/5 last:border-0"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAI();
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#C8FF2E] text-[#07090C] px-4 py-3 text-sm font-semibold cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            Launch 24/7 AI Assistant
          </button>
        </div>
      )}
    </header>
  );
}
