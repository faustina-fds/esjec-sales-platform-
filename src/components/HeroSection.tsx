import { useRef, useState } from 'react';
import { ArrowDownRight, Play, Pause, Volume2, VolumeX, Sparkles, Film, Camera } from 'lucide-react';
import { BRAND_INFO } from '../data/platformData';

interface HeroSectionProps {
  onOpenAI: (prompt?: string) => void;
}

export function HeroSection({ onOpenAI }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mediaMode, setMediaMode] = useState<'video' | 'photo'>('video');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const showVideo = mediaMode === 'video' && !videoError;

  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-[#07090C]"
    >
      {/* Background Media Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {showVideo ? (
          <video
            ref={videoRef}
            src="/videos/esjec-atv.mp4"
            poster="/images/hero-beetle.jpg"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover object-center opacity-80"
          />
        ) : (
          <>
            {/* Atmospheric blurred backdrop so portrait shot fills widescreen cleanly */}
            <img
              src="/images/hero-beetle.jpg"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center scale-110 blur-2xl opacity-35"
            />
            {/* Crisp uncropped Beetle 4.0 E98 hero shot anchored right */}
            <div className="absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-[4%] pt-16 pb-20 lg:py-16">
              <img
                src="/images/hero-beetle.jpg"
                alt="Team eSJEC Racing Beetle 4.0 E98 electric ATV in off-road action"
                className="h-full max-h-[82svh] w-auto max-w-[94%] lg:max-w-[52%] object-contain rounded-2xl shadow-2xl opacity-95"
              />
            </div>
          </>
        )}

        {/* Cinematic dark gradients for crisp typography legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07090C] via-[#07090C]/40 to-[#07090C]/55 pointer-events-none" />
        <div
          className={`absolute inset-0 pointer-events-none ${
            showVideo
              ? 'bg-gradient-to-r from-[#07090C]/88 via-[#07090C]/35 to-transparent'
              : 'bg-gradient-to-r from-[#07090C]/95 via-[#07090C]/70 lg:via-[#07090C]/45 to-transparent'
          }`}
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 pt-32 pb-12 md:pb-16">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#C8FF2E]" />
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.18em] text-zinc-200">
                ATVC 2023 Overall Champions · eBAJA 2024 AIR 12
              </span>
            </div>

            <h1 className="font-display font-bold tracking-tight text-white text-4xl sm:text-6xl lg:text-[4.6rem] leading-[0.98]">
              Powering Innovation.
              <br />
              <span className="text-zinc-300">Connecting Customers.</span>
              <br />
              <span className="text-[#C8FF2E]">Driving the Future.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg text-zinc-300 leading-relaxed">
              Meet the <strong className="text-white font-semibold">Beetle 8.0 Electric ATV</strong> by {BRAND_INFO.teamFull}, Mangaluru—paired with our 24/7 AI-Powered Digital Customer Experience Platform.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#showcase"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8FF2E] hover:bg-[#D6FF5C] text-[#07090C] px-6 py-3.5 text-sm font-semibold transition-colors"
              >
                Explore Beetle 8.0
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => onOpenAI('Compare all 3 electric ATV trims')}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/20 text-white px-6 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#C8FF2E]" />
                Ask 24/7 AI Assistant
              </button>
            </div>
          </div>

          {/* Media Controls & Live Mode Switcher */}
          <div className="lg:col-span-4 flex flex-wrap lg:flex-col lg:items-end gap-3">
            {!videoError && (
              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#0A0D12]/80 backdrop-blur-md border border-white/15">
                <button
                  type="button"
                  onClick={() => setMediaMode('video')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    mediaMode === 'video' ? 'bg-white text-[#07090C]' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  <Film className="w-3.5 h-3.5" />
                  Track Reel
                </button>
                <button
                  type="button"
                  onClick={() => setMediaMode('photo')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    mediaMode === 'photo' ? 'bg-white text-[#07090C]' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  <Camera className="w-3.5 h-3.5" />
                  Studio Shot
                </button>
              </div>
            )}

            {showVideo && (
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0A0D12]/80 backdrop-blur-md border border-white/15 text-white hover:border-[#C8FF2E] transition-colors cursor-pointer"
                  aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0A0D12]/80 backdrop-blur-md border border-white/15 text-white hover:border-[#C8FF2E] transition-colors cursor-pointer"
                  aria-label={isMuted ? 'Unmute background video' : 'Mute background video'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Minimal Telemetry Strip */}
        <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {[
            { value: '14.5 kW', label: 'Peak Electric Output' },
            { value: '62 Nm', label: 'Instant Max Torque (Agri)' },
            { value: '110 km', label: 'Max Range per Charge' },
            { value: 'AIR 12', label: 'eBAJA 2024 · 145 Teams' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-condensed font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-none tracking-tight">
                {stat.value}
              </div>
              <div className="mt-1.5 font-mono-spec text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
