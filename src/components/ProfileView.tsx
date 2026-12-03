import React, { useState } from 'react';
import {
  AdoptionApplication,
  Pet,
  ThemeMode,
  UserProfile,
} from '../types';
import { Icon, SafeImage } from './Common';

interface ProfileViewProps {
  theme: ThemeMode;
  user: UserProfile;
  favorites: string[];
  pets: Pet[];
  applications: AdoptionApplication[];
  adoptedCount: number;
  onChangeTheme: (theme: ThemeMode) => void;
  onUpdateUser: (patch: Partial<UserProfile>) => void | Promise<void>;
  onSubmitShelterRequest: (orgName: string, contact: string) => Promise<void>;
  onOpenPet: (petId: string) => void;
  onToggleFavorite: (petId: string) => void;
  onRevisitOnboarding: () => void;
  onShowToast: (msg: string) => void;
}

type ModalKind =
  | null
  | 'editProfile'
  | 'favorites'
  | 'applications'
  | 'protocol'
  | 'shelterJoin'
  | 'settings';

export const ProfileView: React.FC<ProfileViewProps> = ({
  theme,
  user,
  favorites,
  pets,
  applications,
  adoptedCount,
  onChangeTheme,
  onUpdateUser,
  onSubmitShelterRequest,
  onOpenPet,
  onToggleFavorite,
  onRevisitOnboarding,
  onShowToast,
}) => {
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [editName, setEditName] = useState(user.name);
  const [editBio, setEditBio] = useState(user.bio);
  const [shelterOrgName, setShelterOrgName] = useState('');
  const [shelterContact, setShelterContact] = useState('');
  const [submittingShelter, setSubmittingShelter] = useState(false);

  const notifyPush = user.notifyPush ?? true;

  const primaryApplication = applications[0];
  const favoritePets = pets.filter((p) => favorites.includes(p.id));
  const avatarSrc = theme === 'warm' ? user.avatarWarm : user.avatarNature;

  const stepperSteps = [
    { step: 1, label: '已提交' },
    { step: 2, label: '机构初审中' },
    { step: 3, label: '线下见面' },
    { step: 4, label: '接TA回家' },
  ];

  const activeStep = primaryApplication?.currentStep || 2;
  const progressWidth =
    activeStep === 1
      ? 'w-[8%]'
      : activeStep === 2
      ? 'w-1/3'
      : activeStep === 3
      ? 'w-2/3'
      : 'w-[92%]';

  return (
    <div className="flex flex-col w-full gap-5 lg:grid lg:grid-cols-12 lg:gap-7 lg:items-start">
      {/* Left Column: Gradient User Card + Theme Switcher */}
      <div className="lg:col-span-5 flex flex-col gap-5">
        {/* Top Gradient Profile Card */}
        <section
          className={`relative overflow-hidden rounded-xl p-5 shadow-[var(--shadow-card)] ${
            theme === 'warm'
              ? 'bg-gradient-to-br from-secondary-container via-surface-container-low to-primary-fixed/60'
              : 'bg-gradient-to-br from-primary-fixed/50 via-surface-container-low to-surface-container-lowest'
          }`}
        >
          <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent-action/15 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-secondary-container/40 blur-2xl" />

          <div className="relative flex items-center gap-4">
            <div className="relative shrink-0">
              <SafeImage
                src={avatarSrc}
                alt={`${user.name}头像`}
                fallbackLabel={user.name}
                className="h-16 w-16 rounded-full object-cover shadow-[0_4px_12px_rgba(45,37,32,0.15)]"
              />
              <span className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-surface-container-lowest shadow-sm">
                <Icon name="pets" filled className="text-accent-action text-[14px]" />
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h2 className="text-[20px] font-bold text-on-surface truncate">
                  {user.name}
                </h2>
                {user.verified && (
                  <span className="inline-flex items-center rounded-full bg-surface-container-lowest/85 px-2 py-0.5 text-[11px] font-medium text-primary shrink-0">
                    已实名
                  </span>
                )}
              </div>
              <p className="mt-1 text-[13px] text-on-surface-variant truncate">
                {user.bio}
              </p>
            </div>

            <button
              type="button"
              aria-label="编辑个人资料"
              onClick={() => {
                setEditName(user.name);
                setEditBio(user.bio);
                setActiveModal('editProfile');
              }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-container-lowest/80 text-on-surface-variant transition-transform active:scale-95 cursor-pointer"
            >
              <Icon name="edit" className="text-[20px]" />
            </button>
          </div>

          {/* 3-Column Stats */}
          <div className="relative mt-5 grid grid-cols-3 gap-3 rounded-xl bg-surface-container-lowest/80 p-4 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setActiveModal('favorites')}
              className="flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 transition-colors hover:bg-surface-container-low/70 active:bg-surface-container-low cursor-pointer"
            >
              <span className="text-[18px] font-semibold text-on-surface tabular-nums">
                {favorites.length}
              </span>
              <span className="text-[11px] font-medium text-on-surface-variant">
                收藏
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveModal('applications')}
              className="flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 transition-colors hover:bg-surface-container-low/70 active:bg-surface-container-low cursor-pointer"
            >
              <span className="text-[18px] font-semibold text-accent-action tabular-nums">
                {applications.length}
              </span>
              <span className="text-[11px] font-medium text-on-surface-variant">
                申请中
              </span>
            </button>

            <button
              type="button"
              onClick={() => onShowToast('期待你的第一位家庭新成员')}
              className="flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 transition-colors hover:bg-surface-container-low/70 active:bg-surface-container-low cursor-pointer"
            >
              <span className="text-[18px] font-semibold text-on-surface tabular-nums">
                {adoptedCount}
              </span>
              <span className="text-[11px] font-medium text-on-surface-variant">
                已领养
              </span>
            </button>
          </div>
        </section>

        {/* Theme Switcher Card */}
        <section className="rounded-xl bg-surface-container-lowest p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-fixed text-accent-action">
                <Icon name="palette" filled className="text-[18px]" />
              </span>
              <h3 className="text-[16px] font-semibold text-on-surface">主题风格</h3>
            </div>
            <span className="rounded-full bg-primary-fixed px-2.5 py-0.5 text-[11px] font-medium text-on-primary-fixed-variant">
              当前：{theme === 'warm' ? '温暖治愈风' : '清新自然风'}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                onChangeTheme('warm');
                onShowToast('已切换至温暖治愈风');
              }}
              className={`flex items-center gap-2.5 rounded-xl p-3 text-left transition-all active:scale-95 cursor-pointer ${
                theme === 'warm'
                  ? 'border-2 border-[#ff7e5f] bg-[#fff1ea]'
                  : 'border border-outline-variant/40 bg-surface-container-low hover:border-[#ff7e5f]/60'
              }`}
            >
              <span className="h-6 w-6 shrink-0 rounded-full bg-[#ff7e5f] shadow-sm" />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold text-on-surface truncate">
                  温暖治愈风
                </p>
                <p className="text-[11px] text-on-surface-variant truncate">
                  珊瑚橙 · 奶油白
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                onChangeTheme('nature');
                onShowToast('已切换至清新自然风');
              }}
              className={`flex items-center gap-2.5 rounded-xl p-3 text-left transition-all active:scale-95 cursor-pointer ${
                theme === 'nature'
                  ? 'border-2 border-[#5a8f7b] bg-[#eef5f2]'
                  : 'border border-outline-variant/40 bg-surface-container-low hover:border-[#5a8f7b]/60'
              }`}
            >
              <span className="h-6 w-6 shrink-0 rounded-full bg-[#5a8f7b] shadow-sm" />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold text-on-surface truncate">
                  清新自然风
                </p>
                <p className="text-[11px] text-on-surface-variant truncate">
                  鼠尾草绿 · 米白
                </p>
              </div>
            </button>
          </div>
        </section>
      </div>

      {/* Right Column: Adoption Progress Tracker + Feature Menu */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        {/* Adoption Progress Card */}
        <section className="rounded-xl bg-surface-container-lowest p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-fixed text-accent-action">
                <Icon name="timeline" filled className="text-[18px]" />
              </span>
              <h3 className="text-[16px] font-semibold text-on-surface">
                我的领养进度
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setActiveModal('applications')}
              className="flex items-center gap-0.5 text-[12px] font-semibold text-accent-action hover:underline cursor-pointer min-h-[36px] px-1"
            >
              <span>详情</span>
              <Icon name="chevron_right" className="text-[16px]" />
            </button>
          </div>

          {primaryApplication ? (
            <>
              {/* Pet Progress Strip */}
              <div
                onClick={() => onOpenPet(primaryApplication.petId)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenPet(primaryApplication.petId);
                  }
                }}
                className="mt-4 flex items-center gap-3.5 rounded-xl bg-surface-container-low p-3 cursor-pointer hover:bg-surface-container transition-colors"
              >
                <SafeImage
                  src={primaryApplication.petThumb}
                  alt={primaryApplication.petName}
                  className="h-12 w-12 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[15px] font-semibold text-on-surface truncate">
                      {primaryApplication.petName}
                    </span>
                    <span className="rounded-full bg-primary-fixed px-2 py-0.5 text-[11px] font-medium text-on-primary-fixed-variant shrink-0">
                      {primaryApplication.statusLabel}
                    </span>
                  </div>
                  <p className="text-[12px] text-on-surface-variant truncate mt-0.5">
                    {primaryApplication.estimateText}
                  </p>
                </div>
              </div>

              {/* Timeline Stepper */}
              <div className="mt-5 px-1">
                <div className="relative flex items-start justify-between">
                  <div className="absolute left-4 right-4 top-3.5 h-0.5 bg-primary-fixed" />
                  <div
                    className={`absolute left-4 top-3.5 h-0.5 bg-accent-action transition-all duration-300 ${progressWidth}`}
                  />

                  {stepperSteps.map((s) => {
                    const isDone = s.step < activeStep;
                    const isCurrent = s.step === activeStep;
                    return (
                      <div
                        key={s.step}
                        className="relative z-10 flex w-1/4 flex-col items-center text-center"
                      >
                        <div
                          className={`flex h-7 w-7 items-center justify-center rounded-full transition-all ${
                            isDone
                              ? 'bg-accent-action text-on-primary shadow-sm'
                              : isCurrent
                              ? 'bg-accent-action text-on-primary ring-4 ring-primary-fixed'
                              : 'bg-primary-fixed text-on-surface-variant'
                          }`}
                        >
                          {isDone ? (
                            <Icon name="check" className="text-[15px]" />
                          ) : isCurrent ? (
                            <span className="h-2.5 w-2.5 rounded-full bg-on-primary" />
                          ) : s.step === 4 ? (
                            <Icon name="home" className="text-[14px]" />
                          ) : (
                            <span className="h-2 w-2 rounded-full bg-surface-container-lowest" />
                          )}
                        </div>
                        <span
                          className={`mt-2 text-[11px] ${
                            isCurrent
                              ? 'font-semibold text-accent-action'
                              : isDone
                              ? 'font-medium text-on-surface'
                              : 'text-on-surface-variant'
                          }`}
                        >
                          {s.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <p className="mt-4 text-sm text-on-surface-variant">
              暂无进行中的领养申请，去发现页挑一只心仪的毛孩子吧。
            </p>
          )}
        </section>

        {/* Feature Menu List */}
        <section className="rounded-xl bg-surface-container-lowest p-2.5 shadow-[var(--shadow-card)]">
          <div className="flex flex-col gap-1">
            {[
              {
                key: 'favorites' as const,
                icon: 'favorite',
                title: '我的收藏',
                subtitle: `${favorites.length} 只心仪的毛孩子`,
              },
              {
                key: 'protocol' as const,
                icon: 'menu_book',
                title: '领养协议与指南',
                subtitle: '科学养宠须知与领养流程',
              },
              {
                key: 'shelterJoin' as const,
                icon: 'volunteer_activism',
                title: '救助站入驻',
                subtitle: '为更多流浪动物寻找温暖的家',
              },
              {
                key: 'settings' as const,
                icon: 'settings',
                title: '设置与帮助',
                subtitle: '通知偏好、账号安全与引导页回顾',
              },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveModal(item.key)}
                className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left transition-colors hover:bg-surface-container-low active:bg-surface-container cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-fixed/60 text-accent-action shrink-0">
                    <Icon name={item.icon} filled className="text-[20px]" />
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold text-on-surface">
                      {item.title}
                    </p>
                    <p className="text-[12px] text-on-surface-variant">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <Icon
                  name="chevron_right"
                  className="text-on-surface-variant text-[20px]"
                />
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Modals for Profile Sub-Flows */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="w-full sm:max-w-lg max-h-[85vh] overflow-y-auto bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl p-6 shadow-xl flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-on-surface">
                {activeModal === 'editProfile' && '编辑个人资料'}
                {activeModal === 'favorites' && `我的收藏 (${favoritePets.length})`}
                {activeModal === 'applications' &&
                  `领养申请进度 (${applications.length})`}
                {activeModal === 'protocol' && '领养协议与指南'}
                {activeModal === 'shelterJoin' && '救助站入驻申请'}
                {activeModal === 'settings' && '设置与帮助'}
              </h3>
              <button
                type="button"
                aria-label="关闭"
                onClick={() => setActiveModal(null)}
                className="w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant cursor-pointer"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            {activeModal === 'editProfile' && (
              <form
                className="flex flex-col gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!editName.trim()) return;
                  onUpdateUser({ name: editName.trim(), bio: editBio.trim() });
                  setActiveModal(null);
                  onShowToast('个人资料已更新');
                }}
              >
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-on-surface">昵称</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="h-11 px-4 rounded-xl bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent-action"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-on-surface">个性签名</label>
                  <input
                    type="text"
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    className="h-11 px-4 rounded-xl bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent-action"
                  />
                </div>
                <button
                  type="submit"
                  className="h-11 rounded-full bg-accent-action text-on-primary text-sm font-semibold cursor-pointer"
                >
                  保存修改
                </button>
              </form>
            )}

            {activeModal === 'favorites' && (
              <div className="flex flex-col gap-3">
                {favoritePets.length === 0 ? (
                  <p className="text-sm text-on-surface-variant text-center py-8">
                    还没有收藏的毛孩子，去发现首页逛逛吧
                  </p>
                ) : (
                  favoritePets.map((pet) => (
                    <div
                      key={pet.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-surface-container-low"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveModal(null);
                          onOpenPet(pet.id);
                        }}
                        className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <SafeImage
                          src={pet.coverImage}
                          alt={pet.name}
                          className="w-14 h-14 rounded-xl object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-[15px] font-semibold text-on-surface truncate">
                            {pet.name}
                          </p>
                          <p className="text-[12px] text-on-surface-variant truncate">
                            {pet.breed} · {pet.age} · {pet.distance}
                          </p>
                        </div>
                      </button>
                      <button
                        type="button"
                        aria-label="取消收藏"
                        onClick={() => onToggleFavorite(pet.id)}
                        className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-accent-action cursor-pointer shrink-0"
                      >
                        <Icon name="favorite" filled className="text-[20px]" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeModal === 'applications' && (
              <div className="flex flex-col gap-3">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="p-4 rounded-2xl bg-surface-container-low flex flex-col gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <SafeImage
                          src={app.petThumb}
                          alt={app.petName}
                          className="w-12 h-12 rounded-xl object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-[15px] font-semibold text-on-surface truncate">
                            {app.petName}
                          </p>
                          <p className="text-[12px] text-on-surface-variant truncate">
                            {app.petBreedAge}
                          </p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-[11px] font-semibold shrink-0">
                        {app.statusLabel}
                      </span>
                    </div>
                    <div className="text-[12px] text-on-surface-variant flex flex-wrap gap-x-4 gap-y-1">
                      <span>住房：{app.housingType}</span>
                      <span>预约见面：{app.visitSlot}</span>
                      <span className="tabular-nums">提交日期：{app.submittedAt}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveModal(null);
                        onOpenPet(app.petId);
                      }}
                      className="self-end text-xs font-semibold text-accent-action hover:underline cursor-pointer"
                    >
                      查看宠物主页 →
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeModal === 'protocol' && (
              <div className="flex flex-col gap-3.5 text-[13px] text-on-surface-variant leading-relaxed">
                <div className="p-3.5 rounded-2xl bg-surface-container-low">
                  <p className="font-semibold text-on-surface mb-1">1. 领养基本条件</p>
                  <p>
                    领养人需年满 20 周岁，具备稳定居住环境及经济收入，全体同住家庭成员知情并同意领养。
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-surface-container-low">
                  <p className="font-semibold text-on-surface mb-1">2. 科学养宠与安全防护</p>
                  <p>
                    领养猫咪需提前完成阳台及窗户封网；领养狗狗需出门牵绳并按规定办理养犬登记与定期免疫。
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-surface-container-low">
                  <p className="font-semibold text-on-surface mb-1">3. 透明四步领养流程</p>
                  <p>在线提交申请表 → 救助站初审 → 预约线下见面互动 → 签署领养协议接 TA 回家。</p>
                </div>
              </div>
            )}

            {activeModal === 'shelterJoin' && (
              <form
                className="flex flex-col gap-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!shelterOrgName.trim() || !shelterContact.trim()) {
                    onShowToast('请填写机构名称和联系方式');
                    return;
                  }
                  try {
                    setSubmittingShelter(true);
                    await onSubmitShelterRequest(
                      shelterOrgName.trim(),
                      shelterContact.trim()
                    );
                    setShelterOrgName('');
                    setShelterContact('');
                    setActiveModal(null);
                  } finally {
                    setSubmittingShelter(false);
                  }
                }}
              >
                <p className="text-[13px] text-on-surface-variant">
                  欢迎公益流浪动物救助站或认证个人救助人入驻暖爪平台，免费发布待领养信息。
                </p>
                <input
                  type="text"
                  value={shelterOrgName}
                  onChange={(e) => setShelterOrgName(e.target.value)}
                  placeholder="救助站名称 / 个人救助称呼"
                  className="h-11 px-4 rounded-xl bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent-action"
                />
                <input
                  type="text"
                  value={shelterContact}
                  onChange={(e) => setShelterContact(e.target.value)}
                  placeholder="联系电话或微信号"
                  className="h-11 px-4 rounded-xl bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent-action"
                />
                <button
                  type="submit"
                  disabled={submittingShelter}
                  className="h-11 rounded-full bg-accent-action text-on-primary text-sm font-semibold cursor-pointer disabled:opacity-60"
                >
                  {submittingShelter ? '提交中...' : '提交入驻意向'}
                </button>
              </form>
            )}

            {activeModal === 'settings' && (
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low">
                  <div>
                    <p className="text-sm font-semibold text-on-surface">审核与见面提醒</p>
                    <p className="text-xs text-on-surface-variant">
                      接收初审状态更新和线下预约通知
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={notifyPush}
                    onClick={() => {
                      const next = !notifyPush;
                      void onUpdateUser({ notifyPush: next });
                      onShowToast(next ? '已开启消息提醒' : '已关闭消息提醒');
                    }}
                    className={`w-12 h-7 rounded-full p-1 flex items-center transition-colors cursor-pointer ${
                      notifyPush
                        ? 'bg-accent-action justify-end'
                        : 'bg-secondary-container justify-start'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-surface-container-lowest shadow-sm" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveModal(null);
                    onRevisitOnboarding();
                  }}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low hover:bg-surface-container text-left cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-semibold text-on-surface">重温欢迎引导页</p>
                    <p className="text-xs text-on-surface-variant">
                      查看「发现无条件的爱」开屏引导
                    </p>
                  </div>
                  <Icon name="chevron_right" className="text-[20px] text-on-surface-variant" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
