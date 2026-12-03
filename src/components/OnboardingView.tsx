import React, { useState } from 'react';
import { ONBOARDING_CARDS, ONBOARDING_SLIDES } from '../data/mockData';
import { ThemeMode } from '../types';
import { Icon, SafeImage } from './Common';

interface OnboardingViewProps {
  theme: ThemeMode;
  onToggleTheme: (theme: ThemeMode) => void;
  onStart: () => void;
  onOpenLogin: () => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  theme,
  onToggleTheme,
  onStart,
  onOpenLogin,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = ONBOARDING_SLIDES[slideIndex];

  return (
    <div className="min-h-[100dvh] bg-surface md:bg-surface-container-low/65 text-on-surface flex flex-col items-center justify-center md:py-6 md:px-4">
      <div className="w-full min-h-[100dvh] md:min-h-[760px] md:max-w-[430px] bg-surface md:rounded-[32px] md:shadow-[0_24px_60px_rgba(45,37,32,0.12)] md:border md:border-outline-variant/25 overflow-hidden flex flex-col justify-between">
        {/* Top Full-Bleed Golden Retriever Hero with Smooth Bottom Fade */}
        <div className="relative w-full h-[43vh] min-h-[290px] max-h-[390px] md:h-[340px] shrink-0 overflow-hidden bg-surface-container">
          <img
            src="/assets/onboarding-hero.jpg"
            alt="温暖的金毛狗狗"
            className="w-full h-full object-cover object-[center_26%]"
          />

          {/* Top-right Theme Toggle */}
          <div className="absolute right-5 top-[calc(env(safe-area-inset-top,0px)+20px)] flex items-center justify-end">
            <div className="inline-flex items-center p-0.5 rounded-full bg-black/25 backdrop-blur-md">
              <button
                type="button"
                onClick={() => onToggleTheme('warm')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                  theme === 'warm'
                    ? 'bg-white/95 text-[#a53b22]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                温暖
              </button>
              <button
                type="button"
                onClick={() => onToggleTheme('nature')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                  theme === 'nature'
                    ? 'bg-white/95 text-[#306553]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                自然
              </button>
            </div>
          </div>

          {/* Seamless gradient fade into surface background */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
            style={{
              background:
                'linear-gradient(to bottom, transparent 0%, color-mix(in srgb, var(--md-surface) 70%, transparent) 58%, var(--md-surface) 100%)',
            }}
          />
        </div>

        {/* Lower Content Sheet */}
        <div className="relative z-10 -mt-3 flex-1 flex flex-col justify-between items-center text-center px-6 pb-[calc(env(safe-area-inset-bottom,0px)+24px)]">
          {/* Headline + Subtitle + 3-dot Indicator */}
          <header className="flex flex-col items-center">
            <h1 className="text-[26px] sm:text-[28px] leading-[34px] font-bold tracking-tight text-on-surface text-balance">
              {currentSlide.headline}
            </h1>
            <p className="mt-2.5 text-[13px] sm:text-[14px] leading-relaxed text-on-surface-variant max-w-[300px]">
              {currentSlide.subtitle}
            </p>

            <div
              aria-label="引导进度"
              className="mt-4 flex items-center justify-center gap-1.5"
              role="tablist"
            >
              {ONBOARDING_SLIDES.map((slide, idx) => {
                const active = idx === slideIndex;
                return (
                  <button
                    key={slide.headline}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`第 ${idx + 1} 页`}
                    onClick={() => setSlideIndex(idx)}
                    className="p-1 cursor-pointer flex items-center justify-center"
                  >
                    <span
                      className={`h-1.5 rounded-full transition-all duration-200 ${
                        active
                          ? 'w-6 bg-accent-action'
                          : 'w-1.5 bg-outline-variant/65 hover:bg-outline'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </header>

          {/* Compact 3-Column Feature Cards */}
          <section className="my-auto py-4 grid grid-cols-3 gap-4 w-full max-w-[310px]">
            {ONBOARDING_CARDS.map((card, idx) => {
              const isHighlighted = idx === slideIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  className="flex flex-col items-center gap-2 group text-center cursor-pointer focus-visible:outline-none"
                >
                  <div
                    className={`w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-2xl overflow-hidden bg-surface-container-lowest p-1 transition-all duration-200 ${
                      isHighlighted
                        ? 'border-2 border-accent-action shadow-[0_6px_16px_rgba(45,37,32,0.08)] -translate-y-0.5'
                        : 'border border-outline-variant/25 shadow-[0_4px_12px_rgba(45,37,32,0.05)] group-hover:border-accent-action/50'
                    }`}
                  >
                    <SafeImage
                      src={card.image}
                      alt={card.title}
                      fallbackLabel={card.title}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                  <span className="text-[12px] font-semibold text-on-surface">
                    {card.title}
                  </span>
                </button>
              );
            })}
          </section>

          {/* Bottom Full-Width CTA & Login Link */}
          <footer className="w-full flex flex-col items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onStart}
              className="w-full h-[50px] px-6 rounded-2xl bg-accent-action text-on-primary text-[15px] font-semibold shadow-[var(--shadow-accent)] flex items-center justify-center gap-2 active:scale-[0.98] hover:opacity-95 transition-all cursor-pointer"
            >
              <span>开始探索</span>
              <Icon name="arrow_forward" className="text-[18px]" />
            </button>
            <p className="text-[13px] text-on-surface-variant">
              已有账号？
              <button
                type="button"
                onClick={onOpenLogin}
                className="text-accent-action font-semibold hover:underline active:opacity-80 transition-opacity ml-1 cursor-pointer min-h-[36px] px-1"
              >
                登录
              </button>
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
};
