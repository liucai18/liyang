import React, { useState } from 'react';
import { FORM_PET_PREVIEW_IMG, SHELTERS as FALLBACK_SHELTERS } from '../data/mockData';
import { AdoptionApplication, Pet, ShelterInfo, UserProfile } from '../types';
import { Icon, SafeImage } from './Common';

interface AdoptionFormViewProps {
  pet: Pet;
  shelters?: Record<string, ShelterInfo>;
  user: UserProfile;
  onSubmitApplication: (app: AdoptionApplication) => void | Promise<void>;
  onShowToast: (msg: string) => void;
}

const STEP_TITLES: Record<1 | 2 | 3, { title: string; subtitle: string }> = {
  1: {
    title: '基本信息与居住环境',
    subtitle: '只需 2 分钟，让我们更了解你和未来的生活环境。',
  },
  2: {
    title: '养宠环境与照护计划',
    subtitle: '帮助救助站确认安全防护与日常照料安排。',
  },
  3: {
    title: '预约线下见面与确认',
    subtitle: '选择方便前往见面互动的时间段，提交后立即进入审核。',
  },
};

export const AdoptionFormView: React.FC<AdoptionFormViewProps> = ({
  pet,
  shelters = FALLBACK_SHELTERS,
  user,
  onSubmitApplication,
  onShowToast,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Step 1 state
  const [applicantName, setApplicantName] = useState(user.name || '');
  const [applicantPhone, setApplicantPhone] = useState(user.phone || '13800136210');
  const [housingType, setHousingType] = useState('自有住房');
  const [experience, setExperience] = useState('新手初次养宠');
  const [familyConsent, setFamilyConsent] = useState(true);
  const [dailyRoutine, setDailyRoutine] = useState('');

  // Step 2 state
  const [balconySafe, setBalconySafe] = useState('已全屋封窗');
  const [monthlyBudget, setMonthlyBudget] = useState('800 - 1500 元');
  const [emergencyPlan, setEmergencyPlan] = useState('家人可协助照看');

  // Step 3 state
  const [visitSlot, setVisitSlot] = useState('本周六 14:00');
  const [agreedProtocol, setAgreedProtocol] = useState(true);

  const shelter = shelters[pet.shelterId] || shelters.nuanzhua || FALLBACK_SHELTERS.nuanzhua;
  const previewImage = pet.id === 'doubao' ? FORM_PET_PREVIEW_IMG : pet.coverImage;

  const handleNext = async () => {
    if (step === 1) {
      if (!applicantName.trim()) {
        onShowToast('请先填写您的称呼');
        return;
      }
      if (!applicantPhone.trim() || applicantPhone.trim().length < 7) {
        onShowToast('请填写有效的联系电话');
        return;
      }
      setStep(2);
      onShowToast('已保存第 1 步信息');
      return;
    }

    if (step === 2) {
      setStep(3);
      onShowToast('已保存养宠照护计划');
      return;
    }

    if (!agreedProtocol) {
      onShowToast('请先阅读并同意科学领养承诺');
      return;
    }

    const newApp: AdoptionApplication = {
      id: `app-${pet.id}-${Date.now()}`,
      petId: pet.id,
      petName: pet.name,
      petThumb: pet.coverImage,
      petBreedAge: `${pet.breed} · ${pet.age} · ${pet.gender === 'male' ? '男孩' : '女孩'}`,
      shelterName: `${shelter.name} · 预计1-2个工作日反馈`,
      statusLabel: '机构初审中',
      estimateText: `${shelter.name} · 预计1-2个工作日反馈`,
      currentStep: 2,
      applicantName: applicantName.trim(),
      applicantPhone: applicantPhone.trim(),
      housingType,
      experience,
      familyConsent,
      dailyRoutine:
        dailyRoutine.trim() ||
        '朝九晚六规律作息，每天早晚陪伴互动，会定期带它接种疫苗与体检。',
      balconySafe,
      monthlyBudget,
      emergencyPlan,
      visitSlot,
      submittedAt: new Date().toISOString().slice(0, 10),
    };

    try {
      setIsSubmitting(true);
      await onSubmitApplication(newApp);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-2xl mx-auto gap-5 pb-28 md:pb-10">
      {/* 3-Step Progress Header */}
      <section className="flex flex-col gap-2 pt-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12px] font-semibold text-primary tabular-nums">
            第 {step} 步 / 共 3 步
          </span>
          <span className="text-[12px] font-semibold text-on-surface-variant">
            {STEP_TITLES[step].title}
          </span>
        </div>
        <div className="flex items-center gap-1.5 w-full">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                s <= step ? 'bg-accent-action' : 'bg-secondary-container'
              }`}
            />
          ))}
        </div>
        <p className="text-[13px] text-on-surface-variant">{STEP_TITLES[step].subtitle}</p>
      </section>

      {/* Target Pet Summary Card */}
      <section className="bg-surface-container-lowest rounded-xl p-4 shadow-[var(--shadow-card)] flex items-center gap-4">
        <div className="relative w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-surface-container">
          <SafeImage
            src={previewImage}
            alt={pet.name}
            fallbackLabel={pet.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col min-w-0 flex-1 gap-0.5">
          <div className="flex items-center gap-1.5">
            <span className="text-[16px] font-semibold text-on-surface truncate">
              {pet.name}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-[11px] font-medium shrink-0">
              待领养
            </span>
          </div>
          <span className="text-[13px] text-on-surface-variant truncate">
            {pet.breed} · {pet.age} · {pet.gender === 'male' ? '男孩' : '女孩'}
          </span>
          <span className="text-[11px] font-medium text-tertiary flex items-center gap-1 mt-0.5">
            <Icon name="verified" filled className="text-[14px]" />
            <span>已疫苗 · 性格亲人</span>
          </span>
        </div>
      </section>

      {/* Form Steps */}
      <form
        className="flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          handleNext();
        }}
      >
        {step === 1 && (
          <>
            <div className="bg-surface-container-lowest rounded-xl p-5 shadow-[var(--shadow-card)] flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="applicant-name"
                  className="text-[14px] font-semibold text-on-surface flex items-center gap-1.5"
                >
                  <Icon name="person" className="text-[18px] text-primary" />
                  <span>您的称呼</span>
                </label>
                <input
                  id="applicant-name"
                  type="text"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="例如：林先生 / 小林"
                  className="w-full h-12 px-4 rounded-xl bg-surface-container-low text-on-surface text-[14px] placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-accent-action transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="applicant-phone"
                  className="text-[14px] font-semibold text-on-surface flex items-center gap-1.5"
                >
                  <Icon name="call" className="text-[18px] text-primary" />
                  <span>联系电话</span>
                </label>
                <input
                  id="applicant-phone"
                  type="tel"
                  value={applicantPhone}
                  onChange={(e) => setApplicantPhone(e.target.value)}
                  placeholder="用于接收救助站回访与面谈通知"
                  className="w-full h-12 px-4 rounded-xl bg-surface-container-low text-on-surface text-[14px] placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-accent-action transition-all tabular-nums"
                />
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-5 shadow-[var(--shadow-card)] flex flex-col gap-5">
              <div className="flex flex-col gap-2.5">
                <span className="text-[14px] font-semibold text-on-surface flex items-center gap-1.5">
                  <Icon name="home" className="text-[18px] text-primary" />
                  <span>居住类型</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {['自有住房', '整租', '合租'].map((option) => {
                    const active = housingType === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setHousingType(option)}
                        className={`px-4 py-2.5 min-h-[42px] rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-accent-action text-on-primary shadow-[var(--shadow-accent)]'
                            : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="text-[14px] font-semibold text-on-surface flex items-center gap-1.5">
                  <Icon name="pets" className="text-[18px] text-primary" />
                  <span>是否有养宠经验</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {['有经验', '新手初次养宠'].map((option) => {
                    const active = experience === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setExperience(option)}
                        className={`px-4 py-2.5 min-h-[42px] rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-accent-action text-on-primary shadow-[var(--shadow-accent)]'
                            : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 bg-surface-container-low rounded-xl p-4">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-[14px] font-semibold text-on-surface">
                    家庭成员是否同意领养
                  </span>
                  <span className="text-[12px] text-on-surface-variant">
                    同住人或家人均已知情并支持
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={familyConsent}
                  aria-label="家庭成员是否同意领养"
                  onClick={() => setFamilyConsent((v) => !v)}
                  className={`relative w-14 h-8 rounded-full transition-colors shrink-0 p-1 flex items-center cursor-pointer ${
                    familyConsent
                      ? 'bg-accent-action justify-end'
                      : 'bg-secondary-container justify-start'
                  }`}
                >
                  <span className="w-6 h-6 rounded-full bg-surface-container-lowest shadow-sm transition-transform" />
                </button>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-5 shadow-[var(--shadow-card)] flex flex-col gap-2.5">
              <label
                htmlFor="daily-routine"
                className="text-[14px] font-semibold text-on-surface flex items-center gap-1.5"
              >
                <Icon name="edit_note" className="text-[18px] text-primary" />
                <span>简单介绍您的日常作息与领养原因</span>
              </label>
              <textarea
                id="daily-routine"
                rows={4}
                maxLength={200}
                value={dailyRoutine}
                onChange={(e) => setDailyRoutine(e.target.value)}
                placeholder={`例如：朝九晚六居家办公较多，每天早晚都可以陪伴${pet.name}，希望能给它一个温暖稳定的家...`}
                className="w-full p-4 rounded-xl bg-surface-container-low text-on-surface text-[14px] placeholder:text-outline resize-none focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-accent-action transition-all"
              />
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-on-surface-variant">
                  真诚的分享有助于提高审核通过率
                </span>
                <span className="text-[11px] text-outline tabular-nums">
                  {dailyRoutine.length} / 200
                </span>
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <div className="bg-surface-container-lowest rounded-xl p-5 shadow-[var(--shadow-card)] flex flex-col gap-5">
            <div className="flex flex-col gap-2.5">
              <span className="text-[14px] font-semibold text-on-surface flex items-center gap-1.5">
                <Icon name="shield" className="text-[18px] text-primary" />
                <span>门窗与阳台安全防护</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {['已全屋封窗', '部分封窗，接宠前完善', '独立院落防护'].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setBalconySafe(option)}
                    className={`px-4 py-2.5 min-h-[42px] rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                      balconySafe === option
                        ? 'bg-accent-action text-on-primary shadow-[var(--shadow-accent)]'
                        : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[14px] font-semibold text-on-surface flex items-center gap-1.5">
                <Icon name="savings" className="text-[18px] text-primary" />
                <span>每月养宠预算范围</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {['500 - 800 元', '800 - 1500 元', '1500 元以上'].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setMonthlyBudget(option)}
                    className={`px-4 py-2.5 min-h-[42px] rounded-full text-[12px] font-semibold transition-all cursor-pointer tabular-nums ${
                      monthlyBudget === option
                        ? 'bg-accent-action text-on-primary shadow-[var(--shadow-accent)]'
                        : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[14px] font-semibold text-on-surface flex items-center gap-1.5">
                <Icon name="event_repeat" className="text-[18px] text-primary" />
                <span>出差或临时外出照看方案</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {['家人可协助照看', '同城好友上门喂养', '正规宠物寄养'].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setEmergencyPlan(option)}
                    className={`px-4 py-2.5 min-h-[42px] rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                      emergencyPlan === option
                        ? 'bg-accent-action text-on-primary shadow-[var(--shadow-accent)]'
                        : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-5">
            <div className="bg-surface-container-lowest rounded-xl p-5 shadow-[var(--shadow-card)] flex flex-col gap-4">
              <span className="text-[14px] font-semibold text-on-surface flex items-center gap-1.5">
                <Icon name="calendar_month" className="text-[18px] text-primary" />
                <span>意向线下见面时间</span>
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  '本周六 14:00',
                  '本周六 16:30',
                  '本周日 10:30',
                  '本周日 15:00',
                ].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setVisitSlot(slot)}
                    className={`p-3.5 rounded-xl text-left flex items-center justify-between transition-all cursor-pointer ${
                      visitSlot === slot
                        ? 'bg-primary-fixed/60 border-2 border-accent-action text-on-surface font-semibold'
                        : 'bg-surface-container-low border border-transparent text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="text-sm tabular-nums">{slot}</span>
                    {visitSlot === slot && (
                      <Icon name="check_circle" filled className="text-[18px] text-accent-action" />
                    )}
                  </button>
                ))}
              </div>
              <p className="text-xs text-on-surface-variant">
                见面地点：{shelter.address}
              </p>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-5 shadow-[var(--shadow-card)] flex flex-col gap-3">
              <h3 className="text-[14px] font-semibold text-on-surface">
                申请信息核对
              </h3>
              <div className="text-[13px] text-on-surface-variant grid grid-cols-2 gap-y-2 gap-x-4">
                <span>申请人：{applicantName}</span>
                <span className="tabular-nums">联系电话：{applicantPhone}</span>
                <span>居住情况：{housingType}</span>
                <span>养宠经验：{experience}</span>
                <span>防护情况：{balconySafe}</span>
                <span className="tabular-nums">月均预算：{monthlyBudget}</span>
              </div>

              <label className="mt-2 flex items-start gap-3 p-3 rounded-xl bg-surface-container-low cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedProtocol}
                  onChange={(e) => setAgreedProtocol(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-primary rounded cursor-pointer"
                />
                <span className="text-[12px] text-on-surface-variant leading-relaxed">
                  我承诺科学喂养、按时免疫与适龄绝育，绝不因搬家或工作变动随意遗弃，并接受救助站适度回访。
                </span>
              </label>
            </div>
          </div>
        )}

        {/* Fixed bottom action bar on mobile / inline on desktop */}
        <div className="fixed bottom-0 left-0 right-0 md:static z-40 bg-surface/90 backdrop-blur-xl px-5 py-3.5 md:p-0 pb-safe shadow-[0_-4px_20px_rgba(45,37,32,0.06)] md:shadow-none">
          <div className="max-w-2xl mx-auto flex items-center gap-3">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                className="h-12 px-5 rounded-full bg-secondary-container text-on-secondary-container text-[14px] font-semibold active:scale-[0.98] transition-all cursor-pointer shrink-0"
              >
                上一步
              </button>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 h-12 py-3 rounded-full bg-accent-action text-on-primary text-[15px] font-semibold shadow-[var(--shadow-accent)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <span>{step === 3 ? (isSubmitting ? '提交中...' : '提交领养申请') : '下一步'}</span>
              <Icon
                name={step === 3 ? 'check_circle' : 'arrow_forward'}
                filled={step === 3}
                className="text-[20px]"
              />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
