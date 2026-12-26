import { Zap } from 'lucide-react';
import { BRAND_INFO } from '../data/platformData';

interface FooterProps {
  onOpenAI: (prompt?: string) => void;
}

export function Footer({ onOpenAI }: FooterProps) {
  return (
    <footer className="bg-[#05070A] text-zinc-400 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div>
            <a href="#top" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded bg-[#C8FF2E] text-[#07090C] flex items-center justify-center">
                <Zap className="w-4 h-4 fill-[#07090C]" strokeWidth={2.2} />
              </span>
              <span className="font-display font-bold text-xl text-white tracking-tight">
                ESJEC<span className="text-[#C8FF2E]">.</span> Racing
              </span>
            </a>
            <p className="mt-2.5 text-xs font-mono-spec uppercase tracking-[0.15em] text-zinc-400">
              {BRAND_INFO.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <a href="#showcase" className="hover:text-white transition-colors">
              Showcase
            </a>
            <a href="#applications" className="hover:text-white transition-colors">
              Applications
            </a>
            <a href="#reviews" className="hover:text-white transition-colors">
              Reviews
            </a>
            <a href="#support" className="hover:text-white transition-colors">
              Support
            </a>
            <a href="#brand" className="hover:text-white transition-colors">
              About
            </a>
            <button
              type="button"
              onClick={() => onOpenAI()}
              className="text-[#C8FF2E] hover:underline font-medium cursor-pointer"
            >
              AI Assistant
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-zinc-500">
          <div>
            © {new Date().getFullYear()} {BRAND_INFO.teamFull} · {BRAND_INFO.institution}, Mangaluru.
          </div>
          <div>
            <a href={`mailto:${BRAND_INFO.email}`} className="hover:text-zinc-300 transition-colors">
              {BRAND_INFO.email}
            </a>
            <span className="mx-2">·</span>
            <span>*Indicative specs & pricing for digital showcase</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
