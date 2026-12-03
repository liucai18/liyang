import React, { useRef, useState } from 'react';
import { SHELTERS as FALLBACK_SHELTERS } from '../data/mockData';
import { Pet, ShelterInfo, ThemeMode } from '../types';
import { Icon, SafeImage } from './Common';

interface PetDetailViewProps {
  pet: Pet;
  shelters?: Record<string, ShelterInfo>;
  theme: ThemeMode;
  isFavorite: boolean;
  alreadyApplied: boolean;
  onToggleFavorite: (petId: string) => void;
  onShare: (pet: Pet) => void;
  onContactShelter: (shelterId: string, petId: string) => void;
  onStartApply: (petId: string) => void;
  onViewProgress: () => void;
}

export const PetDetailView: React.FC<PetDetailViewProps> = ({
  pet,
  shelters = FALLBACK_SHELTERS,
  theme,
  isFavorite,
  alreadyApplied,
  onToggleFavorite,
  onShare,
  onContactShelter,
  onStartApply,
  onViewProgress,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const touchStartX = useRef(0);
  const shelter = shelters[pet.shelterId] || shelters.nuanzhua || FALLBACK_SHELTERS.nuanzhua;
  const photos = pet.gallery.length > 0 ? pet.gallery : [pet.coverImage];

  const goToSlide = (idx: number) => {
    const next = (idx + photos.length) % photos.length;
    setSlideIndex(next);
  };

  return (
    <div className="flex flex-col w-full gap-5 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start pb-24 lg:pb-8">
      {/* Left Column: Carousel */}
      <div className="lg:col-span-6 lg:sticky lg:top-24 flex flex-col gap-4">
        <div
          className="relative w-full h-80 sm:h-96 lg:h-[460px] rounded-3xl overflow-hidden shadow-md bg-surface-container group"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const diff = touchStartX.current - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 40 && photos.length > 1) {
              goToSlide(diff > 0 ? slideIndex + 1 : slideIndex - 1);
            }
          }}
        >
          <div
            className="flex w-full h-full transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${slideIndex * 100}%)` }}
          >
            {photos.map((photo, idx) => (
              <SafeImage
                key={`${pet.id}-photo-${idx}`}
                src={photo}
                alt={`${pet.name} 照片 ${idx + 1}`}
                fallbackLabel={pet.name}
                className="w-full h-full object-cover shrink-0"
              />
            ))}
          </div>

          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-on-surface/40 to-transparent pointer-events-none" />

          {/* Share & Favorite Buttons */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button
              type="button"
              aria-label="分享"
              onClick={() => onShare(pet)}
              className="w-11 h-11 rounded-full bg-surface/85 backdrop-blur-md text-on-surface flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer"
            >
              <Icon name="ios_share" className="text-[20px]" />
            </button>
            <button
              type="button"
              aria-label={isFavorite ? '取消收藏' : '收藏'}
              onClick={() => onToggleFavorite(pet.id)}
              className={`w-11 h-11 rounded-full bg-surface/85 backdrop-blur-md flex items-center justify-center shadow-sm active:scale-90 transition-transform cursor-pointer ${
                isFavorite ? 'text-accent-action' : 'text-primary'
              }`}
            >
              <Icon name="favorite" filled={isFavorite} className="text-[22px]" />
            </button>
          </div>

          {/* Desktop prev/next controls */}
          {photos.length > 1 && (
            <>
              <button
                type="button"
                aria-label="上一张"
                onClick={() => goToSlide(slideIndex - 1)}
                className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/80 backdrop-blur-md items-center justify-center text-on-surface opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-sm"
              >
                <Icon name="chevron_left" className="text-[22px]" />
              </button>
              <button
                type="button"
                aria-label="下一张"
                onClick={() => goToSlide(slideIndex + 1)}
                className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/80 backdrop-blur-md items-center justify-center text-on-surface opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-sm"
              >
                <Icon name="chevron_right" className="text-[22px]" />
              </button>
            </>
          )}

          {/* Carousel Dots */}
          {photos.length > 1 && (
            <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-on-surface/30 backdrop-blur-md px-2.5 py-1.5 rounded-full">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`第${idx + 1}张照片`}
                  onClick={() => goToSlide(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === slideIndex ? 'w-5 bg-surface' : 'w-1.5 bg-surface/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Desktop Thumbnail Strip */}
        {photos.length > 1 && (
          <div className="hidden lg:grid grid-cols-4 gap-3">
            {photos.map((photo, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => goToSlide(idx)}
                className={`h-20 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                  idx === slideIndex
                    ? 'border-accent-action shadow-sm'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <SafeImage
                  src={photo}
                  alt={`${pet.name} 缩略图 ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right Column: Main Info Card + Action Bar */}
      <div className="lg:col-span-6 flex flex-col gap-5">
        <div className="w-full bg-surface-container-lowest rounded-3xl p-5 md:p-7 shadow-[var(--shadow-card)] flex flex-col gap-6">
          {/* Basic Info */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <h2 className="text-[22px] md:text-[26px] font-bold text-on-surface truncate">
                  {pet.name}
                </h2>
                <span
                  className={`inline-flex items-center justify-center w-7 h-7 rounded-full shrink-0 ${
                    theme === 'warm'
                      ? 'bg-secondary-container text-primary'
                      : 'bg-primary-fixed text-on-primary-fixed'
                  }`}
                  title={pet.gender === 'male' ? '男生' : '女生'}
                >
                  <Icon
                    name={pet.gender === 'male' ? 'male' : 'female'}
                    className="text-[18px]"
                  />
                </span>
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant text-[12px] font-semibold shrink-0 tabular-nums">
                <Icon name="location_on" className="text-[16px] text-accent-action" />
                距离你 {pet.distance}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-on-surface-variant text-[14px]">
              <span>{pet.breed}</span>
              <span aria-hidden="true">·</span>
              <span>{pet.age}</span>
              <span aria-hidden="true">·</span>
              <span>{pet.cityDistrict}</span>
            </div>
          </div>

          {/* 3-Column Health Status Grid */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: '已疫苗', icon: 'vaccines', ok: pet.health.vaccinated },
              {
                label: pet.health.neutered ? '已绝育' : '适龄绝育',
                icon: 'health_and_safety',
                ok: pet.health.neutered,
              },
              { label: '已驱虫', icon: 'verified_user', ok: pet.health.dewormed },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex flex-col items-center justify-center gap-1.5 py-3.5 px-2 rounded-2xl text-on-surface ${
                  theme === 'warm' ? 'bg-surface-container' : 'bg-primary-fixed/45'
                }`}
              >
                <Icon
                  name={item.icon}
                  filled={item.ok}
                  className={`text-[22px] ${
                    item.ok ? 'text-accent-action' : 'text-on-surface-variant'
                  }`}
                />
                <span className="text-[12px] font-semibold text-on-surface">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Story */}
          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-semibold text-on-surface flex items-center gap-1.5">
              <Icon name="pets" filled className="text-[20px] text-accent-action" />
              <span>TA 的故事</span>
            </h3>
            <p className="text-[14px] md:text-[15px] text-on-surface-variant leading-relaxed">
              {pet.story}
            </p>
          </div>

          {/* Shelter Card */}
          <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-surface-container-low">
            <div className="flex items-center gap-3 min-w-0">
              <SafeImage
                src={theme === 'warm' ? shelter.avatarWarm : shelter.avatarNature}
                alt={shelter.name}
                fallbackLabel={shelter.name.slice(0, 2)}
                className="w-12 h-12 rounded-full object-cover shrink-0 bg-surface-container"
              />
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1 min-w-0">
                  <span className="text-[15px] font-semibold text-on-surface truncate">
                    {shelter.name}
                  </span>
                  {shelter.verified && (
                    <Icon
                      name="verified"
                      filled
                      className="text-[16px] text-tertiary shrink-0"
                    />
                  )}
                </div>
                <span className="text-[12px] text-on-surface-variant truncate">
                  {shelter.badgeText}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onContactShelter(shelter.id, pet.id)}
              className="px-4 py-2 min-h-[40px] rounded-full bg-secondary-container text-on-secondary-container text-[12px] font-semibold shrink-0 active:scale-95 transition-transform cursor-pointer"
            >
              私信
            </button>
          </div>
        </div>

        {/* Desktop inline CTA bar / Mobile sticky CTA bar */}
        <div className="fixed bottom-4 left-4 right-4 lg:static z-30 bg-surface-container-lowest/95 backdrop-blur-md rounded-full p-2 shadow-lg flex items-center gap-2.5 max-w-xl mx-auto lg:max-w-none lg:mx-0">
          <button
            type="button"
            onClick={() => onContactShelter(shelter.id, pet.id)}
            className="flex-1 h-12 rounded-full bg-secondary-container text-on-secondary-container text-[14px] font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
          >
            <Icon name="chat_bubble_outline" className="text-[18px]" />
            <span>联系救助人</span>
          </button>

          {alreadyApplied ? (
            <button
              type="button"
              onClick={onViewProgress}
              className="flex-[1.3] h-12 rounded-full bg-primary text-on-primary text-[14px] font-semibold flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
            >
              <Icon name="timeline" filled className="text-[18px]" />
              <span>已申请 · 查看进度</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onStartApply(pet.id)}
              className="flex-[1.3] h-12 rounded-full bg-accent-action text-on-primary text-[14px] font-semibold flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
            >
              <Icon name="favorite" filled className="text-[18px]" />
              <span>申请领养</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
