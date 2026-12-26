import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InlineAIConcierge, AIChatDrawer } from './components/AIChatDrawer';
import { ProductShowcase } from './components/ProductShowcase';
import { ApplicationsSection } from './components/ApplicationsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { SupportSection, type PrefillRequest } from './components/SupportSection';
import { BrandSection } from './components/BrandSection';
import { Footer } from './components/Footer';

export default function App() {
  const [aiOpen, setAiOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<{ text: string; stamp: number } | null>(null);
  const [supportPrefill, setSupportPrefill] = useState<PrefillRequest | null>(null);

  const handleOpenAI = (prompt?: string) => {
    setAiOpen(true);
    if (prompt && prompt.trim()) {
      setPendingPrompt({ text: prompt.trim(), stamp: Date.now() });
    }
  };

  const handleRequestQuote = (trimOrSubject: string) => {
    setSupportPrefill({
      team: 'Sales, Fleet & Demo Inquiry',
      subject: `Demo & quote request — ${trimOrSubject}`,
      description: `I would like detailed pricing, delivery lead time, and a demonstration slot for ${trimOrSubject}.`,
      stamp: Date.now(),
    });
  };

  const handleEscalate = (payload: { team: string; subject: string; description: string }) => {
    setSupportPrefill({
      ...payload,
      stamp: Date.now(),
    });
  };

  return (
    <div className="min-h-screen bg-[#07090C] text-[#F4F6F8] flex flex-col">
      <Navbar onOpenAI={handleOpenAI} />

      <main className="flex-1">
        <HeroSection onOpenAI={handleOpenAI} />
        <InlineAIConcierge onOpenAI={handleOpenAI} />
        <ProductShowcase onOpenAI={handleOpenAI} onRequestQuote={handleRequestQuote} />
        <ApplicationsSection onOpenAI={handleOpenAI} onRequestQuote={handleRequestQuote} />
        <ReviewsSection />
        <SupportSection onOpenAI={handleOpenAI} prefill={supportPrefill} />
        <BrandSection />
      </main>

      <Footer onOpenAI={handleOpenAI} />

      <AIChatDrawer
        isOpen={aiOpen}
        onOpen={() => setAiOpen(true)}
        onClose={() => setAiOpen(false)}
        pendingPrompt={pendingPrompt}
        onEscalate={handleEscalate}
      />
    </div>
  );
}
