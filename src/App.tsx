import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AdoptionFormView } from './components/AdoptionFormView';
import { Icon, SafeImage } from './components/Common';
import { DiscoveryView } from './components/DiscoveryView';
import { LoginView } from './components/LoginView';
import { MessagesView } from './components/MessagesView';
import { OnboardingView } from './components/OnboardingView';
import { PetDetailView } from './components/PetDetailView';
import { ProfileView } from './components/ProfileView';
import { RegisterView } from './components/RegisterView';
import {
  BRAND_ASSETS,
  DISTRICT_OPTIONS,
  INITIAL_USER_PROFILE,
  SHELTERS as FALLBACK_SHELTERS,
} from './data/mockData';
import { api } from './services/api';
import {
  AdoptionApplication,
  Appointment,
  BootstrapData,
  Conversation,
  Pet,
  ScreenRoute,
  ShelterInfo,
  ThemeMode,
  UserProfile,
} from './types';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('warm');
  const [route, setRoute] = useState<ScreenRoute>('onboarding');
  const [previousTab, setPreviousTab] = useState<'home' | 'messages' | 'profile'>('home');

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [dbError, setDbError] = useState<string | null>(null);

  const [pets, setPets] = useState<Pet[]>([]);
  const [shelters, setShelters] = useState<Record<string, ShelterInfo>>(FALLBACK_SHELTERS);
  const [districts, setDistricts] = useState<string[]>(DISTRICT_OPTIONS);
  const [selectedPetId, setSelectedPetId] = useState<string>('doubao');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [district, setDistrict] = useState<string>('徐汇区');

  const [user, setUser] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [applications, setApplications] = useState<AdoptionApplication[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Sync theme attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  const applyBootstrap = useCallback((data: BootstrapData) => {
    setUser(data.user);
    if (data.user.theme === 'warm' || data.user.theme === 'nature') {
      setTheme(data.user.theme);
    }
    if (data.user.district) {
      setDistrict(data.user.district);
    }
    if (Object.keys(data.shelters).length > 0) {
      setShelters(data.shelters);
    }
    setPets(data.pets);
    setDistricts(data.districts?.length ? data.districts : DISTRICT_OPTIONS);
    setFavorites(data.favorites);
    setApplications(data.applications);
    setAppointments(data.appointments);
    setConversations(data.conversations);
    if (data.pets.length > 0) {
      setSelectedPetId((prev) =>
        data.pets.some((p) => p.id === prev) ? prev : data.pets[0].id
      );
    }
    setDbError(null);
  }, []);

  const loadInitialData = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await api.getBootstrap();
      applyBootstrap(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '连接后端或 Supabase 数据库失败';
      setDbError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [applyBootstrap]);

  useEffect(() => {
    void loadInitialData();
  }, [loadInitialData]);

  const selectedPet = useMemo(
    () => pets.find((p) => p.id === selectedPetId) || pets[0],
    [pets, selectedPetId]
  );

  const totalUnread = useMemo(
    () => conversations.reduce((sum, c) => sum + c.unreadCount, 0),
    [conversations]
  );

  const adoptedCount = useMemo(
    () =>
      applications.filter((a) => a.currentStep === 4 || a.status === 'adopted').length,
    [applications]
  );

  const navigateToTab = (tab: 'home' | 'messages' | 'profile') => {
    setPreviousTab(tab);
    setRoute(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPetDetail = (petId: string) => {
    if (route === 'home' || route === 'messages' || route === 'profile') {
      setPreviousTab(route);
    }
    setSelectedPetId(petId);
    setRoute('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAdoptionForm = (petId: string) => {
    setSelectedPetId(petId);
    setRoute('apply');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    if (route === 'apply') {
      setRoute('detail');
    } else if (route === 'detail') {
      setRoute(previousTab);
    } else {
      setRoute('home');
    }
  };

  const handleThemeChange = async (nextTheme: ThemeMode) => {
    setTheme(nextTheme);
    try {
      const { user: updated } = await api.updateProfile({ theme: nextTheme });
      setUser(updated);
    } catch {
      // keep local theme if offline/unconfigured
    }
  };

  const handleDistrictChange = async (nextDistrict: string) => {
    setDistrict(nextDistrict);
    showToast(`已切换区域：${nextDistrict}`);
    try {
      const { user: updated } = await api.updateProfile({ district: nextDistrict });
      setUser(updated);
    } catch {
      // ignore if DB not configured
    }
  };

  const handleUpdateUser = async (patch: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...patch }));
    try {
      const { user: updated } = await api.updateProfile({
        name: patch.name,
        bio: patch.bio,
        city: patch.city,
        district: patch.district,
        notifyPush: patch.notifyPush,
      });
      setUser(updated);
    } catch (err) {
      showToast(err instanceof Error ? err.message : '保存个人资料失败');
    }
  };

  const toggleFavorite = async (petId: string) => {
    const petName = pets.find((p) => p.id === petId)?.name || '毛孩子';
    const wasFav = favorites.includes(petId);
    const desired = !wasFav;

    setFavorites((prev) =>
      desired
        ? prev.includes(petId)
          ? prev
          : [...prev, petId]
        : prev.filter((id) => id !== petId)
    );
    showToast(desired ? `已收藏「${petName}」` : `已取消收藏「${petName}」`);

    try {
      const res = await api.toggleFavorite(petId, desired);
      setFavorites(Array.from(new Set(res.favorites)));
    } catch (err) {
      // Revert optimistic update cleanly without duplicates
      setFavorites((prev) =>
        wasFav
          ? prev.includes(petId)
            ? prev
            : [...prev, petId]
          : prev.filter((id) => id !== petId)
      );
      showToast(err instanceof Error ? err.message : '收藏同步失败');
    }
  };

  const handleSelectConversation = async (convId: string | null) => {
    setActiveConversationId(convId);
    if (convId) {
      setConversations((prev) =>
        prev.map((c) => (c.id === convId ? { ...c, unreadCount: 0 } : c))
      );
      try {
        await api.markConversationRead(convId);
      } catch {
        // ignore read sync error
      }
    }
  };

  const handleContactShelter = async (shelterId: string, petId: string) => {
    const pet = pets.find((p) => p.id === petId);
    try {
      const { conversation } = await api.contactShelter(shelterId, petId);
      setConversations((prev) => {
        const exists = prev.some((c) => c.id === conversation.id);
        return exists
          ? prev.map((c) => (c.id === conversation.id ? conversation : c))
          : [conversation, ...prev];
      });
      setActiveConversationId(conversation.id);
      setPreviousTab('messages');
      setRoute('messages');
      if (pet) {
        showToast(`已打开与${shelters[shelterId]?.name || '救助站'}的对话`);
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : '打开对话失败');
    }
  };

  const handleSendMessage = async (convId: string, text: string) => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    const optimisticId = `temp-${Date.now()}`;

    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              lastMessage: text,
              timeLabel: timeStr,
              unreadCount: 0,
              messages: [
                ...c.messages,
                {
                  id: optimisticId,
                  sender: 'me',
                  text,
                  timestamp: timeStr,
                },
              ],
            }
          : c
      )
    );

    try {
      const res = await api.sendMessage(convId, text);
      // Show user message persisted immediately, then display shelter reply naturally
      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId
            ? {
                ...res.conversation,
                lastMessage: res.userMessage.text,
                timeLabel: res.userMessage.timestamp,
                messages: res.conversation.messages.filter(
                  (m) => m.id !== res.replyMessage.id
                ),
              }
            : c
        )
      );

      window.setTimeout(() => {
        setConversations((prev) =>
          prev.map((c) => (c.id === convId ? res.conversation : c))
        );
      }, 600);
    } catch (err) {
      showToast(err instanceof Error ? err.message : '发送消息失败');
    }
  };

  const handleConfirmAppointment = async (aptId: string) => {
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === aptId ? { ...a, isConfirmed: true, statusText: '已确认' } : a
      )
    );
    try {
      const { appointment } = await api.confirmAppointment(aptId);
      setAppointments((prev) =>
        prev.map((a) => (a.id === aptId ? appointment : a))
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : '确认预约失败');
    }
  };

  const handleSubmitApplication = async (newApp: AdoptionApplication) => {
    try {
      const res = await api.submitApplication({
        petId: newApp.petId,
        applicantName: newApp.applicantName,
        applicantPhone: newApp.applicantPhone,
        housingType: newApp.housingType,
        experience: newApp.experience,
        familyConsent: newApp.familyConsent,
        dailyRoutine: newApp.dailyRoutine,
        balconySafe: newApp.balconySafe,
        monthlyBudget: newApp.monthlyBudget,
        emergencyPlan: newApp.emergencyPlan,
        visitSlot: newApp.visitSlot,
        submittedAt: newApp.submittedAt,
      });

      setApplications((prev) => [
        res.application,
        ...prev.filter((a) => a.petId !== res.application.petId),
      ]);
      setAppointments((prev) => [res.appointment, ...prev]);

      if (res.systemConversation) {
        const sysConv = res.systemConversation;
        setConversations((prev) => {
          const exists = prev.some((c) => c.id === sysConv.id);
          return exists
            ? prev.map((c) => (c.id === sysConv.id ? sysConv : c))
            : [...prev, sysConv];
        });
      }

      setPreviousTab('profile');
      setRoute('profile');
      showToast(`「${res.application.petName}」领养申请已提交`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : '提交领养申请失败');
    }
  };

  const handleSubmitShelterRequest = async (orgName: string, contact: string) => {
    try {
      await api.submitShelterRequest(orgName, contact);
      showToast('入驻申请已提交，工作人员将在 1 个工作日内联系您');
    } catch (err) {
      showToast(err instanceof Error ? err.message : '提交入驻申请失败');
      throw err;
    }
  };

  const handleLoginEmail = async (email: string, password: string) => {
    try {
      const data = await api.loginWithEmail(email, password);
      applyBootstrap(data);
      navigateToTab('home');
      showToast(`欢迎回来，${data.user.name}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : '登录失败');
    }
  };

  const handleLoginSocial = async (provider: 'google' | 'facebook' | 'apple') => {
    try {
      const data = await api.loginWithProvider(provider);
      applyBootstrap(data);
      navigateToTab('home');
      const label =
        provider === 'google'
          ? 'Google'
          : provider === 'facebook'
          ? 'Facebook'
          : 'Apple';
      showToast(`已通过 ${label} 登录，欢迎回来，${data.user.name}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : '快捷登录失败');
    }
  };

  const handleRegisterEmail = async (payload: {
    name: string;
    email: string;
    password: string;
    agreed: boolean;
  }) => {
    try {
      const data = await api.registerWithEmail({ ...payload, theme });
      applyBootstrap(data);
      navigateToTab('home');
      showToast(`注册成功，欢迎加入暖爪领养，${data.user.name}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : '注册失败');
    }
  };

  const pageTitle =
    route === 'home'
      ? '发现首页'
      : route === 'messages'
      ? '消息沟通'
      : route === 'profile'
      ? '个人中心'
      : route === 'detail'
      ? '宠物详情页'
      : '领养申请表';

  const isStackRoute = route === 'detail' || route === 'apply';
  const logoSrc = theme === 'warm' ? BRAND_ASSETS.logoWarm : BRAND_ASSETS.logoNature;
  const headerAvatarSrc =
    theme === 'warm' ? user.headerAvatarWarm : user.headerAvatarNature;

  const dbBanner = dbError ? (
    <div className="bg-error-container text-on-error-container px-4 py-3 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <Icon name="cloud_off" className="text-[18px] shrink-0" />
        <span className="truncate">数据库连接未就绪：{dbError}</span>
      </div>
      <button
        type="button"
        onClick={() => void loadInitialData()}
        className="px-3 py-1 rounded-full bg-on-error-container text-error-container text-xs font-semibold cursor-pointer shrink-0"
      >
        重试连接
      </button>
    </div>
  ) : null;

  if (route === 'onboarding') {
    return (
      <>
        {dbBanner}
        <OnboardingView
          theme={theme}
          onToggleTheme={(t) => {
            void handleThemeChange(t);
            showToast(t === 'warm' ? '已切换至温暖治愈风' : '已切换至清新自然风');
          }}
          onStart={() => navigateToTab('home')}
          onOpenLogin={() => setRoute('login')}
        />

        {toastMessage && (
          <div
            role="status"
            className="pointer-events-none fixed bottom-8 left-1/2 -translate-x-1/2 z-50 rounded-full bg-inverse-surface px-4 py-2 text-[12px] font-semibold text-inverse-on-surface shadow-lg whitespace-nowrap"
          >
            {toastMessage}
          </div>
        )}
      </>
    );
  }

  if (route === 'login') {
    return (
      <>
        {dbBanner}
        <LoginView
          onBack={() => setRoute('onboarding')}
          onGoRegister={() => setRoute('register')}
          onLoginEmail={handleLoginEmail}
          onLoginSocial={handleLoginSocial}
          onShowToast={showToast}
        />

        {toastMessage && (
          <div
            role="status"
            className="pointer-events-none fixed bottom-8 left-1/2 -translate-x-1/2 z-50 rounded-full bg-inverse-surface px-4 py-2 text-[12px] font-semibold text-inverse-on-surface shadow-lg whitespace-nowrap"
          >
            {toastMessage}
          </div>
        )}
      </>
    );
  }

  if (route === 'register') {
    return (
      <>
        {dbBanner}
        <RegisterView
          onBack={() => setRoute('login')}
          onRegisterEmail={handleRegisterEmail}
          onQuickRegister={handleLoginSocial}
          onShowToast={showToast}
        />

        {toastMessage && (
          <div
            role="status"
            className="pointer-events-none fixed bottom-8 left-1/2 -translate-x-1/2 z-50 rounded-full bg-inverse-surface px-4 py-2 text-[12px] font-semibold text-inverse-on-surface shadow-lg whitespace-nowrap"
          >
            {toastMessage}
          </div>
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      {dbBanner}

      {/* Mobile Header (< md) */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-40 bg-surface/85 backdrop-blur-xl pt-safe shadow-[var(--shadow-header)]">
        <div className="h-14 px-5 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            {isStackRoute && (
              <button
                type="button"
                aria-label="返回"
                onClick={handleBack}
                className="w-10 h-10 -ml-2 flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container transition-colors cursor-pointer shrink-0"
              >
                <Icon name="arrow_back_ios_new" className="text-[20px]" />
              </button>
            )}
            <SafeImage
              src={logoSrc}
              alt="暖爪领养 Logo"
              className="h-7 w-auto object-contain shrink-0"
            />
            <h1 className="text-[18px] font-semibold text-on-surface truncate">
              {pageTitle}
            </h1>
          </div>

          <button
            type="button"
            aria-label="个人中心"
            onClick={() => navigateToTab('profile')}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors cursor-pointer shrink-0"
          >
            <SafeImage
              src={headerAvatarSrc}
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover"
            />
          </button>
        </div>
      </header>

      {/* Desktop Top Navigation Bar (>= md) */}
      <header className="hidden md:block sticky top-0 z-40 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/20">
        <div className="max-w-6xl mx-auto h-16 px-6 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => navigateToTab('home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SafeImage
              src={logoSrc}
              alt="暖爪领养"
              className="h-8 w-auto object-contain"
            />
            <span className="text-[18px] font-bold tracking-tight text-on-surface">
              暖爪领养
            </span>
          </button>

          <nav className="flex items-center gap-7 text-[14px] font-medium">
            <button
              type="button"
              onClick={() => navigateToTab('home')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                route === 'home' || route === 'detail' || route === 'apply'
                  ? 'border-accent-action text-primary font-semibold'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              发现宠物
            </button>
            <button
              type="button"
              onClick={() => navigateToTab('messages')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
                route === 'messages'
                  ? 'border-accent-action text-primary font-semibold'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span>消息沟通</span>
              {totalUnread > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-accent-action text-on-primary text-[10px] leading-none font-semibold tabular-nums">
                  {totalUnread}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigateToTab('profile')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                route === 'profile'
                  ? 'border-accent-action text-primary font-semibold'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              个人中心
            </button>
            <button
              type="button"
              onClick={() => setRoute('onboarding')}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            >
              领养初心
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => navigateToTab('profile')}
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SafeImage
                src={headerAvatarSrc}
                alt={user.name}
                className="w-7 h-7 rounded-full object-cover"
              />
              <span className="text-[13px] font-semibold text-on-surface">
                {user.name}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main
        className={`flex-1 w-full max-w-6xl mx-auto px-5 md:px-6 pt-18 md:pt-8 ${
          isStackRoute ? 'pb-8' : 'pb-24 md:pb-12'
        }`}
      >
        {isStackRoute && (
          <div className="hidden md:flex items-center gap-2 mb-5">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-container-low text-on-surface text-sm font-medium hover:bg-surface-container transition-colors cursor-pointer"
            >
              <Icon name="arrow_back_ios_new" className="text-[15px]" />
              <span>返回{route === 'apply' ? '宠物详情' : '上一页'}</span>
            </button>
            <span className="text-on-surface-variant text-sm">/</span>
            <span className="text-sm font-semibold text-on-surface">{pageTitle}</span>
          </div>
        )}

        {isLoading && pets.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3 text-on-surface-variant">
            <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-accent-action animate-pulse">
              <Icon name="pets" filled className="text-[24px]" />
            </div>
            <p className="text-sm">正在连接 Supabase 加载毛孩子信息...</p>
          </div>
        ) : (
          <>
            {route === 'home' && (
              <DiscoveryView
                pets={pets}
                shelters={shelters}
                districts={districts}
                favorites={favorites}
                district={district}
                onChangeDistrict={(d) => void handleDistrictChange(d)}
                onToggleFavorite={(id) => void toggleFavorite(id)}
                onSelectPet={openPetDetail}
              />
            )}

            {route === 'detail' && selectedPet && (
              <PetDetailView
                pet={selectedPet}
                shelters={shelters}
                theme={theme}
                isFavorite={favorites.includes(selectedPet.id)}
                alreadyApplied={applications.some((a) => a.petId === selectedPet.id)}
                onToggleFavorite={(id) => void toggleFavorite(id)}
                onShare={(pet) => showToast(`已复制「${pet.name}」的领养主页链接`)}
                onContactShelter={(sId, pId) => void handleContactShelter(sId, pId)}
                onStartApply={openAdoptionForm}
                onViewProgress={() => navigateToTab('profile')}
              />
            )}

            {route === 'apply' && selectedPet && (
              <AdoptionFormView
                pet={selectedPet}
                shelters={shelters}
                user={user}
                onSubmitApplication={handleSubmitApplication}
                onShowToast={showToast}
              />
            )}

            {route === 'messages' && (
              <MessagesView
                theme={theme}
                appointments={appointments}
                conversations={conversations}
                activeConversationId={activeConversationId}
                onSelectConversation={(id) => void handleSelectConversation(id)}
                onSendMessage={(id, text) => void handleSendMessage(id, text)}
                onOpenPet={openPetDetail}
                onConfirmAppointment={(id) => void handleConfirmAppointment(id)}
                onShowToast={showToast}
              />
            )}

            {route === 'profile' && (
              <ProfileView
                theme={theme}
                user={user}
                favorites={favorites}
                pets={pets}
                applications={applications}
                adoptedCount={adoptedCount}
                onChangeTheme={(t) => void handleThemeChange(t)}
                onUpdateUser={handleUpdateUser}
                onSubmitShelterRequest={handleSubmitShelterRequest}
                onOpenPet={openPetDetail}
                onToggleFavorite={(id) => void toggleFavorite(id)}
                onRevisitOnboarding={() => setRoute('onboarding')}
                onShowToast={showToast}
              />
            )}
          </>
        )}
      </main>

      {/* Mobile Bottom Tab Bar */}
      {!isStackRoute && (
        <nav
          aria-label="主导航"
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 pb-safe bg-surface/92 backdrop-blur-xl shadow-[var(--shadow-nav)]"
        >
          <div className="flex justify-around items-center h-16 px-4">
            {[
              { id: 'home' as const, label: '发现', icon: 'pets' },
              { id: 'messages' as const, label: '消息', icon: 'chat_bubble' },
              { id: 'profile' as const, label: '我的', icon: 'person' },
            ].map((tab) => {
              const active = route === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => navigateToTab(tab.id)}
                  className={`relative flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[44px] transition-colors cursor-pointer ${
                    active
                      ? 'text-accent-action font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <div className="relative">
                    <Icon name={tab.icon} filled={active} className="text-[22px]" />
                    {tab.id === 'messages' && totalUnread > 0 && (
                      <span className="absolute -top-1 -right-2 px-1.5 min-w-[16px] h-4 rounded-full bg-accent-action text-on-primary text-[10px] font-semibold flex items-center justify-center tabular-nums">
                        {totalUnread}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px]">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Global Warm Toast */}
      {toastMessage && (
        <div
          role="status"
          className="pointer-events-none fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-50 rounded-full bg-inverse-surface px-4 py-2 text-[12px] font-semibold text-inverse-on-surface shadow-lg whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
