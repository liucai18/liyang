import React, { useMemo, useState } from 'react';
import { DISTRICT_OPTIONS, SHELTERS as FALLBACK_SHELTERS } from '../data/mockData';
import { Pet, ShelterInfo } from '../types';
import { Icon, SafeImage } from './Common';

interface DiscoveryViewProps {
  pets: Pet[];
  shelters?: Record<string, ShelterInfo>;
  districts?: string[];
  favorites: string[];
  district: string;
  onChangeDistrict: (district: string) => void;
  onToggleFavorite: (petId: string) => void;
  onSelectPet: (petId: string) => void;
}

const CATEGORY_TABS: { key: 'cat' | 'dog' | 'small'; label: string; icon: string }[] = [
  { key: 'cat', label: '猫咪', icon: 'cruelty_free' },
  { key: 'dog', label: '狗狗', icon: 'sound_detection_dog_barking' },
  { key: 'small', label: '小宠', icon: 'pets' },
];

export const DiscoveryView: React.FC<DiscoveryViewProps> = ({
  pets,
  shelters = FALLBACK_SHELTERS,
  districts = DISTRICT_OPTIONS,
  favorites,
  district,
  onChangeDistrict,
  onToggleFavorite,
  onSelectPet,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'cat' | 'dog' | 'small'>('cat');
  const [searchQuery, setSearchQuery] = useState('');
  const [showDistrictMenu, setShowDistrictMenu] = useState(false);

  const filteredPets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pets.filter((pet) => {
      if (pet.species !== selectedCategory) return false;
      if (!q) return true;
      const shelterName = shelters[pet.shelterId]?.name.toLowerCase() || '';
      return (
        pet.name.toLowerCase().includes(q) ||
        pet.breed.toLowerCase().includes(q) ||
        pet.tags.some((t) => t.toLowerCase().includes(q)) ||
        shelterName.includes(q) ||
        pet.cityDistrict.toLowerCase().includes(q)
      );
    });
  }, [pets, shelters, selectedCategory, searchQuery]);

  return (
    <div className="flex flex-col w-full gap-5 md:gap-7">
      {/* Top Location + Motto + Search */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowDistrictMenu((prev) => !prev)}
              className="flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-full bg-surface-container-low text-on-surface active:scale-95 transition-transform cursor-pointer"
            >
              <Icon name="location_on" filled className="text-accent-action text-[18px]" />
              <span className="text-[14px] font-semibold whitespace-nowrap">{district}</span>
              <Icon
                name={showDistrictMenu ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
                className="text-on-surface-variant text-[18px]"
              />
            </button>

            {showDistrictMenu && (
              <div className="absolute left-0 top-12 z-30 w-48 rounded-2xl bg-surface-container-lowest shadow-lg border border-outline-variant/25 py-1.5">
                {districts.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      onChangeDistrict(option);
                      setShowDistrictMenu(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition-colors cursor-pointer ${
                      district === option
                        ? 'text-primary font-semibold bg-surface-container-low'
                        : 'text-on-surface hover:bg-surface-container-low/60'
                    }`}
                  >
                    <span>{option}</span>
                    {district === option && <Icon name="check" className="text-[16px]" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Search Input */}
        <div className="relative flex items-center w-full bg-surface-container-low rounded-2xl px-4 py-3 shadow-[0_4px_16px_rgba(45,37,32,0.04)] focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-accent-action/40 transition-all">
          <Icon name="search" className="text-on-surface-variant text-[20px] mr-2.5 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索品种、性格或救助站"
            aria-label="搜索品种、性格或救助站"
            className="w-full bg-transparent text-on-surface placeholder:text-on-surface-variant/70 text-[14px] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="清空搜索"
              onClick={() => setSearchQuery('')}
              className="p-1 rounded-full text-on-surface-variant hover:text-on-surface cursor-pointer"
            >
              <Icon name="close" className="text-[18px]" />
            </button>
          )}
        </div>
      </section>

      {/* Category Filter Buttons */}
      <section
        aria-label="宠物分类筛选"
        className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1"
      >
        {CATEGORY_TABS.map((tab) => {
          const active = selectedCategory === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSelectedCategory(tab.key)}
              className={`shrink-0 flex items-center gap-1.5 px-4 py-2 min-h-[42px] rounded-full text-[13px] font-semibold transition-all active:scale-95 whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-accent-action text-on-primary shadow-[var(--shadow-accent)]'
                  : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Icon name={tab.icon} filled={active} className="text-[16px]" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </section>

      {/* Nearby Pets Feed */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] md:text-[20px] font-semibold text-on-surface">
            附近待领养
          </h2>
          <span className="text-[12px] font-semibold text-on-surface-variant bg-surface-container-low px-3 py-1 rounded-full tabular-nums">
            共 {filteredPets.length} 位毛孩子
          </span>
        </div>

        {filteredPets.length === 0 ? (
          <div className="rounded-3xl bg-surface-container-lowest p-10 flex flex-col items-center justify-center text-center gap-3 shadow-[var(--shadow-card)]">
            <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center text-outline">
              <Icon name="pets" className="text-[28px]" />
            </div>
            <p className="text-[16px] font-semibold text-on-surface">
              没有找到符合条件的毛孩子
            </p>
            <p className="text-[13px] text-on-surface-variant">
              试试调整分类标签或清空搜索关键词
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
              }}
              className="mt-1 px-5 py-2.5 rounded-full bg-accent-action text-on-primary text-sm font-semibold cursor-pointer"
            >
              清空搜索条件
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {filteredPets.map((pet) => {
              const isFav = favorites.includes(pet.id);
              return (
                <article
                  key={pet.id}
                  onClick={() => onSelectPet(pet.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectPet(pet.id);
                    }
                  }}
                  className="group w-full bg-surface-container-lowest rounded-3xl overflow-hidden shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action"
                >
                  <div className="relative w-full h-56 overflow-hidden">
                    <SafeImage
                      src={pet.coverImage}
                      alt={`${pet.name} - ${pet.breed}`}
                      fallbackLabel={pet.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <button
                      type="button"
                      aria-label={isFav ? `取消收藏${pet.name}` : `收藏${pet.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(pet.id);
                      }}
                      className={`absolute top-3.5 right-3.5 w-11 h-11 rounded-full bg-surface/85 backdrop-blur-md flex items-center justify-center shadow-sm transition-transform active:scale-90 cursor-pointer ${
                        isFav ? 'text-accent-action' : 'text-on-surface-variant hover:text-accent-action'
                      }`}
                    >
                      <Icon name="favorite" filled={isFav} className="text-[20px]" />
                    </button>
                    <div className="absolute bottom-3 left-3.5 px-3 py-1 rounded-full bg-surface/85 backdrop-blur-md flex items-center gap-1 shadow-sm">
                      <Icon name="near_me" filled className="text-[14px] text-accent-action" />
                      <span className="text-[11px] font-medium text-on-surface tabular-nums">
                        {pet.distance}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <h3 className="text-[16px] font-semibold text-on-surface truncate">
                          {pet.name}
                        </h3>
                        <Icon
                          name={pet.gender === 'male' ? 'male' : 'female'}
                          className={`text-[18px] shrink-0 ${
                            pet.gender === 'male' ? 'text-accent-action' : 'text-primary'
                          }`}
                        />
                        <span className="text-[13px] text-on-surface-variant whitespace-nowrap">
                          {pet.age}
                        </span>
                      </div>
                      <span className="text-[12px] font-semibold text-on-secondary-container truncate">
                        {pet.breed}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {pet.tags.map((tag) => {
                        const isHealthTag =
                          tag.includes('疫苗') || tag.includes('绝育') || tag.includes('驱虫');
                        return (
                          <span
                            key={tag}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                              isHealthTag
                                ? 'bg-accent-badge-bg text-accent-badge-text'
                                : 'bg-surface-container text-on-secondary-container'
                            }`}
                          >
                            {tag}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
